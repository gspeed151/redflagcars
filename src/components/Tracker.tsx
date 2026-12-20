"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(kind: string, target?: string) {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  if (path.startsWith("/admin")) return;
  const body = JSON.stringify({ kind, path, target, ref: document.referrer });
  try {
    if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "text/plain" }))) {
      void fetch("/api/track", { method: "POST", body, keepalive: true });
    }
  } catch {
    /* ignore */
  }
  if (kind !== "pageview") window.gtag?.("event", kind, { target, page_path: path });
}

/** Counts page views, affiliate clicks and sign-ups. No cookies. */
export function Tracker() {
  const pathname = usePathname();

  useEffect(() => {
    track("pageview");
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a[rel~='sponsored']") as HTMLAnchorElement | null;
      if (!a) return;
      let host = "";
      try {
        host = new URL(a.href).hostname.replace(/^www\./, "");
      } catch {}
      track("affiliate_click", a.dataset.track || host);
    }
    function onSubmit(e: SubmitEvent) {
      const form = e.target as HTMLFormElement | null;
      if (form?.dataset.track === "signup") track("signup");
    }
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);

  return null;
}
