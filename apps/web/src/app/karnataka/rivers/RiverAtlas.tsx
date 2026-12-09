"use client";

import { useEffect, useRef, useState } from "react";
import { water, systems } from "./atlasData";
import districtMap from "../ports/geography.json";


const notes: Record<string,string> = {
  Kaveri:"The Kaveri rises at Talakaveri in Kodagu. Harangi, Hemavathi and Kabini all feed it. Follow its course east towards Tamil Nadu.",
  Kabini:"Also called Kapila. The Nugu joins it upstream of the Kabini–Kaveri confluence at Tirumakudalu Narasipura. Look around the Kabini backwaters for Nagarahole and Bandipur.",
  Nugu:"A tributary of Kabini. Trace the two junctions in sequence to reach the Kaveri.",
  Krishna:"Almatti lies on the Krishna itself. Hidkal and Malaprabha dams lie on separate tributaries. The Krishna continues east beyond Karnataka.",
  Tungabhadra:"The Tunga and Bhadra meet at Koodli to form the Tungabhadra. Follow it downstream to the dam near Hosapete, then towards the Krishna.",
  Tunga:"Trace this branch to Koodli, where it meets the Bhadra.",
  Bhadra:"The Bhadra Dam is upstream of Koodli. Compare it with the Tungabhadra Dam downstream of the junction.",
  Sharavathi:"The west-flowing Sharavathi passes the Linganamakki project and Jog Falls before reaching the Arabian Sea near Honnavar.",
  Kali:"The Kali drains west through Uttara Kannada. Supa is a hydropower dam on its course; the river meets the sea near Karwar.",
  Netravati:"Follow the river west towards Mangaluru. Kumaradhara is an inland tributary, while Gurupura joins the estuarine system near the sea."
};
const parkNotes:Record<string,string>={
  Nagarahole:"Find its southeastern edge beside the Kabini backwaters. Compare it with Bandipur across the reservoir landscape.",
  Bandipur:"Locate the northern edge near the Kabini backwaters and compare its position with Nagarahole.",
  Anshi:"In the Western Ghats of Uttara Kannada, within the Kali Tiger Reserve landscape.",
  Kudremukh:"A Western Ghats headwater landscape. Compare the east-flowing Tunga and Bhadra with the west-flowing Netravati system.",
  Bannerghatta:"South of Bengaluru. Use its mapped boundary as an eastern reference when comparing the five national parks."
};
const button="chip py-2 aria-pressed:border-brand-400 aria-pressed:text-brand-300";
const riverByName=new Map(water.rivers.map(r=>[r.name,r]));
function fit(boxes:number[][]) {
  const x=Math.min(...boxes.map(b=>b[0])), y=Math.min(...boxes.map(b=>b[1]));
  const w=Math.max(12,Math.max(...boxes.map(b=>b[2]))-x), h=Math.max(12,Math.max(...boxes.map(b=>b[3]))-y);
  const pad=Math.max(5,Math.max(w,h)*0.09);
  return [x-pad,y-pad,w+2*pad,h+2*pad];
}
function chain(name:string) {
  const names=[name];
  while(riverByName.has(names[names.length-1])) names.push(riverByName.get(names[names.length-1])!.parent);
  return names;
}
export default function RiverAtlas() {
  const [system,setSystem]=useState("Kaveri"),[selected,setSelected]=useState("Kabini");
  const [districts,setDistricts]=useState(false),[parks,setParks]=useState(false),[whole,setWhole]=useState(false);
  const [focus,setFocus]=useState(false),[full,setFull]=useState(false);
  const [question,setQuestion]=useState<number|null>(null),[feedback,setFeedback]=useState("");
  const wantsFullscreen=useRef(false);
  const el=useRef<HTMLDivElement>(null);
  const rivers=water.rivers.filter(r=>r.system===system);
  const dams=water.dams.filter(d=>rivers.some(r=>r.name===d.river));
  const main=riverByName.get(system)!;
  const dam=dams.find(d=>d.name===selected);
  const park=water.parks.find(p=>p.name===selected);
  const river=riverByName.get(dam?.river??selected)??main;
  const families=rivers.filter(r=>r.parent===river.name);
  const questions=[
    ...rivers.filter(r=>r.name!==system).map(r=>({target:r.name,text:"Tap the "+r.name+" tributary.",why:r.name+" feeds the "+r.parent+"."})),
    ...dams.map(d=>({target:d.name,text:"Find "+d.name+" on the map.",why:d.name+" is on the "+d.river+"."})),
    ...rivers.filter(r=>r.end.length && riverByName.has(r.parent)).map(r=>({target:"join:"+r.name,text:"Tap the junction where "+r.name+" meets "+r.parent+".",why:r.name+" → "+r.parent+"."}))
  ];
  const quiz=question!==null;
  const q=questions[question??0];
  const bounds=whole?[-10,-350,535,720]:fit(focus&&!quiz?[river.box]:rivers.map(r=>r.box));
  const unit=Math.max(bounds[2],bounds[3])/130;
  function choose(name:string) {
    if(quiz){const twins=(key:string)=>rivers.find(r=>"join:"+r.name===key)?.end.join(",");
      const correct=name===q.target || (twins(name)!==undefined && twins(name)===twins(q.target));
      setFeedback(correct?"Correct. "+q.why:"Try again. "+(q.target.startsWith("join:")?"Look for a white junction dot.":dams.some(d=>d.name===q.target)?"Look for a gold dam bar.":"Follow a blue branch."));return;}
    if(name.startsWith("join:"))name=name.slice(5);
    setSelected(name);setFocus(false);
  }
  function changeSystem(name:string){setSystem(name);setSelected(name);setQuestion(null);setFeedback("");setWhole(false);setFocus(false);}
  function startQuiz(){setQuestion(0);setFeedback("");setFocus(false);setWhole(false);}
  useEffect(()=>{
    if(!full)return;
    const previous=document.body.style.overflow;document.body.style.overflow="hidden";
    const esc=(e:KeyboardEvent)=>{if(e.key==="Escape"){wantsFullscreen.current=false;setFull(false);}};
    const sync=()=>{if(!document.fullscreenElement){wantsFullscreen.current=false;setFull(false);}};
    window.addEventListener("keydown",esc);document.addEventListener("fullscreenchange",sync);
    return ()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",esc);document.removeEventListener("fullscreenchange",sync);};
  },[full]);
  async function fullscreen() {
    const element = el.current;
    if (!element) return;
    wantsFullscreen.current = !full;
    setFull(!full);
    if (full) {
      if (document.fullscreenElement === element) await document.exitFullscreen().catch(()=>{});
      return;
    }
    try {
      await element.requestFullscreen?.();
      // A quick second tap can arrive before the browser enters its top layer.
      if (!wantsFullscreen.current && document.fullscreenElement === element) {
        await document.exitFullscreen();
      }
    } catch { /* Keep the expanded viewport on browsers that disallow native fullscreen. */ }
  }
  return <div ref={el} className={full?"fixed inset-0 z-[9999] h-[100dvh] overflow-auto bg-ink-950 p-2":"card"}>
    <div className="flex flex-wrap items-center gap-2">
      <label>System <select className="rounded bg-ink-800 p-2" value={system} onChange={e=>changeSystem(e.target.value)}>{systems.map(s=><option key={s}>{s}</option>)}</select></label>
      <button className={button} aria-pressed={districts} onClick={()=>setDistricts(!districts)}>District lines</button>
      <button className={button} aria-pressed={parks} onClick={()=>{setParks(!parks);if(!parks){setWhole(true);setFocus(false);}else if(park)setSelected(system);}}>National parks</button>
      <button className={button} onClick={()=>{setWhole(!whole);setFocus(false);}}>{whole?"Fit river system":"Whole state"}</button>
      <button className={button} onClick={fullscreen}>{full?"Exit full screen":"Full screen"}</button>
    </div>
    <div className="mt-3 grid gap-3 lg:grid-cols-[1.7fr_1fr]">
      <div><svg className={"w-full rounded-xl bg-[#101e27] "+(full?"h-[55dvh] lg:h-[80dvh]":"h-[48dvh] min-h-[280px] lg:h-[62dvh]")} viewBox={bounds.join(" ")} aria-label={system+" river system map"}>
        <path d={water.outline} fill="#233841" stroke="#69828b" strokeWidth=".8" vectorEffect="non-scaling-stroke"/>
        {districts && districtMap.districts.map(d=><path key={d.name} d={d.d} fill="none" stroke="#9aaeb4" strokeOpacity=".32" strokeWidth=".6" vectorEffect="non-scaling-stroke"/>)}
        {parks && water.parks.map(p=><path key={p.name} d={p.path} fill="#488856" fillOpacity=".78" stroke="#96d998" strokeWidth="1" vectorEffect="non-scaling-stroke" onClick={()=>choose(p.name)}><title>{p.name} National Park</title></path>)}
        {dams.map(d=><path key={d.name} d={d.water} fill="#287d99" stroke="#4eacc0" strokeWidth=".65" vectorEffect="non-scaling-stroke" onClick={()=>choose(d.name)}/>)}
        {rivers.map(r=><g key={r.name} onClick={()=>choose(r.name)} className="cursor-pointer">
          <path d={r.path} fill="none" stroke={!quiz&&r.name===river.name?"#9beeff":r.name===system?"#55bcee":"#498bb0"} strokeWidth={r.name===system?3:2} vectorEffect="non-scaling-stroke"/>
          <path d={r.path} fill="none" stroke="transparent" strokeWidth="14" vectorEffect="non-scaling-stroke"/>
          {r.arrow.length>0 && <path d="M-1.4,-1.2 L1.2,0 -1.4,1.2" fill="none" stroke="#ddfaff" strokeWidth="1.6" vectorEffect="non-scaling-stroke" transform={`translate(${r.arrow[0]} ${r.arrow[1]}) rotate(${r.arrow[2]}) scale(${unit})`}/>}
        </g>)}
        {rivers.filter(r=>r.end.length && riverByName.has(r.parent)).map(r=><g key={r.name} onClick={()=>choose("join:"+r.name)} className="cursor-pointer"><circle cx={r.end[0]} cy={r.end[1]} r={unit*1.15} fill="white" stroke="#17364a" strokeWidth="1" vectorEffect="non-scaling-stroke"/><circle cx={r.end[0]} cy={r.end[1]} r={unit*2.25} fill="transparent"/></g>)}
        {dams.map(d=><g key={d.name} className="cursor-pointer" transform={`translate(${d.point.join(" ")}) scale(${unit})`} onClick={()=>choose(d.name)}><rect x="-1.8" y="-.72" width="3.6" height="1.44" fill="#ffc96d" stroke="#503714" strokeWidth=".7" vectorEffect="non-scaling-stroke"/><circle r="2.2" fill="transparent"/></g>)}
        {!quiz && <g pointerEvents="none" fontWeight="bold" fill="white" stroke="#162a34" strokeWidth={unit*.62} paintOrder="stroke" fontSize={unit*3.2}>
          <text x={(park?park.point[0]:dam?dam.point[0]:river.arrow[0])+unit*2} y={(park?park.point[1]:dam?dam.point[1]:river.arrow[1])-unit*2}>{selected}</text>
        </g>}
      </svg><p className="mt-2 text-xs text-slate-400">Blue line · river　 › downstream　 ● junction　 ▬ gold dam　 ▰ reservoir　 ▧ green park</p></div>
      <section className="min-w-0" aria-live="polite">
        {quiz?<><h2 className="section-title">Map recall · {question!+1}/{questions.length}</h2><p>{q.text}</p><p className="my-3 text-brand-300" role="status">{feedback}</p>
          {feedback.startsWith("Correct")&&<button className={button} onClick={()=>{setFeedback("");setQuestion(question!+1<questions.length?question!+1:null);}}>{question!+1===questions.length?"Finish practice":"Next question"}</button>}
          <button className={button} onClick={()=>setQuestion(null)}>Return to study</button></>:<>
          <h2 className="section-title">{selected}{park?" National Park":""}</h2>
          <p>{park?parkNotes[park.name]:dam?dam.name+" is on the "+dam.river+". "+(dam.water?"The blue area shows the mapped reservoir.":"The gold marker locates the dam."):(notes[river.name]??river.name+" flows into the "+river.parent+". Follow the arrow to its junction.")}</p>
          {!park && <><p className="mt-4 text-sm text-slate-400">Downstream sequence</p><div className="my-2 flex flex-wrap items-center gap-1">{chain(river.name).map((n,i)=><span key={n}>{i>0&&" → "}{riverByName.has(n)?<button className="text-brand-400 underline" onClick={()=>choose(n)}>{n}</button>:n}</span>)}</div>
          <button className={button} onClick={()=>{setWhole(false);setFocus(!focus);}}>{focus?"Fit system":"Zoom to "+river.name}</button></>}
          {families.length>0&&!park && <p className="mt-2 text-sm">Tributaries joining {river.name} directly: {families.map(r=><button key={r.name} className="mr-2 text-brand-400 underline" onClick={()=>choose(r.name)}>{r.name}</button>)}</p>}
          <label className="my-3 block">Explore <select className="block w-full rounded bg-ink-800 p-2" value={selected} onChange={e=>choose(e.target.value)}>
            <optgroup label="Rivers">{rivers.map(r=><option key={r.name}>{r.name}</option>)}</optgroup><optgroup label="Dams">{dams.map(d=><option key={d.name}>{d.name}</option>)}</optgroup>
            {parks&&<optgroup label="National parks">{water.parks.map(p=><option key={p.name}>{p.name}</option>)}</optgroup>}
          </select></label><button className={button} onClick={startQuiz}>Hide labels &amp; test me</button></>}
      </section>
    </div>
  </div>;
}
