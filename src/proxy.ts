import { NextResponse, type NextRequest } from "next/server";
import { getAllYearParams, getMakes } from "@/lib/catalog";
import { getComparePairs } from "@/lib/insights";
import { CATEGORIES } from "@/lib/problems";

// Every /cars URL we publish. Anything else gets a real 404 status, so
// search engines don't index empty "soft 404" pages.
const VALID = new Set<string>(["/cars"]);
for (const m of getMakes()) {
  VALID.add(`/cars/${m.slug}`);
  for (const mo of m.models) {
    VALID.add(`/cars/${m.slug}/${mo.slug}`);
    VALID.add(`/cars/${m.slug}/${mo.slug}/best-years`);
  }
}
VALID.add("/compare");
VALID.add("/problems");
for (const c of CATEGORIES) VALID.add(`/problems/${c.slug}`);
for (const p of getComparePairs()) VALID.add(`/compare/${p.slug}`);
for (const p of getAllYearParams()) VALID.add(`/cars/${p.make}/${p.model}/${p.year}`);

const NOT_FOUND_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Page not found | RedFlag Cars</title></head>
<body style="font-family:system-ui,sans-serif;background:#fafaf9;color:#1c1917;text-align:center;padding:64px 16px">
<h1 style="font-size:28px">We don't have that car page (yet)</h1>
<p>We're adding new models all the time.</p>
<p><a href="/cars" style="display:inline-block;background:#dc2626;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600">Browse all car guides</a></p>
</body></html>`;

export function isPublishedCarPath(pathname: string) {
  const path = pathname.replace(/\/opengraph-image(-[\w-]+)?$/, "").replace(/\/$/, "") || "/";
  return VALID.has(path);
}

export function proxy(request: NextRequest) {
  if (isPublishedCarPath(request.nextUrl.pathname)) return NextResponse.next();
  return new NextResponse(NOT_FOUND_HTML, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}

export const config = {
  matcher: ["/cars/:path*", "/compare/:path*", "/problems/:path*"],
};
