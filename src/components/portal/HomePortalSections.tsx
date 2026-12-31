import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { ArrowRight, Bike, CalendarDays, Check, Compass, Flame, Handshake, Heart, Languages, Map as MapIcon, MapPin, Receipt, Search, Trees, Users, Sailboat, UtensilsCrossed, Landmark, TentTree } from "lucide-react";
import { themes, routes, type PortalLocale } from "@/lib/portal-content";
import { photoLibrary } from "@/lib/photo-library";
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
  businessTitle: string; businessText: string; businessCta: string; businessBenefits: string[];
  heroDistance: string; exploreCta: string; quickLabel: string; quickPicks: [string, string][];
  trust: [string, string, string];
  heroTitle: string; heroIntro: string; heroCta1: string; heroCta2: string;
  saloTitle: string; saloIntro: string;
  expTitle: string; expIntro: string; allExperiences: string;
}> = {
  fi: {
    heroTitle: "Suomi, joka jää mieleen.",
    heroIntro: "Löydä Suomen kauneimmat rannikkokohteet, tunnelmalliset kylät, ainutlaatuiset majoitukset ja paikalliset elämykset.",
    heroCta1: "Tutustu kohteisiin", heroCta2: "Löydä elämyksiä",
    saloTitle: "Löydä Salon seudun salaiset helmet",
    saloIntro: "Mathildedalista Teijon kansallispuistoon ja Särkisalon saaristomaisemiin. Koe suomalainen maaseutu, rannikko ja paikallinen elämä.",
    expTitle: "Koe Suomi paikallisten silmin",
    expIntro: "Luontoa, saaristoa, ruokaa, kulttuuria, aktiviteetteja ja saunaa — varaa suoraan paikalliselta.",
    allExperiences: "Kaikki elämykset",
    where: "Minne haluat matkustaa?", whereHint: "Esim. Salo, saaristo…", category: "Kategoria", when: "Milloin matkustat?", who: "Kenelle matka on tarkoitettu?", search: "Etsi elämyksiä",
    categories: [["", "Kaikki kategoriat"], ["accommodation", "Majoitus"], ["experience", "Elämykset"], ["event", "Tapahtumat"], ["destination", "Kohteet"]],
    whens: [["", "Milloin tahansa"], ["kevät", "Kevät"], ["kesä", "Kesä"], ["syksy", "Syksy"], ["talvi", "Talvi"]],
    whos: [["", "Kaikille"], ["kahdelle", "Kahdelle"], ["perhe", "Perheelle"], ["ryhmä", "Ryhmälle"], ["caravaani", "Caravaanari"]],
    photoCredit: "Kuva:", cmsImageAlt: "Suomen rannikko ja saaristo",
    eventsTitle: "Tapahtumat Varsinais-Suomessa",
    eventsIntro: "Tällä viikolla alkavat ja jo käynnissä olevat tapahtumat. Tarkista tiedot järjestäjältä.",
    allEvents: "Kaikki tapahtumat",
    noEvents: "Tällä viikolla ei ole tapahtumia listalla. Katso kaikki tulevat tapahtumat.",
    themesTitle: "Millaisen Suomen haluat kokea?",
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
    businessTitle: "Tarjoatko matkailupalveluita Suomessa?",
    businessText: "Tuo yrityksesi ja palvelusi kansainvälisten matkailijoiden löydettäväksi. Finland Experience auttaa matkailijoita löytämään paikalliset palvelut, elämykset ja majoitukset.",
    businessCta: "Liity palveluntarjoajaksi",
    businessBenefits: ["Näkyvyys neljällä kielellä (FI/EN/ES/DE)", "Matkailija ohjataan suoraan yrityksellesi varaamaan", "Ei välityspalkkiota – varaus ja maksu suoraan sinulle"],
    heroDistance: "Salo ja Varsinais-Suomi: noin 1,5 h Helsingistä ja noin 45 min Turusta autolla.",
    exploreCta: "Tutustu kohteisiin",
    quickLabel: "Pikavalinnat",
    quickPicks: [["Sauna", "search?palvelut=sauna"], ["Mökki", "search?type=accommodation"], ["Saaristo", "search?palvelut=archipelago"], ["Caravaani", "caravan"], ["Reitit", "routes"]],
    trust: ["Varaa suoraan paikalliselta", "Hinnat lähteellä", "Neljällä kielellä · FI EN ES DE"],
  },
  en: {
    heroTitle: "Finland that stays with you.",
    heroIntro: "Discover Finland's most beautiful coastal destinations, atmospheric villages, unique places to stay and local experiences.",
    heroCta1: "Explore destinations", heroCta2: "Find experiences",
    saloTitle: "Discover the hidden gems of the Salo region",
    saloIntro: "From Mathildedal to Teijo National Park and the Särkisalo archipelago. Experience Finnish countryside, coast and local life.",
    expTitle: "Experience Finland through local eyes",
    expIntro: "Nature, archipelago, food, culture, activities and sauna — book directly with local providers.",
    allExperiences: "All experiences",
    where: "Where do you want to travel?", whereHint: "E.g. Salo, archipelago…", category: "Category", when: "When are you travelling?", who: "Who is the trip for?", search: "Find experiences",
    categories: [["", "All categories"], ["accommodation", "Accommodation"], ["experience", "Experiences"], ["event", "Events"], ["destination", "Destinations"]],
    whens: [["", "Any time"], ["spring", "Spring"], ["summer", "Summer"], ["autumn", "Autumn"], ["winter", "Winter"]],
    whos: [["", "For everyone"], ["for two", "For two"], ["family", "Family"], ["group", "Group"], ["caravan", "Caravan traveller"]],
    photoCredit: "Photo:", cmsImageAlt: "Finland's coast and archipelago",
    eventsTitle: "Events in Varsinais-Suomi",
    eventsIntro: "Events starting this week and already under way. Check the details with the organiser.",
    allEvents: "All events",
    noEvents: "No events are listed for this week. See all upcoming events.",
    themesTitle: "What kind of Finland do you want to experience?",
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
    businessTitle: "Do you offer travel services in Finland?",
    businessText: "Bring your business and services within reach of international travellers. Finland Experience helps travellers find local services, experiences and places to stay.",
    businessCta: "Join as a provider",
    businessBenefits: ["Visibility in four languages (FI/EN/ES/DE)", "Travellers are directed straight to your business to book", "No booking commission – bookings and payment go directly to you"],
    heroDistance: "Salo and Southwest Finland: about 1.5 hours from Helsinki and about 45 minutes from Turku by car.",
    exploreCta: "Explore destinations",
    quickLabel: "Quick picks",
    quickPicks: [["Sauna", "search?palvelut=sauna"], ["Cottages", "search?type=accommodation"], ["Archipelago", "search?palvelut=archipelago"], ["Caravan", "caravan"], ["Routes", "routes"]],
    trust: ["Book directly with local providers", "Prices shown with their source", "Four languages · FI EN ES DE"],
  },
  es: {
    heroTitle: "Finlandia, un destino que se queda contigo.",
    heroIntro: "Descubre los rincones más bonitos de la costa finlandesa, pueblos con encanto, alojamientos únicos y experiencias locales.",
    heroCta1: "Descubre los destinos", heroCta2: "Encuentra experiencias",
    saloTitle: "Descubre los tesoros escondidos de la región de Salo",
    saloIntro: "De Mathildedal al Parque Nacional de Teijo y al archipiélago de Särkisalo. Vive el campo, la costa y la vida local de Finlandia.",
    expTitle: "Vive Finlandia con ojos locales",
    expIntro: "Naturaleza, archipiélago, gastronomía, cultura, actividades y sauna: reserva directamente con proveedores locales.",
    allExperiences: "Todas las experiencias",
    where: "¿Adónde quieres viajar?", whereHint: "Ej. Salo, archipiélago…", category: "Categoría", when: "¿Cuándo viajas?", who: "¿Para quién es el viaje?", search: "Buscar experiencias",
    categories: [["", "Todas las categorías"], ["accommodation", "Alojamiento"], ["experience", "Experiencias"], ["event", "Eventos"], ["destination", "Destinos"]],
    whens: [["", "En cualquier momento"], ["primavera", "Primavera"], ["verano", "Verano"], ["otoño", "Otoño"], ["invierno", "Invierno"]],
    whos: [["", "Para todos"], ["para dos", "Para dos"], ["familia", "Familia"], ["grupo", "Grupo"], ["caravana", "Caravanista"]],
    photoCredit: "Foto:", cmsImageAlt: "La costa y el archipiélago de Finlandia",
    eventsTitle: "Eventos en Varsinais-Suomi",
    eventsIntro: "Eventos que empiezan esta semana y ya en curso. Comprueba los datos con el organizador.",
    allEvents: "Todos los eventos",
    noEvents: "No hay eventos en la lista para esta semana. Ver todos los próximos eventos.",
    themesTitle: "¿Qué Finlandia quieres vivir?",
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
    businessTitle: "¿Ofreces servicios turísticos en Finlandia?",
    businessText: "Haz que los viajeros internacionales encuentren tu empresa y tus servicios. Finland Experience ayuda a descubrir servicios locales, experiencias y alojamientos.",
    businessCta: "Únete como proveedor",
    businessBenefits: ["Visibilidad en cuatro idiomas (FI/EN/ES/DE)", "El viajero llega directamente a tu empresa para reservar", "Sin comisión de reserva: la reserva y el pago van directos a ti"],
    heroDistance: "Salo y el suroeste de Finlandia: a unas 1,5 horas de Helsinki y unos 45 minutos de Turku en coche.",
    exploreCta: "Descubre los destinos",
    quickLabel: "Accesos rápidos",
    quickPicks: [["Sauna", "search?palvelut=sauna"], ["Cabañas", "search?type=accommodation"], ["Archipiélago", "search?palvelut=archipelago"], ["Caravana", "caravan"], ["Rutas", "routes"]],
    trust: ["Reserva directamente con proveedores locales", "Precios con su fuente", "Cuatro idiomas · FI EN ES DE"],
  },
  de: {
    heroTitle: "Finnland, das in Erinnerung bleibt.",
    heroIntro: "Entdecken Sie Finnlands schönste Küstenziele, stimmungsvolle Dörfer, einzigartige Unterkünfte und lokale Erlebnisse.",
    heroCta1: "Reiseziele entdecken", heroCta2: "Erlebnisse finden",
    saloTitle: "Entdecken Sie die verborgenen Schätze der Region Salo",
    saloIntro: "Von Mathildedal über den Nationalpark Teijo bis zu den Schären von Särkisalo. Erleben Sie finnisches Landleben, Küste und lokale Kultur.",
    expTitle: "Finnland mit den Augen der Einheimischen erleben",
    expIntro: "Natur, Schären, Essen, Kultur, Aktivitäten und Sauna – buchen Sie direkt bei lokalen Anbietern.",
    allExperiences: "Alle Erlebnisse",
    where: "Wohin möchten Sie reisen?", whereHint: "Z. B. Salo, Schären…", category: "Kategorie", when: "Wann reisen Sie?", who: "Für wen ist die Reise?", search: "Erlebnisse finden",
    categories: [["", "Alle Kategorien"], ["accommodation", "Unterkünfte"], ["experience", "Erlebnisse"], ["event", "Veranstaltungen"], ["destination", "Reiseziele"]],
    whens: [["", "Jederzeit"], ["Frühling", "Frühling"], ["Sommer", "Sommer"], ["Herbst", "Herbst"], ["Winter", "Winter"]],
    whos: [["", "Für alle"], ["für zwei", "Für zwei"], ["Familie", "Familie"], ["Gruppe", "Gruppe"], ["Wohnmobil", "Wohnmobilreisende"]],
    photoCredit: "Foto:", cmsImageAlt: "Finnlands Küste und Schären",
    eventsTitle: "Veranstaltungen in Varsinais-Suomi",
    eventsIntro: "Veranstaltungen, die diese Woche beginnen oder schon laufen. Prüfen Sie die Angaben beim Veranstalter.",
    allEvents: "Alle Veranstaltungen",
    noEvents: "Für diese Woche sind keine Veranstaltungen gelistet. Alle kommenden Veranstaltungen ansehen.",
    themesTitle: "Welches Finnland möchten Sie erleben?",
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
    businessTitle: "Bieten Sie Reisedienstleistungen in Finnland an?",
    businessText: "Bringen Sie Ihr Unternehmen und Ihre Leistungen zu internationalen Reisenden. Finland Experience hilft Reisenden, lokale Leistungen, Erlebnisse und Unterkünfte zu finden.",
    businessCta: "Als Anbieter beitreten",
    businessBenefits: ["Sichtbarkeit in vier Sprachen (FI/EN/ES/DE)", "Reisende werden direkt zu Ihrem Unternehmen zur Buchung geleitet", "Keine Buchungsprovision – Buchung und Zahlung direkt an Sie"],
    heroDistance: "Salo und Südwestfinnland: ca. 1,5 Stunden von Helsinki und ca. 45 Minuten von Turku mit dem Auto.",
    exploreCta: "Reiseziele entdecken",
    quickLabel: "Schnellauswahl",
    quickPicks: [["Sauna", "search?palvelut=sauna"], ["Ferienhäuser", "search?type=accommodation"], ["Schären", "search?palvelut=archipelago"], ["Wohnmobil", "caravan"], ["Routen", "routes"]],
    trust: ["Direkt bei lokalen Anbietern buchen", "Preise mit Quellenangabe", "Vier Sprachen · FI EN ES DE"],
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
  const season = seasonalHero[seasonForDay(helsinkiToday())][locale];
  const summer = seasonalHero.summer[locale];
  const cmsImage = cmsImageUrl?.trim();
  // Brand hero is always the licensed summer archipelago photo (never a
  // winter or AI image); the seasonal line stays as a small badge so the
  // page still feels current. A CMS heroImageUrl may override the image.
  const image = cmsImage || summer.image;
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Image
        src={image}
        alt={cmsImage ? t.cmsImageAlt : summer.imageAlt}
        fill
        priority
        sizes="100vw"
        quality={82}
        unoptimized={image.endsWith(".svg")}
        className="absolute inset-0 -z-20 object-cover"
      />
      <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#17263C]/90 via-[#123361]/45 to-[#123361]/10" />
      <div className="container-narrow min-w-0 pb-8 pt-14 sm:pb-10 sm:pt-20">
        <p className="inline-flex max-w-full items-center rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold backdrop-blur">
          <span className="min-w-0 break-words">{season.title}</span>
        </p>
        <h1 className="mt-4 max-w-3xl break-words font-display text-[clamp(2.2rem,6vw,4rem)] font-bold leading-[1.05] tracking-[-.02em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">{t.heroTitle}</h1>
        <p className="mt-3 max-w-2xl break-words text-base leading-7 text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)] sm:text-lg">{t.heroIntro}</p>
        <p className="mt-2 flex max-w-2xl items-start gap-1.5 break-words text-sm font-semibold leading-6 text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="min-w-0">{t.heroDistance}</span>
        </p>
        <div className="mt-5 flex min-w-0 flex-wrap items-center gap-2.5">
          <Link href={`/${locale}/destinations`} className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-sun px-5 py-3 text-sm font-bold text-ink transition hover:brightness-105">
            <span className="min-w-0 break-words">{t.heroCta1}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link href={`/${locale}/experiences`} className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-white/60 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20">
            <span className="min-w-0 break-words">{t.heroCta2}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <form action={`/${locale}/search`} method="GET" className="mt-7 grid min-w-0 max-w-5xl gap-2 rounded-3xl bg-white p-3 text-ink shadow-soft sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
          <input type="hidden" name="type" value="experience" />
          <label className="block min-w-0">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{t.where}</span>
            <input name="q" type="search" placeholder={t.whereHint} className="min-h-11 w-full min-w-0 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-brand-700" />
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
          <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 self-end rounded-xl bg-navy px-5 text-sm font-bold text-white transition hover:bg-brand-700">
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />{t.search}
          </button>
        </form>
        <nav aria-label={t.quickLabel} className="mt-3 flex min-w-0 flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-white/85">{t.quickLabel}:</span>
          {t.quickPicks.map(([label, target]) => (
            <Link key={target} href={`/${locale}/${target}`} className="inline-flex min-h-10 max-w-full items-center rounded-full border border-white/50 bg-white/10 px-3.5 py-2 text-xs font-bold text-white backdrop-blur transition hover:bg-white/25">
              <span className="min-w-0 break-words">{label}</span>
            </Link>
          ))}
        </nav>
        {!cmsImage && (
          <p className="mt-3 text-right text-[10px] leading-4 text-white/85">
            <a href={summer.creditUrl} target="_blank" rel="noreferrer" className="underline decoration-white/50 underline-offset-2 hover:text-white">{t.photoCredit} {summer.credit}</a>
          </p>
        )}
      </div>
    </section>
  );
}

