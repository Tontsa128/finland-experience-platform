import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { resolveEventImage } from "@/lib/event-images";
import { portalLocale, type PortalLocale } from "@/lib/portal-content";
import { buildLocalizedMetadata, localizedUrl } from "@/lib/seo";
import { withUtm } from "@/lib/outbound";
import { eventLocation, formatEventDate, formatEventRange, helsinkiToday, isEventPast, sortEventsForListing } from "@/lib/event-dates";

const ui: Record<PortalLocale, { back: string; when: string; where: string; book: string; bookText: string; more: string; generic: string; placePhoto: string; ended: string; endedText: string }> = {
  fi: { back: "Kaikki tapahtumat", when: "Ajankohta", where: "Paikka", book: "Liput ja ohjelma järjestäjän sivulla", bookText: "Ohjelma, liput, hinnat ja mahdolliset muutokset tarkistetaan järjestäjän omalta sivulta. Varaus tehdään suoraan järjestäjältä.", more: "Muita tapahtumia lähistöllä", generic: "Yleiskuva", placePhoto: "Paikkakuntakuva", ended: "Tapahtuma on päättynyt", endedText: "Tämä tapahtuma on jo päättynyt. Katso tulevat tapahtumat tapahtumasivulta." },
  en: { back: "All events", when: "When", where: "Where", book: "Tickets and programme on the organiser's page", bookText: "Programme, tickets, prices and any changes are checked on the organiser's own page. Booking is made directly with the organiser.", more: "More events nearby", generic: "Generic image", placePhoto: "Place photo", ended: "This event has ended", endedText: "This event has already ended. See upcoming events on the events page." },
  es: { back: "Todos los eventos", when: "Cuándo", where: "Dónde", book: "Entradas y programa en la página del organizador", bookText: "Programa, entradas, precios y posibles cambios se comprueban en la página del organizador. La reserva se hace directamente con el organizador.", more: "Más eventos cercanos", generic: "Imagen genérica", placePhoto: "Foto del lugar", ended: "Este evento ha terminado", endedText: "Este evento ya ha terminado. Consulta los próximos eventos en la página de eventos." },
  de: { back: "Alle Veranstaltungen", when: "Wann", where: "Wo", book: "Tickets und Programm auf der Seite des Veranstalters", bookText: "Programm, Tickets, Preise und Änderungen auf der Seite des Veranstalters prüfen. Gebucht wird direkt beim Veranstalter.", more: "Weitere Veranstaltungen in der Nähe", generic: "Symbolbild", placePhoto: "Ortsfoto", ended: "Diese Veranstaltung ist beendet", endedText: "Diese Veranstaltung ist bereits beendet. Kommende Veranstaltungen finden Sie auf der Veranstaltungsseite." },
};

