import type { Metadata } from "next";
import type { Locale } from "@/types";
import { buildLocalizedMetadata } from "@/lib/seo";
import { getPublishedExperiences, getActiveAdCampaigns } from "@/lib/public-content";
import PaidAdSlideshow from "@/components/ads/PaidAdSlideshow";
import ExperienceDirectory from "@/components/experiences/ExperienceDirectory";
import { displayNameFromSlug } from "@/lib/utils";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const copy = locale === "fi"
    ? { title: "Elämykset Salossa | Mathildedal, Teijo & Särkisalo", description: "Löydä Salon alueen luonto-, sauna-, saaristo-, maatila-, ruoka-, kulttuuri- ja aktiivielämykset kartalta." }
    : locale === "es"
      ? { title: "Experiencias en Salo | Mathildedal, Teijo y Särkisalo", description: "Descubre naturaleza, sauna, archipiélago, granjas, gastronomía, cultura y actividades en el sur de Salo." }
      : locale === "de" ? { title: "Erlebnisse in Salo | Mathildedal, Teijo & Särkisalo", description: "Entdecken Sie Natur-, Sauna-, Schären-, Hof-, Kulinarik-, Kultur- und Aktiv-Erlebnisse rund um Salo." } : { title: "Experiences in Salo | Mathildedal, Teijo & Särkisalo", description: "Discover nature, sauna, archipelago, farm, food, culture and active experiences around Salo." };
  return buildLocalizedMetadata({ locale, title: copy.title, description: copy.description, path: "experiences" });
}

export default async function ExperiencesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const [cmsExperiences, paidAdCampaigns] = await Promise.all([
    getPublishedExperiences(),
    getActiveAdCampaigns("category", "southwest_finland"),
  ]);
  const experiences = cmsExperiences;

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: locale === "fi" ? "Salon alueen elämykset" : locale === "es" ? "Experiencias en Salo" : locale === "de" ? "Erlebnisse in Salo" : "Experiences in Salo",
    itemListElement: experiences.map((experience, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: experience.name[locale] || experience.name.en || displayNameFromSlug(experience.slug),
      url: `/${locale}/experiences/${experience.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <ExperienceDirectory experiences={experiences} locale={locale} />
      <PaidAdSlideshow campaigns={paidAdCampaigns} locale={locale} />
    </>
  );
}
