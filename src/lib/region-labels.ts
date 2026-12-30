import type { Locale } from "@/types";

const REGION_PARTS: Record<string, Record<Locale, string>> = {
  "Southwest Finland": { fi: "Varsinais-Suomi", en: "Southwest Finland", es: "Finlandia del Suroeste", de: "Südwestfinnland" },
  "Southeast Finland": { fi: "Kaakkois-Suomi", en: "Southeast Finland", es: "Finlandia del Sureste", de: "Südostfinnland" },
  "Southern Finland": { fi: "Etelä-Suomi", en: "Southern Finland", es: "Finlandia del Sur", de: "Südfinnland" },
  "Western Finland": { fi: "Länsi-Suomi", en: "Western Finland", es: "Finlandia Occidental", de: "Westfinnland" },
  "Eastern Uusimaa": { fi: "Itä-Uusimaa", en: "Eastern Uusimaa", es: "Uusimaa oriental", de: "Ost-Uusimaa" },
  "Kemiönsaari": { fi: "Kemiönsaari", en: "Kimitoön", es: "Kimitoön", de: "Kimitoön" },
  "Åland": { fi: "Ahvenanmaa", en: "Åland", es: "Åland", de: "Åland" },
};

/** Localize a stored region label part by part; unknown parts (proper names) pass through. */
export function localizeRegion(region: string | undefined, locale: Locale): string {
  if (!region) return "";
  return region
    .split("·")
    .map((part) => {
      const key = part.trim();
      return REGION_PARTS[key]?.[locale] ?? key;
    })
    .join(" · ");
}
