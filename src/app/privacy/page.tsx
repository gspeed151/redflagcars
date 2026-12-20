import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <article className="max-w-2xl space-y-4 text-stone-800">
      <h1 className="text-3xl font-bold tracking-tight">Privacy policy</h1>
      <p>{SITE_NAME} has no accounts and asks for no personal information.</p>
      <p>
        <strong>VIN lookups.</strong> When you check a VIN we send it to the U.S. government&apos;s NHTSA
        database to decode it and fetch recalls. We don&apos;t save VINs.
      </p>
      <p>
        <strong>Advertising.</strong> We may show ads from Google. Google and its partners may use
        cookies to show ads based on your visits to this and other sites. You can opt out of
        personalized ads at{" "}
        <a className="underline" href="https://adssettings.google.com" target="_blank" rel="noopener">adssettings.google.com</a>.
      </p>
      <p>
        <strong>Analytics.</strong> We count page views, outbound partner clicks and VIN checks
        with our own cookie-free counter. It stores the page, the referring website and the device
        type (phone, tablet or computer), never your IP address or anything that identifies you. We
        also use Google Analytics, which sets cookies to measure visits; you can opt out with
        Google&apos;s{" "}
        <a className="underline" href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">opt-out add-on</a>.
      </p>
      <p>
        <strong>Affiliate links.</strong> Some outbound links may carry a tracking tag so the partner
        knows we sent you. See our affiliate disclosure.
      </p>
    </article>
  );
}
