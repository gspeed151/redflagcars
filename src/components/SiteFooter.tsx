import Link from "next/link";
import { LAST_REVIEWED, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="no-print mt-16 border-t border-stone-200 bg-white">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 text-sm text-stone-600 sm:grid-cols-2">
        <div>
          <p className="font-semibold text-stone-900">{SITE_NAME}</p>
          <p className="mt-1">
            Free, independent guides for used-car shoppers. Not affiliated with any automaker or
            dealership. Repair costs are rough estimates. Always get an independent inspection.
          </p>
          <p className="mt-2">Content last reviewed {LAST_REVIEWED}.</p>
        </div>
        <ul className="flex flex-wrap content-start gap-x-4 gap-y-2 sm:justify-end">
          <li><Link className="hover:text-stone-900 hover:underline" href="/problems">Problems by type</Link></li>
          <li><Link className="hover:text-stone-900 hover:underline" href="/compare">Compare cars</Link></li>
          <li><Link className="hover:text-stone-900 hover:underline" href="/about">About and methods</Link></li>
          <li><Link className="hover:text-stone-900 hover:underline" href="/affiliate-disclosure">Affiliate disclosure</Link></li>
          <li><Link className="hover:text-stone-900 hover:underline" href="/privacy">Privacy</Link></li>
        </ul>
      </div>
    </footer>
  );
}
