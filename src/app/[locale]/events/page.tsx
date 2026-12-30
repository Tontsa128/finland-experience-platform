import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import type { Locale } from "@/types";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { resolveEventImage } from "@/lib/event-images";
import { EventImageDisplay } from "@/components/events/EventImageDisplay";
import { getPublishedEvents } from "@/lib/public-events";
import { eventDay, eventLocation, formatEventRange, helsinkiToday, isEventPast, isThisWeek, mergeEvents, sortEventsForListing } from "@/lib/event-dates";
import { photoCredits, photoLibrary } from "@/lib/photo-library";
import { buildLocalizedMetadata } from "@/lib/seo";
import { ThemedCardImage } from "@/components/ThemedCardImage";

const heroImage = "https://cdn-datahub.visitfinland.com/images/2c7e7830-f614-11f0-ad78-29bd5b45e175.jpeg?s=1800";

function localizedEventText(value: LocalizedContent<string>, locale: Locale): string {
  const localized = value[locale]?.trim();
  if (localized) return localized;
  // Use English as the neutral fallback, never Finnish on EN/ES routes.
  return value.en?.trim() || "";
}

// Fresh on every request (well within the hourly freshness requirement):
// ended events drop out and "this week" rolls over on the Helsinki day.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const copy = locale === "fi"
    ? { title: "Tapahtumat Varsinais-Suomessa | Finland Experience", description: "Varsinais-Suomen tulevat tapahtumat aikajärjestyksessä ja linkit järjestäjien ajantasaisiin kalentereihin." }
    : locale === "es"
      ? { title: "Eventos en Varsinais-Suomi | Finland Experience", description: "Próximos eventos en Varsinais-Suomi, suroeste de Finlandia, por fecha y con enlaces a los calendarios oficiales." }
      : locale === "de"
        ? { title: "Veranstaltungen in Varsinais-Suomi | Finland Experience", description: "Kommende Veranstaltungen in Varsinais-Suomi, Südwestfinnland, nach Datum und mit Links zu den offiziellen Kalendern." }
        : { title: "Events in Varsinais-Suomi | Finland Experience", description: "Upcoming events in Varsinais-Suomi, Southwest Finland, in date order with links to official organizer calendars." };
  return buildLocalizedMetadata({ locale, title: copy.title, description: copy.description, path: "events", image: heroImage });
}

