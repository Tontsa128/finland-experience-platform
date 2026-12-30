import { NextResponse } from "next/server";
import { rateLimit, requestKey } from "@/lib/rate-limit";
import { supabaseAdmin } from "@/lib/supabase";
import { notifyOwner } from "@/lib/notify";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const limit = rateLimit(requestKey(request, "contact"), 10, 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000))) } },
    );
  }
  try {
    const body = await request.json();
    if (body.website) return NextResponse.json({ ok: true }); // honeypot
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const message = String(body.message || "").trim().slice(0, 5000);

    if (
      !name ||
      name.length > 100 ||
      !EMAIL_PATTERN.test(email) ||
      email.length > 254 ||
      message.length < 5
    ) {
      return NextResponse.json({ error: "Invalid contact form data." }, { status: 400 });
    }

    // Store first so the message survives even without e-mail configuration.
    const locale = ["fi", "en", "es", "de"].includes(body.locale) ? body.locale : null;
    const { error: storeError } = await supabaseAdmin
      .from("contact_messages")
      .insert({ name, email, message, locale });
    const notified = await notifyOwner(
      "Finland Experience contact request from " + name,
      message + "\n\nCustomer email: " + email,
      email,
    );
    if (storeError && !notified) {
      return NextResponse.json({ error: "Unable to send message." }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to send message." }, { status: 500 });
  }
}
