import { connection } from "next/server";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import { ensureSchema, getSql } from "@/lib/db";
import { MONEY, SITE_URL } from "@/lib/site";
import { addRevenue, deleteRevenue, login, logout } from "./actions";

type Row = Record<string, unknown>;
const n = (v: unknown) => Number(v ?? 0);
const money = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

export async function Dashboard({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  // Always render at request time so env changes and sign-in state are never baked in at build.
  await connection();
  const params = await searchParams;

  if (!adminConfigured()) {
    return (
      <Notice title="Dashboard is locked">
        Add an <code>ADMIN_PASSWORD</code> (12+ characters) in Vercel → Project → Settings → Environment
        Variables, then redeploy.
      </Notice>
    );
  }

  if (!(await isAdmin())) {
    return (
      <div className="mx-auto max-w-sm">
        <h1 className="text-2xl font-bold">Owner sign-in</h1>
        <form action={login} className="mt-4 space-y-3">
          <label htmlFor="pw" className="block text-sm font-medium">Password</label>
          <input id="pw" name="password" type="password" required autoComplete="current-password"
            className="w-full rounded-lg border border-stone-300 px-4 py-2.5" />
          {params.error && <p className="text-sm text-red-700">That password didn&apos;t match.</p>}
          <button className="w-full rounded-lg bg-stone-900 px-4 py-2.5 font-semibold text-white">Sign in</button>
        </form>
      </div>
    );
  }

  const sql = getSql();
  const setup = <SetupStatus />;
  if (!sql) {
    return (
      <>
        <Header />
        <Notice title="Connect a database to start tracking">
          In Vercel, open the project → Storage → Create → Neon (free plan) and connect it to this
          project. Vercel adds <code>DATABASE_URL</code> for you. Redeploy, and counting starts.
        </Notice>
        {setup}
      </>
    );
  }

  await ensureSchema(sql);
  const [totals, daily, topPages, clicks, referrers, devices, rev30, revMonths, revRows] = await Promise.all([
    sql`SELECT
        count(*) FILTER (WHERE kind='pageview' AND ts > now() - interval '1 day') AS pv_today,
        count(*) FILTER (WHERE kind='pageview' AND ts > now() - interval '7 days') AS pv_7,
        count(*) FILTER (WHERE kind='pageview') AS pv_30,
        count(*) FILTER (WHERE kind='affiliate_click') AS clicks_30,
        count(*) FILTER (WHERE kind='vin_check') AS vin_30,
        count(*) FILTER (WHERE kind='signup') AS signups_30
      FROM events WHERE ts > now() - interval '30 days'`,
    sql`SELECT to_char(d, 'YYYY-MM-DD') AS day, coalesce(c, 0) AS views
      FROM generate_series(current_date - 29, current_date, interval '1 day') d
      LEFT JOIN (SELECT ts::date AS day, count(*) c FROM events
                 WHERE kind='pageview' AND ts > now() - interval '30 days' GROUP BY 1) e ON e.day = d::date
      ORDER BY d`,
    sql`SELECT path, count(*) AS views FROM events
      WHERE kind='pageview' AND ts > now() - interval '30 days' GROUP BY path ORDER BY views DESC LIMIT 15`,
    sql`SELECT coalesce(target, 'other') AS target, count(*) AS clicks FROM events
      WHERE kind='affiliate_click' AND ts > now() - interval '30 days' GROUP BY 1 ORDER BY clicks DESC`,
    sql`SELECT coalesce(referrer_host, 'direct / unknown') AS source, count(*) AS views FROM events
      WHERE kind='pageview' AND ts > now() - interval '30 days' GROUP BY 1 ORDER BY views DESC LIMIT 10`,
    sql`SELECT device, count(*) AS views FROM events
      WHERE kind='pageview' AND ts > now() - interval '30 days' GROUP BY 1 ORDER BY views DESC`,
    sql`SELECT coalesce(sum(amount_cents), 0) AS cents FROM revenue WHERE day > current_date - 30`,
    sql`SELECT to_char(date_trunc('month', day), 'Mon YYYY') AS month, source, sum(amount_cents) AS cents
      FROM revenue GROUP BY date_trunc('month', day), source ORDER BY date_trunc('month', day) DESC, source LIMIT 36`,
    sql`SELECT id, to_char(day, 'YYYY-MM-DD') AS day, source, amount_cents, note FROM revenue ORDER BY day DESC, id DESC LIMIT 25`,
  ]);

  const t = totals[0] as Row;
  const pv30 = n(t.pv_30);
  const cents30 = n((rev30[0] as Row).cents);
  const rpm = pv30 ? (cents30 / pv30) * 1000 : 0;
  const ctr = pv30 ? (n(t.clicks_30) / pv30) * 100 : 0;

  return (
    <>
      <Header />
      {params.saved && <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Revenue entry saved.</p>}
      {params.error === "revenue" && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-800">Check the date, source and amount.</p>}

      <section className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Last 30 days">
        <Stat label="Page views today" value={n(t.pv_today).toLocaleString()} />
        <Stat label="Page views, 7 days" value={n(t.pv_7).toLocaleString()} />
        <Stat label="Page views, 30 days" value={pv30.toLocaleString()} />
        <Stat label="Revenue, 30 days" value={money(cents30)} />
        <Stat label="Partner clicks, 30 days" value={n(t.clicks_30).toLocaleString()} sub={`${ctr.toFixed(1)}% of views`} />
        <Stat label="VIN checks, 30 days" value={n(t.vin_30).toLocaleString()} />
        <Stat label="Email sign-ups, 30 days" value={n(t.signups_30).toLocaleString()} />
        <Stat label="Revenue per 1,000 views" value={money(rpm)} sub="RPM" />
      </section>

      <section className="mt-8 rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="font-semibold">Page views, last 30 days</h2>
        <BarChart data={(daily as Row[]).map((r) => ({ label: String(r.day), value: n(r.views) }))} />
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Table title="Top pages (30 days)" head={["Page", "Views"]}
          rows={(topPages as Row[]).map((r) => [<a key="p" className="underline" href={String(r.path)}>{String(r.path)}</a>, n(r.views).toLocaleString()])} />
        <Table title="Where visitors come from (30 days)" head={["Source", "Views"]}
          rows={(referrers as Row[]).map((r) => [String(r.source), n(r.views).toLocaleString()])} />
        <Table title="Partner link clicks (30 days)" head={["Link", "Clicks"]}
          rows={(clicks as Row[]).map((r) => [String(r.target), n(r.clicks).toLocaleString()])} />
        <Table title="Devices (30 days)" head={["Device", "Views"]}
          rows={(devices as Row[]).map((r) => [String(r.device), n(r.views).toLocaleString()])} />
      </div>

      <section className="mt-8 rounded-xl border border-stone-200 bg-white p-5" aria-labelledby="rev-h">
        <h2 id="rev-h" className="font-semibold">Revenue tracker</h2>
        <p className="mt-1 text-sm text-stone-600">
          Once a month, copy your earnings from AdSense, Amazon Associates and other partners here.
        </p>
        <form action={addRevenue} className="mt-4 grid gap-3 sm:grid-cols-[150px_1fr_130px_1fr_auto] sm:items-end">
          <Field label="Date"><input name="day" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} className="w-full rounded-lg border border-stone-300 px-3 py-2" /></Field>
          <Field label="Source">
            <input name="source" list="sources" required placeholder="AdSense" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
            <datalist id="sources">
              <option value="AdSense" /><option value="Amazon Associates" /><option value="History reports" />
              <option value="Inspections" /><option value="Mediavine" /><option value="Raptive" /><option value="Other" />
            </datalist>
          </Field>
          <Field label="Amount ($)"><input name="amount" type="number" step="0.01" required className="w-full rounded-lg border border-stone-300 px-3 py-2" /></Field>
          <Field label="Note"><input name="note" maxLength={200} className="w-full rounded-lg border border-stone-300 px-3 py-2" /></Field>
          <button className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-500">Add</button>
        </form>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Table title="By month and source" head={["Month", "Source", "Amount"]}
            rows={(revMonths as Row[]).map((r) => [String(r.month), String(r.source), money(n(r.cents))])} />
          <Table title="Latest entries" head={["Date", "Source", "Amount", ""]}
            rows={(revRows as Row[]).map((r) => [
              String(r.day),
              `${String(r.source)}${r.note ? ` · ${String(r.note)}` : ""}`,
              money(n(r.amount_cents)),
              <form key="d" action={deleteRevenue}><input type="hidden" name="id" value={String(r.id)} /><button className="text-xs text-red-700 underline" aria-label={`Delete ${String(r.source)} entry`}>Delete</button></form>,
            ])} />
        </div>
      </section>

      {setup}
    </>
  );
}

function Header() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold">Owner dashboard</h1>
        <p className="text-sm text-stone-500">Counts exclude bots and your own admin visits. Google Analytics has deeper detail.</p>
      </div>
      <form action={logout}><button className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm">Sign out</button></form>
    </div>
  );
}

