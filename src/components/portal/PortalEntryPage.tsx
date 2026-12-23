import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Search } from "lucide-react";
import type { PortalEntry, PortalLocale, RouteEntry } from "@/lib/portal-content";

export const portalUi: Record<PortalLocale, {
  explore: string; highlights: string; searchCatalogue: string; readGuide: string;
  bookDirect: string; stops: string; allThemes: string; allSeasons: string; allRoutes: string; allGuides: string;
}> = {
  fi: { explore: "Tutustu kohteisiin", highlights: "Nostot", searchCatalogue: "Hae kohteita katalogista", readGuide: "Lue alueopas", bookDirect: "Varaa aina suoraan paikalliselta palveluntarjoajalta – tarkista hinnat, aukiolo ja saatavuus hänen omalta sivultaan.", stops: "Reitin pysähdykset", allThemes: "Kaikki teemat", allSeasons: "Kaikki vuodenajat", allRoutes: "Kaikki reitit", allGuides: "Kaikki oppaat" },
  en: { explore: "Explore destinations", highlights: "Highlights", searchCatalogue: "Search the catalogue", readGuide: "Read the area guide", bookDirect: "Always book directly with the local provider – check prices, opening hours and availability on their own page.", stops: "Route stops", allThemes: "All themes", allSeasons: "All seasons", allRoutes: "All routes", allGuides: "All guides" },
  es: { explore: "Explorar destinos", highlights: "Destacados", searchCatalogue: "Buscar en el catálogo", readGuide: "Leer la guía de la zona", bookDirect: "Reserva siempre directamente con el proveedor local: comprueba precios, horarios y disponibilidad en su propia página.", stops: "Paradas de la ruta", allThemes: "Todos los temas", allSeasons: "Todas las estaciones", allRoutes: "Todas las rutas", allGuides: "Todas las guías" },
  de: { explore: "Reiseziele entdecken", highlights: "Highlights", searchCatalogue: "Im Katalog suchen", readGuide: "Regionsführer lesen", bookDirect: "Buchen Sie immer direkt beim lokalen Anbieter – Preise, Öffnungszeiten und Verfügbarkeit auf seiner eigenen Seite prüfen.", stops: "Routenstopps", allThemes: "Alle Themen", allSeasons: "Alle Jahreszeiten", allRoutes: "Alle Routen", allGuides: "Alle Führer" },
};

export function PortalCard({ entry, locale, href }: { entry: PortalEntry; locale: PortalLocale; href: string }) {
  return (
    <Link href={href} className="group relative isolate flex min-h-44 overflow-hidden rounded-2xl bg-brand-950 text-white shadow-soft">
      <Image src={entry.image} alt={entry.imageAlt[locale]} fill sizes="(max-width:640px) 100vw,33vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      <span className="mt-auto p-4 sm:p-5">
        <strong className="block font-display text-lg font-bold leading-tight sm:text-xl">{entry.title[locale]}</strong>
        <span className="mt-1 line-clamp-2 block text-xs leading-snug text-white/85">{entry.intro[locale]}</span>
      </span>
    </Link>
  );
}

export function PortalEntryPage({ entry, locale, backHref, backLabel }: {
  entry: PortalEntry | RouteEntry;
  locale: PortalLocale;
  backHref: string;
  backLabel: string;
}) {
  const ui = portalUi[locale];
  const stops = "stops" in entry ? entry.stops[locale] : null;
  return (
    <div className="bg-white">
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <Image src={entry.image} alt={entry.imageAlt[locale]} fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="container-narrow py-16 sm:py-24">
          <Link href={backHref} className="text-xs font-bold uppercase tracking-[.18em] text-white/85 underline underline-offset-4 hover:text-white">{backLabel}</Link>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{entry.title[locale]}</h1>
          {"days" in entry && <p className="mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold">{entry.days[locale]}</p>}
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">{entry.intro[locale]}</p>
        </div>
      </section>
      <section className="container-narrow grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="font-display text-2xl font-bold text-brand-950">{ui.highlights}</h2>
          <ul className="mt-4 space-y-3">
            {entry.highlights[locale].map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-950">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />{item}
              </li>
            ))}
          </ul>
          {stops && (
            <>
              <h2 className="mt-10 font-display text-2xl font-bold text-brand-950">{ui.stops}</h2>
              <ol className="mt-4 space-y-3">
                {stops.map((stop, index) => (
                  <li key={stop} className="flex gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-950 text-xs font-bold text-white">{index + 1}</span>{stop}
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
        <aside className="h-fit rounded-3xl bg-brand-950 p-6 text-white">
          <h2 className="font-display text-xl font-bold">{ui.explore}</h2>
          <p className="mt-2 text-sm leading-6 text-white/85">{ui.bookDirect}</p>
          <Link href={`/${locale}/search?q=${encodeURIComponent(entry.searchQuery)}`} className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-brand-950 transition hover:bg-brand-100">
            <Search className="h-4 w-4" />{ui.searchCatalogue}
          </Link>
          {entry.guidePath && (
            <Link href={`/${locale}/${entry.guidePath}`} className="mt-3 inline-flex items-center gap-1 rounded-full border border-white/40 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10">
              {ui.readGuide}<ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </aside>
      </section>
    </div>
  );
}

export function PortalIndexPage({ title, intro, entries, locale, basePath }: {
  title: string;
  intro: string;
  entries: PortalEntry[];
  locale: PortalLocale;
  basePath: string;
}) {
  return (
    <div className="bg-white">
      <section className="bg-brand-950 text-white">
        <div className="container-narrow py-14 sm:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">{intro}</p>
        </div>
      </section>
      <section className="container-narrow grid gap-4 py-10 sm:grid-cols-2 sm:py-14 lg:grid-cols-3">
        {entries.map((entry) => (
          <PortalCard key={entry.slug} entry={entry} locale={locale} href={`/${locale}/${basePath}/${entry.slug}`} />
        ))}
      </section>
    </div>
  );
}
