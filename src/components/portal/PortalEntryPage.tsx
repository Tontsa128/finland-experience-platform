import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Lightbulb, MapPin, Search } from "lucide-react";
import type { PortalEntry, PortalLocale, RouteEntry } from "@/lib/portal-content";
import { practicalBasics, practicalBasicsTitle, practicalGlossary, practicalGlossaryTitle } from "@/lib/portal-content";
import { portalSubpages } from "@/lib/portal-subpages";
import { getPublishedDestinations, getPublishedExperiences, getPublishedProperties } from "@/lib/public-content";
import { destinations as fallbackDestinations, cabins as fallbackCabins, experiences as fallbackExperiences } from "@/lib/data";
import { searchAdvisorCatalog } from "@/lib/travel-advisor-search";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { resolveEventImage } from "@/lib/event-images";
import { eventLocation, formatEventRange, helsinkiToday, isEventPast, sortEventsForListing } from "@/lib/event-dates";
import { placeDetails } from "@/lib/place-details";

export const portalUi: Record<PortalLocale, {
  explore: string; highlights: string; searchCatalogue: string; readGuide: string;
  bookDirect: string; stops: string; allThemes: string; allSeasons: string; allRoutes: string; allGuides: string;
  picks: string; picksText: string; events: string; allEvents: string; tips: string;
}> = {
  fi: { explore: "Tutustu kohteisiin", highlights: "Mitä kannattaa tehdä", searchCatalogue: "Hae kohteita katalogista", readGuide: "Lue alueopas", bookDirect: "Varaa aina suoraan paikalliselta palveluntarjoajalta – tarkista hinnat, aukiolo ja saatavuus hänen omalta sivultaan.", stops: "Reitin pysähdykset", allThemes: "Kaikki teemat", allSeasons: "Kaikki vuodenajat", allRoutes: "Kaikki reitit", allGuides: "Kaikki oppaat", picks: "Mihin kannattaa mennä", picksText: "Kohteet tarkistetusta katalogistamme tähän teemaan.", events: "Tapahtumia tähän aikaan ja teemaan", allEvents: "Kaikki tapahtumat", tips: "Käytännön vinkit" },
  en: { explore: "Explore destinations", highlights: "What to do", searchCatalogue: "Search the catalogue", readGuide: "Read the area guide", bookDirect: "Always book directly with the local provider – check prices, opening hours and availability on their own page.", stops: "Route stops", allThemes: "All themes", allSeasons: "All seasons", allRoutes: "All routes", allGuides: "All guides", picks: "Where to go", picksText: "Places from our verified catalogue for this theme.", events: "Events for this time and theme", allEvents: "All events", tips: "Practical tips" },
  es: { explore: "Explorar destinos", highlights: "Qué hacer", searchCatalogue: "Buscar en el catálogo", readGuide: "Leer la guía de la zona", bookDirect: "Reserva siempre directamente con el proveedor local: comprueba precios, horarios y disponibilidad en su propia página.", stops: "Paradas de la ruta", allThemes: "Todos los temas", allSeasons: "Todas las estaciones", allRoutes: "Todas las rutas", allGuides: "Todas las guías", picks: "Adónde ir", picksText: "Lugares de nuestro catálogo verificado para este tema.", events: "Eventos para esta época y tema", allEvents: "Todos los eventos", tips: "Consejos prácticos" },
  de: { explore: "Reiseziele entdecken", highlights: "Was man tun kann", searchCatalogue: "Im Katalog suchen", readGuide: "Regionsführer lesen", bookDirect: "Buchen Sie immer direkt beim lokalen Anbieter – Preise, Öffnungszeiten und Verfügbarkeit auf seiner eigenen Seite prüfen.", stops: "Routenstopps", allThemes: "Alle Themen", allSeasons: "Alle Jahreszeiten", allRoutes: "Alle Routen", allGuides: "Alle Führer", picks: "Wohin es sich lohnt", picksText: "Orte aus unserem geprüften Katalog zu diesem Thema.", events: "Veranstaltungen zu dieser Zeit und diesem Thema", allEvents: "Alle Veranstaltungen", tips: "Praktische Tipps" },
};

