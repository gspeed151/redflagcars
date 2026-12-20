import { GUIDES } from "@/data/guides";
import type { Guide, Issue } from "@/data/types";
import { formatYears, slugify } from "@/lib/catalog";

export interface ProblemCategory {
  slug: string;
  name: string;
  /** Lowercase noun phrase for headings, e.g. "transmission problems". */
  phrase: string;
  test: RegExp;
  intro: string;
}

export const CATEGORIES: ProblemCategory[] = [
  {
    slug: "transmission",
    name: "Transmission",
    phrase: "transmission problems",
    test: /transmission|cvt|automatic|shift|gearbox|torque converter|dps6|clutch/i,
    intro:
      "Transmission failures are the most expensive surprise in a used car. These models have a documented pattern of shudder, slipping, harsh shifts or early failure in certain years.",
  },
  {
    slug: "engine",
    name: "Engine",
    phrase: "engine problems",
    test: /engine|piston|lifter|cam|timing chain|oil consumption|oil burning|knock|head gasket|turbo|misfire|rocker|coolant/i,
    intro:
      "Engine problems range from oil burning to complete failure. These models have known engine trouble in certain years, so a cold-start listen and service records matter most.",
  },
  {
    slug: "electrical",
    name: "Electrical",
    phrase: "electrical problems",
    test: /electrical|power module|tipm|battery|wiring|infotainment|sensor|relay/i,
    intro: "Electrical gremlins cause no-starts, stalls and warning lights. These models have documented electrical faults.",
  },
  {
    slug: "steering-suspension",
    name: "Steering and suspension",
    phrase: "steering and suspension problems",
    test: /steering|suspension|wobble|shake|ball joint|strut|axle/i,
    intro: "Steering and suspension problems affect safety. These models have known issues to check on the test drive.",
  },
  {
    slug: "rust-body",
    name: "Rust and body",
    phrase: "rust and body problems",
    test: /rust|frame|corrosion|hood|latch|leak(?!.*(oil|coolant))/i,
    intro: "Frame rust and body defects can make a car unsafe or unsellable. These models have known rust or body issues.",
  },
];

export interface ProblemHit {
  guide: Guide;
  issue: Issue;
  makeSlug: string;
  modelSlug: string;
  label: string;
}

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function issuesIn(cat: ProblemCategory, guides: Guide[] = GUIDES): ProblemHit[] {
  const order = { red: 0, amber: 1, info: 2 } as const;
  return guides
    .flatMap((g) =>
      g.issues
        .filter((i) => cat.test.test(`${i.title} ${i.appliesTo ?? ""}`))
        .map((issue) => ({
          guide: g,
          issue,
          makeSlug: slugify(g.make),
          modelSlug: slugify(g.model),
          label: `${formatYears(issue.years)} ${g.make} ${g.model}`,
        })),
    )
    .sort((a, b) => order[a.issue.severity] - order[b.issue.severity] || a.label.localeCompare(b.label));
}
