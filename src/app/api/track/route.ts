import { ensureSchema, getSql } from "@/lib/db";
import { deviceFromUa, isBot, parseTrackBody } from "@/lib/track";

/** First-party, cookie-free event counter for the admin dashboard. */
export async function POST(request: Request) {
  const ua = request.headers.get("user-agent");
  const sql = getSql();
  if (!sql || isBot(ua)) return new Response(null, { status: 204 });

  let body: unknown;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return new Response(null, { status: 400 });
  }
  const ev = parseTrackBody(body, new URL(request.url).hostname);
  if (!ev) return new Response(null, { status: 400 });

  try {
    await ensureSchema(sql);
    await sql`INSERT INTO events (kind, path, target, referrer_host, device)
      VALUES (${ev.kind}, ${ev.path}, ${ev.target}, ${ev.referrerHost}, ${deviceFromUa(ua)})`;
  } catch {
    // Never break the site over analytics.
  }
  return new Response(null, { status: 204 });
}
