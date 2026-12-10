"use client";

import {useEffect, useRef, useState} from "react";
import maplibregl, {type GeoJSONSource, type Map as TerrainMap} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {AreaInfo} from "./AreaInfo";
import nationalParks from "./nationalParks.json";
import sanctuaries from "./sanctuaries.json";
import {byName, dams, distance, family, rivers, track, type Point} from "./network";

const areas=[...sanctuaries,...nationalParks];

type Course=ReturnType<typeof track>;
type Flight={name:string; route:Course; progress:number; live:boolean};
type RunFeature={properties:{nameid?:string;hydroseq:number};geometry:{type:string;coordinates:Point[]}};
const aliases:Record<string,string[]>={Vedavathi:["Hagari","Vedavati"],Kagina:["Kagna","Kagni"],Doni:["Don","Doni"],Varada:["Vardha"],Arkavathi:["Arkavati"],"Lakshmana Tirtha":["Lakshmanathirtha","Lakshmantirtha"],Manjira:["Manjra","Manjeera"],Gangavalli:["Bedti","Bedthi"],Mahadayi:["Mhadei","Mandovi"],Kaveri:["Cauvery","Kaveri","ಕಾವೇರಿ"],Kabini:["Kapila","ಕಬಿನಿ"],Hemavathi:["Hemavati"],Netravati:["Nethravathi"],Sharavathi:["Sharavati"],Tungabhadra:["Tungabhadra","ತುಂಗಭದ್ರಾ"],Krishna:["ಕೃಷ್ಣ"]};
const chip="chip py-2";
const fc=(features:GeoJSON.Feature[]):GeoJSON.FeatureCollection=>({type:"FeatureCollection",features});
const pointFeature=(coordinates:Point,name:string):GeoJSON.Feature=>({type:"Feature",properties:{name},geometry:{type:"Point",coordinates}});
function source(map:TerrainMap,id:string){return map.getSource(id) as GeoJSONSource;}
function fit(map:TerrainMap,points:Point[]){
  const bounds=new maplibregl.LngLatBounds(points[0],points[0]);
  for(const p of points) bounds.extend(p);
  map.fitBounds(bounds,{padding:48,maxZoom:11,pitch:0,bearing:0,duration:0});
}
export default function RiverFlights(){
  const host=useRef<HTMLDivElement>(null), mapRef=useRef<TerrainMap|null>(null);
  const frame=useRef(0), request=useRef<AbortController|null>(null);
  const flight=useRef<Flight|null>(null), resume=useRef<Flight|null>(null);
  const handleTap=useRef<(p:Point,name?:string)=>void>(()=>{});
  const [ready,setReady]=useState(false),[system,setSystem]=useState("Tungabhadra");
  const [query,setQuery]=useState(""),[active,setActive]=useState("Tungabhadra");
  const [playing,setPlaying]=useState(false),[drop,setDrop]=useState(false),[expanded,setExpanded]=useState(false);
  const [notice,setNotice]=useState(""),[mapError,setMapError]=useState("");
  const [canReturn,setCanReturn]=useState(false);
  const [showDams,setShowDams]=useState(true),[showWls,setShowWls]=useState(true);
  const [selectedArea,setSelectedArea]=useState("");
  const [pending,setPending]=useState(false);
  const popup=useRef<maplibregl.Popup|null>(null);
  function locate(name:string, point:Point, focus:boolean){
    const map=mapRef.current;
    if(!map)return;
    pause();cancelRequest();setDrop(false);popup.current?.remove();
    if(focus)map.jumpTo({center:point,zoom:10});
    const area=areas.find(a=>a.name===name);
    setSelectedArea(area?.name??"");
    if(area)return;
    popup.current=new maplibregl.Popup({offset:9}).setLngLat(point).setText(name).addTo(map);
  }
  useEffect(()=>{
    const map=mapRef.current;if(!ready||!map)return;
    for(const [id,visible] of [["landmarks",showDams],["landmarks-labels",showDams],["wls-area",showWls],["wls",showWls],["wls-labels",showWls]] as const)
      map.setLayoutProperty(id,"visibility",visible?"visible":"none");
  },[ready,showDams,showWls]);
  const branches=rivers.filter(r=>r.parent===system);
  function pause(){cancelAnimationFrame(frame.current);setPlaying(false);}
  function cancelRequest(){request.current?.abort();request.current=null;setPending(false);}
  function overview(name:string){
    cancelRequest();pause();resume.current=null;setCanReturn(false);setDrop(false);setQuery("");
    setSelectedArea("");setSystem(name);setActive(name);setNotice("");flight.current=null;
    const map=mapRef.current;if(!map?.getSource("channels"))return;
    const members=family(name);
    source(map,"channels").setData(fc(members.map(r=>({type:"Feature",properties:{name:r.name,main:r.name===name},geometry:{type:"MultiLineString",coordinates:r.lines}}))));
    popup.current?.remove();
    source(map,"names").setData(fc(members.map(r=>pointFeature(r.route.position(0.48),r.name))));
    source(map,"drops").setData(fc([]));source(map,"live").setData(fc([]));
    fit(map,members.flatMap(r=>r.lines.flat()));
  }
  useEffect(()=>{
    if(!host.current)return;
    let map:TerrainMap;
    try{
      map=new maplibregl.Map({container:host.current,center:[75.6,14.2],zoom:7,dragRotate:false,pitchWithRotate:false,touchPitch:false,maxPitch:0,style:{
        version:8,glyphs:"https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
        sources:{
          imagery:{type:"raster",tiles:["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],tileSize:256,attribution:"Imagery © Esri and contributors"},
          heights:{type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],tileSize:256,maxzoom:15,encoding:"terrarium",attribution:'Terrain: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen and contributors</a>'}
        },terrain:{source:"heights",exaggeration:1.2},layers:[{id:"ground",type:"background",paint:{"background-color":"#203b40"}},{id:"imagery",type:"raster",source:"imagery",paint:{"raster-brightness-max":0.82}}]
      }});
    }catch{setMapError("3D rendering is unavailable on this device. Open the study atlas below.");return;}
    mapRef.current=map;
    map.touchZoomRotate.disableRotation();
    map.keyboard.disableRotation();
    map.addControl(new maplibregl.NavigationControl({showCompass:false}),"top-right");
    map.on("error",event=>{
      if(event.error?.message?.includes("WebGL"))setMapError("3D rendering is unavailable. Open the study atlas below.");
    });
    map.once("style.load",()=>{
      for(const id of ["channels","landmarks","names","live","drops","wls","wls-area"])map.addSource(id,{type:"geojson",data:fc([])});
      source(map,"landmarks").setData(fc(dams.map(d=>pointFeature(d.point,d.name))));
      source(map,"wls").setData(fc(areas.map(s=>pointFeature(s.point as Point,s.name))));
      source(map,"wls-area").setData(fc(areas.map(s=>({type:"Feature",properties:{name:s.name},geometry:s.geometry as GeoJSON.Geometry}))));
      map.addLayer({id:"wls-area",source:"wls-area",type:"fill",paint:{"fill-color":"#50dc88","fill-opacity":0.32,"fill-outline-color":"#acffc6"}});
      map.addLayer({id:"channels",type:"line",source:"channels",paint:{"line-color":["case",["get","main"],"#61eaff","#9dbfff"],"line-width":["case",["get","main"],4,3]}});
      map.addLayer({id:"hit",type:"line",source:"channels",paint:{"line-width":18,"line-opacity":0}});
      map.addLayer({id:"live",type:"line",source:"live",paint:{"line-color":"#57f0f2","line-width":4}});
      map.addLayer({id:"landmarks",type:"circle",source:"landmarks",paint:{"circle-color":"#ffcb66","circle-radius":8,"circle-stroke-color":"#362203","circle-stroke-width":2}});
      map.addLayer({id:"wls",type:"circle",source:"wls",paint:{"circle-color":"#40ce74","circle-radius":7,"circle-stroke-color":"#effff4","circle-stroke-width":2}});
      for(const id of ["names","wls","landmarks"])map.addLayer({id:id+"-labels",type:"symbol",source:id,layout:{"text-field":["get","name"],"text-font":["Noto Sans Regular"],"text-size":13,"text-offset":[0,1.1]},paint:{"text-color":"#fff","text-halo-color":"#162939","text-halo-width":2}});
      map.addLayer({id:"drops",type:"circle",source:"drops",paint:{"circle-radius":7,"circle-color":"#fff","circle-stroke-color":"#008dad","circle-stroke-width":3}});
      setReady(true);overview("Tungabhadra");
    });
    map.on("click",e=>{
      if(!map.getLayer("hit"))return;
      const land=map.queryRenderedFeatures(e.point,{layers:["landmarks","wls","landmarks-labels","wls-labels"]})[0];
      if(!dropMode.current && land?.geometry.type==="Point"){
        locate(String(land.properties?.name),land.geometry.coordinates as Point,false);return;
      }
      const name=map.queryRenderedFeatures(e.point,{layers:["hit"]})[0]?.properties?.name;
      const area=map.queryRenderedFeatures(e.point,{layers:["wls-area"]})[0];
      if(!dropMode.current && !name && area){locate(String(area.properties?.name),[e.lngLat.lng,e.lngLat.lat],false);return;}
      setSelectedArea("");handleTap.current([e.lngLat.lng,e.lngLat.lat],name);
    });
    map.on("dragstart",pause);
    const observer=new ResizeObserver(()=>map.resize());observer.observe(host.current);
    return ()=>{observer.disconnect();cancelRequest();cancelAnimationFrame(frame.current);map.remove();mapRef.current=null;};
  },[]);
  useEffect(()=>{
    if(!expanded)return;
    const old=document.body.style.overflow;document.body.style.overflow="hidden";
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape")setExpanded(false);};
    window.addEventListener("keydown",escape);return()=>{document.body.style.overflow=old;window.removeEventListener("keydown",escape);};
  },[expanded]);
  function play(next:Flight){
    const map=mapRef.current;if(!map || !ready)return;
    pause();flight.current=next;setActive(next.name);setPlaying(true);setDrop(false);
    const dual=next.name==="Tungabhadra"&&!next.live;
    const intro=dual?0.23:0;
    const junctions=next.live?[]:rivers.filter(r=>r.parent===next.name&&r.junction).map(r=>({...next.route.nearest(r.junction!),name:r.name})).filter(j=>distance(j.point,byName(j.name).junction!)<0.035);
    const duration=Math.min(65000,Math.max(16000,next.route.total*6000));
    let previous=performance.now(),lastNotice="";
    function tick(now:number){
      next.progress=Math.min(1,next.progress+Math.min(now-previous,100)/duration);previous=now;
      const t=Math.max(0,(next.progress-intro)/(1-intro));
      let dots=[next.route.position(t)],message=next.name;
      if(dual&&next.progress<intro){
        dots=["Tunga","Bhadra"].map(n=>byName(n).route.position(next.progress/intro));
        message="Tunga and Bhadra converge at Koodli";
      }else{
        const junction=junctions.find(j=>Math.abs(j.progress-t)<0.025);
        if(junction)message=junction.name+" joins "+next.name;
      }
      if(message!==lastNotice){setNotice(message);lastNotice=message;}
      source(map!,"drops").setData(fc(dots.map(p=>pointFeature(p,"Water"))));
      if(next.progress<1)frame.current=requestAnimationFrame(tick);
      else{setPlaying(false);setNotice("End of the mapped course · "+next.name);}
    }
    frame.current=requestAnimationFrame(tick);
  }
  function chooseBranch(name:string){
    cancelRequest();
    if(flight.current && !flight.current.live && flight.current.name!==name && !resume.current){
      resume.current={...flight.current};setCanReturn(true);
    }
    pause();setActive(name);setDrop(false);
    const route=byName(name).route;
    flight.current={name,route,progress:0,live:false};
    const map=mapRef.current!;
    source(map,"live").setData(fc([{type:"Feature",properties:{},geometry:{type:"LineString",coordinates:route.points}}]));
    source(map,"drops").setData(fc([pointFeature(route.points[0],name)]));
    setNotice(name+" selected. Press Play flow to start.");
  }
  async function trace(p:Point){
    pause();cancelRequest();
    setPending(true);
    const controller=new AbortController();request.current=controller;
    const timeout=setTimeout(()=>controller.abort(),20000);
    setNotice("Finding the downstream route…");
    try{
      const url=new URL("https://merit.internetofwater.app/processes/river-runner/execution");
      url.search=new URLSearchParams({lat:p[1].toFixed(5),lng:p[0].toFixed(5),properties:"comid,nameid,hydroseq"}).toString();
      const response=await fetch(url,{signal:controller.signal});
      if(!response.ok)throw Error();
      const data=await response.json();
      const segments:RunFeature[]=(data.value?.features??[]).filter((f:RunFeature)=>f.geometry?.type==="LineString"&&f.geometry.coordinates.length>1);
      segments.sort((a,b)=>b.properties.hydroseq-a.properties.hydroseq);
      if(!segments.length)throw Error();
      // Start at the nearest vertex on the first reach, where the tap snapped.
      const first=segments[0].geometry.coordinates;
      const start=first.reduce((best,c,i)=>distance(c,p)<distance(first[best],p)?i:best,0);
      const points=[...first.slice(start),...segments.slice(1).flatMap(s=>s.geometry.coordinates)];
      if(points.length<2 || !points.every(c=>c.every(Number.isFinite)))throw Error();
      if(request.current!==controller)return;
      const map=mapRef.current!;
      source(map,"live").setData(fc([{type:"Feature",properties:{},geometry:{type:"LineString",coordinates:points}}]));
      source(map,"drops").setData(fc([pointFeature(points[0],"Drop")]));
      const name=segments[0].properties.nameid||"Unnamed stream";
      const next={name,route:track(points),progress:0,live:true};
      flight.current=next;resume.current=null;setCanReturn(false);setActive(name);setDrop(false);setNotice("Route ready. Press Play flow to start.");
    }catch{if(request.current===controller)setNotice("No route returned for this tap. Try a nearby stream or search a mapped river.");}
    finally{clearTimeout(timeout);if(request.current===controller){request.current=null;setPending(false);}}
  }
  handleTap.current=(p,name)=>{if(drop)void trace(p);else if(name)chooseBranch(name);};
  const dropMode=useRef(false);dropMode.current=drop;
  const results=rivers.filter(r=>[r.name,...(aliases[r.name]??[])].some(s=>s.toLowerCase().includes(query.trim().toLowerCase())));
  return <section aria-label="Karnataka river flights" className={expanded?"fixed inset-0 z-[9999] flex h-[100dvh] flex-col overflow-auto bg-ink-950 p-3":"card"}>
    <div className="flex flex-wrap items-center gap-2">
      <form className="flex gap-2" onSubmit={e=>{e.preventDefault();if(results[0]&&ready)overview(results[0].name);}}>
        <input aria-label="Search rivers" placeholder="Search a river or alias" className="w-48 rounded bg-ink-800 p-2" value={query} onChange={e=>setQuery(e.target.value)}/>
        <button disabled={!results.length||!ready} className={chip}>Find</button>
      </form>
      <button className={chip} disabled={!ready} aria-pressed={drop} onClick={()=>{pause();cancelRequest();setDrop(!drop);setNotice(drop?"":"Tap the map to preview a downstream route.");}}>Drop a raindrop</button>
      <button className={chip} onClick={()=>setExpanded(!expanded)}>{expanded?"Exit full screen":"Full screen"}</button>
    </div>
    {query && <div className="my-2 flex flex-wrap gap-2">{results.length?results.map(r=><button disabled={!ready} className={chip} key={r.name} onClick={()=>overview(r.name)}>{r.name}</button>):"No matching river in the study atlas."}</div>}
    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
      <label><input type="checkbox" checked={showDams} onChange={e=>setShowDams(e.target.checked)}/> 🟡 Dams ({dams.length})</label>
      <label><input type="checkbox" checked={showWls} onChange={e=>{setShowWls(e.target.checked);if(!e.target.checked)setSelectedArea("");}}/> 🟢 Wildlife sanctuaries ({sanctuaries.length}) and national parks ({nationalParks.length})</label>
      <select aria-label="Locate a dam, sanctuary or national park" className="max-w-full rounded bg-ink-800 p-2" value="" disabled={!ready} onChange={e=>{
        const dam=dams.find(d=>d.name===e.target.value);
        if(dam){setShowDams(true);locate(dam.name,dam.point,true);return;}
        const wls=areas.find(s=>s.name===e.target.value);
        if(wls){setShowWls(true);locate(wls.name,wls.point as Point,true);}
      }}>
        <option value="">Locate a dam, sanctuary or national park…</option>
        <optgroup label="Dams">{dams.map(d=><option key={d.name} value={d.name}>{d.name} · {d.river}</option>)}</optgroup>
        <optgroup label="Wildlife sanctuaries">{sanctuaries.map(s=><option key={s.name}>{s.name}</option>)}</optgroup>
        <optgroup label="National parks">{nationalParks.map(p=><option key={p.name}>{p.name}</option>)}</optgroup>
      </select>
    </div>
    <div className={"relative mt-3 min-h-[250px] "+(expanded?"flex-1":"h-[54dvh]")}>
      <div ref={host} aria-label="Interactive satellite river map" className="maplibregl-map absolute inset-0 h-full w-full overflow-hidden rounded-xl"/>
      {selectedArea && <section aria-label={selectedArea+" details"} aria-live="polite" className="absolute bottom-6 left-2 z-10 max-h-[72%] w-[min(21rem,calc(100%_-_3.5rem))] overflow-y-auto rounded-xl bg-ink-950 p-3 text-slate-100 shadow-xl">
        <div className="mb-2 flex justify-between gap-3"><h3 className="font-bold">{selectedArea}</h3><button aria-label="Close place details" onClick={()=>setSelectedArea("")}>✕</button></div>
        <AreaInfo name={selectedArea}/>
      </section>}
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <strong>{active}</strong>
      <button className={chip} disabled={!ready||pending||drop} onClick={()=>{cancelRequest();if(playing){pause();return;}const next=flight.current??{name:system,route:byName(system).route,progress:0,live:false};if(next.progress>=1)next.progress=0;play(next);}}>{playing?"Pause":"Play flow"}</button>
      {canReturn&&<button className={chip} onClick={()=>{const saved=resume.current;resume.current=null;setCanReturn(false);if(saved)play(saved);}}>Resume {resume.current?.name}</button>}
      {flight.current && <button className={chip} onClick={()=>{pause();if(mapRef.current && flight.current)fit(mapRef.current,flight.current.route.points);}}>Fit route</button>}
      <button disabled={!ready} className={chip} onClick={()=>overview(system)}>System overview</button>
    </div>
    <p className="my-2 text-sm" role="status">{mapError||notice||(ready?"Select a river or choose Drop a raindrop to preview a route. Press Play flow when ready.":"Loading terrain…")}</p>
    {active!==system && byName(active) && <button className={chip} onClick={()=>overview(active)}>Explore tributaries of {active}</button>}
    <div className="flex flex-wrap items-center gap-2 text-sm"><span>Direct tributaries of {system}</span>{branches.map(r=><button key={r.name} disabled={!ready} className={chip} onClick={()=>chooseBranch(r.name)}>{r.name} → {r.parent}</button>)}{branches.length===0&&<span>No tributaries indexed for this river.</span>}</div>
  </section>;
}