// Regenerate at most hourly so an event that has ended gains its
// "ended" notice and noindex instead of staying at the build-day state.
export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return varsinaissuomiEvents.map((event) => ({ id: event.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale: raw, id } = await params;
  const locale = portalLocale(raw);
  const event = varsinaissuomiEvents.find((e) => e.id === id);
  if (!event) return {};
  return buildLocalizedMetadata({ locale, title: `${event.title[locale] || event.title.en} | Finland Experience`, description: event.description[locale] || event.description.en, path: `events/${id}`, image: resolveEventImage(event).image, noindex: isEventPast(event, helsinkiToday()) });
}

export default async function EventPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale: raw, id } = await params;
  const locale = portalLocale(raw);
  const t = ui[locale];
  const event = varsinaissuomiEvents.find((e) => e.id === id);
  if (!event) notFound();
  const resolved = resolveEventImage(event);
  const today = helsinkiToday();
  const ended = isEventPast(event, today);
  const upcoming = sortEventsForListing(varsinaissuomiEvents.filter((e) => e.id !== event.id), today);
  const more = [...upcoming.filter((e) => e.locality === event.locality), ...upcoming.filter((e) => e.locality !== event.locality)].slice(0, 4);

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title[locale] || event.title.en,
    description: event.description[locale] || event.description.en,
    startDate: event.start,
    ...(event.end ? { endDate: event.end } : {}),
    eventStatus: event.status === "cancelled" ? "https://schema.org/EventCancelled" : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: eventLocation(event, locale), address: { "@type": "PostalAddress", addressLocality: event.locality, addressCountry: "FI" } },
    image: [resolved.image.startsWith("http") ? resolved.image : localizedUrl(locale).replace(/\/(fi|en|es|de)$/, "") + resolved.image],
    url: localizedUrl(locale, `events/${event.id}`),
    inLanguage: locale,
  };
  return (
    <div className="bg-white">
      {!ended && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema).replace(/</g, "\\u003c") }} />}
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <Image src={resolved.image} alt={event.title[locale] || event.title.en} fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="container-narrow py-16 sm:py-24">
          <Link href={`/${locale}/events`} className="text-xs font-bold uppercase tracking-[.18em] text-white/85 underline underline-offset-4">{t.back}</Link>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{event.title[locale] || event.title.en}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-3 text-sm font-semibold text-white/90">
            <span className="inline-flex items-center gap-1"><CalendarDays className="h-4 w-4" />{formatEventRange(event.start, event.end, locale)}</span>
            <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{event.locality} · {eventLocation(event, locale)}</span>
            {resolved.isGeneric ? <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">{t.generic}</span> : resolved.credit ? <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">{resolved.kind === "place" ? t.placePhoto : locale === "fi" ? "Kuva" : locale === "es" ? "Foto" : "Photo"}: {resolved.credit}</span> : null}
          </p>
        </div>
      </section>
      <section className="container-narrow grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_360px]">
        <div>
          {ended && (
            <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4" role="note">
              <p className="font-display text-lg font-bold text-amber-900">{t.ended}</p>
              <p className="mt-1 text-sm leading-6 text-amber-800">{t.endedText} <Link href={`/${locale}/events`} className="font-bold underline underline-offset-4">{t.back}</Link></p>
            </div>
          )}
          <p className="text-base leading-7 text-slate-700">{event.description[locale] || event.description.en}</p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-brand-50 px-4 py-3"><dt className="text-xs font-bold uppercase tracking-wide text-brand-700">{t.when}</dt><dd className="mt-1 text-sm font-semibold text-brand-950">{formatEventRange(event.start, event.end, locale)}</dd></div>
            <div className="rounded-2xl bg-brand-50 px-4 py-3"><dt className="text-xs font-bold uppercase tracking-wide text-brand-700">{t.where}</dt><dd className="mt-1 text-sm font-semibold text-brand-950">{eventLocation(event, locale)}</dd></div>
          </dl>
        </div>
        <aside className="h-fit rounded-3xl bg-brand-950 p-6 text-white">
          <h2 className="font-display text-xl font-bold">{t.book}</h2>
          <p className="mt-2 text-sm leading-6 text-white/85">{t.bookText}</p>
          <a href={withUtm(event.url, "event-" + event.id)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-brand-950">{t.book}<ArrowUpRight className="h-4 w-4" /></a>
        </aside>
      </section>
      {more.length > 0 && (
        <section className="container-narrow pb-12 sm:pb-16">
          <h2 className="font-display text-2xl font-bold text-brand-950">{t.more}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((e) => {
              const img = resolveEventImage(e);
              return (
                <Link key={e.id} href={`/${locale}/events/${e.id}`} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1">
                  <div className="relative aspect-[16/9] overflow-hidden"><Image src={img.image} alt={e.title[locale] || e.title.en} fill sizes="(max-width:640px) 100vw,25vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold leading-tight text-brand-950">{e.title[locale] || e.title.en}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-500"><MapPin className="h-3 w-3" />{e.locality} · {formatEventDate(e.start, locale)}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-800">{t.back}<ArrowRight className="h-3.5 w-3.5" /></span>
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
