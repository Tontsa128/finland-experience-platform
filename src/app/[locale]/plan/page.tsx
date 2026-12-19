import { getTranslations } from "next-intl/server";
import TripPlanner from "@/components/TripPlanner";
import { FavoritesList } from "@/components/FavoritesList";
import type { Metadata } from "next";
import type { Locale } from "@/types";
import { buildLocalizedMetadata } from "@/lib/seo";
import {
  getPublishedDestinations,
  getPublishedProperties,
  getPublishedExperiences,
} from "@/lib/public-content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const copy = locale === "fi"
    ? { title: "Suunnittele matkasi Suomeen | Finland Experience", description: "Luo inspiraatiopohjainen matkasuunnitelma tarkistetusta mökki-, elämyksiä ja kohteita sisältävästä katalogista." }
    : locale === "es"
      ? { title: "Diseña tu viaje a Finlandia | Finland Experience", description: "Crea una propuesta de viaje usando un catálogo verificado de alojamientos, experiencias y destinos." }
      : locale === "de"
        ? { title: "Planen Sie Ihre Finnland-Reise | Finland Experience", description: "Erstellen Sie einen Reisevorschlag aus einem geprüften Katalog von Unterkünften, Erlebnissen und Reisezielen." }
        : { title: "Plan Your Finland Trip | Finland Experience", description: "Create a trip starting point from a verified catalogue of stays, experiences and destinations." };
  return buildLocalizedMetadata({ locale, title: copy.title, description: copy.description, path: "plan" });
}

export default async function PlanPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = (locale === "de" || locale === "es" || locale === "en" ? locale : "fi") as
    | "fi"
    | "es"
    | "en"
    | "de";

  const [cmsDestinations, cmsCabins, cmsExperiences] = await Promise.all([
    getPublishedDestinations(),
    getPublishedProperties(),
    getPublishedExperiences(),
  ]);

  await getTranslations({ locale, namespace: "common" });

  const destinationSource = cmsDestinations.filter((item) => item.verified === true);
  const accommodationSource = cmsCabins.filter((item) => item.verified === true);
  const experienceSource = cmsExperiences.filter((item) => item.verified === true);

  return (
    <div className="bg-snow py-12 sm:py-20">
      <div className="container-narrow">
        <FavoritesList locale={locale} />
        <TripPlanner
          language={lang}
          catalog={{
            destinations: destinationSource,
            accommodations: accommodationSource,
            experiences: experienceSource,
          }}
        />
      </div>
    </div>
  );
}
