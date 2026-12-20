import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EmailSignup } from "@/components/EmailSignup";
import { Sidebar } from "@/components/Sidebar";
import { CHECKLIST, WALK_AWAY } from "@/data/checklist";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "Printable used car inspection checklist",
  description:
    "A free, printable used-car inspection checklist: paperwork, walk-around, cold start, fluids, scan tool, test drive, and walk-away red flags.",
  alternates: { canonical: "/checklist" },
};

export default function ChecklistPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/checklist", label: "Checklist" }]} />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Used car inspection checklist</h1>
        <PrintButton />
      </div>
      <p className="mt-2 max-w-2xl text-stone-700">
        Take this with you. It fits on two printed pages. Tick each box as you go, and don&apos;t skip
        the cold start: a lot of problems hide once the engine is warm.
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div className="space-y-6">
          {CHECKLIST.map((s) => (
            <section key={s.section} className="break-inside-avoid rounded-xl border border-stone-200 bg-white p-5">
              <h2 className="text-lg font-semibold">{s.section}</h2>
              <ul className="mt-2 space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-0.5 inline-block h-4 w-4 shrink-0 rounded border-2 border-stone-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section className="break-inside-avoid rounded-xl border border-red-200 bg-red-50 p-5">
            <h2 className="text-lg font-semibold text-red-900">Walk away if you see</h2>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              {WALK_AWAY.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </section>
          <EmailSignup />
        </div>
        <Sidebar />
      </div>
    </>
  );
}