export default async function EventsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ when?: string; locality?: string }> }) {
  const [{ locale: rawLocale }, query] = await Promise.all([params, searchParams]);
  const locale = rawLocale as Locale;
  const today = helsinkiToday();
  const managedEvents = await getPublishedEvents();
  const hasTitle = <T extends { title: LocalizedContent<string> }>(event: T) => Boolean(localizedEventText(event.title, locale));
  const curated = varsinaissuomiEvents.filter((event) => !isEventPast(event, today) && hasTitle(event));
  const curatedIds = new Set(curated.map((event) => event.id));
  // CMS + curated merged, deduped by id (curated wins: it has the detail
  // page). Default order is time: starting soon first, then ongoing events
  // soonest-ending first (sortEventsForListing) — locality is a filter.
  const allEvents = sortEventsForListing(
    mergeEvents(curated, managedEvents.filter((event) => !isEventPast(event, today) && hasTitle(event))),
    today,
  );
  const localityOf = (event: (typeof allEvents)[number]) =>
    "locality" in event && event.locality ? String(event.locality) : event.location.split(",").pop()?.trim() || "";
  const localities = Array.from(new Set(allEvents.map(localityOf).filter(Boolean))).sort((a, b) => a.localeCompare(b, "fi"));

  const when = ["today", "week", "month"].includes(query.when ?? "") ? query.when : "all";
  const locality = query.locality && localities.includes(query.locality) ? query.locality : "";
  const monthEnd = `${today.slice(0, 8)}${String(new Date(Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)), 0)).getUTCDate()).padStart(2, "0")}`;
  const events = allEvents.filter((event) => {
    if (locality && localityOf(event) !== locality) return false;
    if (when === "today") return eventDay(event.start) <= today;
    if (when === "week") return isThisWeek(event, today);
    if (when === "month") return eventDay(event.start) <= monthEnd;
    return true;
  });

  const eventSchema = events.slice(0, 40).map((event) => ({
    "@type": "Event",
    name: localizedEventText(event.title, locale),
    startDate: event.start,
    endDate: event.end || event.start,
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: eventLocation(event, locale), address: { "@type": "PostalAddress", addressCountry: "FI" } },
    url: event.url,
    ...(event.image ? { image: event.image } : {}),
  }));

  const copy = locale === "fi"
    ? {
        eyebrow: "Varsinais-Suomi",
        title: "Tapahtumat, joiden vuoksi kannattaa jäädä yöksi.",
        intro: "Varsinais-Suomen tulevat tapahtumat virallisista kalentereista, lähimmät ensin.",
        verifyNote: "Tiedot muuttuvat, joten tarkista ohjelma, liput ja muutokset aina järjestäjän omalta sivulta ennen lähtöä.",
        whenLabel: "Ajankohta", localityLabel: "Paikkakunta", allLocalities: "Kaikki paikkakunnat", filterToday: "Tänään", filterWeek: "Tällä viikolla", filterMonth: "Tässä kuussa", filterAll: "Kaikki tulevat", applyFilters: "Suodata", clearFilters: "Tyhjennä suodattimet", results: "{n} tapahtumaa", empty: "Ei tapahtumia näillä suodattimilla. Kokeile toista ajankohtaa tai paikkakuntaa.", photo: "Kuva", mathildedalAlt: "Mathildedalin satama auringonlaskussa", naantaliAlt: "Naantalin satama ja kirkko",
        all: "Katso ajantasaiset tapahtumat",
        month: "Tapahtumat",
        provider: "Siirry järjestäjän sivulle",
        mathildedalTitle: "Syksy, joulu ja uusi vuosi",
        mathildedalText: "Mathildedalin oma tapahtumasivu päivittyy jatkuvasti. Sieltä löydät kylän pienempiä jooga-, sauna-, ravintola- ja kulttuuritapahtumia.",
        mathildedalCta: "Visit Mathildedalin tapahtumat",
        naantaliTitle: "Naantalin tapahtumakalenteri",
        naantaliText: "Naantalin tapahtumat päivittyvät Visit Naantalin kalenteriin. Tarkista aina järjestäjän oma sivu ennen matkaa.",
        naantaliCta: "Visit Naantalin tapahtumat",
        verifyTitle: "Tarkista ajantasainen kalenteri ennen matkaa",
        verifyText: "Finland Experience Platform toimii inspiraatio- ja löytöpalveluna. Tapahtuman järjestäjä vastaa tapahtumasta, lipuista, varauksista ja maksuista.",
        verifyCta: "Tutustu Naantalin kohteisiin",
      }
    : locale === "es"
      ? {
          eyebrow: "Varsinais-Suomi",
          title: "Eventos que hacen que quieras quedarte una noche más.",
          intro: "Próximos eventos de Varsinais-Suomi de calendarios oficiales, los más cercanos primero.",
          verifyNote: "Los datos cambian, así que comprueba el programa, las entradas y posibles cambios en la web del organizador antes de viajar.",
          whenLabel: "Cuándo", localityLabel: "Localidad", allLocalities: "Todas las localidades", filterToday: "Hoy", filterWeek: "Esta semana", filterMonth: "Este mes", filterAll: "Todos los próximos", applyFilters: "Filtrar", clearFilters: "Borrar filtros", results: "{n} eventos", empty: "No hay eventos con estos filtros. Prueba otra fecha u otra localidad.", photo: "Foto", mathildedalAlt: "Puerto de Mathildedal al atardecer", naantaliAlt: "Puerto e iglesia de Naantali",
          all: "Ver eventos actualizados",
          month: "Eventos",
          provider: "Ir a la página del organizador",
          mathildedalTitle: "Otoño, Navidad y Año Nuevo",
          mathildedalText: "La página de eventos de Mathildedal se actualiza con actividades de yoga, sauna, restaurantes y vida local.",
          mathildedalCta: "Eventos de Visit Mathildedal",
          naantaliTitle: "Calendario de eventos de Naantali",
          naantaliText: "Los eventos de Naantali se actualizan en Visit Naantali. Comprueba siempre la web del organizador.",
          naantaliCta: "Eventos de Visit Naantali",
          verifyTitle: "Comprueba el calendario actualizado antes de viajar",
          verifyText: "Finland Experience Platform es un servicio de inspiración y descubrimiento. El organizador responde de eventos, entradas, reservas y pagos.",
          verifyCta: "Descubre Naantali",
        }
      : locale === "de"
        ? {
            eyebrow: "Varsinais-Suomi",
            title: "Veranstaltungen, für die sich eine Nacht mehr lohnt.",
            intro: "Kommende Veranstaltungen in Varsinais-Suomi aus offiziellen Kalendern, die nächsten zuerst.",
            verifyNote: "Angaben können sich ändern – Programm, Tickets und Änderungen bitte vor der Reise auf der Seite des Veranstalters prüfen.",
            whenLabel: "Zeitraum", localityLabel: "Ort", allLocalities: "Alle Orte", filterToday: "Heute", filterWeek: "Diese Woche", filterMonth: "Dieser Monat", filterAll: "Alle kommenden", applyFilters: "Filtern", clearFilters: "Filter zurücksetzen", results: "{n} Veranstaltungen", empty: "Keine Veranstaltungen mit diesen Filtern. Bitte anderen Zeitraum oder Ort wählen.", photo: "Foto", mathildedalAlt: "Hafen von Mathildedal bei Sonnenuntergang", naantaliAlt: "Hafen und Kirche von Naantali",
            all: "Aktuelle Veranstaltungen ansehen",
            month: "Veranstaltungen",
            provider: "Zur Seite des Veranstalters",
            mathildedalTitle: "Herbst, Weihnachten & Neujahr",
            mathildedalText: "Die Veranstaltungsseite von Mathildedal wird laufend aktualisiert.",
            mathildedalCta: "Veranstaltungen in Mathildedal",
            naantaliTitle: "Veranstaltungskalender Naantali",
            naantaliText: "Veranstaltungen in Naantali werden bei Visit Naantali aktualisiert.",
            naantaliCta: "Veranstaltungen in Naantali",
            verifyTitle: "Prüfen Sie den aktuellen Kalender vor der Reise",
            verifyText: "Finland Experience Platform ist ein Inspirations- und Entdeckungsdienst. Veranstalter sind für Veranstaltungen, Tickets, Buchungen und Zahlungen verantwortlich.",
            verifyCta: "Naantali entdecken",
          }
        : {
          eyebrow: "Varsinais-Suomi",
          title: "Events worth staying an extra night for.",
          intro: "Upcoming events in Varsinais-Suomi from official calendars, soonest first.",
          verifyNote: "Details can change, so always check the programme, tickets and any changes on the organizer's own page before travelling.",
          whenLabel: "When", localityLabel: "Locality", allLocalities: "All localities", filterToday: "Today", filterWeek: "This week", filterMonth: "This month", filterAll: "All upcoming", applyFilters: "Filter", clearFilters: "Clear filters", results: "{n} events", empty: "No events match these filters. Try another time period or locality.", photo: "Photo", mathildedalAlt: "Mathildedal harbour at sunset", naantaliAlt: "Naantali harbour and church",
          all: "See current events",
          month: "Events",
          provider: "Visit organizer",
          mathildedalTitle: "Autumn, Christmas & New Year",
          mathildedalText: "Mathildedal's own event page is updated with smaller yoga, sauna, restaurant and village events.",
          mathildedalCta: "Visit Mathildedal events",
          naantaliTitle: "Naantali's event calendar",
          naantaliText: "Naantali events are updated on Visit Naantali. Always check the organizer's own website before travelling.",
          naantaliCta: "Visit Naantali events",
          verifyTitle: "Check the current calendar before travelling",
          verifyText: "Finland Experience Platform is an inspiration and discovery service. Organizers are responsible for events, tickets, reservations and payments.",
          verifyCta: "Explore Naantali",
        };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": eventSchema }).replace(/</g, "\\u003c") }} />
      <section className="relative min-h-[56vh] overflow-hidden bg-brand-950 text-white">
        <Image src={heroImage} alt={copy.title} fill priority sizes="100vw" className="object-cover opacity-65" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/45 to-brand-950/10" />
        <div className="container-narrow relative flex min-h-[56vh] items-end py-16 sm:py-24">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[.24em] text-gold-300">{copy.eyebrow}</p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[.98] sm:text-7xl">{copy.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/80 sm:text-xl">{copy.intro}</p>
            <a href="https://visitsalo.fi/tapahtumat/" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand-950">
              {copy.all}<ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="container-narrow py-14 sm:py-20">
        <div className="mb-6 flex items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-terracotta">Varsinais-Suomi</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-brand-950 sm:text-5xl">{copy.month}</h2>
          </div>
          <CalendarDays className="hidden h-8 w-8 text-gold-500 sm:block" />
        </div>
        <p className="mb-6 max-w-3xl text-sm leading-6 text-slate-600">{copy.verifyNote}</p>
        <form action={`/${locale}/events`} method="GET" className="mb-4 flex flex-wrap items-end gap-3">
          <label className="block">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{copy.whenLabel}</span>
            <select name="when" defaultValue={when} className="min-h-11 rounded-xl border border-slate-200 px-3 text-sm">
              <option value="all">{copy.filterAll}</option>
              <option value="today">{copy.filterToday}</option>
              <option value="week">{copy.filterWeek}</option>
              <option value="month">{copy.filterMonth}</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{copy.localityLabel}</span>
            <select name="locality" defaultValue={locality} className="min-h-11 rounded-xl border border-slate-200 px-3 text-sm">
              <option value="">{copy.allLocalities}</option>
              {localities.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <button type="submit" className="inline-flex min-h-11 items-center rounded-xl bg-brand-950 px-5 text-sm font-bold text-white transition hover:bg-brand-800">{copy.applyFilters}</button>
          {(when !== "all" || locality) && <Link href={`/${locale}/events`} className="inline-flex min-h-11 items-center text-sm font-bold text-brand-800 underline underline-offset-4">{copy.clearFilters}</Link>}
        </form>
        <p className="mb-8 text-sm font-semibold text-slate-500" aria-live="polite">{copy.results.replace("{n}", String(events.length))}</p>
        {events.length === 0 ? (
          <p className="rounded-3xl bg-brand-50 px-6 py-10 text-center text-base font-semibold text-brand-950">{copy.empty}</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {events.map((event) => (
              <article key={event.id} className="overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
                <div className="p-6 pb-0">
                  {(() => { const resolved = resolveEventImage(event); return <EventImageDisplay imageUrl={resolved.image} alt={localizedEventText(event.title, locale)} locale={locale} isGeneric={resolved.isGeneric} credit={resolved.credit} isOrganizerImage={resolved.isOrganizerImage} isPlaceImage={resolved.kind === "place"} />; })()}
                </div>
                <div className="p-6 pt-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-brand-600">
                    <span>{formatEventRange(event.start, event.end, locale)}</span>
                    {localityOf(event) ? <span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-800">{localityOf(event)}</span> : null}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-brand-950">{localizedEventText(event.title, locale)}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500"><MapPin className="h-4 w-4" />{eventLocation(event, locale)}</p>
                  <p className="mt-4 leading-7 text-slate-600">{localizedEventText(event.description, locale)}</p>
                  {curatedIds.has(event.id)
                    ? <Link href={"/" + locale + "/events/" + event.id} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{locale === "fi" ? "Tutustu tapahtumaan" : locale === "es" ? "Descubrir el evento" : locale === "de" ? "Veranstaltung entdecken" : "Explore the event"}<ArrowRight className="h-4 w-4" /></Link>
                    : <a href={event.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{copy.provider}<ArrowRight className="h-4 w-4" /></a>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="bg-brand-50 py-14">
        <div className="container-narrow grid gap-8 md:grid-cols-2">
          <div className="rounded-[2rem] bg-white p-8 shadow-soft">
            <ThemedCardImage topic="Mathildedal harbour event" alt={copy.mathildedalAlt} />
            {(() => { const c = photoCredits.find((item) => item.url === photoLibrary.mathildedalHarbour); return c ? <p className="-mt-3 mb-4 text-[11px] text-slate-500">{copy.photo}: {c.credit} · {c.license}</p> : null; })()}
            <p className="text-xs font-bold uppercase tracking-[.18em] text-terracotta">Mathildedal</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-brand-950">{copy.mathildedalTitle}</h2>
            <p className="mt-4 leading-7 text-slate-600">{copy.mathildedalText}</p>
            <a href="https://visitmathildedal.fi/fi/tapahtumat" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{copy.mathildedalCta}<ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="rounded-[2rem] bg-white p-8 shadow-soft">
            <ThemedCardImage topic="Naantali harbour event" alt={copy.naantaliAlt} />
            {(() => { const c = photoCredits.find((item) => item.url === photoLibrary.naantaliHarbour); return c ? <p className="-mt-3 mb-4 text-[11px] text-slate-500">{copy.photo}: {c.credit} · {c.license}</p> : null; })()}
            <p className="text-xs font-bold uppercase tracking-[.18em] text-terracotta">Naantali</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-brand-950">{copy.naantaliTitle}</h2>
            <p className="mt-4 leading-7 text-slate-600">{copy.naantaliText}</p>
            <a href="https://visitnaantali.com/tapahtumat/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{copy.naantaliCta}<ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="rounded-[2rem] bg-brand-950 p-8 text-white md:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-gold-300">Salo & Naantali</p>
            <h2 className="mt-3 font-display text-3xl font-bold">{copy.verifyTitle}</h2>
            <p className="mt-4 max-w-3xl leading-7 text-white/70">{copy.verifyText}</p>
            <Link href={"/" + locale + "/destinations/naantali"} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-300">{copy.verifyCta}<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
