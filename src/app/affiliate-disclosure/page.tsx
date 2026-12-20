import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function Disclosure() {
  return (
    <article className="max-w-2xl space-y-4 text-stone-800">
      <h1 className="text-3xl font-bold tracking-tight">Affiliate disclosure</h1>
      <p>
        {SITE_NAME} is free to use. To keep it that way, some links on this site are affiliate links.
        If you buy something after clicking one, we may earn a small commission at no extra cost to
        you. As an Amazon Associate we earn from qualifying purchases.
      </p>
      <p>
        Affiliate relationships never change what we say about a car. We don&apos;t accept payment to
        add, remove or soften any problem listed on this site.
      </p>
    </article>
  );
}
