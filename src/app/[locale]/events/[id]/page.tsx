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

const ui: Record<PortalLocale, { back: string; when: string; where: string; book: string; bookText: string; more: string; generic: string }> = {
  fi: { back: "Kaikki tapahtumat", when: "Ajankohta", where: "Paikka", book: "Liput ja ohjelma järjestäjän sivulla", bookText: "Ohjelma, liput, hinnat ja mahdolliset muutokset tarkistetaan järjestäjän omalta sivulta. Varaus tehdään suoraan järjestäjältä.", more: "Muita tapahtumia lähistöllä", generic: "Yleiskuva" },
  en: { back: "All events", when: "When", where: "Where", book: "Tickets and programme on the organiser's page", bookText: "Programme, tickets, prices and any changes are checked on the organiser's own page. Booking is made directly with the organiser.", more: "More events nearby", generic: "Generic image" },
  es: { back: "Todos los eventos", when: "Cuándo", where: "Dónde", book: "Entradas y programa en la página del organizador", bookText: "Programa, entradas, precios y posibles cambios se comprueban en la página del organizador. La reserva se hace directamente con el organizador.", more: "Más eventos cercanos", generic: "Imagen genérica" },
  de: { back: "Alle Veranstaltungen", when: "Wann", where: "Wo", book: "Tickets und Programm auf der Seite des Veranstalters", bookText: "Programm, Tickets, Preise und Änderungen auf der Seite des Veranstalters prüfen. Gebucht wird direkt beim Veranstalter.", more: "Weitere Veranstaltungen in der Nähe", generic: "Symbolbild" },
};

export function generateStaticParams() {
  return varsinaissuomiEvents.map((event) => ({ id: event.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale: raw, id } = await params;
  const locale = portalLocale(raw);
  const event = varsinaissuomiEvents.find((e) => e.id === id);
  if (!event) return {};
  return buildLocalizedMetadata({ locale, title: `${event.title[locale] || event.title.en} | Finland Experience`, description: event.description[locale] || event.description.en, path: `events/${id}`, image: resolveEventImage(event).image });
}

export default async function EventPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale: raw, id } = await params;
  const locale = portalLocale(raw);
  const t = ui[locale];
  const event = varsinaissuomiEvents.find((e) => e.id === id);
  if (!event) notFound();
  const resolved = resolveEventImage(event);
  const today = new Date().toISOString().slice(0, 10);
  const more = varsinaissuomiEvents.filter((e) => e.id !== event.id && (e.end || e.start) >= today && e.locality === event.locality)
    .concat(varsinaissuomiEvents.filter((e) => e.id !== event.id && (e.end || e.start) >= today && e.locality !== event.locality))
    .sort((a, b) => a.start.localeCompare(b.start)).slice(0, 4);

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title[locale] || event.title.en,
    description: event.description[locale] || event.description.en,
    startDate: event.start,
    ...(event.end ? { endDate: event.end } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: event.location, address: { "@type": "PostalAddress", addressLocality: event.locality, addressCountry: "FI" } },
    image: [resolved.image.startsWith("http") ? resolved.image : localizedUrl(locale).replace(/\/(fi|en|es|de)$/, "") + resolved.image],
    url: localizedUrl(locale, `events/${event.id}`),
    inLanguage: locale,
  };
  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema).replace(/</g, "\\u003c") }} />
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <Image src={resolved.image} alt={event.title[locale] || event.title.en} fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="container-narrow py-16 sm:py-24">
          <Link href={`/${locale}/events`} className="text-xs font-bold uppercase tracking-[.18em] text-white/85 underline underline-offset-4">{t.back}</Link>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{event.title[locale] || event.title.en}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-3 text-sm font-semibold text-white/90">
            <span className="inline-flex items-center gap-1"><CalendarDays className="h-4 w-4" />{event.start}{event.end && event.end !== event.start ? ` – ${event.end}` : ""}</span>
            <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{event.locality} · {event.location}</span>
            {resolved.isGeneric && <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">{t.generic}</span>}
          </p>
        </div>
      </section>
      <section className="container-narrow grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_360px]">
        <div>
          <p className="text-base leading-7 text-slate-700">{event.description[locale] || event.description.en}</p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-brand-50 px-4 py-3"><dt className="text-xs font-bold uppercase tracking-wide text-brand-700">{t.when}</dt><dd className="mt-1 text-sm font-semibold text-brand-950">{event.start}{event.end && event.end !== event.start ? ` – ${event.end}` : ""}</dd></div>
            <div className="rounded-2xl bg-brand-50 px-4 py-3"><dt className="text-xs font-bold uppercase tracking-wide text-brand-700">{t.where}</dt><dd className="mt-1 text-sm font-semibold text-brand-950">{event.location}</dd></div>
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
                    <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-500"><MapPin className="h-3 w-3" />{e.locality} · {e.start}</p>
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
