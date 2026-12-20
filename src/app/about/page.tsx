import type { Metadata } from "next";
import { LAST_REVIEWED, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About and how we research",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <article className="prose max-w-2xl space-y-4 text-stone-800">
      <h1 className="text-3xl font-bold tracking-tight">About {SITE_NAME}</h1>
      <p>
        {SITE_NAME} is a free, independent guide for people shopping for a used car. We collect the
        problems that show up again and again on specific models and years, explain them in plain
        English, and tell you how to check for them before you hand over any money.
      </p>
      <h2 className="text-xl font-semibold">How we research</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Every issue links to at least one public source: NHTSA recall and investigation documents, automaker warranty extensions, class-action settlements, or reputable news coverage.</li>
        <li>Repair costs are rough independent-shop ranges. Your local price will differ.</li>
        <li>Recall data on the VIN check comes live from the NHTSA public database.</li>
        <li>We are not affiliated with any automaker, dealership or repair shop.</li>
      </ul>
      <h2 className="text-xl font-semibold">Important</h2>
      <p>
        This site is general information, not a guarantee about any specific car. Always get an
        independent pre-purchase inspection. Content last reviewed {LAST_REVIEWED}.
      </p>
    </article>
  );
}
