import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { ArrowRight, CalendarDays, Map as MapIcon, MapPin, Search } from "lucide-react";
import { themes, routes, type PortalLocale } from "@/lib/portal-content";
import { PortalCard } from "@/components/portal/PortalEntryPage";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { resolveEventImage } from "@/lib/event-images";
import { eventLocation, formatEventRange, helsinkiToday, selectThisWeek } from "@/lib/event-dates";
import { seasonForDay, seasonalHero } from "@/lib/season";
import type { Destination } from "@/types";

/**
 * Homepage sections in the Phase 4 order (2026-12-30):
 * 1 seasonal hero + search, 2 this week's events, 3 stays (page.tsx),
 * 4 themes, 5 areas + map, 6 routes, 7 AI assistant (page.tsx),
 * 8 newsletter + one business call. No duplicate sections.
 */

const copy: Record<PortalLocale, {
  where: string; whereHint: string; category: string; when: string; who: string; search: string;
  categories: [string, string][]; whens: [string, string][]; whos: [string, string][];
  photoCredit: string; cmsImageAlt: string;
  eventsTitle: string; eventsIntro: string; allEvents: string; noEvents: string;
  themesTitle: string; themesIntro: string; allThemes: string;
  areasTitle: string; areasIntro: string; openMap: string; allAreas: string; mapAlt: string;
  routesTitle: string; routesIntro: string; allRoutes: string;
  newsletterTitle: string; newsletterText: string;
  businessTitle: string; businessText: string; businessCta: string;
}> = {
  fi: {
    where: "Minne?", whereHint: "Alue, kaupunki tai kohde", category: "Kategoria", when: "Milloin?", who: "Kenelle?", search: "Hae",
    categories: [["", "Kaikki kategoriat"], ["accommodation", "Majoitus"], ["experience", "Elämykset"], ["event", "Tapahtumat"], ["destination", "Kohteet"]],
    whens: [["", "Milloin tahansa"], ["kevät", "Kevät"], ["kesä", "Kesä"], ["syksy", "Syksy"], ["talvi", "Talvi"]],
    whos: [["", "Kaikille"], ["kahdelle", "Kahdelle"], ["perhe", "Perheelle"], ["ryhmä", "Ryhmälle"], ["caravaani", "Caravaanari"]],
    photoCredit: "Kuva:", cmsImageAlt: "Suomen rannikko ja saaristo",
    eventsTitle: "Tapahtumat Varsinais-Suomessa",
    eventsIntro: "Tällä viikolla alkavat ja jo käynnissä olevat tapahtumat. Tarkista tiedot järjestäjältä.",
    allEvents: "Kaikki tapahtumat",
    noEvents: "Tällä viikolla ei ole tapahtumia listalla. Katso kaikki tulevat tapahtumat.",
    themesTitle: "Matkateemat",
    themesIntro: "Valitse teema: kahdelle, perheille, maaseutu, sauna, luonto tai pyöräily.",
    allThemes: "Kaikki teemat",
    areasTitle: "Alueet ja kartta",
    areasIntro: "Kattavimmin Varsinais-Suomesta. Lisäksi valikoituja kohteita muualta rannikolta.",
    openMap: "Avaa kartta", allAreas: "Kaikki alueet",
    mapAlt: "Kuvituskuva: saaristoranta karttaosion taustana",
    routesTitle: "Reitit",
    routesIntro: "Valmiit reitit viikonlopusta kahteen viikkoon.",
    allRoutes: "Kaikki reitit",
    newsletterTitle: "Tilaa sesongin vinkit",
    newsletterText: "Sesongin kohteet, tapahtumat ja reitit suoraan sähköpostiisi.",
    businessTitle: "Oletko matkailuyrittäjä?",
    businessText: "Tuo yrityksesi eurooppalaisten matkailijoiden löydettäväksi neljällä kielellä.",
    businessCta: "Liity mukaan",
  },
  en: {
    where: "Where?", whereHint: "Region, town or destination", category: "Category", when: "When?", who: "Who for?", search: "Search",
    categories: [["", "All categories"], ["accommodation", "Accommodation"], ["experience", "Experiences"], ["event", "Events"], ["destination", "Destinations"]],
    whens: [["", "Any time"], ["spring", "Spring"], ["summer", "Summer"], ["autumn", "Autumn"], ["winter", "Winter"]],
    whos: [["", "For everyone"], ["for two", "For two"], ["family", "Family"], ["group", "Group"], ["caravan", "Caravan traveller"]],
    photoCredit: "Photo:", cmsImageAlt: "Finland's coast and archipelago",
    eventsTitle: "Events in Varsinais-Suomi",
    eventsIntro: "Events starting this week and already under way. Check the details with the organiser.",
    allEvents: "All events",
    noEvents: "No events are listed for this week. See all upcoming events.",
    themesTitle: "Travel themes",
    themesIntro: "Choose a theme: for two, families, countryside, sauna, nature or cycling.",
    allThemes: "All themes",
    areasTitle: "Areas and map",
    areasIntro: "Most complete in Varsinais-Suomi (Southwest Finland). Plus selected destinations elsewhere on the coast.",
    openMap: "Open the map", allAreas: "All areas",
    mapAlt: "Illustration: an archipelago shore behind the map section",
    routesTitle: "Routes",
    routesIntro: "Ready-made routes from a weekend to two weeks.",
    allRoutes: "All routes",
    newsletterTitle: "Get seasonal tips",
    newsletterText: "Seasonal destinations, events and routes straight to your inbox.",
    businessTitle: "Are you a travel business?",
    businessText: "Bring your business within reach of European travellers in four languages.",
    businessCta: "Join us",
  },
  es: {
    where: "¿Dónde?", whereHint: "Región, ciudad o destino", category: "Categoría", when: "¿Cuándo?", who: "¿Para quién?", search: "Buscar",
    categories: [["", "Todas las categorías"], ["accommodation", "Alojamiento"], ["experience", "Experiencias"], ["event", "Eventos"], ["destination", "Destinos"]],
    whens: [["", "En cualquier momento"], ["primavera", "Primavera"], ["verano", "Verano"], ["otoño", "Otoño"], ["invierno", "Invierno"]],
    whos: [["", "Para todos"], ["para dos", "Para dos"], ["familia", "Familia"], ["grupo", "Grupo"], ["caravana", "Caravanista"]],
    photoCredit: "Foto:", cmsImageAlt: "La costa y el archipiélago de Finlandia",
    eventsTitle: "Eventos en Varsinais-Suomi",
    eventsIntro: "Eventos que empiezan esta semana y ya en curso. Comprueba los datos con el organizador.",
    allEvents: "Todos los eventos",
    noEvents: "No hay eventos en la lista para esta semana. Ver todos los próximos eventos.",
    themesTitle: "Temas de viaje",
    themesIntro: "Elige un tema: para dos, familias, campo, sauna, naturaleza o ciclismo.",
    allThemes: "Todos los temas",
    areasTitle: "Zonas y mapa",
    areasIntro: "Cobertura más completa en Varsinais-Suomi (suroeste de Finlandia). Además, destinos seleccionados de otros puntos de la costa.",
    openMap: "Abrir el mapa", allAreas: "Todas las zonas",
    mapAlt: "Ilustración: una costa del archipiélago tras la sección del mapa",
    routesTitle: "Rutas",
    routesIntro: "Rutas preparadas, de un fin de semana a dos semanas.",
    allRoutes: "Todas las rutas",
    newsletterTitle: "Recibe consejos de temporada",
    newsletterText: "Destinos de temporada, eventos y rutas directamente en tu correo.",
    businessTitle: "¿Tienes una empresa turística?",
    businessText: "Haz que los viajeros europeos te encuentren en cuatro idiomas.",
    businessCta: "Únete",
  },
  de: {
    where: "Wohin?", whereHint: "Region, Ort oder Reiseziel", category: "Kategorie", when: "Wann?", who: "Für wen?", search: "Suchen",
    categories: [["", "Alle Kategorien"], ["accommodation", "Unterkünfte"], ["experience", "Erlebnisse"], ["event", "Veranstaltungen"], ["destination", "Reiseziele"]],
    whens: [["", "Jederzeit"], ["Frühling", "Frühling"], ["Sommer", "Sommer"], ["Herbst", "Herbst"], ["Winter", "Winter"]],
    whos: [["", "Für alle"], ["für zwei", "Für zwei"], ["Familie", "Familie"], ["Gruppe", "Gruppe"], ["Wohnmobil", "Wohnmobilreisende"]],
    photoCredit: "Foto:", cmsImageAlt: "Finnlands Küste und Schären",
    eventsTitle: "Veranstaltungen in Varsinais-Suomi",
    eventsIntro: "Veranstaltungen, die diese Woche beginnen oder schon laufen. Prüfen Sie die Angaben beim Veranstalter.",
    allEvents: "Alle Veranstaltungen",
    noEvents: "Für diese Woche sind keine Veranstaltungen gelistet. Alle kommenden Veranstaltungen ansehen.",
    themesTitle: "Reisethemen",
    themesIntro: "Wählen Sie ein Thema: für zwei, Familien, Land, Sauna, Natur oder Radfahren.",
    allThemes: "Alle Themen",
    areasTitle: "Regionen und Karte",
    areasIntro: "Am vollständigsten in Varsinais-Suomi (Südwestfinnland). Dazu ausgewählte Ziele anderswo an der Küste.",
    openMap: "Karte öffnen", allAreas: "Alle Regionen",
    mapAlt: "Illustration: eine Schärenküste hinter dem Kartenbereich",
    routesTitle: "Routen",
    routesIntro: "Fertige Routen vom Wochenende bis zu zwei Wochen.",
    allRoutes: "Alle Routen",
    newsletterTitle: "Saisontipps abonnieren",
    newsletterText: "Saisonziele, Veranstaltungen und Routen direkt in Ihr Postfach.",
    businessTitle: "Sind Sie ein Reiseunternehmen?",
    businessText: "Bringen Sie Ihr Unternehmen in vier Sprachen zu europäischen Reisenden.",
    businessCta: "Mitmachen",
  },
};

