import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { seasons, portalLocale } from "@/lib/portal-content";
import { PortalIndexPage } from "@/components/portal/PortalEntryPage";
import { buildLocalizedMetadata } from "@/lib/seo";

const copy = {"fi": ["Suomi neljänä vuodenaikana", "Jokaisella vuodenajalla on oma Suomensa – valitse sesonki ja löydä kohteet."], "en": ["Finland in four seasons", "Every season has its own Finland – pick a season and find destinations."], "es": ["Finlandia en cuatro estaciones", "Cada estación tiene su Finlandia: elige una y encuentra destinos."], "de": ["Finnland in vier Jahreszeiten", "Jede Jahreszeit hat ihr eigenes Finnland – Saison wählen und Ziele finden."]};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = portalLocale((await params).locale);
  return buildLocalizedMetadata({ locale, title: copy[locale][0] + " | Finland Experience", description: copy[locale][1], path: "seasons" });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = portalLocale((await params).locale);
  setRequestLocale(locale);
  return <PortalIndexPage title={copy[locale][0]} intro={copy[locale][1]} entries={seasons} locale={locale} basePath="seasons" />;
}
