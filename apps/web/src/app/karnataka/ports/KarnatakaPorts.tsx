"use client";

import { useEffect, useRef, useState } from "react";
import geography from "./geography.json";
import ports from "./ports.json";

const districts = [
  {name:"Uttara Kannada",color:"#ffb85c",reach:"Goa boundary near Majali to the Bhatkal–Byndoor district boundary.",land:"A narrow strip between the Western Ghats and the Arabian Sea. Estuaries interrupt the shoreline and shelter fishing harbours.",rivers:"Kali at Karwar, Aghanashini at Tadadi and Sharavathi at Honnavar.",exam:"Keni and Belekeri have separate register entries. Pavinakurve and Honnavar also have separate entries."},
  {name:"Udupi",color:"#50ddc2",reach:"Byndoor in the north through Kundapur and Malpe to the Hejamadi area in the south.",land:"River mouths and sandy barriers break up this stretch. St Mary’s Islands lie offshore from Malpe.",rivers:"The Gangolli estuary serves Kundapur. Hangarkatta lies at the Sita estuary and Malpe is associated with the Udyavara river system.",exam:"From north to south, find Kundapur, Hangarkatta, Malpe and Padubidri."},
  {name:"Dakshina Kannada",color:"#b9a0ff",reach:"North of the Mulki area, past Mangaluru, to the Kerala boundary near Talapady.",land:"The southern end of Karnataka’s Karavali contains the Mangaluru estuary and the sandy Bengre spit.",rivers:"The Netravati and Gurupura meet the sea near Old Mangalore.",exam:"Old Mangalore is the non-major port. New Mangalore at Panambur is a separate major port."}
];

const landmarks = [
  {name:"Ankola",lat:14.66,lng:74.30,district:0,cargo:false,kind:"Historical port town",fact:"The Imperial Gazetteer listed Ankola among North Kanara’s important ports. In the modern register, Belekeri and Keni are the ports to learn for Ankola taluk.",source:"https://drpathan.com/wp-content/uploads/2025/03/imperialgazettee07hunt_bw.pdf#page=377"},
  {name:"Gokarna",lat:14.55,lng:74.32,district:0,cargo:false,kind:"Coastal pilgrimage town",fact:"Locate Gokarna north of the Aghanashini estuary. Tadadi is the registered port at the estuary.",source:"https://wgbis.ces.iisc.ac.in/biodiversity/sahyadri_enews/newsletter/Issue88/article.html"},
  {name:"Mirjan",lat:14.49,lng:74.42,district:0,cargo:false,kind:"Estuarine fort",fact:"Mirjan Fort stands on the bank of the Aghanashini estuary, inland from the open coast. Trace the estuary towards Tadadi.",source:"https://wgbis.ces.iisc.ac.in/biodiversity/sahyadri_enews/newsletter/Issue88/article.html"},
  {name:"Kumta",lat:14.43,lng:74.42,district:0,cargo:false,kind:"Historic cotton port",fact:"The North Kanara census handbook records cotton from the Dharwar and Bijapur hinterland being exported through Kumta. On a modern map, associate Kumta taluk with Tadadi at the Aghanashini mouth.",source:"https://censusindia.gov.in/nada/index.php/catalog/29568/download/32749/42421_1961_NOR.pdf#page=86"}
];

