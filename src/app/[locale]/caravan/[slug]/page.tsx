import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, MapPin, Snowflake } from "lucide-react";
import { caravanPlaces, caravanSlug } from "@/lib/caravan";
import { caravanDescription } from "@/lib/caravan-descriptions";
import { portalLocale, type PortalLocale } from "@/lib/portal-content";
import { buildLocalizedMetadata } from "@/lib/seo";

const ui: Record<PortalLocale, { back: string; services: string; winter: string; winterNo: string; winterUnknown: string; book: string; bookText: string; nearby: string; generic: string; own: string; source: string; types: Record<string, string>; serviceNames: Record<string, string> }> = {
  fi: { back: "Kaikki caravaanipaikat", services: "Palvelut", winter: "Talvipaikka varmistettu", winterNo: "Ei talvipaikkoja vierailijoille", winterUnknown: "Talvipaikat tarkistettava alueelta", book: "Varaa ja tarkista alueen omalta sivulta", bookText: "Hinnat, aukiolo, paikkojen saatavuus ja alueen säännöt tarkistetaan aina alueen omalta sivulta. Varaus tehdään suoraan palveluntarjoajalta.", nearby: "Muita paikkoja lähistöllä", generic: "Yleiskuva", own: "Alueen oma kuva", source: "Tiedon lähde", types: { leirinta: "Leirintäalue", matkaparkki: "Matkaparkki", palvelupiste: "Palvelupiste" }, serviceNames: { "sähkö": "Sähkö", sauna: "Sauna", kemssa: "Kemssa", vesi: "Vesi", LPG: "LPG", wifi: "Wi-Fi", ranta: "Ranta" } },
  en: { back: "All caravan places", services: "Services", winter: "Winter pitch verified", winterNo: "No winter pitches for visitors", winterUnknown: "Check winter pitches with the site", book: "Book and check on the operator's page", bookText: "Prices, opening times, availability and site rules are always checked on the operator's own page. Booking is made directly with the provider.", nearby: "Other places nearby", generic: "Generic image", own: "Operator's own photo", source: "Information source", types: { leirinta: "Campsite", matkaparkki: "Motorhome park", palvelupiste: "Service point" }, serviceNames: { "sähkö": "Electricity", sauna: "Sauna", kemssa: "Chemical toilet", vesi: "Water", LPG: "LPG", wifi: "Wi-Fi", ranta: "Beach" } },
  es: { back: "Todos los lugares de caravana", services: "Servicios", winter: "Plaza de invierno verificada", winterNo: "Sin plazas de invierno para visitantes", winterUnknown: "Confirmar plazas de invierno con el área", book: "Reserva y comprueba en la página del operador", bookText: "Precios, horarios, disponibilidad y normas se comprueban siempre en la página del operador. La reserva se hace directamente con el proveedor.", nearby: "Otros lugares cercanos", generic: "Imagen genérica", own: "Foto del operador", source: "Fuente de la información", types: { leirinta: "Camping", matkaparkki: "Área de autocaravanas", palvelupiste: "Punto de servicio" }, serviceNames: { "sähkö": "Electricidad", sauna: "Sauna", kemssa: "WC químico", vesi: "Agua", LPG: "GLP", wifi: "Wi-Fi", ranta: "Playa" } },
  de: { back: "Alle Wohnmobilplätze", services: "Service", winter: "Winterstellplatz geprüft", winterNo: "Keine Winterstellplätze für Gäste", winterUnknown: "Winterstellplätze beim Platz prüfen", book: "Beim Betreiber buchen und prüfen", bookText: "Preise, Öffnungszeiten, Verfügbarkeit und Platzregeln immer auf der Seite des Betreibers prüfen. Gebucht wird direkt beim Anbieter.", nearby: "Weitere Plätze in der Nähe", generic: "Symbolbild", own: "Foto des Betreibers", source: "Informationsquelle", types: { leirinta: "Campingplatz", matkaparkki: "Wohnmobilstellplatz", palvelupiste: "Servicestation" }, serviceNames: { "sähkö": "Strom", sauna: "Sauna", kemssa: "Chemie-WC", vesi: "Wasser", LPG: "LPG", wifi: "WLAN", ranta: "Strand" } },
};

