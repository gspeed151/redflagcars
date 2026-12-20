"use client";

import { useEffect } from "react";
import { MONEY } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/** Renders nothing until an AdSense publisher id is set in Vercel. */
export function AdSlot({ slot, className = "" }: { slot?: string; className?: string }) {
  const client = MONEY.adsenseClient;
  useEffect(() => {
    if (!client) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blockers throw here; ignore */
    }
  }, [client]);

  if (!client) return null;
  return (
    <div className={`no-print my-8 ${className}`} aria-label="Advertisement">
      <p className="mb-1 text-center text-[10px] uppercase tracking-wider text-stone-400">Advertisement</p>
      <ins
        className="adsbygoogle block"
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
