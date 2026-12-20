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

import { parseTrackBody, isBot, deviceFromUa } from "@/lib/track";
import { safeEqual, sessionToken } from "@/lib/admin-auth";

describe("tracking", () => {
  it("accepts a clean page view and strips the query", () => {
    expect(parseTrackBody({ kind: "pageview", path: "/cars?x=1", ref: "https://www.google.com/search" })).toEqual({
      kind: "pageview",
      path: "/cars",
      target: null,
      referrerHost: "google.com",
    });
  });
  it("rejects junk, unknown kinds, admin paths and self-referrals", () => {
    expect(parseTrackBody(null)).toBeNull();
    expect(parseTrackBody({ kind: "hack", path: "/" })).toBeNull();
    expect(parseTrackBody({ kind: "pageview", path: "https://evil.com" })).toBeNull();
    expect(parseTrackBody({ kind: "pageview", path: "/admin" })).toBeNull();
    expect(parseTrackBody({ kind: "pageview", path: "/", ref: "https://site.com/x" }, "site.com")?.referrerHost).toBeNull();
  });
  it("spots bots and devices", () => {
    expect(isBot("Googlebot/2.1")).toBe(true);
    expect(isBot(null)).toBe(true);
    expect(isBot("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile")).toBe(false);
    expect(deviceFromUa("Mozilla/5.0 (iPhone) Mobile")).toBe("mobile");
    expect(deviceFromUa("Mozilla/5.0 (Windows NT 10.0)")).toBe("desktop");
  });
});

describe("admin auth", () => {
  it("derives a stable token and compares safely", () => {
    expect(sessionToken("correct horse battery")).toBe(sessionToken("correct horse battery"));
    expect(sessionToken("a-long-password-1")).not.toBe(sessionToken("a-long-password-2"));
    expect(safeEqual("abc", "abc")).toBe(true);
    expect(safeEqual("abc", "abd")).toBe(false);
    expect(safeEqual("abc", "abcd")).toBe(false);
  });
});

import { isPublishedCarPath } from "@/proxy";

describe("proxy 404s", () => {
  it("lets real pages and their share images through", () => {
    expect(isPublishedCarPath("/cars")).toBe(true);
    expect(isPublishedCarPath("/cars/nissan/rogue/2016")).toBe(true);
    expect(isPublishedCarPath("/cars/nissan/rogue/2016/")).toBe(true);
    expect(isPublishedCarPath("/cars/nissan/rogue/2016/opengraph-image")).toBe(true);
    expect(isPublishedCarPath("/cars/nissan/rogue/2016/opengraph-image-abc123")).toBe(true);
  });
  it("blocks made-up years and models", () => {
    expect(isPublishedCarPath("/cars/nissan/rogue/1990")).toBe(false);
    expect(isPublishedCarPath("/cars/bogus")).toBe(false);
  });
});

import { bestYears, getComparePairs, rate, scoreYears, segmentOf, worstYears } from "@/lib/insights";
import { createRateLimiter } from "@/lib/ratelimit";

describe("insights", () => {
  it("rates years by severity", () => {
    expect(rate(0, 0)).toBe("good");
    expect(rate(0, 2)).toBe("inspect");
    expect(rate(1, 0)).toBe("proof");
    expect(rate(2, 1)).toBe("avoid");
  });

  it("best years never include a red-flag year when clean ones exist", () => {
    const scores = scoreYears("nissan", "rogue");
    expect(scores.length).toBeGreaterThan(5);
    const best = bestYears(scores);
    if (scores.some((s) => s.red === 0)) expect(best[0].red).toBe(0);
    for (const w of worstYears(scores)) expect(w.score).toBeGreaterThan(0);
  });

  it("compare pairs are same segment, cross-brand and unique", () => {
    const pairs = getComparePairs();
    expect(pairs.length).toBeGreaterThan(20);
    expect(new Set(pairs.map((p) => p.slug)).size).toBe(pairs.length);
    for (const p of pairs) {
      expect(p.a.segment).toBe(p.b.segment);
      expect(p.a.makeSlug).not.toBe(p.b.makeSlug);
    }
    expect(segmentOf("Full-size pickup")).toBe("Full-size pickup");
    expect(segmentOf("Compact SUV")).toBe("Compact SUV");
  });
});

describe("rate limiter", () => {
  it("blocks after the limit and resets after the window", () => {
    const check = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(check("a", 0).ok).toBe(true);
    expect(check("a", 10).ok).toBe(true);
    const third = check("a", 20);
    expect(third.ok).toBe(false);
    expect(third.retryAfterSec).toBe(1);
    expect(check("b", 20).ok).toBe(true);
    expect(check("a", 1001).ok).toBe(true);
  });

  it("caps memory use", () => {
    const check = createRateLimiter({ limit: 1, windowMs: 60_000, maxKeys: 3 });
    for (let i = 0; i < 10; i++) check(`k${i}`, 0);
    expect(check("k9", 0).ok).toBe(false);
  });
});

import { CATEGORIES, issuesIn } from "@/lib/problems";

describe("problem categories", () => {
  it("every category has entries and slugs are unique", () => {
    expect(new Set(CATEGORIES.map((c) => c.slug)).size).toBe(CATEGORIES.length);
    for (const c of CATEGORIES) expect(issuesIn(c).length).toBeGreaterThan(0);
  });
});
