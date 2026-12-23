import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, Check } from "lucide-react";
import { portalLocale, type PortalLocale } from "@/lib/portal-content";
import { buildLocalizedMetadata } from "@/lib/seo";

const copy: Record<PortalLocale, {
  title: string; intro: string; stepsTitle: string; steps: string[]; benefitsTitle: string;
  benefits: string[]; pricingTitle: string; pricing: string; cta: string; login: string;
}> = {
  fi: {
    title: "Yrityksille – näy eurooppalaisille matkailijoille",
    intro: "Finland Experience kokoaa paikalliset matkailupalvelut neljällä kielellä yhteen paikkaan. Matkailija varaa aina suoraan sinulta – me tuomme hänet luoksesi.",
    stepsTitle: "Näin pääset mukaan",
    steps: ["Ota yhteyttä ja kerro yrityksestäsi", "Vahvistamme tiedot ja kuvien käyttöoikeudet yhdessä", "Sivusi julkaistaan neljällä kielellä", "Päivität tietosi itse ja näet asiakasohjaukset"],
    benefitsTitle: "Mitä saat",
    benefits: ["Näkyvyys suomeksi, englanniksi, espanjaksi ja saksaksi", "Omat kuvat ja tekstit – käännökset hoidetaan keskitetysti", "Tapahtumat ja tarjoukset samalle sivulle", "Varaus aina suoraan sinulta, ilman välikäsiä"],
    pricingTitle: "Hinnoittelu",
    pricing: "Peruslistaus on maksuton pilottivaiheessa. Näkyvyyspaketit ja niiden hinnat vahvistetaan ennen kaupallista käynnistystä – kysy lisää yhteydenottolomakkeella.",
    cta: "Ota yhteyttä", login: "Kirjaudu ylläpitoon",
  },
  en: {
    title: "For businesses – be seen by European travellers",
    intro: "Finland Experience brings local travel services together in four languages. Travellers always book directly with you – we bring them to you.",
    stepsTitle: "How to join",
    steps: ["Contact us and tell us about your business", "We verify details and photo rights together", "Your page is published in four languages", "You update your details and see customer referrals"],
    benefitsTitle: "What you get",
    benefits: ["Visibility in Finnish, English, Spanish and German", "Your own photos and texts – translations handled centrally", "Events and offers on the same page", "Bookings always directly with you, no middlemen"],
    pricingTitle: "Pricing",
    pricing: "The basic listing is free during the pilot phase. Visibility packages and prices are confirmed before the commercial launch – ask via the contact form.",
    cta: "Contact us", login: "Log in to admin",
  },
  es: {
    title: "Para empresas: visibilidad ante viajeros europeos",
    intro: "Finland Experience reúne los servicios turísticos locales en cuatro idiomas. El viajero reserva siempre directamente contigo: nosotros lo traemos hasta ti.",
    stepsTitle: "Cómo unirte",
    steps: ["Contáctanos y cuéntanos tu empresa", "Verificamos datos y derechos de fotos juntos", "Tu página se publica en cuatro idiomas", "Actualizas tus datos y ves las derivaciones de clientes"],
    benefitsTitle: "Qué obtienes",
    benefits: ["Visibilidad en finés, inglés, español y alemán", "Tus fotos y textos, traducciones centralizadas", "Eventos y ofertas en la misma página", "Reservas siempre directamente contigo, sin intermediarios"],
    pricingTitle: "Precios",
    pricing: "La ficha básica es gratuita durante la fase piloto. Los paquetes de visibilidad y precios se confirman antes del lanzamiento comercial: pregunta por el formulario de contacto.",
    cta: "Contactar", login: "Acceder a la administración",
  },
  de: {
    title: "Für Unternehmen – sichtbar für europäische Reisende",
    intro: "Finland Experience bringt lokale Reiseangebote in vier Sprachen zusammen. Reisende buchen immer direkt bei Ihnen – wir bringen sie zu Ihnen.",
    stepsTitle: "So machen Sie mit",
    steps: ["Kontaktieren Sie uns und erzählen Sie von Ihrem Unternehmen", "Wir prüfen Daten und Bildrechte gemeinsam", "Ihre Seite erscheint in vier Sprachen", "Sie pflegen Ihre Daten selbst und sehen Kundenvermittlungen"],
    benefitsTitle: "Was Sie erhalten",
    benefits: ["Sichtbarkeit auf Finnisch, Englisch, Spanisch und Deutsch", "Eigene Fotos und Texte – Übersetzungen zentral", "Veranstaltungen und Angebote auf derselben Seite", "Buchungen immer direkt bei Ihnen, ohne Zwischenhändler"],
    pricingTitle: "Preise",
    pricing: "Der Basiseintrag ist in der Pilotphase kostenlos. Sichtbarkeitspakete und Preise werden vor dem kommerziellen Start bestätigt – fragen Sie über das Kontaktformular.",
    cta: "Kontakt aufnehmen", login: "Zur Verwaltung anmelden",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = portalLocale((await params).locale);
  return buildLocalizedMetadata({ locale, title: copy[locale].title + " | Finland Experience", description: copy[locale].intro, path: "for-businesses" });
}

export default async function ForBusinessesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = portalLocale((await params).locale);
  setRequestLocale(locale);
  const t = copy[locale];
  return (
    <div className="bg-white">
      <section className="bg-brand-950 text-white">
        <div className="container-narrow py-14 sm:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">{t.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href={`/${locale}/contact`} className="inline-flex items-center gap-1 rounded-full bg-white px-5 py-3 text-xs font-bold text-brand-950 transition hover:bg-brand-100">{t.cta}<ArrowRight className="h-4 w-4" /></Link>
            <Link href="/admin/login" className="inline-flex items-center gap-1 rounded-full border border-white/40 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/10">{t.login}</Link>
          </div>
        </div>
      </section>
      <section className="container-narrow grid gap-10 py-10 sm:py-14 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-brand-950">{t.stepsTitle}</h2>
          <ol className="mt-4 space-y-3">
            {t.steps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-brand-950">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-950 text-xs font-bold text-white">{index + 1}</span>{step}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-brand-950">{t.benefitsTitle}</h2>
          <ul className="mt-4 space-y-3">
            {t.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-950">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />{benefit}
              </li>
            ))}
          </ul>
          <h2 className="mt-10 font-display text-2xl font-bold text-brand-950">{t.pricingTitle}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{t.pricing}</p>
        </div>
      </section>
    </div>
  );
}
