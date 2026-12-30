import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

/** Uptime/health check: app + database reachability, no sensitive data. */
export async function GET() {
  let database = "unknown";
  try {
    const { error } = await supabaseAdmin.from("site_settings").select("singleton").limit(1);
    database = error ? "error" : "ok";
  } catch {
    database = "error";
  }
  return NextResponse.json(
    { status: database === "ok" ? "ok" : "degraded", database, time: new Date().toISOString() },
    { status: database === "ok" ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