export function SectionHeading({ title, intro, href, linkLabel, id }: { title: string; intro?: string; href?: string; linkLabel?: string; id?: string }) {
  return (
    <div className="mb-4 flex min-w-0 items-end justify-between gap-3">
      <div className="min-w-0">
        <h2 id={id} className="min-w-0 break-words font-display text-2xl font-bold text-brand-950 sm:text-3xl">{title}</h2>
        {intro && <p className="mt-1 max-w-2xl break-words text-sm leading-6 text-slate-600">{intro}</p>}
      </div>
      {href && linkLabel && (
        <Link href={href} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-900 hover:text-brand-600">
          <span className="break-words">{linkLabel}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

/**
 * 1. One seasonal image, heading and search. A CMS heroImageUrl overrides
 * the image only (see src/lib/season.ts); it never restores a carousel.
 */
export function SeasonalHero({ locale, cmsImageUrl }: { locale: PortalLocale; cmsImageUrl?: string }) {
  const t = copy[locale];
  const hero = seasonalHero[seasonForDay(helsinkiToday())][locale];
  const cmsImage = cmsImageUrl?.trim();
  const image = cmsImage || hero.image;
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      <Image
        src={image}
        alt={cmsImage ? t.cmsImageAlt : hero.imageAlt}
        fill
        priority
        sizes="100vw"
        quality={82}
        unoptimized={image.endsWith(".svg")}
        className="absolute inset-0 -z-20 object-cover"
      />
      <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#17261a]/85 via-[#17261a]/45 to-[#17261a]/15" />
      <div className="container-narrow min-w-0 pb-6 pt-12 sm:pb-8 sm:pt-16">
        <h1 className="max-w-3xl break-words font-display text-[clamp(1.9rem,6vw,3.6rem)] font-bold leading-[1.05] tracking-[-.02em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">{hero.title}</h1>
        <p className="mt-3 max-w-2xl break-words text-base leading-7 text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)] sm:text-lg">{hero.intro}</p>
        <Link href={`/${locale}/events?when=week`} className="mt-5 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-gold-400 px-5 py-3 text-sm font-bold text-brand-950 transition hover:bg-gold-300">
          <span className="min-w-0 break-words">{hero.cta}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>

        <form action={`/${locale}/search`} method="GET" className="mt-6 grid min-w-0 max-w-5xl gap-2 rounded-3xl bg-white p-3 text-slate-900 shadow-soft sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <label className="block min-w-0">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{t.where}</span>
            <input name="q" type="search" placeholder={t.whereHint} className="min-h-11 w-full min-w-0 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-brand-700" />
          </label>
          <label className="block min-w-0">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{t.category}</span>
            <select name="type" className="min-h-11 w-full min-w-0 rounded-xl border border-slate-200 px-3 text-sm">
              {t.categories.map(([value, label]) => <option key={value} value={value || "all"}>{label}</option>)}
            </select>
          </label>
          <label className="block min-w-0">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{t.when}</span>
            <select name="when" className="min-h-11 w-full min-w-0 rounded-xl border border-slate-200 px-3 text-sm">
              {t.whens.map(([value, label]) => <option key={label} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="block min-w-0">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{t.who}</span>
            <select name="who" className="min-h-11 w-full min-w-0 rounded-xl border border-slate-200 px-3 text-sm">
              {t.whos.map(([value, label]) => <option key={label} value={value}>{label}</option>)}
            </select>
          </label>
          <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 self-end rounded-xl bg-brand-950 px-5 text-sm font-bold text-white transition hover:bg-brand-800">
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />{t.search}
          </button>
        </form>
        {!cmsImage && (
          <p className="mt-3 text-right text-[10px] leading-4 text-white/85">
            <a href={hero.creditUrl} target="_blank" rel="noreferrer" className="underline decoration-white/50 underline-offset-2 hover:text-white">{t.photoCredit} {hero.credit}</a>
          </p>
        )}
      </div>
    </section>
  );
}

/** 2. This week: at most 6 events (Phase 3 selectThisWeek). */
export function ThisWeekEvents({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  const upcoming = selectThisWeek(varsinaissuomiEvents, helsinkiToday(), 6);
  return (
    <section className="container-narrow min-w-0 py-8 sm:py-10" aria-labelledby="this-week-heading">
      <SectionHeading id="this-week-heading" title={t.eventsTitle} intro={t.eventsIntro} href={`/${locale}/events`} linkLabel={t.allEvents} />
      {upcoming.length > 0 ? (
        <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((event) => {
            const resolved = resolveEventImage(event);
            const title = event.title[locale] || event.title.en;
            return (
              <Link key={event.id} href={`/${locale}/events/${event.id}`} className="group min-w-0 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={resolved.image} alt={title} fill sizes="(max-width:640px) 100vw,33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1 rounded-full bg-brand-950/85 px-2.5 py-1 text-[10px] font-bold text-white">
                    <CalendarDays className="h-3 w-3 shrink-0" aria-hidden="true" /><span className="min-w-0 break-words">{formatEventRange(event.start, event.end, locale)}</span>
                  </span>
                </div>
                <div className="min-w-0 p-4">
                  <h3 className="break-words font-display text-base font-bold leading-tight text-brand-950">{title}</h3>
                  <p className="mt-1 flex min-w-0 items-center gap-1 text-xs font-semibold text-slate-500"><MapPin className="h-3 w-3 shrink-0" aria-hidden="true" /><span className="min-w-0 break-words">{event.locality} · {eventLocation(event, locale)}</span></p>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <p className="break-words text-sm leading-6 text-slate-600">{t.noEvents}</p>
      )}
    </section>
  );
}

/** 4. Themes: 6 cards + link to all themes. */
export function ThemesSection({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  return (
    <section className="container-narrow min-w-0 pb-8 sm:pb-10" aria-labelledby="themes-heading">
      <SectionHeading id="themes-heading" title={t.themesTitle} intro={t.themesIntro} href={`/${locale}/themes`} linkLabel={t.allThemes} />
      <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {themes.slice(0, 6).map((theme) => (
          <PortalCard key={theme.slug} entry={theme} locale={locale} href={`/${locale}/themes/${theme.slug}`} />
        ))}
      </div>
    </section>
  );
}

const AREA_PRIORITY = ["salo-mathildedal", "turku", "naantali", "kemionsaari", "hanko", "aland"];

/** 5. Areas: one section, map + area cards (Kemiönsaari as an area card). */
export function AreasSection({ locale, destinations }: { locale: PortalLocale; destinations: Destination[] }) {
  const t = copy[locale];
  const withImages = destinations.filter((destination) => destination.images?.length);
  const prioritised = [
    ...AREA_PRIORITY.flatMap((slug) => withImages.filter((destination) => destination.slug === slug)),
    ...withImages.filter((destination) => !AREA_PRIORITY.includes(destination.slug)),
  ].slice(0, 6);
  return (
    <section className="container-narrow min-w-0 pb-8 sm:pb-10" aria-labelledby="areas-heading">
      <SectionHeading id="areas-heading" title={t.areasTitle} intro={t.areasIntro} href={`/${locale}/destinations`} linkLabel={t.allAreas} />
      <Link href={`/${locale}/map`} className="group relative isolate mb-3 flex min-h-44 min-w-0 overflow-hidden rounded-3xl bg-brand-950 text-white shadow-soft sm:min-h-52">
        <Image src="/images/hero/archipelago.svg" alt={t.mapAlt} fill sizes="100vw" unoptimized className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 to-black/15" />
        <span className="m-auto w-full min-w-0 p-6 sm:p-10">
          <MapIcon className="mb-3 h-8 w-8" aria-hidden="true" />
          <strong className="block break-words font-display text-2xl font-bold sm:text-3xl">{t.openMap}</strong>
          <span className="mt-2 flex flex-wrap gap-2 text-xs font-bold">
            {["Turku", "Naantali", "Salo", "Mathildedal", locale === "fi" ? "Kemiönsaari" : "Kimitoön", "Hanko"].map((place) => (
              <span key={place} className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5"><MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />{place}</span>
            ))}
          </span>
        </span>
      </Link>
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {prioritised.map((destination) => {
          const name = destination.name[locale] || destination.name.en;
          const alt = destination.imageAlts?.[0]?.[locale] || destination.imageAlts?.[0]?.en || name;
          return (
            <Link key={destination.slug} href={`/${locale}/destinations/${destination.slug}`} className="group relative isolate flex min-h-36 min-w-0 overflow-hidden rounded-xl bg-brand-950 text-white shadow-soft sm:min-h-44">
              <Image src={destination.images[0]} alt={alt} fill sizes="(max-width:640px) 50vw,33vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <span className="mt-auto w-full min-w-0 p-3 sm:p-4">
                <strong className="block break-words font-display text-lg leading-tight">{name}</strong>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/** 6. Routes: 3 cards. */
export function RoutesSection({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  return (
    <section className="container-narrow min-w-0 pb-8 sm:pb-10" aria-labelledby="routes-heading">
      <SectionHeading id="routes-heading" title={t.routesTitle} intro={t.routesIntro} href={`/${locale}/routes`} linkLabel={t.allRoutes} />
      <div className="grid min-w-0 gap-3 sm:grid-cols-3">
        {routes.slice(0, 3).map((route) => (
          <PortalCard key={route.slug} entry={route} locale={locale} href={`/${locale}/routes/${route.slug}`} />
        ))}
      </div>
    </section>
  );
}

/** 8. Newsletter + one call for businesses. */
export function NewsletterBusiness({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  return (
    <section className="container-narrow min-w-0 pb-12 sm:pb-16">
      <div className="grid min-w-0 gap-3 sm:grid-cols-2">
        <div className="min-w-0 rounded-3xl bg-brand-950 p-6 text-white sm:p-8">
          <h2 className="break-words font-display text-2xl font-bold">{t.newsletterTitle}</h2>
          <p className="mt-2 break-words text-sm leading-6 text-white/85">{t.newsletterText}</p>
          <NewsletterForm locale={locale} />
        </div>
        <div className="min-w-0 rounded-3xl bg-brand-50 p-6 sm:p-8">
          <h2 className="break-words font-display text-2xl font-bold text-brand-950">{t.businessTitle}</h2>
          <p className="mt-2 break-words text-sm leading-6 text-slate-600">{t.businessText}</p>
          <Link href={`/${locale}/for-businesses`} className="mt-4 inline-flex min-h-11 max-w-full items-center gap-1 rounded-full bg-brand-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-800">
            <span className="min-w-0 break-words">{t.businessCta}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
