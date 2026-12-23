import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Lightbulb } from "lucide-react";
import { placeDetails, placeDetail } from "@/lib/place-details";
import { portalLocale, type PortalLocale } from "@/lib/portal-content";
import { buildLocalizedMetadata } from "@/lib/seo";

const ui: Record<PortalLocale, { what: string; tips: string; book: string; bookText: string; nearby: string; generic: string; back: string }> = {
  fi: { what: "Mitä kannattaa tehdä", tips: "Käytännön ohjeet", book: "Varaa ja tarkista palveluntarjoajalta", bookText: "Hinnat, aukiolo, aikataulut ja saatavuus tarkistetaan aina palveluntarjoajan tai virallisen matkailuoppaan omalta sivulta. Varaus tehdään suoraan palveluntarjoajalta.", nearby: "Lisää kohteita samasta kokonaisuudesta", generic: "Yleiskuva", back: "Takaisin kokonaisuuteen" },
  en: { what: "What to do", tips: "Practical guidance", book: "Book and check with the provider", bookText: "Prices, opening hours, timetables and availability are always checked on the provider's or official tourism guide's own page. Booking is made directly with the provider.", nearby: "More places in this collection", generic: "Generic image", back: "Back to the collection" },
  es: { what: "Qué hacer", tips: "Consejos prácticos", book: "Reserva y comprueba con el proveedor", bookText: "Precios, horarios y disponibilidad se comprueban siempre en la página del proveedor o de la guía oficial. La reserva se hace directamente con el proveedor.", nearby: "Más lugares de esta colección", generic: "Imagen genérica", back: "Volver a la colección" },
  de: { what: "Was man tun kann", tips: "Praktische Hinweise", book: "Beim Anbieter buchen und prüfen", bookText: "Preise, Öffnungszeiten, Fahrpläne und Verfügbarkeit immer auf der Seite des Anbieters oder offiziellen Führers prüfen. Gebucht wird direkt beim Anbieter.", nearby: "Weitere Orte dieser Sammlung", generic: "Symbolbild", back: "Zurück zur Sammlung" },
};

export function generateStaticParams() {
  return placeDetails.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = portalLocale(raw);
  const place = placeDetail(slug);
  if (!place) return {};
  return buildLocalizedMetadata({ locale, title: `${place.title[locale]} | Finland Experience`, description: place.intro[locale], path: `places/${slug}`, image: place.image });
}

export default async function PlacePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = portalLocale(raw);
  const t = ui[locale];
  const place = placeDetail(slug);
  if (!place) notFound();
  const nearby = placeDetails.filter((p) => p.group === place.group && p.slug !== place.slug).slice(0, 3);
  return (
    <div className="bg-white">
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <Image src={place.image} alt={place.imageGeneric ? `${t.generic}: ${place.title[locale]}` : place.title[locale]} fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="container-narrow py-16 sm:py-24">
          <Link href={`/${locale}/${place.parentPath}`} className="text-xs font-bold uppercase tracking-[.18em] text-white/85 underline underline-offset-4">{t.back}</Link>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">{place.title[locale]}</h1>
          {place.imageGeneric && <span className="mt-3 inline-block rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">{t.generic}</span>}
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">{place.intro[locale]}</p>
        </div>
      </section>
      <section className="container-narrow grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="font-display text-2xl font-bold text-brand-950">{t.what}</h2>
          <ul className="mt-4 space-y-3">
            {place.what[locale].map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-950"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />{item}</li>
            ))}
          </ul>
          <h2 className="mt-10 font-display text-2xl font-bold text-brand-950">{t.tips}</h2>
          <ul className="mt-4 space-y-3">
            {place.tips[locale].map((tip) => (
              <li key={tip} className="flex gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm leading-6 text-slate-700"><Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />{tip}</li>
            ))}
          </ul>
        </div>
        <aside className="h-fit rounded-3xl bg-brand-950 p-6 text-white">
          <h2 className="font-display text-xl font-bold">{t.book}</h2>
          <p className="mt-2 text-sm leading-6 text-white/85">{t.bookText}</p>
          <a href={place.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-brand-950">{place.sourceName}<ArrowUpRight className="h-4 w-4" /></a>
        </aside>
      </section>
      {nearby.length > 0 && (
        <section className="container-narrow pb-12 sm:pb-16">
          <h2 className="font-display text-2xl font-bold text-brand-950">{t.nearby}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {nearby.map((p) => (
              <Link key={p.slug} href={`/${locale}/places/${p.slug}`} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1">
                <div className="relative aspect-[16/9] overflow-hidden"><Image src={p.image} alt={p.title[locale]} fill sizes="(max-width:640px) 100vw,33vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="p-4">
                  <h3 className="font-display text-base font-bold text-brand-950">{p.title[locale]}</h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-800">{t.what}<ArrowRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
