import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Caravan, Map as MapIcon, MapPin, Search, ShieldCheck } from "lucide-react";
import { themes, seasons, routes, guides, type PortalLocale } from "@/lib/portal-content";
import { PortalCard } from "@/components/portal/PortalEntryPage";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { resolveEventImage } from "@/lib/event-images";

const copy: Record<PortalLocale, {
  headline: string; where: string; whereHint: string; category: string; when: string; who: string; search: string;
  quick: [string, string][]; trust: string[]; mapTitle: string; mapText: string; openMap: string;
  themesTitle: string; allThemes: string; seasonsTitle: string; allSeasons: string; allGuides: string; eventsTitle: string; allEvents: string;
  routesTitle: string; allRoutes: string; caravanTitle: string; caravanText: string; caravanCta: string;
  practicalTitle: string; adLabel: string; adTitle: string; adText: string; adCta: string;
  newsletterTitle: string; newsletterText: string; newsletterCta: string; businessTitle: string; businessText: string; businessCta: string;
  categories: [string, string][]; whens: [string, string][]; whos: [string, string][];
}> = {
  fi: {
    headline: "Löydä aito Suomi", where: "Minne?", whereHint: "Alue, kaupunki tai kohde", category: "Kategoria", when: "Milloin?", who: "Kenelle?", search: "Hae",
    quick: [["Kahdelle", "themes/couples"], ["Perheille", "themes/families"], ["Maaseutu", "themes/countryside"], ["Seikkailu", "themes/adventure"], ["Caravaani", "caravan"]],
    trust: ["Varaa suoraan palveluntarjoajalta", "Paikalliset yritykset ja aidot kuvat", "Neljä kieltä: FI · EN · ES · DE", "Tapahtumat varmistetuista lähteistä"],
    mapTitle: "Tutki Suomea alueittain", mapText: "Aloitamme Varsinais-Suomesta ja laajennamme maakunta kerrallaan. Kartalta näet, missä kohteet sijaitsevat.", openMap: "Avaa kartta",
    themesTitle: "Mikä tekee matkastasi sinun näköisesi?", allThemes: "Kaikki teemat", allSeasons: "Kaikki vuodenajat", allGuides: "Kaikki oppaat", seasonsTitle: "Suomi neljänä vuodenaikana",
    eventsTitle: "Tulevat tapahtumat Varsinais-Suomessa", allEvents: "Kaikki tapahtumat",
    routesTitle: "Valmiit reitit – inspiroidu ja lähde", allRoutes: "Kaikki reitit",
    caravanTitle: "Caravaani ja automatkailu", caravanText: "Leirintäalueet, matkaparkit, palvelupisteet ja talvipaikat varmistetuista lähteistä.", caravanCta: "Tutustu caravaani-osioon",
    practicalTitle: "Käytännön Suomi",
    adLabel: "Mainos", adTitle: "Tämä paikka on varattu kumppaneille", adText: "Mainospaikat merkitään aina selkeästi. Yritys: näy eurooppalaisille matkailijoille neljällä kielellä.", adCta: "Yrityksille",
    newsletterTitle: "Tilaa vinkit aitoon Suomeen", newsletterText: "Sesongin kohteet, tapahtumat ja reitit – tilaus yhteydenottolomakkeella, ei roskapostia.", newsletterCta: "Tilaa uutiskirje",
    businessTitle: "Oletko matkailuyrittäjä?", businessText: "Tuo yrityksesi eurooppalaisten matkailijoiden löydettäväksi neljällä kielellä.", businessCta: "Liity mukaan",
    categories: [["", "Kaikki kategoriat"], ["accommodation", "Majoitus"], ["experience", "Elämykset"], ["event", "Tapahtumat"], ["destination", "Kohteet"]],
    whens: [["", "Milloin tahansa"], ["kevät", "Kevät"], ["kesä", "Kesä"], ["syksy", "Syksy"], ["talvi", "Talvi"]],
    whos: [["", "Kaikille"], ["kahdelle", "Kahdelle"], ["perhe", "Perheelle"], ["ryhmä", "Ryhmälle"], ["caravaani", "Caravaanari"]],
  },
  en: {
    headline: "Discover the real Finland", where: "Where?", whereHint: "Region, town or destination", category: "Category", when: "When?", who: "Who for?", search: "Search",
    quick: [["For two", "themes/couples"], ["Families", "themes/families"], ["Countryside", "themes/countryside"], ["Adventure", "themes/adventure"], ["Caravan", "caravan"]],
    trust: ["Book directly with providers", "Local businesses and real photos", "Four languages: FI · EN · ES · DE", "Events from verified sources"],
    mapTitle: "Explore Finland by region", mapText: "We start in Southwest Finland and expand region by region. The map shows where destinations are.", openMap: "Open the map",
    themesTitle: "What makes your trip yours?", allThemes: "All themes", allSeasons: "All seasons", allGuides: "All guides", seasonsTitle: "Finland in four seasons",
    eventsTitle: "Upcoming events in Southwest Finland", allEvents: "All events",
    routesTitle: "Ready-made routes – get inspired and go", allRoutes: "All routes",
    caravanTitle: "Caravan and road travel", caravanText: "Campsites, motorhome parks, service points and winter pitches from verified sources.", caravanCta: "Explore the caravan section",
    practicalTitle: "Practical Finland",
    adLabel: "Advertisement", adTitle: "This space is reserved for partners", adText: "Ad spaces are always clearly labelled. Businesses: be seen by European travellers in four languages.", adCta: "For businesses",
    newsletterTitle: "Get tips for the real Finland", newsletterText: "Seasonal destinations, events and routes – subscribe via the contact form, no spam.", newsletterCta: "Subscribe",
    businessTitle: "Are you a travel business?", businessText: "Bring your business within reach of European travellers in four languages.", businessCta: "Join us",
    categories: [["", "All categories"], ["accommodation", "Accommodation"], ["experience", "Experiences"], ["event", "Events"], ["destination", "Destinations"]],
    whens: [["", "Any time"], ["spring", "Spring"], ["summer", "Summer"], ["autumn", "Autumn"], ["winter", "Winter"]],
    whos: [["", "For everyone"], ["for two", "For two"], ["family", "Family"], ["group", "Group"], ["caravan", "Caravan traveller"]],
  },
  es: {
    headline: "Descubre la Finlandia auténtica", where: "¿Dónde?", whereHint: "Región, ciudad o destino", category: "Categoría", when: "¿Cuándo?", who: "¿Para quién?", search: "Buscar",
    quick: [["Para dos", "themes/couples"], ["Familias", "themes/families"], ["Campo", "themes/countryside"], ["Aventura", "themes/adventure"], ["Caravana", "caravan"]],
    trust: ["Reserva directamente con los proveedores", "Empresas locales y fotos reales", "Cuatro idiomas: FI · EN · ES · DE", "Eventos de fuentes verificadas"],
    mapTitle: "Explora Finlandia por regiones", mapText: "Empezamos en el suroeste de Finlandia y crecemos región a región. El mapa muestra dónde están los destinos.", openMap: "Abrir el mapa",
    themesTitle: "¿Qué hace tu viaje único?", allThemes: "Todos los temas", allSeasons: "Todas las estaciones", allGuides: "Todas las guías", seasonsTitle: "Finlandia en cuatro estaciones",
    eventsTitle: "Próximos eventos en el suroeste de Finlandia", allEvents: "Todos los eventos",
    routesTitle: "Rutas preparadas: inspírate y sal", allRoutes: "Todas las rutas",
    caravanTitle: "Caravana y viajes por carretera", caravanText: "Campings, áreas de autocaravanas, puntos de servicio y plazas de invierno de fuentes verificadas.", caravanCta: "Explorar la sección caravana",
    practicalTitle: "Finlandia práctica",
    adLabel: "Publicidad", adTitle: "Este espacio está reservado para socios", adText: "Los espacios publicitarios siempre se etiquetan claramente. Empresas: visibilidad ante viajeros europeos en cuatro idiomas.", adCta: "Para empresas",
    newsletterTitle: "Recibe consejos de la Finlandia auténtica", newsletterText: "Destinos de temporada, eventos y rutas: suscríbete por el formulario de contacto, sin spam.", newsletterCta: "Suscribirse",
    businessTitle: "¿Tienes una empresa turística?", businessText: "Haz que los viajeros europeos te encuentren en cuatro idiomas.", businessCta: "Únete",
    categories: [["", "Todas las categorías"], ["accommodation", "Alojamiento"], ["experience", "Experiencias"], ["event", "Eventos"], ["destination", "Destinos"]],
    whens: [["", "En cualquier momento"], ["primavera", "Primavera"], ["verano", "Verano"], ["otoño", "Otoño"], ["invierno", "Invierno"]],
    whos: [["", "Para todos"], ["para dos", "Para dos"], ["familia", "Familia"], ["grupo", "Grupo"], ["caravana", "Caravanista"]],
  },
  de: {
    headline: "Entdecken Sie das echte Finnland", where: "Wohin?", whereHint: "Region, Ort oder Reiseziel", category: "Kategorie", when: "Wann?", who: "Für wen?", search: "Suchen",
    quick: [["Für zwei", "themes/couples"], ["Familien", "themes/families"], ["Land", "themes/countryside"], ["Abenteuer", "themes/adventure"], ["Wohnmobil", "caravan"]],
    trust: ["Direkt beim Anbieter buchen", "Lokale Unternehmen und echte Fotos", "Vier Sprachen: FI · EN · ES · DE", "Veranstaltungen aus geprüften Quellen"],
    mapTitle: "Finnland nach Regionen entdecken", mapText: "Wir beginnen in Südwestfinnland und wachsen Region für Region. Die Karte zeigt, wo die Ziele liegen.", openMap: "Karte öffnen",
    themesTitle: "Was macht Ihre Reise zu Ihrer?", allThemes: "Alle Themen", allSeasons: "Alle Jahreszeiten", allGuides: "Alle Führer", seasonsTitle: "Finnland in vier Jahreszeiten",
    eventsTitle: "Kommende Veranstaltungen in Südwestfinnland", allEvents: "Alle Veranstaltungen",
    routesTitle: "Fertige Routen – inspirieren lassen und los", allRoutes: "Alle Routen",
    caravanTitle: "Wohnmobil und Autoreisen", caravanText: "Campingplätze, Stellplätze, Servicestationen und Winterplätze aus geprüften Quellen.", caravanCta: "Wohnmobil-Bereich entdecken",
    practicalTitle: "Praktisches Finnland",
    adLabel: "Werbung", adTitle: "Dieser Platz ist für Partner reserviert", adText: "Werbeplätze werden immer klar gekennzeichnet. Unternehmen: sichtbar für europäische Reisende in vier Sprachen.", adCta: "Für Unternehmen",
    newsletterTitle: "Tipps für das echte Finnland", newsletterText: "Saisonziele, Veranstaltungen und Routen – Anmeldung über das Kontaktformular, kein Spam.", newsletterCta: "Abonnieren",
    businessTitle: "Sind Sie ein Reiseunternehmen?", businessText: "Bringen Sie Ihr Unternehmen in vier Sprachen zu europäischen Reisenden.", businessCta: "Mitmachen",
    categories: [["", "Alle Kategorien"], ["accommodation", "Unterkünfte"], ["experience", "Erlebnisse"], ["event", "Veranstaltungen"], ["destination", "Reiseziele"]],
    whens: [["", "Jederzeit"], ["Frühling", "Frühling"], ["Sommer", "Sommer"], ["Herbst", "Herbst"], ["Winter", "Winter"]],
    whos: [["", "Für alle"], ["für zwei", "Für zwei"], ["Familie", "Familie"], ["Gruppe", "Gruppe"], ["Wohnmobil", "Wohnmobilreisende"]],
  },
};

