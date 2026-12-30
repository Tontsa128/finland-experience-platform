import { createHash, randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { rateLimit, requestKey } from "@/lib/rate-limit";
import { supabaseAdmin } from "@/lib/supabase";
import { sendEmail } from "@/lib/notify";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const copy: Record<string, { subject: string; body: (link: string) => string }> = {
  fi: { subject: "Vahvista uutiskirjeen tilaus – Finland Experience", body: (l) => `Tervetuloa Finland Experience -uutiskirjeen tilaajaksi.\n\nVahvista tilaus avaamalla tämä linkki:\n${l}\n\nJos et tilannut uutiskirjettä, jätä tämä viesti huomiotta.` },
  en: { subject: "Confirm your newsletter subscription – Finland Experience", body: (l) => `Welcome to the Finland Experience newsletter.\n\nConfirm your subscription by opening this link:\n${l}\n\nIf you did not subscribe, ignore this message.` },
  es: { subject: "Confirma tu suscripción al boletín – Finland Experience", body: (l) => `Bienvenido al boletín de Finland Experience.\n\nConfirma tu suscripción abriendo este enlace:\n${l}\n\nSi no te suscribiste, ignora este mensaje.` },
  de: { subject: "Bestätigen Sie Ihr Newsletter-Abonnement – Finland Experience", body: (l) => `Willkommen beim Finland Experience Newsletter.\n\nBestätigen Sie Ihr Abonnement über diesen Link:\n${l}\n\nWenn Sie sich nicht angemeldet haben, ignorieren Sie diese Nachricht.` },
};

/** Newsletter double opt-in. Stores pending subscriber, e-mails confirm link. */
export async function POST(request: NextRequest) {
  const limit = rateLimit(requestKey(request, "newsletter"), 10, 60_000);
  if (!limit.ok) return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  try {
    const body = await request.json();
    if (body.website) return NextResponse.json({ ok: true });
    const email = String(body.email || "").trim().toLowerCase();
    const locale = ["fi", "en", "es", "de"].includes(body.locale) ? body.locale : "fi";
    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }
    const token = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const { error } = await supabaseAdmin.from("newsletter_subscribers").upsert(
      { email, locale, status: "pending", confirm_token_hash: tokenHash },
      { onConflict: "email" },
    );
    if (error) return NextResponse.json({ error: "Subscription failed. Please try again later." }, { status: 500 });
    const link = `${siteUrl}/api/newsletter/confirm?token=${token}&locale=${locale}`;
    const sent = await sendEmail(email, copy[locale].subject, copy[locale].body(link));
    return NextResponse.json({ ok: true, confirmationEmailSent: sent });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
