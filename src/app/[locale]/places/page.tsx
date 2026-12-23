import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { placeDetails } from "@/lib/place-details";
import { portalLocale, type PortalLocale } from "@/lib/portal-content";
import { buildLocalizedMetadata } from "@/lib/seo";

const copy: Record<PortalLocale, { title: string; intro: string; generic: string; explore: string; groups: Record<string, string> }> = {
  fi: { title: "Kohteet ja reitit", intro: "Kaikki kohde- ja reittisivut yhdessä paikassa: Kaakkois-Suomi, Ahvenanmaa ja pyöräilyreitit ohjeineen. Tiedot on koottu virallisista lähteistä ja varaus tehdään aina palveluntarjoajalta.", generic: "Yleiskuva", explore: "Tutustu kohteeseen", groups: { southeast: "Kaakkois-Suomi", aland: "Ahvenanmaa", cycling: "Pyöräilyreitit" } },
  en: { title: "Places and routes", intro: "All place and route pages in one place: Southeast Finland, Åland and cycling routes with practical guidance. Information is gathered from official sources and booking is always made with the provider.", generic: "Generic image", explore: "Explore this place", groups: { southeast: "Southeast Finland", aland: "Åland", cycling: "Cycling routes" } },
  es: { title: "Lugares y rutas", intro: "Todas las páginas de lugares y rutas en un solo sitio: sureste de Finlandia, Åland y rutas ciclistas con consejos prácticos. La información procede de fuentes oficiales y la reserva se hace siempre con el proveedor.", generic: "Imagen genérica", explore: "Descubrir el lugar", groups: { southeast: "Sureste de Finlandia", aland: "Åland", cycling: "Rutas ciclistas" } },
  de: { title: "Orte und Routen", intro: "Alle Orts- und Routenseiten an einem Ort: Südostfinnland, Åland und Radrouten mit praktischen Hinweisen. Die Angaben stammen aus offiziellen Quellen, gebucht wird immer beim Anbieter.", generic: "Symbolbild", explore: "Ort entdecken", groups: { southeast: "Südostfinnland", aland: "Åland", cycling: "Radrouten" } },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = portalLocale(raw);
  return buildLocalizedMetadata({ locale, title: `${copy[locale].title} | Finland Experience`, description: copy[locale].intro, path: "places" });
}

export default async function PlacesIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = portalLocale(raw);
  const t = copy[locale];
  return (
    <div className="bg-white">
      <section className="container-narrow py-12 sm:py-16">
        <h1 className="font-display text-4xl font-bold text-brand-950 sm:text-5xl">{t.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">{t.intro}</p>
        {(["southeast", "aland", "cycling"] as const).map((group) => (
          <section key={group} className="mt-12">
            <h2 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">{t.groups[group]}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {placeDetails.filter((place) => place.group === group).map((place) => (
                <Link key={place.slug} href={`/${locale}/places/${place.slug}`} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-card">
                  <div className="relative aspect-[16/10] bg-brand-950">
                    <Image src={place.image} alt={place.title[locale]} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    {place.imageGeneric ? <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">{t.generic}</span> : null}
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold text-brand-950">{place.title[locale]}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{place.intro[locale]}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{t.explore}<ArrowRight className="h-4 w-4" /></span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </section>
    </div>
  );
}
