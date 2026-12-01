"use client";

import { useState } from "react";
import geometry from "./map.json";
import directory from "./non-major.json";
import { coasts, majorPorts, studyPorts } from "./lessons";

const paths: Record<string,string> = geometry.coasts;
const pins = [
  ...majorPorts.map(p => ({...p, category:p.project ? "Notified project" : "Operational major"})),
  ...studyPorts.map(p => ({...p, alias:"", category:"Non-major study port"}))
];
const categories = ["Operational major","Notified project","Non-major study port"];
const entries = Object.entries(directory).sort(([a],[b])=>a.localeCompare(b));
const buttonClass = "rounded-xl border border-white/20 px-3 py-2 text-sm aria-pressed:border-brand-400 aria-pressed:bg-brand-400/10";
const mapRegionNames: Record<string,string> = {"Andaman and Nicobar Islands":"Andaman & Nicobar"};
const pinColors = ["#34d399","#fbbf24","#60a5fa"];

export default function Atlas() {
  const [layer,setLayer] = useState("Coastal divisions");
  const [region,setRegion] = useState(coasts[2]);
  const [pin,setPin] = useState(pins[4]);
  const [category,setCategory] = useState("Operational major");
  const [state,setState] = useState("");
  const [search,setSearch] = useState("");
  const coastal = layer === "Coastal divisions";
  const visiblePins = pins.filter(p=>p.category===category);
  const query = search.trim().toLocaleLowerCase();
  const matches = entries.filter(([s])=>!state || s===state).map(([s,names])=>({
    state:s,names:names.filter(n=>n.name.toLocaleLowerCase().includes(query) || s.toLocaleLowerCase().includes(query))
  })).filter(group=>group.names.length);
  return <div>
    <div className="my-4 flex gap-2">{["Coastal divisions","Ports"].map(l=><button key={l} className={buttonClass} aria-pressed={layer===l} onClick={()=>setLayer(l)}>{l}</button>)}</div>
    <div className="grid gap-4 md:grid-cols-[1.1fr_1fr]">
      <div className="overflow-hidden rounded-2xl bg-[#102739]">
        <svg className="mx-auto max-h-[580px] w-full" viewBox="0 0 540 525" aria-label={coastal?"India coastal divisions map":"India port locations map"}>
          {geometry.states.map(s=><path key={s.name} d={s.d} fill={!coastal && state && s.name===(mapRegionNames[state]??state) ? "#476a83" : "#29465a"} stroke="#6a8394" strokeWidth=".6"/>)}
          <g fill="#a3c3cf" fontSize="12" fontStyle="italic"><text x="42" y="353">Arabian Sea</text><text x="322" y="350">Bay of Bengal</text><text x="189" y="508">Indian Ocean</text></g>
          {coastal ? coasts.map(c=> <g key={c.name} onClick={()=>setRegion(c)} className="cursor-pointer">
            <title>{c.name}</title>{c.parts.map(part=><g key={part}><path d={paths[part]} fill="none" stroke={c.color} strokeWidth={c===region?5:3} /><path d={paths[part]} fill="none" stroke="transparent" strokeWidth="11"/></g>)}
          </g>) : visiblePins.map(p=>{
            const x=(p.lng-66)*16, y=(38-p.lat)*16;
            return <g key={p.name} onClick={()=>setPin(p)} className="cursor-pointer"><title>{p.name}</title><circle cx={x} cy={y} r="8" fill="transparent"/>
              <circle cx={x} cy={y} r={pin===p?5:3.5} fill={pinColors[categories.indexOf(p.category)]} stroke="white" strokeWidth={pin===p?2:0.7}/></g>;
          })}
        </svg>
      </div>
      <section className="card">
        {coastal ? <>
          <h2 className="section-title">Trace a coastal division</h2>
          <div className="flex flex-wrap gap-2">{coasts.map(c=><button key={c.name} className={buttonClass} aria-pressed={region===c} onClick={()=>setRegion(c)}><span style={{color:c.color}}>● </span>{c.name}</button>)}</div>
          <article aria-live="polite" className="my-5"><h3 className="text-xl font-bold text-white">{region.name}</h3><p className="my-2 text-brand-400">{region.location}</p><p>{region.feature}</p><p className="mt-3">{region.recall}</p></article>
          <p className="text-sm text-slate-400">Coloured lines show approximate learning regions. NCERT groups the eastern plain into two broad divisions. Regional names such as Utkal and Coromandel have overlapping historical limits. Gujarat, Bengal and the far south are shown for geographic context.</p>
        </> : <>
          <h2 className="section-title">Locate a port</h2>
          <div className="flex flex-wrap gap-2">{categories.map(c=><button className={buttonClass} key={c} aria-pressed={c===category} onClick={()=>{setCategory(c);setPin(pins.find(p=>p.category===c)!);}}>{c}</button>)}</div>
          <label className="mt-4 block">Map location<select className="my-2 block w-full rounded-lg bg-ink-800 p-2" value={pin.name} onChange={e=>setPin(visiblePins.find(p=>p.name===e.target.value)!)}>{visiblePins.map(p=><option key={p.name}>{p.name}</option>)}</select></label>
          <article aria-live="polite"><h3 className="mt-4 text-xl font-bold text-white">{pin.name}</h3><p className="my-2 text-brand-400">{pin.state}{pin.alias && ' · '+pin.alias}</p><p>{pin.fact}</p></article>
          <p className="mt-5 text-sm text-slate-400">Map pins mark approximate locations for all 12 operational major ports, two notified projects and 11 selected non-major ports. Use the directory below for every non-major entry.</p>
        </>}
      </section>
    </div>
    {!coastal && <section className="card mt-5"><h2 className="section-title">Non-major port directory</h2>
      <a href="/karnataka/ports" className="my-2 block font-semibold text-brand-400">Open the Karnataka-only map with all 13 non-major ports →</a>
      <p>All 217 numbered entries in the Ministry’s register dated 31 March 2025. A listing records notified port limits. Some entries serve ferries, fishing or projects. Cargo activity varies by year. Kakinada anchorage and deepwater facilities share one serial number. The cargo label identifies entries starred by the Ministry for FY 2024–25.</p>
      <div className="my-4 grid gap-3 sm:grid-cols-2"><label>State or union territory<select className="block w-full rounded-lg bg-ink-800 p-2" value={state} onChange={e=>setState(e.target.value)}><option value="">All states and UTs</option>{entries.map(([s])=><option key={s}>{s}</option>)}</select></label>
      <label>Search ports<input className="block w-full rounded-lg bg-ink-800 p-2" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Try Malpe or Karaikal"/></label></div>
      <p aria-live="polite">{matches.reduce((n,g)=>n+g.names.length,0)} matching entries</p>
      {matches.map(g=><details key={g.state} open={Boolean(state||query)||undefined} className="border-b border-white/10 py-3"><summary className="cursor-pointer font-semibold">{g.state} ({g.names.length})</summary><ul className="mt-2 grid list-inside list-disc gap-1 sm:grid-cols-2">{g.names.map(n=><li key={n.serial}>{n.name}{n.cargo && <span className="ml-1 text-xs text-brand-400"> · FY25 cargo</span>}</li>)}</ul></details>)}
    </section>}
  </div>;
}