function SetupStatus() {
  const items: [string, boolean, string][] = [
    ["Database (traffic + revenue tracker)", Boolean(process.env.DATABASE_URL), "DATABASE_URL"],
    ["Real domain", Boolean(process.env.NEXT_PUBLIC_SITE_URL), "NEXT_PUBLIC_SITE_URL"],
    ["Google Analytics 4", Boolean(MONEY.gaId), "NEXT_PUBLIC_GA_ID"],
    ["Google AdSense", Boolean(MONEY.adsenseClient), "NEXT_PUBLIC_ADSENSE_CLIENT"],
    ["Amazon Associates", Boolean(MONEY.amazonTag), "NEXT_PUBLIC_AMAZON_TAG"],
    ["History report affiliate", Boolean(MONEY.historyReportUrl), "NEXT_PUBLIC_HISTORY_REPORT_URL"],
    ["Inspection affiliate", Boolean(MONEY.inspectionUrl), "NEXT_PUBLIC_INSPECTION_URL"],
    ["Email sign-up", Boolean(MONEY.newsletterAction), "NEXT_PUBLIC_NEWSLETTER_ACTION"],
  ];
  return (
    <section className="mt-8 rounded-xl border border-stone-200 bg-white p-5" aria-labelledby="setup-h">
      <h2 id="setup-h" className="font-semibold">Money switches</h2>
      <p className="mt-1 text-sm text-stone-600">Site: {SITE_URL}. Set these in Vercel → Settings → Environment Variables, then redeploy.</p>
      <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        {items.map(([label, on, env]) => (
          <li key={env} className="flex items-center gap-2">
            <span className={`inline-block h-2.5 w-2.5 rounded-full ${on ? "bg-emerald-500" : "bg-stone-300"}`} aria-hidden />
            <span><span className="font-medium">{label}</span> <span className="text-stone-500">{on ? "on" : `off (${env})`}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5">
      <h2 className="font-semibold text-amber-950">{title}</h2>
      <p className="mt-1 text-amber-950">{children}</p>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4">
      <p className="text-xs font-medium text-stone-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {sub && <p className="text-xs text-stone-500">{sub}</p>}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      {children}
    </label>
  );
}

function Table({ title, head, rows }: { title: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5">
      <h3 className="font-semibold">{title}</h3>
      {rows.length ? (
        <table className="mt-2 w-full text-sm">
          <thead><tr className="text-left text-stone-500">{head.map((h, i) => <th key={i} className={`py-1 font-medium ${i ? "text-right" : ""}`}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-stone-100">
                {r.map((c, j) => <td key={j} className={`py-1.5 ${j ? "text-right tabular-nums" : "break-all"}`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="mt-2 text-sm text-stone-500">Nothing yet.</p>
      )}
    </div>
  );
}

function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const w = 720, h = 180, gap = 4, bw = (w - gap * (data.length - 1)) / data.length;
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <figure className="mt-3">
      <svg viewBox={`0 0 ${w} ${h + 20}`} className="h-auto w-full" role="img"
        aria-label={`Daily page views for the last ${data.length} days, ${total.toLocaleString()} total, peak ${max.toLocaleString()}`}>
        {data.map((d, i) => {
          const bh = (d.value / max) * h;
          return (
            <rect key={d.label} x={i * (bw + gap)} y={h - bh} width={bw} height={Math.max(bh, 1)} rx={2} fill="#dc2626">
              <title>{`${d.label}: ${d.value.toLocaleString()} views`}</title>
            </rect>
          );
        })}
        <text x={0} y={h + 16} fontSize={12} fill="#78716c">{data[0]?.label}</text>
        <text x={w} y={h + 16} fontSize={12} fill="#78716c" textAnchor="end">{data[data.length - 1]?.label}</text>
      </svg>
    </figure>
  );
}
