import { GUIDES } from "@/data/guides";
import type { Guide } from "@/data/types";
import { getMakes, getModelGuides, getYearView, slugify, yearsList } from "@/lib/catalog";

export type BuyRating = "good" | "inspect" | "proof" | "avoid";

export const RATING_LABEL: Record<BuyRating, string> = {
  good: "Good bet",
  inspect: "Buy after an inspection",
  proof: "Only with proof of repair",
  avoid: "Riskiest years",
};

export const RATING_STYLE: Record<BuyRating, string> = {
  good: "border-emerald-200 bg-emerald-50 text-emerald-900",
  inspect: "border-amber-200 bg-amber-50 text-amber-900",
  proof: "border-orange-200 bg-orange-50 text-orange-900",
  avoid: "border-red-200 bg-red-50 text-red-900",
};

export interface YearScore {
  year: number;
  red: number;
  amber: number;
  /** Higher is worse. */
  score: number;
  rating: BuyRating;
}

export function rate(red: number, amber: number): BuyRating {
  if (red >= 2) return "avoid";
  if (red === 1) return "proof";
  if (amber > 0) return "inspect";
  return "good";
}

export function scoreYears(makeSlug: string, modelSlug: string, guides: Guide[] = GUIDES): YearScore[] {
  return getModelGuides(makeSlug, modelSlug, guides).flatMap((g) =>
    yearsList(g.years).map((year) => {
      const v = getYearView(makeSlug, modelSlug, year, guides)!;
      const red = v.issues.filter((i) => i.severity === "red").length;
      const amber = v.issues.filter((i) => i.severity === "amber").length;
      return { year, red, amber, score: red * 3 + amber, rating: rate(red, amber) };
    }),
  );
}

/** Best years first (lowest score, then newest). */
export function bestYears(scores: YearScore[], n = 3) {
  return [...scores].sort((a, b) => a.red - b.red || a.amber - b.amber || b.year - a.year).slice(0, n);
}

/** Worst years first (highest score, then oldest). */
export function worstYears(scores: YearScore[], n = 3) {
  return [...scores].filter((s) => s.score > 0).sort((a, b) => b.red - a.red || b.amber - a.amber || a.year - b.year).slice(0, n);
}

/** Groups body styles into shopper segments for comparisons. */
export function segmentOf(bodyStyle: string): string {
  const b = bodyStyle.toLowerCase();
  if (b.includes("pickup")) return b.includes("full") ? "Full-size pickup" : "Midsize pickup";
  if (b.includes("minivan")) return "Minivan";
  if (b.includes("3-row") || b.includes("full-size suv")) return "3-row SUV";
  if (b.includes("midsize suv")) return "Midsize SUV";
  if (b.includes("suv") || b.includes("crossover")) return "Compact SUV";
  if (b.includes("midsize")) return "Midsize car";
  return "Small car";
}

export interface ModelRef {
  make: string;
  model: string;
  makeSlug: string;
  modelSlug: string;
  slug: string;
  segment: string;
  years: [number, number];
}

export function getModels(guides: Guide[] = GUIDES): ModelRef[] {
  return getMakes(guides).flatMap((m) =>
    m.models.map((mo) => {
      const gens = getModelGuides(m.slug, mo.slug, guides);
      const latest = gens[gens.length - 1];
      return {
        make: m.name,
        model: mo.name,
        makeSlug: m.slug,
        modelSlug: mo.slug,
        slug: `${m.slug}-${mo.slug}`,
        segment: segmentOf(latest.bodyStyle),
        years: mo.years,
      };
    }),
  );
}

export interface ComparePair {
  slug: string;
  a: ModelRef;
  b: ModelRef;
}

/** Every same-segment pair, cross-brand only, in a stable order. */
export function getComparePairs(guides: Guide[] = GUIDES): ComparePair[] {
  const models = getModels(guides).sort((x, y) => x.slug.localeCompare(y.slug));
  const out: ComparePair[] = [];
  for (let i = 0; i < models.length; i++)
    for (let j = i + 1; j < models.length; j++) {
      const a = models[i];
      const b = models[j];
      if (a.segment !== b.segment || a.makeSlug === b.makeSlug) continue;
      out.push({ slug: `${a.slug}-vs-${b.slug}`, a, b });
    }
  return out;
}

export function getComparePair(slug: string, guides: Guide[] = GUIDES) {
  return getComparePairs(guides).find((p) => p.slug === slug);
}

export function comparesFor(makeSlug: string, modelSlug: string, guides: Guide[] = GUIDES) {
  const slug = `${makeSlug}-${modelSlug}`;
  return getComparePairs(guides).filter((p) => p.a.slug === slug || p.b.slug === slug);
}

export function modelTitle(m: Pick<ModelRef, "make" | "model">) {
  return `${m.make} ${m.model}`;
}

export { slugify };
