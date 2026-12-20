import Link from "next/link";
import { MONEY, NMVTIS_URL, amazonSearchUrl } from "@/lib/site";

/** The "helpful tools" box. Links become affiliate links once ids are set. */
export function ToolsBox() {
  const historyUrl = MONEY.historyReportUrl || NMVTIS_URL;
  const tagged = Boolean(MONEY.amazonTag || MONEY.historyReportUrl || MONEY.inspectionUrl);
  return (
    <aside className="no-print rounded-xl border border-stone-200 bg-stone-100 p-5">
      <h2 className="font-semibold text-stone-950">Tools that make this check easier</h2>
      <ul className="mt-3 space-y-2 text-sm text-stone-700">
        <li>
          <a className="font-medium text-red-700 underline" href={historyUrl} data-track="history-report" rel="sponsored noopener" target="_blank">
            Vehicle history report
          </a>{" "}
          shows title brands, accidents and odometer readings.
        </li>
        <li>
          <a
            className="font-medium text-red-700 underline"
            href={amazonSearchUrl("OBD2 scanner bluetooth")}
            data-track="amazon-obd2"
            rel="sponsored noopener"
            target="_blank"
          >
            A $25–$60 OBD2 scanner
          </a>{" "}
          reads trouble codes and shows if codes were just cleared.
        </li>
        {MONEY.inspectionUrl && (
          <li>
            <a className="font-medium text-red-700 underline" href={MONEY.inspectionUrl} data-track="inspection" rel="sponsored noopener" target="_blank">
              Book a mobile pre-purchase inspection
            </a>{" "}
            and have a mechanic check the car where it sits.
          </li>
        )}
        <li>
          <Link className="font-medium text-red-700 underline" href="/vin-check">
            Free VIN recall check
          </Link>{" "}
          pulls safety recalls from the government database.
        </li>
      </ul>
      {tagged && (
        <p className="mt-3 text-xs text-stone-500">
          We may earn a small commission from some links, at no cost to you.{" "}
          <Link href="/affiliate-disclosure" className="underline">Details</Link>.
        </p>
      )}
    </aside>
  );
}
