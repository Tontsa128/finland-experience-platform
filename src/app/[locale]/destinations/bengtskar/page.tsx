import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KimitoonPlaceDetail } from "@/components/salo/KimitoonPlaceDetail";
import { buildLocalizedMetadata } from "@/lib/seo";
import { locales, localized } from "@/lib/utils";
import type { Locale } from "@/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const copy = {
    fi: { title: "Bengtskär – majakka ja meriretket", description: "Suunnittele vierailu Bengtskärin majakalle ja tarkista merikuljetusten ajantasaiset aikataulut suoraan järjestäjältä." },
    en: { title: "Bengtskär – lighthouse and sea excursions", description: "Plan a visit to Bengtskär Lighthouse and check current boat transfer schedules directly with the operator." },
    es: { title: "Bengtskär: faro y excursiones marítimas", description: "Planifica la visita al faro de Bengtskär y consulta los horarios actuales del transporte marítimo directamente con el operador." },
    de: { title: "Bengtskär – Leuchtturm und Bootsausflüge", description: "Planen Sie einen Besuch des Leuchtturms Bengtskär und prüfen Sie die aktuellen Fahrpläne der Bootstransfers direkt beim Betreiber." },
  } as const;
  return buildLocalizedMetadata({ locale: locale as Locale, title: (localized(copy, locale as Locale) ?? copy.en).title, description: (localized(copy, locale as Locale) ?? copy.en).description, path: "destinations/bengtskar", image: "https://www.bengtskar.fi/wp-content/uploads/2024/05/SisselOchFyren-2-1024x512.jpg" });
}

export default async function BengtskarPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  return <KimitoonPlaceDetail locale={locale as Locale} place="bengtskar" />;
}
