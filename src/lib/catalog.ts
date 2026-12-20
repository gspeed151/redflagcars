import { GUIDES } from "@/data/guides";
import type { Guide, Issue } from "@/data/types";

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface MakeSummary {
  name: string;
  slug: string;
  models: { name: string; slug: string; years: [number, number] }[];
}

export function getMakes(guides: Guide[] = GUIDES): MakeSummary[] {
  const byMake = new Map<string, MakeSummary>();
  for (const g of guides) {
    const slug = slugify(g.make);
    const make = byMake.get(slug) ?? { name: g.make, slug, models: [] };
    const modelSlug = slugify(g.model);
    const existing = make.models.find((m) => m.slug === modelSlug);
    if (existing) {
      existing.years = [
        Math.min(existing.years[0], g.years[0]),
        Math.max(existing.years[1], g.years[1]),
      ];
    } else {
      make.models.push({ name: g.model, slug: modelSlug, years: [...g.years] });
    }
    byMake.set(slug, make);
  }
  return [...byMake.values()]
    .map((m) => ({ ...m, models: m.models.sort((a, b) => a.name.localeCompare(b.name)) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getMake(makeSlug: string, guides: Guide[] = GUIDES) {
  return getMakes(guides).find((m) => m.slug === makeSlug);
}

/** All generations of one model, oldest first. */
export function getModelGuides(makeSlug: string, modelSlug: string, guides: Guide[] = GUIDES) {
  return guides
    .filter((g) => slugify(g.make) === makeSlug && slugify(g.model) === modelSlug)
    .sort((a, b) => a.years[0] - b.years[0]);
}

export function inRange(year: number, [from, to]: [number, number]) {
  return year >= from && year <= to;
}

export interface YearView {
  guide: Guide;
  year: number;
  issues: Issue[];
}

export function getYearView(
  makeSlug: string,
  modelSlug: string,
  year: number,
  guides: Guide[] = GUIDES,
): YearView | undefined {
  const guide = getModelGuides(makeSlug, modelSlug, guides).find((g) => inRange(year, g.years));
  if (!guide) return undefined;
  const order = { red: 0, amber: 1, info: 2 } as const;
  const issues = guide.issues
    .filter((i) => inRange(year, i.years))
    .sort((a, b) => order[a.severity] - order[b.severity]);
  return { guide, year, issues };
}

/** Every make/model/year page we publish. */
export function getAllYearParams(guides: Guide[] = GUIDES) {
  const out: { make: string; model: string; year: string }[] = [];
  const seen = new Set<string>();
  for (const g of guides) {
    for (let y = g.years[0]; y <= g.years[1]; y++) {
      const key = `${slugify(g.make)}/${slugify(g.model)}/${y}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ make: slugify(g.make), model: slugify(g.model), year: String(y) });
    }
  }
  return out;
}

export function yearsList([from, to]: [number, number]) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

export function formatYears([from, to]: [number, number]) {
  return from === to ? String(from) : `${from}–${to}`;
}
