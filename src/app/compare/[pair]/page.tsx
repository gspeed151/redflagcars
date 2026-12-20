import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { RatingPill } from "@/components/RatingPill";
import { Sidebar } from "@/components/Sidebar";
import { formatYears, getModelGuides } from "@/lib/catalog";
import { bestYears, getComparePair, getComparePairs, modelTitle, scoreYears, worstYears, type ModelRef } from "@/lib/insights";
import { MONEY } from "@/lib/site";

export function generateStaticParams() {
  return getComparePairs().map((p) => ({ pair: p.slug }));
}

export async function generateMetadata(props: PageProps<"/compare/[pair]">): Promise<Metadata> {
  const { pair } = await props.params;
  const p = getComparePair(pair);
  if (!p) return {};
  const t = `${modelTitle(p.a)} vs ${modelTitle(p.b)}: which is more reliable used?`;
  return {
    title: t,
    description: `${modelTitle(p.a)} or ${modelTitle(p.b)}? Known problems, best and worst years, and repair risks side by side for used-car shoppers.`,
    alternates: { canonical: `/compare/${pair}` },
  };
}

function summarize(m: ModelRef) {
  const scores = scoreYears(m.makeSlug, m.modelSlug);
  const gens = getModelGuides(m.makeSlug, m.modelSlug);
  const red = scores.filter((s) => s.red > 0).length;
  const clean = scores.filter((s) => s.rating === "good" || s.rating === "inspect").length;
  return {
    m,
    scores,
    gens,
    redYearShare: scores.length ? red / scores.length : 0,
    clean,
    best: bestYears(scores),
    worst: worstYears(scores),
    latest: gens[gens.length - 1],
  };
}

export default async function ComparePage(props: PageProps<"/compare/[pair]">) {
  const { pair } = await props.params;
  const p = getComparePair(pair);
  if (!p) notFound();
  const A = summarize(p.a);
  const B = summarize(p.b);
  const diff = A.redYearShare - B.redYearShare;
  const winner = Math.abs(diff) < 0.1 ? null : diff < 0 ? A : B;
  const verdict = winner
    ? `On our records, the ${modelTitle(winner.m)} has fewer years with red-flag problems (${Math.round(winner.redYearShare * 100)}% of years vs ${Math.round((winner === A ? B : A).redYearShare * 100)}%). That makes it the safer pick on average, but the exact year and the car's history matter more than the badge.`
    : `These two are close on our records: both have a similar share of years with red-flag problems. Pick by year and condition, and use the year lists below to dodge the known trouble spots.`;

  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/compare", label: "Compare" },
          { href: `/compare/${pair}`, label: `${p.a.model} vs ${p.b.model}` },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        {modelTitle(p.a)} vs {modelTitle(p.b)}: which is more reliable used?
      </h1>
      <p className="mt-1 text-sm text-stone-500">{p.a.segment} · used-car reliability comparison</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <h2 className="text-lg font-semibold">Short answer</h2>
            <p className="mt-1 text-stone-700">{verdict}</p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[A, B].map((s) => (
              <section key={s.m.slug} className="rounded-xl border border-stone-200 bg-white p-5" aria-label={modelTitle(s.m)}>
                <h2 className="text-xl font-semibold">
                  <Link href={`/cars/${s.m.makeSlug}/${s.m.modelSlug}`} className="hover:underline">{modelTitle(s.m)}</Link>
                </h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div><dt className="inline font-medium">Years covered: </dt><dd className="inline">{formatYears(s.m.years)}</dd></div>
                  <div><dt className="inline font-medium">Years with a red flag: </dt><dd className="inline">{Math.round(s.redYearShare * 100)}%</dd></div>
                  <div>
                    <dt className="font-medium">Best bets</dt>
                    <dd>{s.best.map((b) => (
                      <Link key={b.year} href={`/cars/${s.m.makeSlug}/${s.m.modelSlug}/${b.year}`} className="mr-2 text-red-700 underline">{b.year}</Link>
                    ))}</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Riskiest years</dt>
                    <dd>{s.worst.length ? s.worst.map((w) => (
                      <Link key={w.year} href={`/cars/${s.m.makeSlug}/${s.m.modelSlug}/${w.year}`} className="mr-2 text-red-700 underline">{w.year}</Link>
                    )) : "None flagged"}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-sm text-stone-700">{s.latest.verdict}</p>
                <Link href={`/cars/${s.m.makeSlug}/${s.m.modelSlug}/best-years`} className="mt-3 inline-block text-sm font-medium text-red-700 underline">
                  All {s.m.model} years rated →
                </Link>
              </section>
            ))}
          </div>

          <AdSlot slot={MONEY.adSlotInArticle} />

          <h2 className="mt-8 text-2xl font-semibold">Year by year</h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table className="w-full min-w-[420px] text-sm">
              <thead>
                <tr className="text-left text-stone-500">
                  <th className="px-4 py-2 font-medium">Year</th>
                  <th className="px-4 py-2 font-medium">{p.a.model}</th>
                  <th className="px-4 py-2 font-medium">{p.b.model}</th>
                </tr>
              </thead>
              <tbody>
                {[...new Set([...A.scores, ...B.scores].map((s) => s.year))]
                  .sort((x, y) => y - x)
                  .map((y) => {
                    const a = A.scores.find((s) => s.year === y);
                    const b = B.scores.find((s) => s.year === y);
                    return (
                      <tr key={y} className="border-t border-stone-100">
                        <td className="px-4 py-2 font-medium">{y}</td>
                        <td className="px-4 py-2">{a ? <Link href={`/cars/${p.a.makeSlug}/${p.a.modelSlug}/${y}`}><RatingPill rating={a.rating} /></Link> : <span className="text-stone-400">not covered</span>}</td>
                        <td className="px-4 py-2">{b ? <Link href={`/cars/${p.b.makeSlug}/${p.b.modelSlug}/${y}`}><RatingPill rating={b.rating} /></Link> : <span className="text-stone-400">not covered</span>}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-stone-600">
            Whichever you pick, run a <Link href="/vin-check" className="text-red-700 underline">free VIN recall check</Link> and
            our <Link href="/checklist" className="text-red-700 underline">used-car checklist</Link> before you buy.
          </p>
        </div>
        <Sidebar />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: `Is the ${modelTitle(p.a)} or ${modelTitle(p.b)} more reliable used?`,
              acceptedAnswer: { "@type": "Answer", text: verdict },
            },
          ],
        }}
      />
    </>
  );
}