/**
 * Trust strip directly under the hero. Claims stay checkable: direct
 * booking, prices carry their source, four languages. No "verified
 * destinations" claim — not every listing has been checked.
 */
export function TrustStrip({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  const icons = [Handshake, Receipt, Languages];
  return (
    <section className="border-b border-slate-100 bg-white">
      <ul className="container-narrow flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2 py-3.5">
        {t.trust.map((item, index) => {
          const Icon = icons[index];
          return (
            <li key={item} className="flex min-w-0 items-center gap-2 text-[13px] font-bold text-brand-950">
              <Icon className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
              <span className="min-w-0 break-words">{item}</span>
            </li>
          );
        })}
      </ul>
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
                <div className="min-w-0 p-3.5">
                  <h3 className="break-words font-display text-[15px] font-bold leading-tight text-brand-950">{title}</h3>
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

const themeTiles: Record<string, { icon: typeof Heart; hook: Record<PortalLocale, string> }> = {
  couples: { icon: Heart, hook: { fi: "Sauna, hiljaisuus ja kahden aika", en: "Sauna, silence and time for two", es: "Sauna, silencio y tiempo en pareja", de: "Sauna, Stille und Zeit zu zweit" } },
  families: { icon: Users, hook: { fi: "Lyhyet matkat, rannat ja Moominworld", en: "Short distances, beaches and Moominworld", es: "Distancias cortas, playas y Moominworld", de: "Kurze Wege, Strände und Moominworld" } },
  countryside: { icon: Trees, hook: { fi: "Kylät, maatilat ja rauhalliset tiet", en: "Villages, farms and quiet roads", es: "Pueblos, granjas y caminos tranquilos", de: "Dörfer, Höfe und ruhige Straßen" } },
  "sauna-wellbeing": { icon: Flame, hook: { fi: "Löyly, avanto ja palautuminen", en: "Steam, ice swimming and recovery", es: "Vapor, baño helado y recuperación", de: "Aufguss, Eisbad und Erholung" } },
  adventure: { icon: Compass, hook: { fi: "Melontaa, vaellusta ja saariseikkailuja", en: "Paddling, hiking and island adventures", es: "Remo, senderismo y aventuras en islas", de: "Paddeln, Wandern und Inselabenteuer" } },
  cycling: { icon: Bike, hook: { fi: "Saaristoreitit ja lautat pyörällä", en: "Archipelago routes and ferries by bike", es: "Rutas del archipiélago y ferris en bici", de: "Schärenrouten und Fähren per Rad" } },
  "local-food": { icon: UtensilsCrossed, hook: { fi: "Ravintolat, panimot ja tilapuodit", en: "Restaurants, breweries and farm shops", es: "Restaurantes, cervecerías y tiendas de granja", de: "Restaurants, Brauereien und Hofläden" } },
};


const saloCards: { href: string; image: string; name: Record<PortalLocale, string>; text: Record<PortalLocale, string>; alt: Record<PortalLocale, string> }[] = [
  {
    href: "salo/mathildedal", image: photoLibrary.mathildedalVillage,
    name: { fi: "Mathildedal", en: "Mathildedal", es: "Mathildedal", de: "Mathildedal" },
    text: { fi: "Historiallinen ruukkikylä. Ravintolat, majoitus ja kulttuuri.", en: "Historic ironworks village. Restaurants, stays and culture.", es: "Antiguo pueblo siderúrgico. Restaurantes, alojamiento y cultura.", de: "Historisches Hüttendorf. Restaurants, Unterkünfte und Kultur." },
    alt: { fi: "Mathildedalin historiallisia työläisasuntoja", en: "Historic workers' housing in Mathildedal", es: "Viviendas históricas de obreros en Mathildedal", de: "Historische Arbeiterhäuser in Mathildedal" },
  },
  {
    href: "salo/teijo", image: photoLibrary.teijoNationalPark,
    name: { fi: "Teijo", en: "Teijo", es: "Teijo", de: "Teijo" },
    text: { fi: "Kansallispuisto. Luonto, retkeily ja järvimaisemat.", en: "National park. Nature, hiking and lake views.", es: "Parque nacional. Naturaleza, senderismo y paisajes de lagos.", de: "Nationalpark. Natur, Wandern und Seelandschaften." },
    alt: { fi: "Teijon kansallispuiston suo- ja metsämaisema", en: "Bog and forest scenery in Teijo National Park", es: "Paisaje de turbera y bosque en el Parque Nacional de Teijo", de: "Moor- und Waldlandschaft im Nationalpark Teijo" },
  },
  {
    href: "salo/sarkisalo", image: photoLibrary.sarkisalo,
    name: { fi: "Särkisalo", en: "Särkisalo", es: "Särkisalo", de: "Särkisalo" },
    text: { fi: "Saaristo, meri ja mökkielämä. Veneily ja rannikon elämykset.", en: "Archipelago, sea and cottage life. Boating and coastal experiences.", es: "Archipiélago, mar y vida en cabaña. Navegación y experiencias costeras.", de: "Schären, Meer und Ferienhausleben. Bootfahren und Küstenerlebnisse." },
    alt: { fi: "Silta Särkisalon saaristossa", en: "A bridge in the Särkisalo archipelago", es: "Un puente en el archipiélago de Särkisalo", de: "Eine Brücke in den Schären von Särkisalo" },
  },
  {
    href: "coastal-finland", image: photoLibrary.turkuArchipelagoHouse,
    name: { fi: "Salon saaristo", en: "Salo archipelago", es: "Archipiélago de Salo", de: "Schären von Salo" },
    text: { fi: "Saaret, veneily ja kesäinen rannikko.", en: "Islands, boating and a summery coast.", es: "Islas, navegación y una costa veraniega.", de: "Inseln, Bootfahren und eine sommerliche Küste." },
    alt: { fi: "Punainen saaristotalo kalliorannalla", en: "A red archipelago house on a rocky shore", es: "Una casa roja del archipiélago en una costa rocosa", de: "Ein rotes Schärenhaus an einer Felsenküste" },
  },
];

/** Salon seutu: four large cards with each place's own photo and subpage. */
export function SaloSection({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  return (
    <section className="container-narrow min-w-0 py-8 sm:py-12" aria-labelledby="salo-heading">
      <SectionHeading id="salo-heading" title={t.saloTitle} intro={t.saloIntro} />
      <div className="grid min-w-0 grid-cols-2 gap-3 lg:grid-cols-4">
        {saloCards.map((card) => (
          <Link key={card.href} href={`/${locale}/${card.href}`} className="group relative isolate flex min-h-44 min-w-0 overflow-hidden rounded-3xl bg-navy text-white shadow-soft sm:min-h-64">
            <Image src={card.image} alt={card.alt[locale]} fill sizes="(max-width:640px) 50vw,25vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#17263C]/90 via-[#17263C]/20 to-transparent" />
            <span className="mt-auto w-full min-w-0 p-3.5 sm:p-5">
              <strong className="block break-words font-display text-base font-bold leading-tight sm:text-xl">{card.name[locale]}</strong>
              <span className="mt-1 block break-words text-xs leading-5 text-white/90 sm:text-sm sm:leading-6">{card.text[locale]}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const experienceCategories: { href: string; icon: typeof Trees; image: string; name: Record<PortalLocale, string>; alt: Record<PortalLocale, string> }[] = [
  { href: "themes/adventure", icon: Trees, image: photoLibrary.teijoNationalPark,
    name: { fi: "Luonto ja retkeily", en: "Nature and hiking", es: "Naturaleza y senderismo", de: "Natur und Wandern" },
    alt: { fi: "Teijon kansallispuiston maisema", en: "Scenery in Teijo National Park", es: "Paisaje del Parque Nacional de Teijo", de: "Landschaft im Nationalpark Teijo" } },
  { href: "search?palvelut=archipelago", icon: Sailboat, image: photoLibrary.turkuArchipelagoHouse,
    name: { fi: "Saaristo ja veneily", en: "Archipelago and boating", es: "Archipiélago y navegación", de: "Schären und Bootfahren" },
    alt: { fi: "Saaristotalo kalliorannalla", en: "An archipelago house on a rocky shore", es: "Casa del archipiélago en costa rocosa", de: "Schärenhaus an einer Felsenküste" } },
  { href: "search?type=experience&category=food", icon: UtensilsCrossed, image: photoLibrary.mathildanMarinaDining,
    name: { fi: "Ruoka ja paikalliset herkut", en: "Food and local flavours", es: "Gastronomía y sabores locales", de: "Essen und regionale Spezialitäten" },
    alt: { fi: "Ruokailua Mathildan Marinan terassilla", en: "Dining on the Mathildan Marina terrace", es: "Comida en la terraza de Mathildan Marina", de: "Essen auf der Terrasse der Mathildan Marina" } },
  { href: "themes/countryside", icon: Landmark, image: photoLibrary.mathildedalVillage,
    name: { fi: "Kulttuuri ja historia", en: "Culture and history", es: "Cultura e historia", de: "Kultur und Geschichte" },
    alt: { fi: "Mathildedalin ruukkikylän rakennuksia", en: "Buildings in the Mathildedal ironworks village", es: "Edificios del pueblo siderúrgico de Mathildedal", de: "Gebäude im Hüttendorf Mathildedal" } },
  { href: "themes/cycling", icon: Bike, image: photoLibrary.archipelagoCycling,
    name: { fi: "Aktiviteetit", en: "Activities", es: "Actividades", de: "Aktivitäten" },
    alt: { fi: "Pyöräilijä Saariston rengastiellä", en: "A cyclist on the Archipelago Trail", es: "Una ciclista en la ruta del archipiélago", de: "Eine Radfahrerin auf der Schärenringstraße" } },
  { href: "sauna", icon: TentTree, image: photoLibrary.saunaTraditionalSmoke,
    name: { fi: "Sauna ja suomalainen mökkielämä", en: "Sauna and Finnish cottage life", es: "Sauna y vida en cabaña finlandesa", de: "Sauna und finnisches Ferienhausleben" },
    alt: { fi: "Perinteinen savusauna", en: "A traditional Finnish smoke sauna", es: "Una sauna de humo tradicional finlandesa", de: "Eine traditionelle finnische Rauchsauna" } },
];

/** Experiences: six visual categories opening real content pages. */
export function ExperiencesSection({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  return (
    <section className="border-y border-brand-100 bg-skysoft" aria-labelledby="experiences-heading">
      <div className="container-narrow min-w-0 py-8 sm:py-12">
        <SectionHeading id="experiences-heading" title={t.expTitle} intro={t.expIntro} href={`/${locale}/experiences`} linkLabel={t.allExperiences} />
        <div className="grid min-w-0 grid-cols-2 gap-3 lg:grid-cols-3">
          {experienceCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Link key={category.href} href={`/${locale}/${category.href}`} className="group relative isolate flex min-h-40 min-w-0 overflow-hidden rounded-3xl bg-navy text-white shadow-soft sm:min-h-48">
                <Image src={category.image} alt={category.alt[locale]} fill sizes="(max-width:640px) 50vw,33vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#17263C]/90 via-[#17263C]/20 to-transparent" />
                <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-sun text-ink">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-auto w-full min-w-0 p-4">
                  <strong className="block break-words font-display text-base font-bold leading-tight sm:text-lg">{category.name[locale]}</strong>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** 4. Themes: 6 visual tiles (image, icon, title, one-line hook). */
export function ThemesSection({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  return (
    <section className="container-narrow min-w-0 py-8 sm:py-10" aria-labelledby="themes-heading">
      <SectionHeading id="themes-heading" title={t.themesTitle} intro={t.themesIntro} href={`/${locale}/themes`} linkLabel={t.allThemes} />
      <div className="grid min-w-0 grid-cols-2 gap-3 lg:grid-cols-3">
        {["couples", "families", "countryside", "adventure", "local-food", "cycling"].flatMap((slug) => themes.filter((theme) => theme.slug === slug)).map((theme) => {
          const tile = themeTiles[theme.slug];
          const Icon = tile?.icon ?? Compass;
          return (
            <Link key={theme.slug} href={`/${locale}/themes/${theme.slug}`} className="group relative isolate flex min-h-36 min-w-0 overflow-hidden rounded-2xl bg-brand-950 text-white shadow-soft sm:min-h-44">
              <Image src={theme.image} alt={theme.imageAlt[locale]} fill sizes="(max-width:640px) 50vw,33vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="mt-auto w-full min-w-0 p-3.5 sm:p-4">
                <strong className="block break-words font-display text-base font-bold leading-tight sm:text-lg">{theme.title[locale]}</strong>
                <span className="mt-0.5 line-clamp-1 block break-words text-xs text-white/85">{tile?.hook[locale] ?? theme.intro[locale]}</span>
              </span>
            </Link>
          );
        })}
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
    <section className="border-y border-slate-100 bg-white" aria-labelledby="areas-heading">
      <div className="container-narrow min-w-0 py-8 sm:py-10">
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
      </div>
    </section>
  );
}

/** 6. Routes: 3 compact cards (image, duration, title). */
export function RoutesSection({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  return (
    <section className="container-narrow min-w-0 py-8 sm:py-10" aria-labelledby="routes-heading">
      <SectionHeading id="routes-heading" title={t.routesTitle} intro={t.routesIntro} href={`/${locale}/routes`} linkLabel={t.allRoutes} />
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3">
        {routes.slice(0, 3).map((route) => (
          <Link key={route.slug} href={`/${locale}/routes/${route.slug}`} className="group min-w-0 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image src={route.image} alt={route.imageAlt[locale]} fill sizes="(max-width:640px) 50vw,33vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1 rounded-full bg-brand-950/85 px-2.5 py-1 text-[10px] font-bold text-white">
                <CalendarDays className="h-3 w-3 shrink-0" aria-hidden="true" /><span className="min-w-0 break-words">{route.days[locale]}</span>
              </span>
            </div>
            <div className="min-w-0 p-3.5">
              <h3 className="break-words font-display text-[15px] font-bold leading-tight text-brand-950">{route.title[locale]}</h3>
              {route.curation && <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-brand-700">{route.curation.label[locale]}</p>}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** 8. Newsletter + one call for businesses. */
export function NewsletterBusiness({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  return (
    <section className="container-narrow min-w-0 py-8 pb-12 sm:py-10 sm:pb-16">
      <div className="grid min-w-0 gap-3 sm:grid-cols-2">
        <div className="min-w-0 rounded-3xl bg-brand-950 p-6 text-white sm:p-8">
          <h2 className="break-words font-display text-2xl font-bold">{t.newsletterTitle}</h2>
          <p className="mt-2 break-words text-sm leading-6 text-white/85">{t.newsletterText}</p>
          <NewsletterForm locale={locale} />
        </div>
        <div className="min-w-0 rounded-3xl bg-brand-50 p-6 sm:p-8">
          <h2 className="break-words font-display text-2xl font-bold text-brand-950">{t.businessTitle}</h2>
          <p className="mt-2 break-words text-sm leading-6 text-slate-600">{t.businessText}</p>
          <ul className="mt-3 space-y-2">
            {t.businessBenefits.map((benefit) => (
              <li key={benefit} className="flex min-w-0 items-start gap-2 text-sm font-semibold leading-6 text-brand-950">
                <Check className="mt-1 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                <span className="min-w-0 break-words">{benefit}</span>
              </li>
            ))}
          </ul>
          <Link href={`/${locale}/for-businesses`} className="mt-4 inline-flex min-h-11 max-w-full items-center gap-1 rounded-full bg-brand-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-800">
            <span className="min-w-0 break-words">{t.businessCta}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
