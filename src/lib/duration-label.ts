import type { Locale } from "@/types";

/** Curated durations are stored as Finnish plain strings; map the known
 *  values so en/es/de cards never show Finnish. Numeric durations pass. */
const labels: Record<string, Record<Locale, string>> = {
  "1 päivä": { fi: "1 päivä", en: "1 day", es: "1 día", de: "1 Tag" },
  "päivä": { fi: "päivä", en: "1 day", es: "1 día", de: "1 Tag" },
  "puolipäivä": { fi: "puolipäivä", en: "half day", es: "medio día", de: "halber Tag" },
  "puolipäivä–päivä": { fi: "puolipäivä–päivä", en: "half day–1 day", es: "medio día–1 día", de: "halber Tag–1 Tag" },
  "päivä–yöpyminen": { fi: "päivä–yöpyminen", en: "day–overnight", es: "día–noche", de: "Tag–Übernachtung" },
  "oma tahti": { fi: "oma tahti", en: "own pace", es: "a tu ritmo", de: "eigenes Tempo" },
  "kesäilta": { fi: "kesäilta", en: "summer evening", es: "tarde de verano", de: "Sommerabend" },
  "ilta": { fi: "ilta", en: "evening", es: "tarde", de: "Abend" },
  "illallinen": { fi: "illallinen", en: "dinner", es: "cena", de: "Abendessen" },
  "sopimuksen mukaan": { fi: "sopimuksen mukaan", en: "by arrangement", es: "según acuerdo", de: "nach Vereinbarung" },
};

export function durationLabel(duration: string, locale: Locale): string {
  return labels[duration.trim().toLowerCase()]?.[locale] ?? duration;
}
