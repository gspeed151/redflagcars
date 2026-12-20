import { getAllYearParams, getYearView } from "@/lib/catalog";
import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "Known problems and what to check before you buy";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllYearParams();
}

export default async function Image({ params }: { params: Promise<{ make: string; model: string; year: string }> }) {
  const { make, model, year } = await params;
  const v = getYearView(make, model, Number(year));
  if (!v) return ogCard("Used car red flags", "Known problems by year, make and model");
  const reds = v.issues.filter((i) => i.severity === "red").length;
  const badge = reds ? `${reds} red flag${reds > 1 ? "s" : ""}` : v.issues.length ? "Watch list" : "No pattern problems on file";
  return ogCard(`${v.year} ${v.guide.make} ${v.guide.model} problems`, "What to check before you buy", badge);
}