export default function KarnatakaPorts() {
  const frame = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLElement>(null);
  const fullButton = useRef<HTMLButtonElement>(null);
  const [full,setFull] = useState(false);
  const [overview,setOverview] = useState(false);
  const [district,setDistrict] = useState(0);
  const [selected,setSelected] = useState<string | null>(null);
  const region = districts[district];
  const [historic,setHistoric] = useState(false);
  const points = historic ? landmarks : ports;
  const place = landmarks.find(p=>p.name===selected);
  const port = points.find(p=>p.name===selected);
  const localPorts = ports.filter(p=>p.district===district);
  function reveal() {
    if (!full && window.matchMedia("(max-width: 767px)").matches)
      requestAnimationFrame(()=>detail.current?.scrollIntoView({block:"nearest"}));
  }
  function pickDistrict(i:number) {
    setDistrict(i); setSelected(null); setOverview(false); reveal();
  }
  function pickPort(name:string) {
    const p=points.find(item=>item.name===name);
    if (p) {setDistrict(p.district); setSelected(name); setOverview(false); reveal();}
  }
  useEffect(()=>{
    if (!full) return;
    const previous=document.body.style.overflow;
    document.body.style.overflow="hidden";
    const close=()=>{setFull(false); fullButton.current?.focus();};
    const change=()=>{if(!document.fullscreenElement)close();};
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape")close();};
    document.addEventListener("fullscreenchange",change);
    window.addEventListener("keydown",escape);
    return ()=>{ document.body.style.overflow=previous; document.removeEventListener("fullscreenchange",change); window.removeEventListener("keydown",escape); };
  },[full]);
  async function toggleFull() {
    if(full) {
      if(document.fullscreenElement===frame.current) await document.exitFullscreen().catch(()=>{});
      setFull(false); return;
    }
    setFull(true);
    try {await frame.current?.requestFullscreen?.();} catch { /* The fixed viewport also supports embedded and mobile browsers. */ }
  }
  return <div ref={frame} className={full?"fixed inset-0 z-[9999] flex h-[100dvh] flex-col overflow-auto bg-ink-950 p-2 text-slate-200":"rounded-2xl border border-white/10 bg-ink-900 p-3 text-slate-200"}>
    <div className="mb-2 flex flex-wrap items-center gap-2">
      <button className="chip py-2" onClick={()=>setOverview(!overview)}>{overview?"Zoom to coast":"Whole Karnataka"}</button>
      <button ref={fullButton} className="chip py-2" aria-pressed={full} onClick={toggleFull}>{full?"Exit full screen":"Full screen"}</button>
      <button className="chip py-2" aria-pressed={historic} onClick={()=>{setHistoric(!historic);setSelected(historic?null:"Kumta");setDistrict(0);setOverview(false);}}>{historic?"Show registered ports":"Historic ports & coastal towns"}</button>
      <label className="ml-auto text-sm">{historic?"Place":"Port"} <select className="max-w-[10rem] rounded-lg bg-ink-800 p-2" value={selected??""} onChange={e=>pickPort(e.target.value)}><option value="">Choose a location</option>{points.map(p=><option key={p.name}>{p.name}</option>)}</select></label>
    </div>
    <div className={full?"grid min-h-0 flex-1 grid-rows-[minmax(0,3fr)_minmax(0,2fr)] gap-2 md:grid-cols-[3fr_2fr] md:grid-rows-1":"grid gap-3 md:grid-cols-[3fr_2fr]"}>
      <svg className={full?"h-full w-full rounded-xl bg-[#0b263a]":"h-[56dvh] min-h-[320px] max-h-[640px] w-full rounded-xl bg-[#0b263a]"} viewBox={overview?"-15 -354 525 730":"-22 -6 226 251"} aria-label="Karnataka districts, coastline and 13 non-major ports">
        {geography.districts.map(shape=>{
          const i=districts.findIndex(d=>d.name===shape.name);
          return <path key={shape.name} d={shape.d} fill={i===district?"#436475":i>=0?"#304c5c":"#223b4a"} stroke="#637d89" strokeWidth={overview ? 0.8 : 0.35} onClick={i>=0?()=>pickDistrict(i):undefined} className={i>=0?"cursor-pointer":""}/>;
        })}
        {geography.shore.map((d,i)=><g key={d} aria-label={districts[i].name+" coastline"} role="button" tabIndex={0} className="cursor-pointer" onClick={()=>pickDistrict(i)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pickDistrict(i);}}}>
          <title>{districts[i].name} coastline</title><path d={d} fill="none" stroke={districts[i].color} strokeWidth={i===district?3:2} vectorEffect="non-scaling-stroke"/>
          <path d={d} fill="none" stroke="transparent" strokeWidth="20" vectorEffect="non-scaling-stroke"/>
        </g>)}
        {overview && <text x="185" y="0" fill="white" fontSize="20">Karnataka</text>}
        {points.map((p,i)=>{
          const x=(p.lng-73.4)*97,y=(15.05-p.lat)*100;
          const row=historic ? 34+i*20 : 12+i*17.7, color=districts[p.district].color;
          return <g key={p.name} className="cursor-pointer" onClick={()=>pickPort(p.name)}><title>{p.name}</title>
            {!overview && <><path d={`M46,${row} L55,${row} L${x},${y}`} fill="none" stroke={color} strokeWidth=".6" pointerEvents="none"/>
              <rect x="-19" y={row-7} width="65" height="14" rx="3" fill={selected===p.name?"#315267":"#123347"}/>
              <text x="43" y={row+2.3} textAnchor="end" fontSize="6.3" fill="white">{p.name}</text></>}
            <circle pointerEvents="none" cx={x} cy={y} r={overview?2.4:1.9} fill={color} stroke="#06151b" strokeWidth=".5"/>
          </g>;
        })}
      </svg>
      <article ref={detail} aria-live="polite" className={"card "+(full?"min-h-0 overflow-y-auto":"")}>
        <p className="mb-1 text-sm text-brand-400">Arabian Sea · Karnataka’s Karavali</p>
        <h3 className="text-xl font-bold">{port?port.name:region.name+" coast"}</h3>
        {port ? <><p className="my-2">{region.name} district · {place?.kind ?? "Non-major port"}</p><p>{port.fact}</p>{place && <a className="underline text-brand-400" href={place.source}>Read the source</a>}
          {port.cargo&&<p className="mt-2">Reported cargo in FY 2024–25.</p>}
          <button className="chip my-3 py-2" onClick={()=>pickDistrict(district)}>Read about this coastline</button></> :
          <><p className="my-2"><b>Coastal reach.</b> {region.reach}</p><p>{region.land}</p><p className="my-2"><b>River connections.</b> {region.rivers}</p><p><b>Exam recall.</b> {region.exam}</p></>}
        <p className="mb-1 mt-3 font-semibold">{region.name} ports ({localPorts.length})</p>
        <div className="flex flex-wrap gap-1">{localPorts.map(p=><button className="chip py-2" key={p.name} onClick={()=>{setHistoric(false);setDistrict(p.district);setSelected(p.name);setOverview(false);reveal();}}>{p.name}</button>)}</div>
        <p className="mb-1 mt-4 font-semibold">Other coastal stretches</p><div className="flex flex-wrap gap-2">{districts.map((d,i)=><button className="chip py-2" aria-pressed={i===district} key={d.name} onClick={()=>pickDistrict(i)}><span style={{color:d.color}}>●</span>{d.name}</button>)}</div>
      </article>
    </div>
  </div>;
}
