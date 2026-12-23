import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, MapPin, Snowflake } from "lucide-react";
import { caravanPlaces, caravanSlug, type CaravanPlace } from "@/lib/caravan";
import { caravanDescription } from "@/lib/caravan-descriptions";
import { portalLocale, type PortalLocale } from "@/lib/portal-content";
import { buildLocalizedMetadata } from "@/lib/seo";

const copy: Record<PortalLocale, {
  title: string; intro: string; all: string; type: string; municipality: string; winterOnly: string;
  service: string; filter: string; winter: string; winterUnknown: string; genericImage: string;
  ownImage: string; operator: string; empty: string; note: string; types: Record<CaravanPlace["type"], string>;
  services: Record<string, string>;
}> = {
  fi: {
    title: "Caravaani Varsinais-Suomessa",
    intro: "Leirintäalueet, matkaparkit ja palvelupisteet saariston ja rannikon äärellä. Paikat on varmistettu alueiden, kuntien ja SF-Caravan-yhdistysten omilta sivuilta – tarkista aukiolo, hinnat ja talvipaikat aina alueen omalta sivulta ennen lähtöä.",
    all: "Kaikki", type: "Tyyppi", municipality: "Paikkakunta", winterOnly: "Vain talvipaikat", service: "Palvelu", filter: "Suodata",
    winter: "Talvipaikka", winterUnknown: "Talvi tarkistettava", genericImage: "Yleiskuva", ownImage: "Alueen oma kuva",
    operator: "Alueen omalle sivulle", empty: "Suodattimilla ei löytynyt paikkoja. Kokeile toista yhdistelmää.",
    note: "Yöpyminen vain merkityillä paikoilla alueen sääntöjen mukaan. Kemssa-, vesi- ja LPG-palvelut on merkitty vain, kun ne on varmistettu virallisesta lähteestä.",
    types: { leirinta: "Leirintäalue", matkaparkki: "Matkaparkki", palvelupiste: "Palvelupiste" },
    services: { "sähkö": "Sähkö", sauna: "Sauna", kemssa: "Kemssa", vesi: "Vesi", LPG: "LPG", wifi: "Wi-Fi", ranta: "Ranta" },
  },
  en: {
    title: "Caravan travel in Southwest Finland",
    intro: "Campsites, motorhome parks and service points by the archipelago and coast. Places are verified from operators', municipalities' and SF-Caravan associations' own pages – always check opening times, prices and winter pitches on the operator's page before travelling.",
    all: "All", type: "Type", municipality: "Locality", winterOnly: "Winter pitches only", service: "Service", filter: "Filter",
    winter: "Winter pitch", winterUnknown: "Winter to check", genericImage: "Generic image", ownImage: "Operator's own photo",
    operator: "Visit the operator", empty: "No places match these filters. Try another combination.",
    note: "Stay overnight only at marked places under the site rules. Chemical-toilet, water and LPG services are listed only where verified from an official source.",
    types: { leirinta: "Campsite", matkaparkki: "Motorhome park", palvelupiste: "Service point" },
    services: { "sähkö": "Electricity", sauna: "Sauna", kemssa: "Chemical toilet", vesi: "Water", LPG: "LPG", wifi: "Wi-Fi", ranta: "Beach" },
  },
  es: {
    title: "Viajar en caravana por el suroeste de Finlandia",
    intro: "Campings, áreas de autocaravanas y puntos de servicio junto al archipiélago y la costa. Los lugares están verificados en páginas de operadores, municipios y asociaciones SF-Caravan: comprueba horarios, precios y plazas de invierno en la página del operador antes de viajar.",
    all: "Todos", type: "Tipo", municipality: "Localidad", winterOnly: "Solo plazas de invierno", service: "Servicio", filter: "Filtrar",
    winter: "Plaza de invierno", winterUnknown: "Invierno por confirmar", genericImage: "Imagen genérica", ownImage: "Foto del operador",
    operator: "Ver el operador", empty: "Ningún lugar coincide con estos filtros. Prueba otra combinación.",
    note: "Pernocta solo en lugares señalizados según las normas del área. Los servicios de WC químico, agua y GLP se indican solo cuando están verificados en una fuente oficial.",
    types: { leirinta: "Camping", matkaparkki: "Área de autocaravanas", palvelupiste: "Punto de servicio" },
    services: { "sähkö": "Electricidad", sauna: "Sauna", kemssa: "WC químico", vesi: "Agua", LPG: "GLP", wifi: "Wi-Fi", ranta: "Playa" },
  },
  de: {
    title: "Wohnmobilreisen in Südwestfinnland",
    intro: "Campingplätze, Wohnmobilstellplätze und Servicestationen an Schären und Küste. Die Plätze sind über die Seiten der Betreiber, Gemeinden und SF-Caravan-Vereine geprüft – Öffnungszeiten, Preise und Winterstellplätze vor der Reise immer beim Betreiber prüfen.",
    all: "Alle", type: "Typ", municipality: "Ort", winterOnly: "Nur Winterstellplätze", service: "Service", filter: "Filtern",
    winter: "Winterstellplatz", winterUnknown: "Winter zu prüfen", genericImage: "Symbolbild", ownImage: "Foto des Betreibers",
    operator: "Zum Betreiber", empty: "Keine Plätze für diese Filter. Bitte andere Kombination versuchen.",
    note: "Übernachten nur auf markierten Plätzen nach den Regeln des Platzes. Chemie-WC-, Wasser- und LPG-Service nur dort angegeben, wo aus offizieller Quelle geprüft.",
    types: { leirinta: "Campingplatz", matkaparkki: "Wohnmobilstellplatz", palvelupiste: "Servicestation" },
    services: { "sähkö": "Strom", sauna: "Sauna", kemssa: "Chemie-WC", vesi: "Wasser", LPG: "LPG", wifi: "WLAN", ranta: "Strand" },
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = portalLocale((await params).locale);
  return buildLocalizedMetadata({ locale, title: copy[locale].title + " | Finland Experience", description: copy[locale].intro, path: "caravan" });
}

type SearchParams = { type?: string; municipality?: string; winter?: string; service?: string };

export default async function CaravanPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const locale = portalLocale((await params).locale);
  setRequestLocale(locale);
  const filters = await searchParams;
  const t = copy[locale];
  const municipalities = Array.from(new Set(caravanPlaces.map((place) => place.municipality))).sort();
  const services = Array.from(new Set(caravanPlaces.flatMap((place) => place.services)));
  const places = caravanPlaces.filter((place) =>
    (!filters.type || place.type === filters.type) &&
    (!filters.municipality || place.municipality === filters.municipality) &&
    (!filters.winter || place.winter === "kylla") &&
    (!filters.service || place.services.includes(filters.service)),
  );

  return (
    <div className="bg-white">
      <section className="bg-brand-950 text-white">
        <div className="container-narrow py-14 sm:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/85">{t.intro}</p>
        </div>
      </section>
      <section className="container-narrow py-8 sm:py-12">
        <form action={`/${locale}/caravan`} method="GET" className="mb-8 grid gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-soft sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto_auto]">
          <select name="type" aria-label={t.type} defaultValue={filters.type || ""} className="min-h-11 rounded-xl border border-slate-200 px-3 text-sm">
            <option value="">{t.type}: {t.all}</option>
            {(Object.keys(t.types) as CaravanPlace["type"][]).map((type) => <option key={type} value={type}>{t.types[type]}</option>)}
          </select>
          <select name="municipality" aria-label={t.municipality} defaultValue={filters.municipality || ""} className="min-h-11 rounded-xl border border-slate-200 px-3 text-sm">
            <option value="">{t.municipality}: {t.all}</option>
            {municipalities.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
          <select name="service" aria-label={t.service} defaultValue={filters.service || ""} className="min-h-11 rounded-xl border border-slate-200 px-3 text-sm">
            <option value="">{t.service}: {t.all}</option>
            {services.map((service) => <option key={service} value={service}>{t.services[service] || service}</option>)}
          </select>
          <label className="flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-brand-950">
            <input type="checkbox" name="winter" value="1" defaultChecked={Boolean(filters.winter)} className="h-4 w-4" />{t.winterOnly}
          </label>
          <button type="submit" className="min-h-11 rounded-xl bg-brand-950 px-5 text-sm font-bold text-white transition hover:bg-brand-800">{t.filter}</button>
        </form>

        {places.length === 0 ? (
          <p className="rounded-2xl bg-brand-50 px-5 py-8 text-center text-sm font-semibold text-brand-950">{t.empty}</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((place) => (
              <article key={place.name} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)]">
                <div className="relative aspect-[16/9] overflow-hidden bg-brand-950">
                  <Image src={place.imageUrl || "/images/hero/archipelago.svg"} alt={place.imageUrl ? place.name : `${t.genericImage}: ${place.municipality}`} fill sizes="(max-width:640px) 100vw,33vw" className="object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold text-white">{place.imageUrl ? t.ownImage : t.genericImage}</span>
                  {place.winter === "kylla" && <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-950/85 px-2.5 py-1 text-[10px] font-bold text-white"><Snowflake className="h-3 w-3" />{t.winter}</span>}
                </div>
                <div className="p-4">
                  <h2 className="font-display text-lg font-bold text-brand-950">{place.name}</h2>
                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-500"><MapPin className="h-3 w-3" />{place.municipality} · {t.types[place.type]}{place.winter === "ei-tietoa" ? ` · ${t.winterUnknown}` : ""}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{caravanDescription(place, locale)}</p>
                  {place.services.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {place.services.map((service) => <li key={service} className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-900">{t.services[service] || service}</li>)}
                    </ul>
                  )}
                  <Link href={`/${locale}/caravan/${caravanSlug(place.name)}`} className="mt-4 inline-flex items-center gap-1 rounded-full bg-brand-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-800">
                    {locale === "fi" ? "Katso kohdesivu" : locale === "es" ? "Ver la página del lugar" : locale === "de" ? "Zur Platzseite" : "View place page"}<ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="mt-8 rounded-2xl bg-brand-50 px-5 py-4 text-sm leading-6 text-brand-950">{t.note}</p>
        <p className="mt-4 text-sm"><Link href={`/${locale}/map`} className="font-bold text-brand-900 underline underline-offset-4">{locale === "fi" ? "Avaa kartta" : locale === "es" ? "Abrir el mapa" : locale === "de" ? "Karte öffnen" : "Open the map"}</Link></p>
      </section>
    </div>
  );
}
