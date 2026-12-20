import type { Severity } from "@/data/types";

const STYLES: Record<Severity, { label: string; cls: string }> = {
  red: { label: "Red flag", cls: "bg-red-100 text-red-800 ring-red-300" },
  amber: { label: "Watch for", cls: "bg-amber-100 text-amber-900 ring-amber-300" },
  info: { label: "Good to know", cls: "bg-sky-100 text-sky-900 ring-sky-300" },
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  const s = STYLES[severity];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${s.cls}`}>
      {s.label}
    </span>
  );
}
