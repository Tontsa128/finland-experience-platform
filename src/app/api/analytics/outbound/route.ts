import { NextRequest, NextResponse } from "next/server";
import { rateLimit, requestKey } from "@/lib/rate-limit";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

/** Anonymous outbound-click log: target host/path + source path + locale.
 *  No IP, no user id, no cookies — measurement without tracking people. */
export async function POST(request: NextRequest) {
  const limit = rateLimit(requestKey(request, "outbound"), 60, 60_000);
  if (!limit.ok) return NextResponse.json({ ok: false }, { status: 429 });
  try {
    const body = await request.json();
    const target = new URL(String(body.target || ""));
    if (!/^https?:$/.test(target.protocol)) return NextResponse.json({ ok: false }, { status: 400 });
    const ownHost = request.nextUrl.hostname;
    if (target.hostname === ownHost) return NextResponse.json({ ok: true, skipped: true });
    await supabaseAdmin.from("outbound_clicks").insert({
      target_host: target.hostname.slice(0, 255),
      target_path: target.pathname.slice(0, 500),
      source_path: String(body.sourcePath || "").slice(0, 500) || null,
      locale: ["fi", "en", "es", "de"].includes(body.locale) ? body.locale : null,
      campaign: target.searchParams.get("utm_campaign")?.slice(0, 80) || null,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
