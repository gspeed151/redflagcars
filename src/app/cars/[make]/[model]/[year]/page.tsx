import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IssueCard } from "@/components/IssueCard";
import { JsonLd } from "@/components/JsonLd";
import { ToolsBox } from "@/components/ToolsBox";
import { WALK_AWAY } from "@/data/checklist";
import { formatYears, getAllYearParams, getYearView } from "@/lib/catalog";
import { LAST_REVIEWED, SITE_NAME, SITE_URL } from "@/lib/site";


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
  const prev = year > guide.years[0] ? year - 1 : null;
  const next = year < guide.years[1] ? year + 1 : null;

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
            <p className="font-semibold">
              {reds
                ? `${reds} red flag${reds > 1 ? "s" : ""} to check on a ${name}`
                : issues.length
                  ? `No red flags on file for the ${year}, but ${issues.length} thing${issues.length > 1 ? "s" : ""} to watch`
                  : `No known pattern problems on file for the ${year}`}
            </p>
            <p className="mt-1 text-stone-700">{guide.verdict}</p>
          </div>

          <h2 className="mt-8 text-2xl font-semibold">Known problems</h2>
          {issues.length ? (
            <div className="mt-4 space-y-4">
              {issues.map((i) => (
                <IssueCard key={i.id} issue={i} />
              ))}
            </div>
          ) : (
            <p className="mt-2 text-stone-700">
              We don&apos;t have a pattern problem on file for this year. Still run the full checklist and
              a VIN recall check.
            </p>
          )}

          <AdSlot />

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
        <div className="space-y-4">
          <ToolsBox />
        </div>
      </div>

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
