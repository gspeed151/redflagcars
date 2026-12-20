import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

type Sql = NeonQueryFunction<false, false>;

let cached: Sql | null | undefined;
let schemaReady: Promise<void> | null = null;

/** Returns null until DATABASE_URL is set (Neon via the Vercel Marketplace). */
export function getSql(): Sql | null {
  if (cached !== undefined) return cached;
  const url = process.env.DATABASE_URL;
  cached = url ? neon(url) : null;
  return cached;
}

/** Creates the two tables on first use. Safe to run many times. */
export function ensureSchema(sql: Sql) {
  schemaReady ??= (async () => {
    await sql`CREATE TABLE IF NOT EXISTS events (
      id BIGSERIAL PRIMARY KEY,
      ts TIMESTAMPTZ NOT NULL DEFAULT now(),
      kind TEXT NOT NULL,
      path TEXT,
      target TEXT,
      referrer_host TEXT,
      device TEXT
    )`;
    await sql`CREATE INDEX IF NOT EXISTS events_ts_idx ON events (ts)`;
    await sql`CREATE INDEX IF NOT EXISTS events_kind_ts_idx ON events (kind, ts)`;
    await sql`CREATE TABLE IF NOT EXISTS revenue (
      id BIGSERIAL PRIMARY KEY,
      day DATE NOT NULL,
      source TEXT NOT NULL,
      amount_cents INTEGER NOT NULL,
      note TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`;
  })().catch((e) => {
    schemaReady = null;
    throw e;
  });
  return schemaReady;
}
