import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getComparePairs, modelTitle } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Compare used cars head to head",
  description: "Side-by-side used-car reliability comparisons: known problems, best years and worst years for rival models.",
  alternates: { canonical: "/compare" },
};

export default function CompareIndex() {
  const pairs = getComparePairs();
  const bySegment = new Map<string, typeof pairs>();
  for (const p of pairs) bySegment.set(p.a.segment, [...(bySegment.get(p.a.segment) ?? []), p]);
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/compare", label: "Compare" }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Compare used cars head to head</h1>
      <p className="mt-2 text-stone-700">Rivals side by side: which years to buy, which to skip, and which model has more red flags on file.</p>
      {[...bySegment.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([seg, list]) => (
        <section key={seg} className="mt-8" aria-labelledby={`seg-${seg}`}>
          <h2 id={`seg-${seg}`} className="text-xl font-semibold">{seg}</h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {list.map((p) => (
              <li key={p.slug}>
                <Link href={`/compare/${p.slug}`} className="block rounded-md border border-stone-200 bg-white px-3 py-2 text-sm hover:border-red-400 hover:text-red-700">
                  {modelTitle(p.a)} vs {modelTitle(p.b)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
