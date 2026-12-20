"use client";

import Link from "next/link";
import { useState } from "react";
import { isValidVinFormat, normalizeVin } from "@/lib/vin";
import { slugify } from "@/lib/catalog";
import { track } from "@/components/Tracker";

interface Recall {
  campaign: string;
  date: string;
  component: string;
  summary: string;
  consequence: string;
  remedy: string;
  doNotDrive: boolean;
  parkOutside: boolean;
}
interface Result {
  vin: string;
  checkDigitOk: boolean;
  vehicle: Record<string, string | null>;
  recalls: Recall[];
}

export function VinForm({ guideKeys }: { guideKeys: string[] }) {
  const [vin, setVin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clean = normalizeVin(vin);
    setError("");
    setResult(null);
    if (!isValidVinFormat(clean)) {
      setError("A VIN is 17 letters and numbers and never uses I, O or Q. Check the dash or door jamb.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/vin?vin=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (!res.ok) setError(data.error ?? "Something went wrong.");
      else {
        setResult(data);
        track("vin_check", [data.vehicle?.make, data.vehicle?.model].filter(Boolean).join(" ") || undefined);
      }
    } catch {
      setError("Couldn't reach the lookup. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  const v = result?.vehicle;
  const guideHref =
    v?.make && v?.model && v?.year
      ? `/cars/${slugify(v.make)}/${slugify(v.model)}/${v.year}`
      : null;
  const hasGuide = guideHref ? guideKeys.includes(guideHref) : false;

  return (
    <div>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="vin" className="sr-only">VIN</label>
        <input
          id="vin"
          name="vin"
          value={vin}
          onChange={(e) => setVin(e.target.value)}
          placeholder="Enter a 17-character VIN"
          autoComplete="off"
          spellCheck={false}
          maxLength={20}
          className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 font-mono text-lg uppercase tracking-wider focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-500 disabled:opacity-60"
        >
          {loading ? "Checking…" : "Check recalls"}
        </button>
      </form>

      <div aria-live="polite">
        {error && <p className="mt-4 rounded-lg bg-red-50 p-4 text-red-800">{error}</p>}

        {result && v && (
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-stone-200 bg-white p-5">
              <p className="text-sm text-stone-500">VIN {result.vin}</p>
              <h2 className="text-2xl font-semibold">
                {[v.year, v.make, v.model, v.trim].filter(Boolean).join(" ") || "Vehicle not recognized"}
              </h2>
              <p className="text-sm text-stone-600">
                {[v.body, v.engine, v.transmission, v.drive].filter(Boolean).join(" · ")}
              </p>
              {!result.checkDigitOk && (
                <p className="mt-2 text-sm text-amber-800">
                  Heads up: this VIN&apos;s check digit doesn&apos;t add up. Double-check it against the car.
                </p>
              )}
              {hasGuide && (
                <Link href={guideHref!} className="mt-3 inline-block font-semibold text-red-700 underline">
                  Read our {v.year} {v.make} {v.model} problems guide →
                </Link>
              )}
            </div>

            <h3 className="text-xl font-semibold">
              {result.recalls.length
                ? `${result.recalls.length} safety recall${result.recalls.length > 1 ? "s" : ""} issued for this model year`
                : "No safety recalls on file for this model year"}
            </h3>
            <p className="text-sm text-stone-600">
              These are recalls for every {v.year} {v.make} {v.model}. To see which are still open on this
              exact car, enter the VIN at{" "}
              <a href="https://www.nhtsa.gov/recalls" className="underline" target="_blank" rel="noopener">
                nhtsa.gov/recalls
              </a>{" "}
              or call a franchised dealer for that brand. Recall repairs are free.
            </p>
            <ul className="space-y-3">
              {result.recalls.map((r) => (
                <li key={r.campaign} className="rounded-xl border border-stone-200 bg-white p-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono text-stone-500">{r.campaign}</span>
                    {r.doNotDrive && (
                      <span className="rounded-full bg-red-600 px-2 py-0.5 font-semibold text-white">Do not drive</span>
                    )}
                    {r.parkOutside && (
                      <span className="rounded-full bg-amber-500 px-2 py-0.5 font-semibold text-white">Park outside</span>
                    )}
                  </div>
                  <p className="mt-1 font-semibold">{r.component}</p>
                  <p className="mt-1 text-sm text-stone-700">{r.summary}</p>
                  {r.remedy && <p className="mt-1 text-sm text-stone-600"><strong>Fix:</strong> {r.remedy}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