function SectionHeading({ title, href, linkLabel }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <h2 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">{title}</h2>
      {href && linkLabel && <Link href={href} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-900 hover:text-brand-600">{linkLabel}<ArrowRight className="h-4 w-4" /></Link>}
    </div>
  );
}

export function HomePortalTop({ locale }: { locale: PortalLocale }) {
  const t = copy[locale];
  return (
    <>
      <section className="container-narrow pt-6 sm:pt-8" aria-label={t.headline}>
        <h2 className="text-center font-display text-2xl font-bold text-brand-950 sm:text-3xl">{t.headline}</h2>
        <form action={`/${locale}/search`} method="GET" className="mx-auto mt-4 grid max-w-5xl gap-2 rounded-3xl border border-slate-200 bg-white p-3 shadow-soft sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <label className="block">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{t.where}</span>
            <input name="q" type="search" placeholder={t.whereHint} className="min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-brand-700" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{t.category}</span>
            <select name="type" className="min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm">
              {t.categories.map(([value, label]) => <option key={value} value={value || "all"}>{label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{t.when}</span>
            <select name="when" className="min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm">
              {t.whens.map(([value, label]) => <option key={label} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">{t.who}</span>
            <select name="who" className="min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm">
              {t.whos.map(([value, label]) => <option key={label} value={value}>{label}</option>)}
            </select>
          </label>
          <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 self-end rounded-xl bg-brand-950 px-5 text-sm font-bold text-white transition hover:bg-brand-800">
            <Search className="h-4 w-4" />{t.search}
          </button>
        </form>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {t.quick.map(([label, path]) => (
            <Link key={path} href={`/${locale}/${path}`} className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-bold text-brand-950 transition hover:bg-brand-100">{label}</Link>
          ))}
        </div>
        <ul className="mx-auto mt-6 grid max-w-5xl gap-2 text-center text-xs font-semibold text-brand-950 sm:grid-cols-4">
          {t.trust.map((item) => (
            <li key={item} className="flex items-center justify-center gap-2 rounded-2xl bg-brand-50 px-3 py-3">
              <ShieldCheck className="h-4 w-4 shrink-0 text-brand-700" />{item}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-narrow py-8 sm:py-10">
        <SectionHeading title={t.mapTitle} href={`/${locale}/map`} linkLabel={t.openMap} />
        <p className="mb-4 max-w-2xl text-sm leading-6 text-slate-600">{t.mapText}</p>
        <Link href={`/${locale}/map`} className="group relative isolate flex min-h-52 overflow-hidden rounded-3xl bg-brand-950 text-white shadow-soft">
          <Image src="/images/hero/archipelago.svg" alt={t.mapTitle} fill sizes="100vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 to-black/15" />
          <span className="m-auto w-full p-6 sm:p-10">
            <MapIcon className="mb-3 h-8 w-8" />
            <strong className="block font-display text-2xl font-bold sm:text-3xl">{t.openMap}</strong>
            <span className="mt-2 flex flex-wrap gap-2 text-xs font-bold">
              {["Turku", "Naantali", "Salo", "Mathildedal", "Kemiönsaari", "Hanko"].map((place) => (
                <span key={place} className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5"><MapPin className="h-3 w-3" />{place}</span>
              ))}
            </span>
          </span>
        </Link>
      </section>

      <section className="container-narrow pb-8 sm:pb-10">
        <SectionHeading title={t.themesTitle} href={`/${locale}/themes`} linkLabel={t.allThemes} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map((theme) => (
            <PortalCard key={theme.slug} entry={theme} locale={locale} href={`/${locale}/themes/${theme.slug}`} />
          ))}
        </div>
      </section>
    </>
  );
}

export function HomePortalBottom({ locale, hasPaidAds }: { locale: PortalLocale; hasPaidAds: boolean }) {
  const t = copy[locale];
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = varsinaissuomiEvents
    .filter((event) => (event.end || event.start) >= today)
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, 4);

  return (
    <>
      <section className="container-narrow pb-8 sm:pb-10">
        <SectionHeading title={t.seasonsTitle} href={`/${locale}/seasons`} linkLabel={t.allSeasons} />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {seasons.map((season) => (
            <PortalCard key={season.slug} entry={season} locale={locale} href={`/${locale}/seasons/${season.slug}`} />
          ))}
        </div>
      </section>

      {upcoming.length > 0 && (
        <section className="container-narrow pb-8 sm:pb-10">
          <SectionHeading title={t.eventsTitle} href={`/${locale}/events`} linkLabel={t.allEvents} />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.map((event) => {
              const resolved = resolveEventImage(event);
              return (
                <a key={event.id} href={event.url} target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={resolved.image} alt={event.title[locale] || event.title.en} fill sizes="(max-width:640px) 100vw,25vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-950/85 px-2.5 py-1 text-[10px] font-bold text-white">
                      <CalendarDays className="h-3 w-3" />{event.start}{event.end && event.end !== event.start ? ` – ${event.end}` : ""}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold leading-tight text-brand-950">{event.title[locale] || event.title.en}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-500"><MapPin className="h-3 w-3" />{event.locality} · {event.location}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}

      <section className="container-narrow pb-8 sm:pb-10">
        <SectionHeading title={t.routesTitle} href={`/${locale}/routes`} linkLabel={t.allRoutes} />
        <div className="grid gap-3 sm:grid-cols-3">
          {routes.map((route) => (
            <PortalCard key={route.slug} entry={route} locale={locale} href={`/${locale}/routes/${route.slug}`} />
          ))}
        </div>
      </section>

      <section className="container-narrow pb-8 sm:pb-10">
        <div className="grid overflow-hidden rounded-3xl bg-brand-950 text-white shadow-card sm:grid-cols-2">
          <div className="relative min-h-52">
            <Image src="/images/hero/marina.svg" alt={t.caravanTitle} fill sizes="(max-width:640px) 100vw,50vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <Caravan className="mb-3 h-8 w-8" />
            <h2 className="font-display text-3xl font-bold">{t.caravanTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-white/85">{t.caravanText}</p>
            <Link href={`/${locale}/caravan`} className="mt-5 inline-flex w-fit items-center gap-1 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-brand-950 transition hover:bg-brand-100">
              {t.caravanCta}<ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-narrow pb-8 sm:pb-10">
        <SectionHeading title={t.practicalTitle} href={`/${locale}/guides`} linkLabel={t.allGuides} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((guide) => (
            <PortalCard key={guide.slug} entry={guide} locale={locale} href={`/${locale}/guides/${guide.slug}`} />
          ))}
        </div>
      </section>

      {!hasPaidAds && (
        <section className="container-narrow pb-8 sm:pb-10" aria-label={t.adLabel}>
          <div className="rounded-3xl border-2 border-dashed border-brand-200 bg-brand-50 p-6 text-center sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">{t.adLabel}</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-brand-950">{t.adTitle}</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">{t.adText}</p>
            <Link href={`/${locale}/for-businesses`} className="mt-4 inline-flex items-center gap-1 rounded-full bg-brand-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-800">
              {t.adCta}<ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      <section className="container-narrow pb-12 sm:pb-16">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-brand-950 p-6 text-white sm:p-8">
            <h2 className="font-display text-2xl font-bold">{t.newsletterTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-white/85">{t.newsletterText}</p>
            <Link href={`/${locale}/contact`} className="mt-4 inline-flex items-center gap-1 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-brand-950 transition hover:bg-brand-100">
              {t.newsletterCta}<ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-3xl bg-brand-50 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-brand-950">{t.businessTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{t.businessText}</p>
            <Link href={`/${locale}/for-businesses`} className="mt-4 inline-flex items-center gap-1 rounded-full bg-brand-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-800">
              {t.businessCta}<ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
