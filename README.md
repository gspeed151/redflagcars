# RedFlag Cars

Free used-car guides: known problems by year, make and model, a free VIN recall check (NHTSA data), and a printable inspection checklist. Earns from ads and affiliate links once the IDs are set.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests
npm run lint
npm run typecheck
npm run build
```

## Money switches (Vercel > Project > Settings > Environment Variables)

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your real domain, e.g. `https://redflagcars.com` (used in sitemap and canonical links) |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | Google AdSense publisher id `ca-pub-...`. Turns on ads and `/ads.txt`. |
| `NEXT_PUBLIC_AMAZON_TAG` | Amazon Associates tag, e.g. `redflagcars-20`. Tags the scanner links. |
| `NEXT_PUBLIC_HISTORY_REPORT_URL` | Affiliate link for a vehicle history report partner. |
| `NEXT_PUBLIC_INSPECTION_URL` | Affiliate link for a mobile pre-purchase inspection service. |
| `NEXT_PUBLIC_NEWSLETTER_ACTION` | Form action URL from an email provider (Buttondown, Kit, etc). Shows the sign-up box. |
| `NEXT_PUBLIC_AD_SLOT_IN_ARTICLE`, `NEXT_PUBLIC_AD_SLOT_SIDEBAR` | Optional AdSense ad unit ids. Auto ads work without them. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement id `G-...`. |
| `DATABASE_URL` | Neon Postgres (Vercel → Storage → Neon). Turns on the traffic and revenue tracker. Tables create themselves. |
| `ADMIN_PASSWORD` | 12+ characters. Unlocks the private dashboard at `/admin`. Server-only, never `NEXT_PUBLIC_`. |

`NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them. All are optional. Nothing shows ads or tracked links until they're set. No secrets live in the code.

## Adding a car

Add a guide to `src/data/guides.ts` (one entry per model generation). Every issue needs a public source in `src/data/sources.ts`. Year pages, the sitemap and the home page update themselves. Run `npm test` to catch overlaps or missing sources.

## Rules

- Buyer-side content only. No "sell your car" or instant-offer affiliates.
- No dealership names, internal data or customer info, ever.

## Owner dashboard (`/admin`)

Password-protected. Shows page views (today, 7 and 30 days, daily chart), top pages, traffic sources, devices, partner-link clicks, VIN checks, email sign-ups, and a revenue tracker where you log monthly earnings per source. It works out revenue per 1,000 views (RPM). Counting is first-party and cookie-free: no IP addresses or personal data are stored, bots are skipped.
