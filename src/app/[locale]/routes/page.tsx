import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routes, portalLocale } from "@/lib/portal-content";
import { PortalIndexPage } from "@/components/portal/PortalEntryPage";
import { buildLocalizedMetadata } from "@/lib/seo";

const copy = {"fi": ["Valmiit reitit", "Viikonloppu, viikko tai kaksi viikkoa – valmiit reittiehdotukset eurooppalaiselle matkailijalle."], "en": ["Ready-made routes", "A weekend, a week or two weeks – ready route ideas for European visitors."], "es": ["Rutas preparadas", "Un fin de semana, una semana o dos: ideas de ruta para visitantes europeos."], "de": ["Fertige Routen", "Wochenende, eine oder zwei Wochen – fertige Routenideen für europäische Gäste."]};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = portalLocale((await params).locale);
  return buildLocalizedMetadata({ locale, title: copy[locale][0] + " | Finland Experience", description: copy[locale][1], path: "routes" });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = portalLocale((await params).locale);
  setRequestLocale(locale);
  return <PortalIndexPage title={copy[locale][0]} intro={copy[locale][1]} entries={routes} locale={locale} basePath="routes" />;
}
