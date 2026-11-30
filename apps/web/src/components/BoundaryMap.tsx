"use client";

import { useEffect, useState } from "react";
import { boundsOf, loadBoundaryFeatures, type BoundaryQuery, type GeoJson } from "@/lib/boundaries";
import { geomToPath } from "@/lib/polygonPath";

export function BoundaryMap({ entityType, name, iso3 }: BoundaryQuery) {
  const [map, setMap] = useState<{ viewBox: string; paths: { name: string; d: string }[] }>();
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setFailed(false);
    setMap(undefined);
    setSelected("");
    async function load() {
      const india = entityType === "COUNTRY" && name === "India";
      let features;
      if (india) {
        const res = await fetch("/geo/india-states.geojson");
        if (!res.ok) throw new Error("State boundaries unavailable");
        features = ((await res.json()) as GeoJson).features;
      } else {
        features = await loadBoundaryFeatures({ entityType, name, iso3 });
      }
      const named = features.filter(f => entityType !== "STATE" || f.properties.district);
      const shapes = named.length ? named : features;
      if (!shapes.length) throw new Error("No boundaries available");
      const [w, s, e, n] = boundsOf(shapes);
      const pad = Math.max(e - w, n - s) * 0.04;
      const paths = shapes.map(f => ({
        name: String(f.properties.ST_NM ?? f.properties.district ?? name),
        d: geomToPath(f.geometry),
      }));
      if (active) setMap({ viewBox: [w-pad, -n-pad, e-w+2*pad, n-s+2*pad].join(" "), paths });
    }
    load().catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [entityType, name, iso3, attempt]);

  return (
    <section className="rounded-2xl border border-white/10 bg-ink-950 p-4">
      <h2 className="font-semibold">{name} · 2D map</h2>
      {failed && <p>Boundary unavailable. <button className="text-brand-400" onClick={() => setAttempt(a => a + 1)}>Try again</button></p>}
      {!failed && !map && <p>Loading boundaries…</p>}
      {map && <>
        <svg viewBox={map.viewBox} aria-label={name + " boundaries"} className="h-80 w-full">
          {map.paths.map((p, i) => (
            <path key={i} d={p.d} fillRule="evenodd" fill={selected === p.name ? "#0d9488" : "#164e63"}
              stroke="#99f6e4" strokeWidth={1} vectorEffect="non-scaling-stroke"
              onClick={() => setSelected(p.name)} className="cursor-pointer">
              <title>{p.name}</title>
            </path>
          ))}
        </svg>
        <label>Selected region <select value={selected} onChange={e => setSelected(e.target.value)} className="bg-ink-900 p-1">
          <option value="">Select a region</option>
          {[...new Set(map.paths.map(p => p.name))].sort().map(n => <option key={n}>{n}</option>)}
        </select></label>
      </>}
    </section>
  );
}
