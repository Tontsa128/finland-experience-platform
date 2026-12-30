import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

const saloMeta = {
  fi: { title: "Salo ja kylät | Finland Experience", description: "Mathildedal, Teijo, Särkisalo, Perniö ja Salon muut kylät: majoitukset, ruoka, saunat ja elämykset." },
  en: { title: "Salo and its villages | Finland Experience", description: "Mathildedal, Teijo, Särkisalo, Perniö and other Salo villages: stays, food, saunas and experiences." },
  es: { title: "Salo y sus pueblos | Finland Experience", description: "Mathildedal, Teijo, Särkisalo, Perniö y otros pueblos de Salo: alojamientos, gastronomía, saunas y experiencias." },
  de: { title: "Salo und seine Dörfer | Finland Experience", description: "Mathildedal, Teijo, Särkisalo, Perniö und weitere Dörfer von Salo: Unterkünfte, Essen, Saunen und Erlebnisse." },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as Locale;
  const copy = saloMeta[locale as keyof typeof saloMeta];
  return buildLocalizedMetadata({ locale, title: copy.title, description: copy.description, path: "salo/kylat" });
}

export default async function SaloPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // The regional introduction is intentionally skipped. The village index is
  // the canonical entry point for every Salo link in all supported languages.
  redirect(`/${locale}/salo/kylat`);
}
