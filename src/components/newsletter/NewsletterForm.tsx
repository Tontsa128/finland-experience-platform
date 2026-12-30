"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const copy: Record<string, { placeholder: string; cta: string; done: string; error: string; note: string }> = {
  fi: { placeholder: "Sähköpostiosoitteesi", cta: "Tilaa uutiskirje", done: "Kiitos! Vahvista tilaus sähköpostiisi lähetetystä linkistä.", error: "Tarkista sähköpostiosoite ja yritä uudelleen.", note: "Vahvistamme tilauksen sähköpostilla (double opt-in). Ei roskapostia." },
  en: { placeholder: "Your email address", cta: "Subscribe", done: "Thank you! Confirm via the link sent to your email.", error: "Check the email address and try again.", note: "We confirm by email (double opt-in). No spam." },
  es: { placeholder: "Tu correo electrónico", cta: "Suscribirse", done: "¡Gracias! Confirma con el enlace enviado a tu correo.", error: "Comprueba el correo e inténtalo de nuevo.", note: "Confirmamos por correo (doble opt-in). Sin spam." },
  de: { placeholder: "Ihre E-Mail-Adresse", cta: "Abonnieren", done: "Danke! Bestätigen Sie über den Link in Ihrer E-Mail.", error: "Bitte E-Mail-Adresse prüfen und erneut versuchen.", note: "Bestätigung per E-Mail (Double Opt-in). Kein Spam." },
};

export function NewsletterForm({ locale }: { locale: string }) {
  const t = copy[locale] ?? copy.en;
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("sending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale }),
      });
      setState(response.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return <p className="mt-5 flex items-center gap-2 font-semibold text-emerald-200"><CheckCircle2 className="h-5 w-5" />{t.done}</p>;
  }
  return (
    <form onSubmit={submit} className="mt-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-email">{t.placeholder}</label>
        <input
          id="newsletter-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder={t.placeholder} autoComplete="email"
          className="min-h-12 flex-1 rounded-full border border-white/30 bg-white/10 px-5 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/70"
        />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button type="submit" disabled={state === "sending"} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-bold text-brand-950 transition hover:bg-brand-50 disabled:opacity-60">
          {t.cta}<ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {state === "error" ? <p className="mt-3 text-sm font-semibold text-red-200">{t.error}</p> : null}
      <p className="mt-3 text-xs text-white/70">{t.note}</p>
    </form>
  );
}
