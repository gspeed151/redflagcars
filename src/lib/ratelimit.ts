/**
 * Small fixed-window rate limiter kept in memory. Each server instance keeps
 * its own counts, so this is a speed bump against scripts hammering the free
 * government API through us, not a hard guarantee.
 */
export function createRateLimiter({ limit, windowMs, maxKeys = 5000 }: { limit: number; windowMs: number; maxKeys?: number }) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return function check(key: string, now = Date.now()) {
    let entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      if (hits.size >= maxKeys) {
        for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
        if (hits.size >= maxKeys) hits.delete(hits.keys().next().value as string);
      }
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(key, entry);
    }
    entry.count++;
    const ok = entry.count <= limit;
    return { ok, remaining: Math.max(0, limit - entry.count), retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  };
}

export function clientKey(request: Request) {
  const fwd = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || request.headers.get("x-real-ip") || "unknown";
}
