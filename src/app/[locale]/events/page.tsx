import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import type { Locale } from "@/types";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { resolveEventImage } from "@/lib/event-images";
import { EventImageDisplay } from "@/components/events/EventImageDisplay";
import { getPublishedEvents } from "@/lib/public-events";
import { buildLocalizedMetadata } from "@/lib/seo";
import { ThemedCardImage } from "@/components/ThemedCardImage";

const heroImage = "https://cdn-datahub.visitfinland.com/images/2c7e7830-f614-11f0-ad78-29bd5b45e175.jpeg?s=1800";

function localizedEventText(value: LocalizedContent<string>, locale: Locale): string {
  const localized = value[locale]?.trim();
  if (localized) return localized;
  // Use English as the neutral fallback, never Finnish on EN/ES routes.
  return value.en?.trim() || "";
}

function formatDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "fi" ? "fi-FI" : locale === "es" ? "es-ES" : locale === "de" ? "de-DE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(/^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value + "T12:00:00") : new Date(value));
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const copy = locale === "fi"
    ? { title: "Tapahtumat Varsinais-Suomessa | Finland Experience", description: "Varsinais-Suomen tapahtumat paikkakunnittain ja linkit järjestäjien ajantasaisiin kalentereihin." }
    : locale === "es"
      ? { title: "Eventos en Varsinais-Suomi | Finland Experience", description: "Eventos por localidad en Varsinais-Suomi, suroeste de Finlandia, con enlaces a los calendarios oficiales." }
      : locale === "de"
        ? { title: "Veranstaltungen in Varsinais-Suomi | Finland Experience", description: "Veranstaltungen nach Ort in Varsinais-Suomi, Südwestfinnland, mit Links zu den offiziellen Kalendern." }
        : { title: "Events in Varsinais-Suomi | Finland Experience", description: "Events by locality in Varsinais-Suomi, Southwest Finland, with links to official organizer calendars." };
  return buildLocalizedMetadata({ locale, title: copy.title, description: copy.description, path: "events", image: heroImage });
}

export default async function EventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  // Event dates follow the Finnish local calendar, not UTC (which can hide or show events on the wrong day around midnight).
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Helsinki" }).format(new Date());
  const managedEvents = await getPublishedEvents();
  const inDateRange = <T extends { start: string; end?: string; title: LocalizedContent<string> }>(items: T[]) =>
    items
      .filter((event) => (event.end || event.start) >= today && Boolean(localizedEventText(event.title, locale)))
      .sort((a, b) => a.start.localeCompare(b.start));

  const managedLocalized = inDateRange(managedEvents);
  const curated = inDateRange(varsinaissuomiEvents);
  const curatedIds = new Set(curated.map((event) => event.id));
  // CMS events without a curated detail page link to the organizer instead of a 404.
  const events = [...curated, ...managedLocalized.filter((event) => !curatedIds.has(event.id))]
    .sort((a, b) => a.start.localeCompare(b.start));

  const byLocality = new Map<string, typeof events>();
  for (const event of events) {
    const locality = "locality" in event && event.locality ? String(event.locality) : event.location.split(",").pop()?.trim() || "";
    byLocality.set(locality, [...(byLocality.get(locality) ?? []), event]);
  }
  const localityGroups = Array.from(byLocality.entries()).sort((a, b) => a[0].localeCompare(b[0], "fi"));

  const eventSchema = events.slice(0, 40).map((event) => ({
    "@type": "Event",
    name: localizedEventText(event.title, locale),
    startDate: event.start,
    endDate: event.end || event.start,
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: event.location, address: { "@type": "PostalAddress", addressCountry: "FI" } },
    url: event.url,
    ...(event.image ? { image: event.image } : {}),
  }));

  const copy = locale === "fi"
    ? {
        eyebrow: "Varsinais-Suomi · paikkakunnittain",
        title: "Tapahtumat, joiden vuoksi kannattaa jäädä yöksi.",
        intro: "Varsinais-Suomen tulevat tapahtumat paikkakunnittain virallisista kalentereista. Tiedot muuttuvat, joten tarkista aina järjestäjän oma sivu ennen lähtöä.",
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
          eyebrow: "Varsinais-Suomi · por localidad",
          title: "Eventos que hacen que quieras quedarte una noche más.",
          intro: "Próximos eventos de Varsinais-Suomi por localidad, de calendarios oficiales. Los datos cambian, así que comprueba siempre la web del organizador.",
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
            eyebrow: "Varsinais-Suomi · nach Ort",
            title: "Veranstaltungen, für die sich eine Nacht mehr lohnt.",
            intro: "Kommende Veranstaltungen in Varsinais-Suomi nach Ort, aus offiziellen Kalendern. Angaben können sich ändern – prüfen Sie vor der Reise immer die Seite des Veranstalters.",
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
          eyebrow: "Varsinais-Suomi · by locality",
          title: "Events worth staying an extra night for.",
          intro: "Upcoming events in Varsinais-Suomi by locality, from official calendars. Details can change, so always check the organizer's own page before travelling.",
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
        <div className="mb-10 flex items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-terracotta">Varsinais-Suomi</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-brand-950 sm:text-5xl">{copy.month}</h2>
          </div>
          <CalendarDays className="hidden h-8 w-8 text-gold-500 sm:block" />
        </div>
        {localityGroups.map(([locality, localityEvents]) => (
          <div key={locality} className="mb-12">
            <h3 className="mb-5 font-display text-3xl font-bold text-brand-950">{locality}</h3>
            <div className="grid gap-5 md:grid-cols-2">
          {localityEvents.map((event) => (
            <article key={event.id} className="overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
              <div className="p-6 pb-0">
                {(() => { const resolved = resolveEventImage(event); return <EventImageDisplay imageUrl={resolved.image} alt={localizedEventText(event.title, locale)} locale={locale} isGeneric={resolved.isGeneric} />; })()}
              </div>
              <div className="p-6 pt-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-brand-600">
                  <span>{formatDate(event.start, locale)}</span>
                  {event.end ? <><span>→</span><span>{formatDate(event.end, locale)}</span></> : null}
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-brand-950">{localizedEventText(event.title, locale)}</h2>
                <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500"><MapPin className="h-4 w-4" />{event.location}</p>
                <p className="mt-4 leading-7 text-slate-600">{localizedEventText(event.description, locale)}</p>
                {curatedIds.has(event.id)
                  ? <Link href={"/" + locale + "/events/" + event.id} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{locale === "fi" ? "Tutustu tapahtumaan" : locale === "es" ? "Descubrir el evento" : locale === "de" ? "Veranstaltung entdecken" : "Explore the event"}<ArrowRight className="h-4 w-4" /></Link>
                  : <a href={event.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{copy.provider}<ArrowRight className="h-4 w-4" /></a>}
              </div>
            </article>
          ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-brand-50 py-14">
        <div className="container-narrow grid gap-8 md:grid-cols-2">
          <div className="rounded-[2rem] bg-white p-8 shadow-soft">
            <ThemedCardImage topic="Mathildedal harbour event" />
            <p className="text-xs font-bold uppercase tracking-[.18em] text-terracotta">Mathildedal</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-brand-950">{copy.mathildedalTitle}</h2>
            <p className="mt-4 leading-7 text-slate-600">{copy.mathildedalText}</p>
            <a href="https://visitmathildedal.fi/fi/tapahtumat" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{copy.mathildedalCta}<ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="rounded-[2rem] bg-white p-8 shadow-soft">
            <ThemedCardImage topic="Naantali harbour event" />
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
