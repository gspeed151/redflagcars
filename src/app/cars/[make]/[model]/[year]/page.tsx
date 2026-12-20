import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IssueCard } from "@/components/IssueCard";
import { JsonLd } from "@/components/JsonLd";
import { EmailSignup } from "@/components/EmailSignup";
import { Sidebar } from "@/components/Sidebar";
import { WALK_AWAY } from "@/data/checklist";
import { formatYears, getAllYearParams, getYearView } from "@/lib/catalog";
import { RatingPill } from "@/components/RatingPill";
import { comparesFor, modelTitle, rate, RATING_LABEL } from "@/lib/insights";
import { LAST_REVIEWED, MONEY, SITE_NAME, SITE_URL } from "@/lib/site";


export function generateStaticParams() {
  return getAllYearParams();
}

async function load(props: PageProps<"/cars/[make]/[model]/[year]">) {
  const { make, model, year } = await props.params;
  const view = getYearView(make, model, Number(year));
  return { make, model, view };
}

export async function generateMetadata(props: PageProps<"/cars/[make]/[model]/[year]">): Promise<Metadata> {
  const { make, model, view } = await load(props);
  if (!view) return {};
  const name = `${view.year} ${view.guide.make} ${view.guide.model}`;
  const top = view.issues[0]?.title.toLowerCase();
  return {
    title: `${name} problems: what to check before you buy`,
    description: top
      ? `Known ${name} problems including ${top}. Symptoms, how to check on a test drive, and rough repair costs.`
      : `What to check before buying a used ${name}: inspection tips, recalls and rough repair costs.`,
    alternates: { canonical: `/cars/${make}/${model}/${view.year}` },
  };
}

export default async function YearPage(props: PageProps<"/cars/[make]/[model]/[year]">) {
  const { make, model, view } = await load(props);
  if (!view) notFound();
  const { guide, year, issues } = view;
  const name = `${year} ${guide.make} ${guide.model}`;
  const reds = issues.filter((i) => i.severity === "red").length;
  const ambers = issues.filter((i) => i.severity === "amber").length;
  const rating = rate(reds, ambers);
  const compares = comparesFor(make, model).slice(0, 6);
  const prev = year > guide.years[0] ? year - 1 : null;
  const next = year < guide.years[1] ? year + 1 : null;
  const faqs = [
    {
      q: `What are the most common problems with the ${name}?`,
      a: issues.length
        ? `The known pattern problems are: ${issues.map((i) => i.title.toLowerCase()).join("; ")}.`
        : `We don't have a pattern problem on file for the ${year}. Run a full inspection and a VIN recall check anyway.`,
    },
    { q: `Should I buy a used ${name}?`, a: `Our rating: ${RATING_LABEL[rating]}. ${guide.verdict}` },
    {
      q: `How do I check a ${name} for recalls?`,
      a: "Enter the VIN in our free recall check to see every recall issued for it, then confirm which are still open on that exact car at nhtsa.gov/recalls or with a franchised dealer. Recall repairs are free.",
    },
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/cars", label: "Car guides" },
          { href: `/cars/${make}`, label: guide.make },
          { href: `/cars/${make}/${model}`, label: guide.model },
          { href: `/cars/${make}/${model}/${year}`, label: String(year) },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">{name} problems: what to check before you buy</h1>
      <p className="mt-1 text-sm text-stone-500">
        {guide.generation} · {guide.bodyStyle} · sold {formatYears(guide.years)} · reviewed {LAST_REVIEWED}
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <div
            className={`rounded-xl p-5 ${reds ? "border border-red-200 bg-red-50" : "border border-emerald-200 bg-emerald-50"}`}
          >
            <p className="mb-2 flex flex-wrap items-center gap-2 text-sm font-medium">
              Should you buy one? <RatingPill rating={rating} />
            </p>
            <p className="font-semibold">
              {reds
                ? `${reds} red flag${reds > 1 ? "s" : ""} to check on a ${name}`
                : issues.length
                  ? `No red flags on file for the ${year}, but ${issues.length} thing${issues.length > 1 ? "s" : ""} to watch`
                  : `No known pattern problems on file for the ${year}`}
            </p>
            <p className="mt-1 text-stone-700">{guide.verdict}</p>
            <p className="mt-2 text-sm">
              <Link href={`/cars/${make}/${model}/best-years`} className="font-medium text-red-700 underline">
                See the best and worst {guide.model} years
              </Link>
            </p>
          </div>

          <h2 className="mt-8 text-2xl font-semibold">Known problems</h2>
          {issues.length ? (
            <div className="mt-4 space-y-4">
              {issues.map((i, idx) => (
                <div key={i.id}>
                  <IssueCard issue={i} />
                  {idx === 0 && <AdSlot slot={MONEY.adSlotInArticle} />}
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-stone-700">
              We don&apos;t have a pattern problem on file for this year. Still run the full checklist and
              a VIN recall check.
            </p>
          )}

          {issues.length < 1 && <AdSlot slot={MONEY.adSlotInArticle} />}

          <h2 className="mt-8 text-2xl font-semibold">Extra checks for this model</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-stone-700">
            {guide.extraChecks.map((c) => (
              <li key={c}>{c}</li>
            ))}
            <li>
              Run the full <Link href="/checklist" className="text-red-700 underline">used-car checklist</Link>{" "}
              and a <Link href="/vin-check" className="text-red-700 underline">free VIN recall check</Link>.
            </li>
          </ul>

          <h2 className="mt-8 text-2xl font-semibold">Walk away if you see</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-stone-700">
            {WALK_AWAY.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>

          <h2 className="mt-8 text-2xl font-semibold">Quick answers</h2>
          <dl className="mt-2 space-y-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-stone-900">{f.q}</dt>
                <dd className="mt-1 text-stone-700">{f.a}</dd>
              </div>
            ))}
          </dl>

          {compares.length > 0 && (
            <>
              <h2 className="mt-8 text-2xl font-semibold">Cross-shopping?</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {compares.map((c) => {
                  const other = c.a.makeSlug === make && c.a.modelSlug === model ? c.b : c.a;
                  return (
                    <li key={c.slug}>
                      <Link href={`/compare/${c.slug}`} className="inline-block rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm hover:border-red-400 hover:text-red-700">
                        {guide.model} vs {modelTitle(other)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}

          <EmailSignup context={`${guide.make} ${guide.model}`} />

          <nav aria-label="Other years" className="no-print mt-10 flex justify-between text-sm">
            {prev ? (
              <Link href={`/cars/${make}/${model}/${prev}`} className="text-red-700 hover:underline">
                ← {prev} {guide.model}
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/cars/${make}/${model}/${next}`} className="text-red-700 hover:underline">
                {next} {guide.model} →
              </Link>
            ) : <span />}
          </nav>
        </div>
        <Sidebar />
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${name} problems: what to check before you buy`,
          dateModified: LAST_REVIEWED,
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          about: {
            "@type": "Car",
            name,
            brand: guide.make,
            model: guide.model,
            vehicleModelDate: String(year),
          },
          mainEntityOfPage: `${SITE_URL}/cars/${make}/${model}/${year}`,
        }}
      />
    </>
  );
}
