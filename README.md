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

All are optional. Nothing shows ads or tracked links until they're set. No secrets live in the code.

## Adding a car

Add a guide to `src/data/guides.ts` (one entry per model generation). Every issue needs a public source in `src/data/sources.ts`. Year pages, the sitemap and the home page update themselves. Run `npm test` to catch overlaps or missing sources.

## Rules

- Buyer-side content only. No "sell your car" or instant-offer affiliates.
- No dealership names, internal data or customer info, ever.
