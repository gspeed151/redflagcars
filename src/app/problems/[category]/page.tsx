import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SeverityBadge } from "@/components/SeverityBadge";
import { Sidebar } from "@/components/Sidebar";
import { CATEGORIES, getCategory, issuesIn } from "@/lib/problems";
import { MONEY, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata(props: PageProps<"/problems/[category]">): Promise<Metadata> {
  const { category } = await props.params;
  const c = getCategory(category);
  if (!c) return {};
  return {
    title: `Used cars with known ${c.phrase}: years to avoid`,
    description: `Which used cars have known ${c.phrase}, which years are affected, the warning signs and rough repair costs.`,
    alternates: { canonical: `/problems/${c.slug}` },
  };
}

export default async function ProblemCategoryPage(props: PageProps<"/problems/[category]">) {
  const { category } = await props.params;
  const c = getCategory(category);
  if (!c) notFound();
  const hits = issuesIn(c);
  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/problems", label: "Problems" },
          { href: `/problems/${c.slug}`, label: c.name },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Used cars with known {c.phrase}</h1>
      <p className="mt-2 max-w-3xl text-stone-700">{c.intro}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <ol className="space-y-3">
            {hits.map((h, idx) => (
              <li key={h.issue.id} className="rounded-xl border border-stone-200 bg-white p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <SeverityBadge severity={h.issue.severity} />
                  <Link href={`/cars/${h.makeSlug}/${h.modelSlug}/${h.issue.years[0]}`} className="font-semibold text-red-700 underline">
                    {h.label}
                  </Link>
                </div>
                <p className="mt-1 font-medium">{h.issue.title}</p>
                <p className="mt-1 text-sm text-stone-700">{h.issue.summary}</p>
                <p className="mt-1 text-sm text-stone-600">Rough cost: {h.issue.cost}</p>
                {idx === 2 && <AdSlot slot={MONEY.adSlotInArticle} />}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-stone-600">
            Other problem types:{" "}
            {CATEGORIES.filter((o) => o.slug !== c.slug).map((o, i) => (
              <span key={o.slug}>
                {i > 0 && " · "}
                <Link href={`/problems/${o.slug}`} className="text-red-700 underline">{o.name}</Link>
              </span>
            ))}
          </p>
        </div>
        <Sidebar />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Used cars with known ${c.phrase}`,
          itemListElement: hits.slice(0, 30).map((h, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${h.label}: ${h.issue.title}`,
            url: `${SITE_URL}/cars/${h.makeSlug}/${h.modelSlug}/${h.issue.years[0]}`,
          })),
        }}
      />
    </>
  );
}
