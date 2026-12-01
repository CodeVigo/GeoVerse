import Link from "next/link";
import KarnatakaPorts from "./KarnatakaPorts";

export const metadata = {title:"Karnataka coastal districts and ports · GeoVerse"};
export default function PortsPage() {
  return <main className="mx-auto max-w-6xl px-3 py-6 text-slate-200">
    <Link className="text-brand-400" href="/karnataka">← Karnataka</Link>
    <h1 className="mt-3 text-3xl font-bold">Karnataka coast and ports</h1>
    <p className="my-3">Tap a coloured shoreline for its district, rivers and exam notes. Tap any of the 13 port names to locate it. The leader lines connect each name to its approximate coastal position.</p>
    <KarnatakaPorts/>
    <p className="my-4">The national register lists eight non-major ports in Uttara Kannada, four in Udupi and one in Dakshina Kannada. It marks Karwar and Old Mangalore for cargo in FY 2024–25. Notification alone does not establish cargo operations. New Mangalore at Panambur belongs to the separate major-port category.</p>
    <p className="text-sm text-slate-400">Sources: <a className="underline" href="https://shipmin.gov.in/sites/default/files/BPS%202024-25_compressed.pdf#page=55">Ministry port register, 31 March 2025</a> · <a className="underline" href="https://karnatakamaritime.in/wp-content/uploads/2020/07/Booklet-GMIS-2023-Karnataka-Maritime-Board-VF.pdf">Karnataka Maritime Board port profiles</a> · <a className="underline" href="https://www.itj.dgciskol.gov.in/public/gK5uXFKhp5K0ikWeJ6YNjwU9h3Bn6b9WwgwPr6uo.pdf">Keni and Pavinakurve site locations</a>.</p>
  </main>;
}
