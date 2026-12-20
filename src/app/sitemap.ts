import type { MetadataRoute } from "next";
import { getAllYearParams, getMakes } from "@/lib/catalog";
import { getComparePairs } from "@/lib/insights";
import { CATEGORIES } from "@/lib/problems";
import { LAST_REVIEWED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_REVIEWED);
  const urls = ["", "/cars", "/vin-check", "/checklist", "/about", "/compare", "/problems", ...CATEGORIES.map((c) => `/problems/${c.slug}`)];
  for (const m of getMakes()) {
    urls.push(`/cars/${m.slug}`);
    for (const mo of m.models) urls.push(`/cars/${m.slug}/${mo.slug}`, `/cars/${m.slug}/${mo.slug}/best-years`);
  }
  for (const p of getAllYearParams()) urls.push(`/cars/${p.make}/${p.model}/${p.year}`);
  for (const p of getComparePairs()) urls.push(`/compare/${p.slug}`);
  return urls.map((u) => ({ url: `${SITE_URL}${u}`, lastModified }));
}
