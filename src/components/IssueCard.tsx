import type { Issue } from "@/data/types";
import { formatYears } from "@/lib/catalog";
import { SeverityBadge } from "./SeverityBadge";

export function IssueCard({ issue }: { issue: Issue }) {
  return (
    <article className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <SeverityBadge severity={issue.severity} />
        <span className="text-xs text-stone-500">
          Model years {formatYears(issue.years)}
          {issue.appliesTo ? ` · ${issue.appliesTo}` : ""}
        </span>
      </div>
      <h3 className="mt-2 text-lg font-semibold text-stone-950">{issue.title}</h3>
      <p className="mt-2 text-stone-700">{issue.summary}</p>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-stone-900">Symptoms</dt>
          <dd className="text-stone-700">{issue.symptoms}</dd>
        </div>
        <div>
          <dt className="font-semibold text-stone-900">How to check</dt>
          <dd className="text-stone-700">{issue.howToCheck}</dd>
        </div>
        <div>
          <dt className="font-semibold text-stone-900">Typical repair cost (estimate)</dt>
          <dd className="text-stone-700">{issue.cost}</dd>
        </div>
        {issue.coverage && (
          <div>
            <dt className="font-semibold text-stone-900">Warranty, settlement or recall</dt>
            <dd className="text-stone-700">{issue.coverage}</dd>
          </div>
        )}
      </dl>
      <p className="mt-4 text-xs text-stone-500">
        Sources:{" "}
        {issue.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && " · "}
            <a href={s.url} className="underline hover:text-stone-800" rel="noopener" target="_blank">
              {s.title}
            </a>
          </span>
        ))}
      </p>
    </article>
  );
}