export function generateStaticParams() {
  return caravanPlaces.map((place) => ({ slug: caravanSlug(place.name) }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = portalLocale(raw);
  const place = caravanPlaces.find((p) => caravanSlug(p.name) === slug);
  if (!place) return {};
  return buildLocalizedMetadata({ locale, title: `${place.name} | Finland Experience`, description: caravanDescription(place, locale), path: `caravan/${slug}`, image: place.imageUrl || undefined });
}

export default async function CaravanPlacePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = portalLocale(raw);
  const t = ui[locale];
  const place = caravanPlaces.find((p) => caravanSlug(p.name) === slug);
  if (!place) notFound();
  const nearby = caravanPlaces.filter((p) => p.name !== place.name && p.municipality === place.municipality).concat(caravanPlaces.filter((p) => p.name !== place.name && p.municipality !== place.municipality)).slice(0, 3);
  return (
    <div className="bg-white">
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <Image src={place.imageUrl || "/images/hero/archipelago.svg"} alt={place.imageUrl ? place.name : `${t.generic}: ${place.municipality}`} fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="container-narrow py-16 sm:py-24">
          <Link href={`/${locale}/caravan`} className="text-xs font-bold uppercase tracking-[.18em] text-white/85 underline underline-offset-4">{t.back}</Link>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{place.name}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-white/90">
            <MapPin className="h-4 w-4" />{place.municipality} · {t.types[place.type]} · {place.imageUrl ? t.own : t.generic}
            {place.winter === "kylla" && <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold"><Snowflake className="h-3 w-3" />{t.winter}</span>}
          </p>
        </div>
      </section>
      <section className="container-narrow grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_360px]">
        <div>
          <p className="text-base leading-7 text-slate-700">{caravanDescription(place, locale)}</p>
          <h2 className="mt-8 font-display text-2xl font-bold text-brand-950">{t.services}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {place.services.map((service) => (
              <li key={service} className="flex gap-3 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-950"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />{t.serviceNames[service] || service}</li>
            ))}
            <li className="flex gap-3 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-950"><Snowflake className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />{place.winter === "kylla" ? t.winter : place.winter === "ei" ? t.winterNo : t.winterUnknown}</li>
          </ul>
          <p className="mt-6 text-xs leading-5 text-slate-500">{t.source}: {locale === "fi" ? place.sourceNote : place.url}</p>
        </div>
        <aside className="h-fit rounded-3xl bg-brand-950 p-6 text-white">
          <h2 className="font-display text-xl font-bold">{t.book}</h2>
          <p className="mt-2 text-sm leading-6 text-white/85">{t.bookText}</p>
          <a href={place.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-brand-950">{t.book}<ArrowUpRight className="h-4 w-4" /></a>
          <a href={`https://www.google.com/maps/search/?api=1&query=${place.lat && place.lng ? `${place.lat},${place.lng}` : encodeURIComponent(`${place.name}, ${place.municipality}`)}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2.5 text-xs font-bold text-white"><MapPin className="h-4 w-4" />{place.lat && place.lng ? `${place.lat}, ${place.lng}` : place.municipality}</a>
        </aside>
      </section>
      <section className="container-narrow pb-12 sm:pb-16">
        <h2 className="font-display text-2xl font-bold text-brand-950">{t.nearby}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {nearby.map((p) => (
            <Link key={p.name} href={`/${locale}/caravan/${caravanSlug(p.name)}`} className="rounded-2xl border border-slate-200 p-4 transition hover:-translate-y-0.5">
              <strong className="font-display text-brand-950">{p.name}</strong>
              <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-500"><MapPin className="h-3 w-3" />{p.municipality} · {t.types[p.type]}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-800">{t.back}<ArrowRight className="h-3.5 w-3.5" /></span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
