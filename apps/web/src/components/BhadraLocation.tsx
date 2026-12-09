"use client";

import { useState } from "react";

// NTCA's reference point for the reserve: 13°34′ N, 75°38′ E.
const lat = (13 + 34 / 60).toFixed(5);
const lon = (75 + 38 / 60).toFixed(5);
const views = {
  "Reserve area": { bbox: "75.32,13.36,75.96,13.91", zoom: 11 },
  "Within Karnataka": { bbox: "73.5,11.30,78.8,18.65", zoom: 7 },
};

export function BhadraLocation() {
  const [view, setView] = useState<keyof typeof views>("Reserve area");
  const { bbox, zoom } = views[view];
  const params = new URLSearchParams({ bbox, layer: "mapnik", marker: lat + "," + lon });
  return (
    <section className="card mt-6" aria-labelledby="bhadra-location">
      <h2 className="section-title" id="bhadra-location">Where is Bhadra Tiger Reserve?</h2>
      <p className="mb-3">In the Western Ghats of Karnataka, across Chikkamagaluru and Shivamogga districts.</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {(Object.keys(views) as (keyof typeof views)[]).map(label => (
          <button key={label} className="chip py-2 aria-pressed:border-brand-400" aria-pressed={view === label} onClick={() => setView(label)}>{label}</button>
        ))}
      </div>
      <iframe title={"Bhadra Tiger Reserve location · " + view} src={"https://www.openstreetmap.org/export/embed.html?" + params} className="h-80 w-full rounded-xl border-0 md:h-96" />
      <p className="my-2 text-sm">The pin marks a reference point inside the reserve at 13°34′ N, 75°38′ E.</p>
      <div className="flex flex-wrap gap-4 text-sm text-brand-400 underline">
        <a href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=${zoom}/${lat}/${lon}`}>Open larger map</a>
        <a href="https://ntca.gov.in/assets/uploads/briefnote/bhadra.pdf">Reserve profile · NTCA</a>
      </div>
    </section>
  );
}
