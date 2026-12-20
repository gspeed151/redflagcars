export type Severity = "red" | "amber" | "info";

export interface Source {
  title: string;
  url: string;
}

export interface Issue {
  id: string;
  title: string;
  /** Model years this issue applies to (inclusive). */
  years: [number, number];
  /** Which engine or transmission it hits, if not all. */
  appliesTo?: string;
  severity: Severity;
  summary: string;
  symptoms: string;
  howToCheck: string;
  /** Rough shop cost range. Always an estimate. */
  cost: string;
  /** Warranty extension, settlement or recall note, if any. */
  coverage?: string;
  sources: Source[];
}

export interface Guide {
  make: string;
  model: string;
  /** Generation label, e.g. "2nd gen (T32)". */
  generation: string;
  years: [number, number];
  bodyStyle: string;
  /** One-paragraph plain-English verdict. */
  verdict: string;
  issues: Issue[];
  /** Model-specific extra things to check on top of the general checklist. */
  extraChecks: string[];
}
