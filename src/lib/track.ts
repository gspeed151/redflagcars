export const EVENT_KINDS = ["pageview", "affiliate_click", "vin_check", "signup"] as const;
export type EventKind = (typeof EVENT_KINDS)[number];

export interface TrackEvent {
  kind: EventKind;
  path: string;
  target: string | null;
  referrerHost: string | null;
}

const BOT_RE = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|axios/i;

export function isBot(userAgent: string | null) {
  return !userAgent || BOT_RE.test(userAgent);
}

export function deviceFromUa(userAgent: string | null) {
  if (!userAgent) return "unknown";
  if (/ipad|tablet/i.test(userAgent)) return "tablet";
  if (/mobi|iphone|android/i.test(userAgent)) return "mobile";
  return "desktop";
}

function hostOf(url: unknown) {
  if (typeof url !== "string" || !url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "").slice(0, 100) || null;
  } catch {
    return null;
  }
}

/** Validates an untrusted beacon body. Stores no personal data. */
export function parseTrackBody(body: unknown, ownHost?: string): TrackEvent | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  if (!EVENT_KINDS.includes(b.kind as EventKind)) return null;
  if (typeof b.path !== "string" || !b.path.startsWith("/") || b.path.length > 200) return null;
  if (b.path.startsWith("/admin")) return null;
  const target =
    typeof b.target === "string" && b.target.length > 0 ? b.target.slice(0, 100) : null;
  let referrerHost = hostOf(b.ref);
  if (referrerHost && ownHost && referrerHost === ownHost.replace(/^www\./, "")) referrerHost = null;
  return { kind: b.kind as EventKind, path: b.path.split("?")[0], target, referrerHost };
}
