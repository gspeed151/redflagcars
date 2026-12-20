import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { formatYears, getMakes } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Used car known problems by make and model",
  description: "Pick a make and model to see its known problems, what to check and rough repair costs.",
  alternates: { canonical: "/cars" },
};

export default function CarsIndex() {
  const makes = getMakes();
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/cars", label: "Car guides" }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Used car guides by make and model</h1>
      <p className="mt-2 max-w-2xl text-stone-700">
        Every guide lists the known problems for that model, which years they hit, how to check for
        them on a test drive, and roughly what the fix costs.
      </p>
      <div className="mt-8 space-y-8">
        {makes.map((m) => (
          <section key={m.slug} aria-labelledby={`make-${m.slug}`}>
            <h2 id={`make-${m.slug}`} className="text-xl font-semibold">
              <Link href={`/cars/${m.slug}`} className="hover:underline">{m.name}</Link>
            </h2>
            <ul className="mt-2 grid gap-2 sm:grid-cols-3">
              {m.models.map((mo) => (
                <li key={mo.slug}>
                  <Link
                    href={`/cars/${m.slug}/${mo.slug}`}
                    className="block rounded-lg border border-stone-200 bg-white px-4 py-3 hover:border-red-300"
                  >
                    <span className="font-medium">{m.name} {mo.name}</span>
                    <span className="block text-sm text-stone-500">{formatYears(mo.years)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
