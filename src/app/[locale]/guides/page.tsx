import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { guides, portalLocale } from "@/lib/portal-content";
import { PortalIndexPage } from "@/components/portal/PortalEntryPage";
import { buildLocalizedMetadata } from "@/lib/seo";

const copy = {"fi": ["Matkaoppaat", "Saapuminen, liikkuminen ilman autoa ja käytännön Suomi yhdessä paikassa."], "en": ["Travel guides", "Arriving, travelling without a car and practical Finland in one place."], "es": ["Guías de viaje", "Llegada, viajar sin coche y Finlandia práctica en un solo lugar."], "de": ["Reiseführer", "Ankunft, Reisen ohne Auto und praktisches Finnland an einem Ort."]};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = portalLocale((await params).locale);
  return buildLocalizedMetadata({ locale, title: copy[locale][0] + " | Finland Experience", description: copy[locale][1], path: "guides" });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = portalLocale((await params).locale);
  setRequestLocale(locale);
  return <PortalIndexPage title={copy[locale][0]} intro={copy[locale][1]} entries={guides} locale={locale} basePath="guides" />;
}
