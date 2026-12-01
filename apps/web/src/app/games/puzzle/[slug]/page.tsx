import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPuzzle } from "@/components/MapPuzzle";
import { PUZZLES, getPuzzle } from "@/lib/puzzles";

export function generateStaticParams() {
  return PUZZLES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const def = getPuzzle(slug);
  return { title: def ? `${def.title} Puzzle · GeoVerse` : "Map Puzzle · GeoVerse" };
}

export default async function PuzzlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const def = getPuzzle(slug);
  if (!def) notFound();

  return (
    <>
    {slug === "india-states" && <Link className="mx-auto block max-w-6xl px-4 pt-4 text-brand-400" href="/india/coasts">Study India’s coastal divisions and ports →</Link>}
    {slug === "karnataka-districts" && <Link className="mx-auto block max-w-6xl px-4 pt-4 text-brand-400" href="/karnataka/ports">Explore Karnataka’s coast and 13 ports →</Link>}
    {slug === "karnataka-districts" && <Link className="mx-auto block max-w-6xl px-4 pt-3 text-brand-400" href="/karnataka/rivers">Practise Karnataka rivers and dams →</Link>}
    <MapPuzzle
      title={def.title}
      noun={def.noun}
      src={def.src}
      nameKeys={def.nameKeys}
      filterKey={def.filterKey}
      filterValue={def.filterValue}
      exclude={def.exclude}
      facts={def.facts}
      progressId={def.slug}
    />
    </>
  );
}
