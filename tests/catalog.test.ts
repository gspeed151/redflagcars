import { describe, expect, it } from "vitest";
import { GUIDES } from "@/data/guides";
import { getAllYearParams, getMakes, getYearView, slugify } from "@/lib/catalog";
import { checkDigitOk, isValidVinFormat, normalizeVin } from "@/lib/vin";

describe("catalog", () => {
  it("slugifies names", () => {
    expect(slugify("CR-V")).toBe("cr-v");
    expect(slugify("Versa Note")).toBe("versa-note");
  });

  it("every issue has a real https source and sits inside its generation", () => {
    for (const g of GUIDES) {
      for (const i of g.issues) {
        expect(i.sources.length).toBeGreaterThan(0);
        for (const s of i.sources) expect(s.url).toMatch(/^https:\/\//);
        expect(i.years[0]).toBeGreaterThanOrEqual(g.years[0]);
        expect(i.years[1]).toBeLessThanOrEqual(g.years[1]);
      }
    }
  });

  it("issue ids are unique", () => {
    const ids = GUIDES.flatMap((g) => g.issues.map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("generations of one model never overlap", () => {
    for (const m of getMakes())
      for (const mo of m.models) {
        const gens = GUIDES.filter((g) => slugify(g.make) === m.slug && slugify(g.model) === mo.slug);
        const years = gens.flatMap((g) => Array.from({ length: g.years[1] - g.years[0] + 1 }, (_, k) => g.years[0] + k));
        expect(new Set(years).size).toBe(years.length);
      }
  });

  it("year view filters issues to that year, red first", () => {
    const v = getYearView("nissan", "rogue", 2017)!;
    expect(v.issues.map((i) => i.id)).toEqual(["rogue-cvt", "rogue-aeb"]);
    expect(getYearView("nissan", "rogue", 2019)!.issues).toHaveLength(0);
    expect(getYearView("nissan", "rogue", 1999)).toBeUndefined();
  });

  it("year params are unique", () => {
    const keys = getAllYearParams().map((p) => `${p.make}/${p.model}/${p.year}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toContain("nissan/rogue/2016");
  });
});

describe("vin", () => {
  it("normalizes and validates format", () => {
    expect(normalizeVin(" 1hgcm-82633a004352 ")).toBe("1HGCM82633A004352");
    expect(isValidVinFormat("1HGCM82633A004352")).toBe(true);
    expect(isValidVinFormat("1HGCM82633A00435")).toBe(false);
    expect(isValidVinFormat("1HGCM82633A00435O")).toBe(false);
  });

  it("checks the check digit", () => {
    expect(checkDigitOk("1HGCM82633A004352")).toBe(true);
    expect(checkDigitOk("1HGCM82643A004352")).toBe(false);
  });
});
