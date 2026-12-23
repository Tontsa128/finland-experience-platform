import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { themes, portalLocale } from "@/lib/portal-content";
import { PortalIndexPage } from "@/components/portal/PortalEntryPage";
import { buildLocalizedMetadata } from "@/lib/seo";

const copy = {"fi": ["Matkailuteemat", "Valitse matkasi tyyli: kahdelle, perheelle, maaseudulle, saunaan tai seikkailuun."], "en": ["Travel themes", "Choose your travel style: for two, for families, countryside, sauna or adventure."], "es": ["Temas de viaje", "Elige tu estilo: para dos, en familia, campo, sauna o aventura."], "de": ["Reisethemen", "Wählen Sie Ihren Reisestil: für zwei, für Familien, Land, Sauna oder Abenteuer."]};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = portalLocale((await params).locale);
  return buildLocalizedMetadata({ locale, title: copy[locale][0] + " | Finland Experience", description: copy[locale][1], path: "themes" });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = portalLocale((await params).locale);
  setRequestLocale(locale);
  return <PortalIndexPage title={copy[locale][0]} intro={copy[locale][1]} entries={themes} locale={locale} basePath="themes" />;
}
