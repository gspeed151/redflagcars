import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CATEGORIES, issuesIn } from "@/lib/problems";

export const metadata: Metadata = {
  title: "Common used-car problems by type",
  description: "Browse known used-car problems by type: transmission, engine, electrical, steering and suspension, rust and body.",
  alternates: { canonical: "/problems" },
};

export default function ProblemsIndex() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/problems", label: "Problems" }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Common used-car problems by type</h1>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {CATEGORIES.map((c) => {
          const hits = issuesIn(c);
          const red = hits.filter((h) => h.issue.severity === "red").length;
          return (
            <li key={c.slug}>
              <Link href={`/problems/${c.slug}`} className="block rounded-xl border border-stone-200 bg-white p-5 hover:border-red-400">
                <span className="text-lg font-semibold">{c.name}</span>
                <span className="mt-1 block text-sm text-stone-600">
                  {hits.length} known problems, {red} red flags
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
