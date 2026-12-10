import Link from "next/link";
import { water, systems } from "./atlasData";
import Explorer from "./Explorer";
import RiverAtlas from "./RiverAtlas";

export const metadata = {title:"Karnataka river atlas · GeoVerse"};
export default function RiversPage() {
  return <main className="mx-auto max-w-7xl px-3 py-6 text-slate-200">
    <Link className="text-brand-400" href="/karnataka">← Karnataka</Link>
    <h1 className="mt-3 text-3xl font-bold">Karnataka river atlas</h1>
    <p className="my-3">Search a Karnataka river to explore its tributaries, or drop a raindrop on the terrain to follow its downstream journey.</p>
    <Explorer/>
    <details className="mt-4"><summary className="cursor-pointer py-2 font-semibold">Study atlas · districts, parks and map quizzes</summary><RiverAtlas/></details>
    <details className="card mt-4 text-sm"><summary className="cursor-pointer font-semibold">Map sources and coverage</summary>
      <p className="my-2">The atlas shows {water.rivers.length} selected channels across {systems.length} river systems. River courses and receiving rivers come from the Central Water Commission network. Channels are simplified and clipped near Karnataka. Some confluences lie outside the map. A line can continue beyond the frame. Dots mark mapped river junctions; bars locate dams approximately. The Hemavathi and Tungabhadra bars mark the mapped reservoir outlet. Reservoir outlines represent mapped extents and do not show current water levels. An outline is available for ten of the eleven dams.</p>
      <div className="flex flex-wrap gap-3 text-brand-400 underline">{[
        ["Downstream routing · Global River Runner","https://ksonda.github.io/global-river-runner/"],
        ["Karnataka State Water Policy, 2022","https://faolex.fao.org/docs/pdf/IND214476.pdf"],
        ["CWC river network","https://nwdp.nwic.gov.in/dataset/river-line"],
        ["CWC reservoir outlines","https://nwdp.nwic.gov.in/dataset/reservoir"],
        ["CWC dam locations","https://nwdp.nwic.gov.in/dataset/dam"],
        ["National Register of Specified Dams","https://dharma.cwc.gov.in/dharma/public/uploads/front_upload_file/174860534186541140.pdf"],
        ["Protected area boundaries and sanctuary locations (2022 layer)","https://livingatlas.esri.in/server1/rest/services/Wildlife/IN_WildlifeProtectedAreas_2022/MapServer/0"],
        ["Mysuru district • Kabini and Kaveri","https://mysore.nic.in/en/tourist-place/kabini-or-kapila-river/"]
      ].map(([label,url])=><a key={url} href={url}>{label}</a>)}</div>
    </details>
  </main>;
}
