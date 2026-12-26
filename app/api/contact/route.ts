import { NextRequest, NextResponse } from "next/server";
import { config, validateContact, sendContact } from "@/lib/contact.mjs";

export const dynamic = "force-dynamic";
const rate = new Map<string, { count:number, until:number }>();
const MAX_BODY = 10000;
const interval = 60_000;

function output(status:number, code:string) {
  return NextResponse.json({ code }, { status, headers: { "Cache-Control":"no-store" } });
}

export function GET() {
  return NextResponse.json({ available: !!config(process.env) }, { headers: { "Cache-Control":"no-store" } });
}

export async function POST(request: NextRequest) {
  const settings = config(process.env);
  if (!settings) return output(503,"unavailable");
  const origin = request.headers.get("origin");
  if (!origin || origin !== request.nextUrl.origin) return output(403,"origin");
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return output(415,"content_type");
  const size = Number(request.headers.get("content-length") ?? 0);
  if (!Number.isFinite(size) || size < 0 || size > MAX_BODY) return output(413,"too_large");
  // A bounded per-process guard; deploy with shared rate limiting for stronger protection.
  const now = Date.now();
  for (const [key,entry] of rate) if (entry.until <= now) rate.delete(key);
  const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rate.has(ip) && rate.size >= 512) return output(429,"rate_limited");
  const entry = rate.get(ip) || { count:0, until:now + interval };
  if (entry.count >= 3) return output(429,"rate_limited");
  rate.set(ip,{ count:entry.count+1, until:entry.until });
  try {
    // Limit the actual body too, not only the Content-Length claim.
    if (!request.body) return output(400,"invalid");
    const reader = request.body.getReader();
    const chunks:Uint8Array[] = [];
    let total=0;
    for (;;) {
      const { value,done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY) { await reader.cancel(); return output(413,"too_large"); }
      chunks.push(value);
    }
    const merged = new Uint8Array(total); let at=0;
    for(const part of chunks){ merged.set(part,at); at += part.byteLength; }
    const input = validateContact(JSON.parse(new TextDecoder().decode(merged)));
    if (!input) return output(400,"invalid");
    // Only report success when the provider confirms an accepted message ID.
    if (!await sendContact(input,settings)) return output(502,"provider_error");
    return output(200,"accepted");
  } catch { return output(502,"cannot_send"); }
}