export function PortalCard({ entry, locale, href }: { entry: PortalEntry; locale: PortalLocale; href: string }) {
  const curation = "curation" in entry ? (entry as RouteEntry).curation : null;
  return (
    <Link href={href} className="group relative isolate flex min-h-44 min-w-0 overflow-hidden rounded-2xl bg-brand-950 text-white shadow-soft">
      <Image src={entry.image} alt={entry.imageAlt[locale]} fill sizes="(max-width:640px) 100vw,33vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      <span className="mt-auto w-full min-w-0 p-4 sm:p-5">
        <strong className="block break-words font-display text-lg font-bold leading-tight sm:text-xl">{entry.title[locale]}</strong>
        {curation && <span className="mt-1 inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">{curation.label[locale]}</span>}
        <span className="mt-1 line-clamp-2 block break-words text-xs leading-snug text-white/85">{entry.intro[locale]}</span>
      </span>
    </Link>
  );
}

export async function PortalEntryPage({ entry, locale, backHref, backLabel }: {
  entry: PortalEntry | RouteEntry;
  locale: PortalLocale;
  backHref: string;
  backLabel: string;
}) {
  const ui = portalUi[locale];
  const stops = "stops" in entry ? entry.stops[locale] : null;
  const curation = "curation" in entry ? entry.curation : null;
  const extra = portalSubpages[entry.slug];

  const [cmsDestinations, cmsCabins, cmsExperiences] = await Promise.all([
    getPublishedDestinations(), getPublishedProperties(), getPublishedExperiences(),
  ]);
  const catalogDestinations = cmsDestinations.length ? cmsDestinations : fallbackDestinations;
  const catalogCabins = cmsCabins.length ? cmsCabins : fallbackCabins;
  const catalogExperiences = cmsExperiences.length ? cmsExperiences : fallbackExperiences;
  const catalog = {
    destinations: catalogDestinations.filter((i) => i.verified !== false).map((i) => ({ slug: i.slug, name: i.name, description: i.shortDescription, tags: i.tags || [], activities: i.activities || [], image: i.images?.[0], href: `/${locale}/destinations/${i.slug}` })),
    accommodations: catalogCabins.filter((i) => i.verified !== false).map((i) => ({ slug: i.slug, name: i.name, description: i.description, location: i.location, features: i.features || [], image: i.images?.[0], href: `/${locale}/accommodations/${i.slug}` })),
    experiences: catalogExperiences.filter((i) => i.verified !== false).map((i) => ({ slug: i.slug, name: i.name, description: i.shortDescription, region: i.region, tags: [i.category, ...(i.audienceTags ?? []), ...(i.experienceTags ?? []), ...(i.seasonTags ?? [])], image: i.images?.[0], href: `/${locale}/experiences/${i.slug}` })),
  };
  const picks = searchAdvisorCatalog(catalog, entry.searchQuery, locale, 6).recommendations;

  const today = helsinkiToday();
  const monthOf = (iso: string) => Number(iso.slice(5, 7));
  const events = varsinaissuomiEvents
    .filter((event) => !isEventPast(event, today))
    .filter((event) => {
      if (extra?.eventMonths) {
        // Event belongs to the season if it starts or ends in its months,
        // or spans across one of them.
        const start = event.start, end = event.end || event.start;
        return extra.eventMonths.some((m) => {
          const mm = String(m).padStart(2, "0");
          return monthOf(start) === m || monthOf(end) === m ||
            (start.slice(5) <= `${mm}-31` && end.slice(5) >= `${mm}-01` && start.slice(0, 4) === end.slice(0, 4));
        });
      }
      if (extra?.eventCategories) return extra.eventCategories.includes(event.category);
      return true;
    });
  const themedEvents = sortEventsForListing(events, today).slice(0, 4);

  return (
    <div className="bg-white">
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <Image src={entry.image} alt={entry.imageAlt[locale]} fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="container-narrow py-16 sm:py-24">
          <Link href={backHref} className="text-xs font-bold uppercase tracking-[.18em] text-white/85 underline underline-offset-4 hover:text-white">{backLabel}</Link>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{entry.title[locale]}</h1>
          {"days" in entry && <p className="mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold">{entry.days[locale]}</p>}
          {curation && <p className="ml-2 mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold">{curation.label[locale]}</p>}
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
              {curation && <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"><strong>{curation.label[locale]}.</strong> {curation.note[locale]}</p>}
            </>
          )}
          {entry.slug === "practical-finland" && (
            <>
              <h2 className="mt-10 font-display text-2xl font-bold text-brand-950">{practicalGlossaryTitle[locale]}</h2>
              <dl className="mt-4 space-y-3">
                {practicalGlossary.map((item) => (
                  <div key={item.term.fi} className="rounded-2xl border border-slate-200 px-4 py-3">
                    <dt className="text-sm font-bold text-brand-950">{item.term[locale]}</dt>
                    <dd className="mt-1 text-sm leading-6 text-slate-700">{item.explanation[locale]}</dd>
                  </div>
                ))}
              </dl>
              <h2 className="mt-10 font-display text-2xl font-bold text-brand-950">{practicalBasicsTitle[locale]}</h2>
              <ul className="mt-4 space-y-3">
                {practicalBasics[locale].map((fact) => (
                  <li key={fact} className="flex gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm leading-6 text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />{fact}
                  </li>
                ))}
              </ul>
            </>
          )}
          {extra && (
            <>
              <h2 className="mt-10 font-display text-2xl font-bold text-brand-950">{ui.tips}</h2>
              <ul className="mt-4 space-y-3">
                {extra.tips[locale].map((tip) => (
                  <li key={tip} className="flex gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm leading-6 text-slate-700">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />{tip}
                  </li>
                ))}
              </ul>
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
      {entry.slug === "cycling" && (
        <section className="container-narrow pb-10 sm:pb-14">
          <h2 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">{locale === "fi" ? "Pyöräilyreitit ja ohjeet" : locale === "es" ? "Rutas ciclistas y consejos" : locale === "de" ? "Radrouten und Hinweise" : "Cycling routes and guidance"}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {placeDetails.filter((place) => place.group === "cycling").map((place) => (
              <Link key={place.slug} href={`/${locale}/places/${place.slug}`} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1">
                <div className="relative aspect-[16/9] overflow-hidden"><Image src={place.image} alt={place.title[locale]} fill sizes="(max-width:640px) 100vw,25vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="p-4"><h3 className="font-display text-base font-bold leading-tight text-brand-950">{place.title[locale]}</h3><p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{place.intro[locale]}</p></div>
              </Link>
            ))}
          </div>
        </section>
      )}
      {picks.length > 0 && (
        <section className="container-narrow pb-10 sm:pb-14">
          <h2 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">{ui.picks}</h2>
          <p className="mt-2 text-sm text-slate-600">{ui.picksText}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {picks.map((pick) => (
              <Link key={pick.type + pick.slug} href={pick.href || `/${locale}/search?q=${encodeURIComponent(entry.searchQuery)}`} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1">
                {pick.image && (
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={pick.image} alt={pick.name || pick.slug} fill sizes="(max-width:640px) 100vw,33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-display text-base font-bold leading-tight text-brand-950">{pick.name}</h3>
                  {pick.meta && <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-500"><MapPin className="h-3 w-3" />{pick.meta}</p>}
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{pick.reason}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      {themedEvents.length > 0 && (
        <section className="container-narrow pb-12 sm:pb-16">
          <div className="mb-4 flex items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">{ui.events}</h2>
            <Link href={`/${locale}/events`} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-900 hover:text-brand-600">{ui.allEvents}<ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {themedEvents.map((event) => {
              const resolved = resolveEventImage(event);
              return (
                <Link key={event.id} href={`/${locale}/events/${event.id}`} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={resolved.image} alt={event.title[locale] || event.title.en} fill sizes="(max-width:640px) 100vw,25vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-950/85 px-2.5 py-1 text-[10px] font-bold text-white">
                      <CalendarDays className="h-3 w-3" />{formatEventRange(event.start, event.end, locale)}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold leading-tight text-brand-950">{event.title[locale] || event.title.en}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-500"><MapPin className="h-3 w-3" />{event.locality} · {eventLocation(event, locale)}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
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
