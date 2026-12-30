import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token") || "";
  const locale = ["fi", "en", "es", "de"].includes(request.nextUrl.searchParams.get("locale") || "")
    ? request.nextUrl.searchParams.get("locale")!
    : "fi";
  if (!/^[0-9a-f]{64}$/.test(token)) {
    return NextResponse.redirect(`${siteUrl}/${locale}/contact?newsletter=invalid`);
  }
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const { data } = await supabaseAdmin
    .from("newsletter_subscribers")
    .update({ status: "confirmed", confirmed_at: new Date().toISOString(), confirm_token_hash: null })
    .eq("confirm_token_hash", tokenHash)
    .eq("status", "pending")
    .select("id");
  const ok = Boolean(data?.length);
  return NextResponse.redirect(`${siteUrl}/${locale}?newsletter=${ok ? "confirmed" : "invalid"}`);
}
