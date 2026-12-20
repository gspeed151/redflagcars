import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const NAV = [
  { href: "/cars", label: "Car guides" },
  { href: "/compare", label: "Compare" },
  { href: "/vin-check", label: "VIN recall check" },
  { href: "/checklist", label: "Checklist" },
];

export function SiteHeader() {
  return (
    <header className="no-print border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span aria-hidden className="inline-block h-5 w-3 -skew-x-12 rounded-sm bg-red-600" />
          {SITE_NAME}
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-1 text-sm font-medium">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="rounded-md px-3 py-2 text-stone-700 hover:bg-stone-100 hover:text-stone-950"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
