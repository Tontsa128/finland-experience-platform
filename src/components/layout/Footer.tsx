"use client";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { MapPin } from "lucide-react";

/**
 * Footer: brand column + three clearly grouped link columns
 * (Explore / Plan / Company & help). Every route removed from the
 * condensed header navigation stays reachable here. The visible brand
 * line is neutral ("Finland Experience · Salo, Finland"); the data
 * controller is named in the privacy policy, linked right below it.
 */
export function Footer() {
  const t = useTranslations("footer");
  const n = useTranslations("nav");
  const c = useTranslations("common");
  const locale = useLocale();

  const L = (fi: string, en: string, es: string, de: string) =>
    locale === "fi" ? fi : locale === "es" ? es : locale === "de" ? de : en;

  const columns: { heading: string; links: { label: string; href: string }[] }[] = [
    {
      heading: L("Tutustu", "Explore", "Descubre", "Entdecken"),
      links: [
        { label: n("destinations"), href: "destinations" },
        { label: n("accommodations"), href: "accommodations" },
        { label: n("experiences"), href: "experiences" },
        { label: n("sauna"), href: "sauna" },
        { label: n("events"), href: "events" },
        { label: L("Kartta", "Map", "Mapa", "Karte"), href: "map" },
        { label: n("coastalFinland"), href: "coastal-finland" },
      ],
    },
    {
      heading: L("Suunnittele", "Plan", "Planifica", "Planen"),
      links: [
        { label: n("plan"), href: "plan" },
        { label: L("Teemat", "Themes", "Temas", "Themen"), href: "themes" },
        { label: L("Reitit", "Routes", "Rutas", "Routen"), href: "routes" },
        { label: L("Caravaani", "Caravan", "Caravana", "Wohnmobil"), href: "caravan" },
        { label: L("Vuodenajat", "Seasons", "Estaciones", "Jahreszeiten"), href: "seasons" },
        { label: L("Oppaat", "Guides", "Guías", "Führer"), href: "guides" },
        { label: L("Käytännön matkaopas", "Practical travel guide", "Guía práctica de viaje", "Praktischer Reiseführer"), href: "travel-guide" },
        { label: n("blog"), href: "blog" },
      ],
    },
    {
      heading: L("Yritys ja apu", "Company & help", "Empresa y ayuda", "Unternehmen & Hilfe"),
      links: [
        { label: t("about"), href: "about" },
        { label: L("Yrityksille", "For businesses", "Para empresas", "Für Unternehmen"), href: "for-businesses" },
        { label: n("contact"), href: "contact" },
        { label: L("Oma tili", "My account", "Mi cuenta", "Mein Konto"), href: "account/login" },
        { label: L("Usein kysytyt kysymykset", "FAQ", "Preguntas frecuentes", "FAQ"), href: "faq" },
        { label: t("privacy"), href: "privacy" },
        { label: t("terms"), href: "terms" },
        { label: L("Saavutettavuusseloste", "Accessibility statement", "Declaración de accesibilidad", "Erklärung zur Barrierefreiheit"), href: "accessibility" },
        { label: L("Kuvien lähteet", "Photo credits", "Créditos de fotos", "Bildnachweise"), href: "photo-credits" },
      ],
    },
  ];

  return (
    <footer className="bg-navy text-white">
      <div className="container-narrow grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <span aria-hidden="true" className="relative block h-8 w-12 shrink-0 overflow-hidden rounded-[4px] bg-white">
              <span className="absolute inset-y-0 left-[30%] w-[18%] bg-navy" />
              <span className="absolute inset-x-0 top-[40%] h-[20%] bg-navy" />
            </span>
            <span className="font-display text-xl font-bold">{c("siteName")}</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-brand-100">{t("aboutText")}</p>
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-white">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            Finland Experience · Salo, Finland
          </p>
          <p className="mt-2 text-xs leading-5 text-brand-200">
            <Link href={`/${locale}/privacy`} className="underline underline-offset-2 hover:text-white">
              {L(
                "Rekisterinpitäjän tiedot tietosuojaselosteessa",
                "Data controller details in the privacy policy",
                "Datos del responsable del tratamiento en la política de privacidad",
                "Angaben zum Verantwortlichen in der Datenschutzerklärung",
              )}
            </Link>
          </p>
          <Link href={`/${locale}/contact`} className="mt-4 inline-flex min-h-11 items-center rounded-full border border-white/30 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10">
            {L("Avaa yhteydenottolomake", "Open contact form", "Abrir formulario de contacto", "Kontaktformular öffnen")}
          </Link>
        </div>

        {columns.map((column) => (
          <div key={column.heading}>
            <h3 className="mb-4 font-semibold">{column.heading}</h3>
            <nav className="space-y-2 text-sm text-brand-100" aria-label={column.heading}>
              {column.links.map((link) => (
                <Link key={link.href} href={`/${locale}/${link.href}`} className="block py-0.5 hover:text-white">
                  {link.label}
                </Link>
              ))}
              {column === columns[2] && (
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-cookie-settings"))}
                  className="block py-0.5 text-left hover:text-white"
                >
                  {L("Evästeasetukset", "Cookie settings", "Preferencias de cookies", "Cookie-Einstellungen")}
                </button>
              )}
            </nav>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-brand-100">
        <nav aria-label={L("Kielivalinta", "Language", "Idioma", "Sprache")} className="mb-3 flex items-center justify-center gap-2 font-bold">
          {(["es", "fi", "en", "de"] as const).map((code) => (
            <Link key={code} href={`/${code}`} aria-current={code === locale ? "page" : undefined} className={code === locale ? "rounded-full bg-sun px-3 py-1.5 text-ink" : "rounded-full border border-white/30 px-3 py-1.5 hover:bg-white/10"}>
              {code.toUpperCase()}
            </Link>
          ))}
        </nav>
        © {new Date().getFullYear()} {c("siteName")} · Salo, Finland · {t("rights")}
      </div>
    </footer>
  );
}
