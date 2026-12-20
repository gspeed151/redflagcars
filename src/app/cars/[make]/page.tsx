import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { formatYears, getMake, getMakes, getModelGuides } from "@/lib/catalog";


export function generateStaticParams() {
  return getMakes().map((m) => ({ make: m.slug }));
}

export async function generateMetadata(props: PageProps<"/cars/[make]">): Promise<Metadata> {
  const { make } = await props.params;
  const m = getMake(make);
  if (!m) return {};
  return {
    title: `Used ${m.name} problems by model and year`,
    description: `Known problems on used ${m.name} models (${m.models.map((x) => x.name).join(", ")}), what to check, and rough repair costs.`,
    alternates: { canonical: `/cars/${m.slug}` },
  };
}

export default async function MakePage(props: PageProps<"/cars/[make]">) {
  const { make } = await props.params;
  const m = getMake(make);
  if (!m) notFound();
  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/cars", label: "Car guides" },
          { href: `/cars/${m.slug}`, label: m.name },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Used {m.name} problems by model</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {m.models.map((mo) => {
          const guides = getModelGuides(m.slug, mo.slug);
          const reds = guides.flatMap((g) => g.issues).filter((i) => i.severity === "red").length;
          return (
            <Link
              key={mo.slug}
              href={`/cars/${m.slug}/${mo.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-5 hover:border-red-300"
            >
              <h2 className="text-lg font-semibold">{m.name} {mo.name}</h2>
              <p className="text-sm text-stone-500">{formatYears(mo.years)}</p>
              <p className="mt-2 text-sm text-stone-700">
                {reds > 0 ? `${reds} red-flag issue${reds > 1 ? "s" : ""} on file` : "No red-flag issues on file"}
              </p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
