import { NextResponse } from "next/server";
import { clientKey, createRateLimiter } from "@/lib/ratelimit";
import { checkDigitOk, isValidVinFormat, normalizeVin } from "@/lib/vin";

// 20 lookups a minute per visitor is plenty for a person, and stops scripts.
const limiter = createRateLimiter({ limit: 20, windowMs: 60_000 });
const TIMEOUT_MS = 8000;

const DAY = 60 * 60 * 24;

interface VpicRow {
  Make?: string;
  Model?: string;
  ModelYear?: string;
  Trim?: string;
  BodyClass?: string;
  DisplacementL?: string;
  EngineCylinders?: string;
  TransmissionStyle?: string;
  DriveType?: string;
  PlantCountry?: string;
  ErrorCode?: string;
}

interface NhtsaRecall {
  NHTSACampaignNumber?: string;
  ReportReceivedDate?: string;
  Component?: string;
  Summary?: string;
  Consequence?: string;
  Remedy?: string;
  parkIt?: boolean;
  parkOutSide?: boolean;
}

/** NHTSA sends dates as DD/MM/YYYY. */
function parseDmy(d?: string) {
  const m = d?.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return m ? Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1])) : 0;
}

export async function GET(request: Request) {
  const rl = limiter(clientKey(request));
  if (!rl.ok) {
    return NextResponse.json(
      { error: "That's a lot of lookups. Give it a minute and try again." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } },
    );
  }
  const vin = normalizeVin(new URL(request.url).searchParams.get("vin") ?? "");
  if (!isValidVinFormat(vin)) {
    return NextResponse.json(
      { error: "A VIN is 17 letters and numbers and never uses I, O or Q." },
      { status: 400 },
    );
  }

  try {
    const decodeRes = await fetch(
      `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`,
      { next: { revalidate: 30 * DAY }, signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (!decodeRes.ok) throw new Error(`vPIC ${decodeRes.status}`);
    const decoded = (await decodeRes.json()) as { Results?: VpicRow[] };
    const row = decoded.Results?.[0] ?? {};
    const make = row.Make?.trim();
    const model = row.Model?.trim();
    const year = row.ModelYear?.trim();

    let recalls: NhtsaRecall[] = [];
    if (make && model && year) {
      const q = new URLSearchParams({ make, model, modelYear: year });
      const recallRes = await fetch(`https://api.nhtsa.gov/recalls/recallsByVehicle?${q}`, {
        next: { revalidate: DAY },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      }).catch(() => null);
      if (recallRes?.ok) {
        const data = (await recallRes.json()) as { results?: NhtsaRecall[] };
        // Drop aftermarket equipment campaigns (e.g. "08E050000"): they are
        // about replacement parts, not the car itself. Newest first.
        recalls = (data.results ?? [])
          .filter((r) => r.NHTSACampaignNumber?.[2] !== "E")
          .sort((a, b) => parseDmy(b.ReportReceivedDate) - parseDmy(a.ReportReceivedDate));
      }
    }

    return NextResponse.json(
      {
        vin,
        checkDigitOk: checkDigitOk(vin),
        vehicle: {
          year: year ?? null,
          make: make ?? null,
          model: model ?? null,
          trim: row.Trim || null,
          body: row.BodyClass || null,
          engine: [row.DisplacementL && `${Number(row.DisplacementL).toFixed(1)}L`, row.EngineCylinders && `${row.EngineCylinders} cyl`]
            .filter(Boolean)
            .join(" ") || null,
          transmission: row.TransmissionStyle || null,
          drive: row.DriveType || null,
        },
        recalls: recalls.map((r) => ({
          campaign: r.NHTSACampaignNumber ?? "",
          date: r.ReportReceivedDate ?? "",
          component: r.Component ?? "",
          summary: r.Summary ?? "",
          consequence: r.Consequence ?? "",
          remedy: r.Remedy ?? "",
          doNotDrive: Boolean(r.parkIt),
          parkOutside: Boolean(r.parkOutSide),
        })),
      },
      { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } },
    );
  } catch {
    return NextResponse.json(
      { error: "The government lookup service didn't answer. Try again in a minute." },
      { status: 502 },
    );
  }
}
