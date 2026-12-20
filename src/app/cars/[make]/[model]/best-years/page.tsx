import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { RatingPill } from "@/components/RatingPill";
import { Sidebar } from "@/components/Sidebar";
import { getModelGuides, getYearView } from "@/lib/catalog";
import { bestYears, comparesFor, modelTitle, scoreYears, worstYears } from "@/lib/insights";
import { getModels } from "@/lib/insights";
import { MONEY, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getModels().map((m) => ({ make: m.makeSlug, model: m.modelSlug }));
}

export async function generateMetadata(props: PageProps<"/cars/[make]/[model]/best-years">): Promise<Metadata> {
  const { make, model } = await props.params;
  const g = getModelGuides(make, model)[0];
  if (!g) return {};
  return {
    title: `Best and worst ${g.make} ${g.model} years to buy used`,
    description: `Which ${g.make} ${g.model} years to buy and which to avoid, ranked by known problems, with what to check on each.`,
    alternates: { canonical: `/cars/${make}/${model}/best-years` },
  };
}

export default async function BestYearsPage(props: PageProps<"/cars/[make]/[model]/best-years">) {
  const { make, model } = await props.params;
  const guides = getModelGuides(make, model);
  if (!guides.length) notFound();
  const name = modelTitle(guides[0]);
  const scores = scoreYears(make, model);
  const best = bestYears(scores);
  const worst = worstYears(scores);
  const compares = comparesFor(make, model).slice(0, 8);
  const topIssue = (y: number) => getYearView(make, model, y)?.issues[0]?.title;
  const faqs = [
    {
      q: `What is the best year ${name} to buy used?`,
      a: `On known problems alone, the cleanest years on file are ${best.map((b) => b.year).join(", ")}. Condition and service history still matter more than the year, so get an inspection.`,
    },
    {
      q: `Which ${name} years should I avoid?`,
      a: worst.length
        ? `The years with the most serious known problems are ${worst.map((w) => w.year).join(", ")}. Only buy one with paperwork showing the big problem was already fixed.`
        : `We don't have any year flagged for serious pattern problems. Inspect any car before you buy.`,
    },
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/cars", label: "Car guides" },
          { href: `/cars/${make}`, label: guides[0].make },
          { href: `/cars/${make}/${model}`, label: guides[0].model },
          { href: `/cars/${make}/${model}/best-years`, label: "Best years" },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Best and worst {name} years to buy used</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-5" aria-labelledby="best">
              <h2 id="best" className="text-lg font-semibold text-emerald-900">Best bets</h2>
              <ol className="mt-2 space-y-1">
                {best.map((b) => (
                  <li key={b.year}>
                    <Link href={`/cars/${make}/${model}/${b.year}`} className="font-medium underline">{b.year} {guides[0].model}</Link>
                    <span className="text-sm text-stone-600"> · {b.red} red, {b.amber} watch</span>
                  </li>
                ))}
              </ol>
            </section>
            <section className="rounded-xl border border-red-200 bg-red-50 p-5" aria-labelledby="worst">
              <h2 id="worst" className="text-lg font-semibold text-red-900">Riskiest years</h2>
              {worst.length ? (
                <ol className="mt-2 space-y-1">
                  {worst.map((w) => (
                    <li key={w.year}>
                      <Link href={`/cars/${make}/${model}/${w.year}`} className="font-medium underline">{w.year} {guides[0].model}</Link>
                      {topIssue(w.year) && <span className="text-sm text-stone-600"> · {topIssue(w.year)}</span>}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-2 text-sm">No year flagged for serious pattern problems.</p>
              )}
            </section>
          </div>

          <h2 className="mt-8 text-2xl font-semibold">Every year, rated</h2>
          <ul className="mt-3 divide-y divide-stone-100 rounded-xl border border-stone-200 bg-white">
            {scores.map((s) => (
              <li key={s.year} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                <Link href={`/cars/${make}/${model}/${s.year}`} className="font-medium text-red-700 underline">
                  {s.year} {guides[0].model}
                </Link>
                <RatingPill rating={s.rating} />
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-stone-600">
            Ratings count the known problems on file for each year. They aren&apos;t a guarantee: a well kept
            &ldquo;risky&rdquo; year can beat a neglected &ldquo;good&rdquo; one.
          </p>

          <AdSlot slot={MONEY.adSlotInArticle} />

          {compares.length > 0 && (
            <>
              <h2 className="mt-8 text-2xl font-semibold">Compare the {name} with</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {compares.map((c) => {
                  const other = c.a.makeSlug === make && c.a.modelSlug === model ? c.b : c.a;
                  return (
                    <li key={c.slug}>
                      <Link href={`/compare/${c.slug}`} className="inline-block rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm hover:border-red-400 hover:text-red-700">
                        vs {modelTitle(other)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}

          <h2 className="mt-8 text-2xl font-semibold">Quick answers</h2>
          <dl className="mt-2 space-y-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-1 text-stone-700">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Sidebar />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Best ${name} years`,
          itemListElement: best.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/cars/${make}/${model}/${b.year}`,
            name: `${b.year} ${name}`,
          })),
        }}
      />
    </>
  );
}
