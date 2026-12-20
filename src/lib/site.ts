export const SITE_NAME = "RedFlag Cars";
export const SITE_TAGLINE = "Know the red flags before you buy a used car";
export const LAST_REVIEWED = "2026-12-20";

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

/**
 * Money switches. Every one is off until Brian adds the env var in Vercel,
 * so nothing shows ads or tracked links before the accounts exist.
 */
export const MONEY = {
  /** Google Analytics 4 measurement id, e.g. "G-ABC123XYZ". */
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  /** Google AdSense publisher id, e.g. "ca-pub-1234567890123456". */
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "",
  /** Amazon Associates tracking tag, e.g. "redflagcars-20". */
  amazonTag: process.env.NEXT_PUBLIC_AMAZON_TAG ?? "",
  /** Full affiliate URL for a vehicle history report partner. */
  historyReportUrl: process.env.NEXT_PUBLIC_HISTORY_REPORT_URL ?? "",
  /** Affiliate link for a mobile pre-purchase inspection service. */
  inspectionUrl: process.env.NEXT_PUBLIC_INSPECTION_URL ?? "",
  /** Form action URL from an email provider (Buttondown, ConvertKit, etc). */
  newsletterAction: process.env.NEXT_PUBLIC_NEWSLETTER_ACTION ?? "",
  /** AdSense ad unit ids. Optional: auto ads work without them. */
  adSlotInArticle: process.env.NEXT_PUBLIC_AD_SLOT_IN_ARTICLE ?? "",
  adSlotSidebar: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR ?? "",
};

export function amazonSearchUrl(query: string) {
  const u = new URL("https://www.amazon.com/s");
  u.searchParams.set("k", query);
  if (MONEY.amazonTag) u.searchParams.set("tag", MONEY.amazonTag);
  return u.toString();
}

/** Government list of approved title-history providers: honest default. */
export const NMVTIS_URL = "https://vehiclehistory.bja.ojp.gov/nmvtis_vehiclehistory";
