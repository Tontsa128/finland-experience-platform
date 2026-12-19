import { matchesSearchQuery, normalizeSearchText } from "./search";

export type AdvisorLanguage = "fi" | "en" | "es" | "de";
export type AdvisorItemType = "destination" | "accommodation" | "experience" | "event";

export interface AdvisorCatalogItem {
  slug: string;
  name: Partial<Record<AdvisorLanguage, string>> & { en?: string; fi?: string };
  description: Partial<Record<AdvisorLanguage, string>> & { en?: string; fi?: string };
  tags?: string[];
  activities?: string[];
  features?: string[];
  location?: string;
  region?: string;
  image?: string;
  href?: string;
  externalUrl?: string;
  meta?: string;
}

export interface AdvisorCatalog {
  destinations: AdvisorCatalogItem[];
  accommodations: AdvisorCatalogItem[];
  experiences: AdvisorCatalogItem[];
  events?: AdvisorCatalogItem[];
}

export interface AdvisorRecommendation {
  type: AdvisorItemType;
  slug: string;
  reason: string;
  name?: string;
  image?: string;
  href?: string;
  externalUrl?: string;
  meta?: string;
}

const copy: Record<AdvisorLanguage, { found: (n: number) => string; none: string }> = {
  fi: {
    found: (n) => `Löysin tarkistetusta katalogista ${n} vaihtoehtoa hakullesi. Tarkista ajantasaiset tiedot ja saatavuus kohteen sivulta tai suoraan palveluntarjoajalta.`,
    none: "Tarkistetusta katalogista ei löytynyt sopivaa vaihtoehtoa tällä haulla. Kokeile esimerkiksi hakusanoja sauna, mökki, ravintola, perhe tai saaristo.",
  },
  en: {
    found: (n) => `I found ${n} options in the verified catalogue for your search. Please check up-to-date details and availability on the item page or directly with the provider.`,
    none: "No matching option was found in the verified catalogue. Try words such as sauna, cottage, restaurant, family or archipelago.",
  },
  es: {
    found: (n) => `He encontrado ${n} opciones en el catálogo verificado para tu búsqueda. Consulta la información actualizada y la disponibilidad en la página del destino o directamente con el proveedor.`,
    none: "No se ha encontrado ninguna opción adecuada en el catálogo verificado. Prueba con palabras como sauna, cabaña, restaurante, familia o archipiélago.",
  },
  de: {
    found: (n) => `Ich habe ${n} Optionen im geprüften Katalog für Ihre Suche gefunden. Bitte prüfen Sie aktuelle Angaben und Verfügbarkeit auf der Detailseite oder direkt beim Anbieter.`,
    none: "Im geprüften Katalog wurde keine passende Option gefunden. Versuchen Sie es mit Begriffen wie Sauna, Ferienhaus, Restaurant, Familie oder Schären.",
  },
};

function searchableValues(item: AdvisorCatalogItem): unknown[] {
  return [
    ...Object.values(item.name),
    ...Object.values(item.description),
    item.tags ?? [],
    item.activities ?? [],
    item.features ?? [],
    item.location ?? "",
    item.region ?? "",
    item.slug.replace(/-/g, " "),
  ];
}

function localized(item: AdvisorCatalogItem, language: AdvisorLanguage): string {
  return item.description[language] || item.description.en || item.description.fi || "";
}

/**
 * Deterministic catalogue search used when no AI key is configured (or the AI
 * call fails), so the homepage advisor always works without a paid API key.
 * Ranks by how many meaningful query words match, using the multilingual
 * synonym matching from lib/search.
 */
export function searchAdvisorCatalog(
  catalog: AdvisorCatalog,
  question: string,
  language: AdvisorLanguage,
  limit = 6,
): { answer: string; recommendations: AdvisorRecommendation[] } {
  const tokens = normalizeSearchText(question).split(" ").filter((t) => t.length > 1);
  const groups: { type: AdvisorItemType; items: AdvisorCatalogItem[] }[] = [
    { type: "accommodation", items: catalog.accommodations },
    { type: "experience", items: catalog.experiences },
    { type: "destination", items: catalog.destinations },
    { type: "event", items: catalog.events ?? [] },
  ];
  const scored: { type: AdvisorItemType; item: AdvisorCatalogItem; score: number }[] = [];
  for (const group of groups) {
    for (const item of group.items) {
      const values = searchableValues(item);
      const score = tokens.filter((token) => matchesSearchQuery(token, values)).length;
      if (score > 0) scored.push({ type: group.type, item, score });
    }
  }
  if (!scored.length && tokens.some((t) => matchesSearchQuery(t, ["family activities perheaktiviteetit"]))) {
    // Quick-suggestion intent ("Perheaktiviteetit") with no explicit family
    // tags in the catalogue: surface verified experiences as activities.
    for (const item of catalog.experiences) scored.push({ type: "experience", item, score: 1 });
  }
  scored.sort((a, b) => b.score - a.score);
  const recommendations = scored.slice(0, limit).map(({ type, item }) => ({
    type,
    slug: item.slug,
    reason: localized(item, language).slice(0, 220),
    name: item.name[language] || item.name.en || item.name.fi || item.slug,
    image: item.image,
    href: item.href,
    externalUrl: item.externalUrl,
    meta: item.meta || item.location || item.region,
  }));
  const answer = recommendations.length ? copy[language].found(recommendations.length) : copy[language].none;
  return { answer, recommendations };
}
