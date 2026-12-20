import { MONEY } from "@/lib/site";


/** Google requires ads.txt once AdSense is on. Empty until the id is set. */
export function GET() {
  const pub = MONEY.adsenseClient.replace(/^ca-/, "");
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : "";
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
