import Link from "next/link";
import Atlas from "./Atlas";
import { practice } from "./lessons";

export const metadata = { title: "Coasts and ports of India · GeoVerse" };

export default function CoastPage() {
  return <main className="mx-auto max-w-6xl px-4 py-8 text-slate-200">
    <Link href="/india" className="text-brand-400">← India map</Link>
    <h1 className="mt-5 text-4xl font-bold text-white">Coasts and ports of India</h1>
    <p className="my-3 max-w-3xl">Trace the coastal plains from Gujarat to Bengal. Switch to ports to locate harbours, learn their older names and search the official state-wise register.</p>
    <Atlas />
    <section className="card mt-6"><h2 className="section-title">Exam revision</h2>
      <p>India’s revised coastline measures <b>11,098.81 km</b>, including the islands. The April 2025 revision replaced 7,516.6 km after higher-resolution surveys traced the high-water line. For an older paper, check the reference year.</p>
      <p className="my-3">Nine coastal states run from Gujarat to West Bengal. The coastal union territories are Puducherry, Dadra and Nagar Haveli and Daman and Diu, Lakshadweep, and Andaman and Nicobar Islands. Locate Lakshadweep in the Arabian Sea and the Andaman and Nicobar chain east of the mainland.</p>
      <p className="my-3">September 2026 update: Deendayal, Jawaharlal Nehru, Paradip and Mundra received the mega-port designation. Learn this list separately from the major-port list.</p>
      {practice.map(([q,a])=><details className="border-t border-white/10 py-3" key={q}><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-slate-300">{a}</p></details>)}
    </section>
    <section className="card mt-6"><h2 className="section-title">Sources and reference dates</h2>
      <ul className="list-disc space-y-2 pl-5 text-brand-400">
      {[
        ["CWPRS • Harbour locations and types","https://cwprs.gov.in/storage/pdf-uploads/Technical%20_Memorandum_Port_planning_CWPRS.pdf#page=151"],
        ["NCERT • Physical Features of India, The Coastal Plains","https://www.ncert.nic.in/textbook/pdf/iess102.pdf"],
        ["NCERT • India’s regional coastal plains","https://ciet.nic.in/moocspdf/Geography%2002/kegy_20203_e-text.pdf"],
        ["Shipping Ministry • Basic Port Statistics 2024–25, tables 1.1 and 1.2","https://shipmin.gov.in/sites/default/files/BPS%202024-25_compressed.pdf#page=55"],
        ["Parliament • Major ports and operational ports, 13 February 2026","https://www.pib.gov.in/PressReleasePage.aspx?PRID=2227670"],
        ["Earth Sciences Ministry • Revised coastline measurement","https://www.pib.gov.in/PressReleasePage.aspx?PRID=2198800"],
        ["Shipping Ministry • September 2026 mega-port notifications","https://www.shipmin.gov.in/sites/default/files/Monthly%20Summary%20for%20the%20month%20of%20September%202026.pdf"]
      ].map(([label,url])=><li key={url}><a className="underline" href={url}>{label}</a></li>)}</ul>
    </section>
  </main>;
}
