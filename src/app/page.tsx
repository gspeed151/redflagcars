import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/data/guides";
import { formatYears, getMakes, slugify } from "@/lib/catalog";
import { getComparePairs, modelTitle } from "@/lib/insights";
import { CATEGORIES } from "@/lib/problems";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export default function Home() {
  const makes = getMakes();
  const popular = ["honda-cr-v-vs-toyota-rav4", "chevrolet-silverado-1500-vs-ford-f-150", "ford-f-150-vs-ram-1500", "honda-accord-vs-toyota-camry", "chevrolet-traverse-vs-honda-pilot", "nissan-rogue-vs-toyota-rav4"];
  const pairs = getComparePairs().filter((p) => popular.includes(p.slug));
  const redFlags = GUIDES.filter((g) => g.issues.some((i) => i.severity === "red")).slice(0, 6);
  return (
    <>
      <section className="rounded-2xl bg-stone-900 px-6 py-12 text-white sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-red-400">Free used-car buyer guides</p>
        <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
          Spot the red flags before you buy a used car.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-300">
          Known problems by year, make and model, what to check on the test drive, rough repair
          costs, and a free VIN recall lookup, all in plain English.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/cars" className="rounded-lg bg-red-600 px-5 py-3 font-semibold hover:bg-red-500">
            Find your car
          </Link>
          <Link href="/vin-check" className="rounded-lg bg-white/10 px-5 py-3 font-semibold ring-1 ring-white/30 hover:bg-white/20">
            Check a VIN for recalls
          </Link>
          <Link href="/checklist" className="rounded-lg bg-white/10 px-5 py-3 font-semibold ring-1 ring-white/30 hover:bg-white/20">
            Printable checklist
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">Browse by make</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {makes.map((m) => (
            <div key={m.slug} className="rounded-xl border border-stone-200 bg-white p-5">
              <h3 className="text-lg font-semibold">
                <Link href={`/cars/${m.slug}`} className="hover:underline">{m.name}</Link>
              </h3>
              <ul className="mt-2 space-y-1 text-sm">
                {m.models.map((mo) => (
                  <li key={mo.slug}>
                    <Link href={`/cars/${m.slug}/${mo.slug}`} className="text-red-700 underline decoration-red-300 hover:decoration-red-700">
                      {mo.name}
                    </Link>{" "}
                    <span className="text-stone-500">{formatYears(mo.years)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <AdSlot />

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Popular head-to-heads</h2>
          <ul className="mt-3 space-y-2">
            {pairs.map((p) => (
              <li key={p.slug}>
                <Link href={`/compare/${p.slug}`} className="text-red-700 underline">
                  {modelTitle(p.a)} vs {modelTitle(p.b)}
                </Link>
              </li>
            ))}
            <li><Link href="/compare" className="font-medium underline">All comparisons →</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Problems by type</h2>
          <ul className="mt-3 space-y-2">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/problems/${c.slug}`} className="text-red-700 underline">Cars with {c.phrase}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">Biggest red flags right now</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {redFlags.map((g) => {
            const issue = g.issues.find((i) => i.severity === "red")!;
            return (
              <li key={`${g.make}-${g.model}-${g.years[0]}`} className="rounded-xl border border-red-200 bg-red-50 p-4">
                <Link
                  href={`/cars/${slugify(g.make)}/${slugify(g.model)}/${issue.years[0]}`}
                  className="font-semibold text-stone-950 hover:underline"
                >
                  {formatYears(issue.years)} {g.make} {g.model}
                </Link>
                <p className="text-sm text-stone-700">{issue.title}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
        }}
      />
    </>
  );
}
