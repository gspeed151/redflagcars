import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { IssueCard } from "@/components/IssueCard";
import { ToolsBox } from "@/components/ToolsBox";
import { GUIDES } from "@/data/guides";
import { formatYears, getMake, getModelGuides, slugify, yearsList } from "@/lib/catalog";


export function generateStaticParams() {
  const seen = new Set<string>();
  return GUIDES.flatMap((g) => {
    const key = `${slugify(g.make)}/${slugify(g.model)}`;
    if (seen.has(key)) return [];
    seen.add(key);
    return [{ make: slugify(g.make), model: slugify(g.model) }];
  });
}

export async function generateMetadata(props: PageProps<"/cars/[make]/[model]">): Promise<Metadata> {
  const { make, model } = await props.params;
  const guides = getModelGuides(make, model);
  if (!guides.length) return {};
  const g = guides[0];
  const span = formatYears([guides[0].years[0], guides[guides.length - 1].years[1]]);
  return {
    title: `${g.make} ${g.model} problems by year (${span})`,
    description: `Known ${g.make} ${g.model} problems, which years are worst, how to check on a test drive, and rough repair costs.`,
    alternates: { canonical: `/cars/${make}/${model}` },
  };
}

export default async function ModelPage(props: PageProps<"/cars/[make]/[model]">) {
  const { make, model } = await props.params;
  const guides = getModelGuides(make, model);
  const m = getMake(make);
  if (!guides.length || !m) notFound();
  const { make: makeName, model: modelName } = guides[0];
  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/cars", label: "Car guides" },
          { href: `/cars/${make}`, label: makeName },
          { href: `/cars/${make}/${model}`, label: modelName },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        {makeName} {modelName} problems by year
      </h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div className="space-y-10">
          {guides.map((g) => (
            <section key={g.generation} aria-labelledby={`gen-${g.years[0]}`}>
              <h2 id={`gen-${g.years[0]}`} className="text-2xl font-semibold">
                {formatYears(g.years)} {modelName}{" "}
                <span className="text-base font-normal text-stone-500">{g.generation} · {g.bodyStyle}</span>
              </h2>
              <p className="mt-2 text-stone-700">{g.verdict}</p>
              <p className="mt-3 text-sm font-medium text-stone-900">Pick a year:</p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {yearsList(g.years).map((y) => (
                  <li key={y}>
                    <Link
                      href={`/cars/${make}/${model}/${y}`}
                      className="inline-block rounded-md border border-stone-300 bg-white px-3 py-1.5 text-sm hover:border-red-400 hover:text-red-700"
                    >
                      {y}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-4">
                {g.issues.map((i) => (
                  <IssueCard key={i.id} issue={i} />
                ))}
              </div>
            </section>
          ))}
          <AdSlot />
        </div>
        <div className="space-y-4">
          <ToolsBox />
        </div>
      </div>
    </>
  );
}
