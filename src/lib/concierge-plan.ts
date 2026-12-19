import { matchesSearchQuery, normalizeSearchText } from "./search";
import type {
  AdvisorCatalog,
  AdvisorCatalogItem,
  AdvisorItemType,
  AdvisorLanguage,
  AdvisorRecommendation,
} from "./travel-advisor-search";

export type ConciergeInterest = "nature" | "sauna" | "sea" | "food" | "romance";

export interface ConciergePlanDay {
  day: number;
  title: string;
  items: AdvisorRecommendation[];
}

export interface ConciergePlan {
  summary: string;
  days: ConciergePlanDay[];
  recommendations: AdvisorRecommendation[];
}

const interestTerms: Record<ConciergeInterest, string> = {
  nature: "luonto nature naturaleza natur metsä forest bosque wald kansallispuisto national park retkeily hiking senderismo wandern",
  sauna: "sauna savusauna löyly smoke steam dampfsauna rauchsauna hyvinvointi wellness spa",
  sea: "meri sea mar meer saaristo archipelago archipiélago schären saari island isla insel satama marina harbour hafen ranta beach playa strand vene boat barco boot",
  food: "ruoka food gastronomía comida essen ravintola restaurant restaurante kahvila cafe café kaffee lähiruoka local",
  romance: "romantiikka romance romántico romantisch pariskunta couple pareja paar rauhallinen peaceful tranquilo ruhig",
};

const interestLabels: Record<AdvisorLanguage, Record<ConciergeInterest, string>> = {
  fi: { nature: "luonto", sauna: "sauna", sea: "meri ja saaristo", food: "ruoka", romance: "romantiikka" },
  en: { nature: "nature", sauna: "sauna", sea: "sea and archipelago", food: "food", romance: "romance" },
  es: { nature: "naturaleza", sauna: "sauna", sea: "mar y archipiélago", food: "gastronomía", romance: "romance" },
  de: { nature: "Natur", sauna: "Sauna", sea: "Meer und Schären", food: "Essen", romance: "Romantik" },
};

const copy: Record<
  AdvisorLanguage,
  {
    summary: (days: number, people: number, interests: string) => string;
    limited: (requested: number, available: number) => string;
    none: string;
    dayTitle: (day: number) => string;
    fits: (interests: string) => string;
  }
> = {
  fi: {
    summary: (days, people, interests) =>
      `Kokosin sinulle ${days} päivän lähtökohdan ${people} henkilölle tarkistetusta katalogista${interests ? ` kiinnostuksilla: ${interests}` : ""}. Tarkista hinnat, saatavuus ja aukiolot aina kohteen sivulta tai suoraan palveluntarjoajalta — tämä ei ole varaus.`,
    limited: (requested, available) => `Pyysit ${requested} päivää, mutta tarkistetusta katalogista löytyi sisältöä ${available} päivälle. En lisää keksittyjä kohteita tyhjien päivien täytteeksi.`,
    none: "Tarkistetusta katalogista ei löytynyt sopivaa ehdotusta tällä pyynnöllä. Kokeile esimerkiksi sanoja sauna, mökki, ravintola, saaristo tai luonto, tai valitse kiinnostuksia yllä.",
    dayTitle: (day) => `Päivä ${day}`,
    fits: (interests) => `Sopii kiinnostuksiisi: ${interests}.`,
  },
  en: {
    summary: (days, people, interests) =>
      `Here is a ${days}-day starting point for ${people} ${people === 1 ? "person" : "people"} from the verified catalogue${interests ? `, based on your interests: ${interests}` : ""}. Always check prices, availability and opening hours on the item page or directly with the provider — this is not a booking.`,
    limited: (requested, available) => `You requested ${requested} days, but the verified catalogue only provided content for ${available} days. No unverified places have been added to fill the gaps.`,
    none: "No suitable proposal was found in the verified catalogue for this request. Try words such as sauna, cottage, restaurant, archipelago or nature, or select interests above.",
    dayTitle: (day) => `Day ${day}`,
    fits: (interests) => `Matches your interests: ${interests}.`,
  },
  es: {
    summary: (days, people, interests) =>
      `He preparado una propuesta de ${days} días para ${people} ${people === 1 ? "persona" : "personas"} a partir del catálogo verificado${interests ? `, según tus intereses: ${interests}` : ""}. Consulta siempre los precios, la disponibilidad y los horarios en la página del destino o directamente con el proveedor: esto no es una reserva.`,
    limited: (requested, available) => `Has solicitado ${requested} días, pero el catálogo verificado solo ofrece contenido para ${available} días. No añadimos lugares sin verificar para rellenar los días vacíos.`,
    none: "No se ha encontrado una propuesta adecuada en el catálogo verificado para esta solicitud. Prueba con palabras como sauna, cabaña, restaurante, archipiélago o naturaleza, o selecciona intereses arriba.",
    dayTitle: (day) => `Día ${day}`,
    fits: (interests) => `Encaja con tus intereses: ${interests}.`,
  },
  de: {
    summary: (days, people, interests) =>
      `Hier ist ein Vorschlag für ${days} Tage für ${people} ${people === 1 ? "Person" : "Personen"} aus dem geprüften Katalog${interests ? `, passend zu Ihren Interessen: ${interests}` : ""}. Prüfen Sie Preise, Verfügbarkeit und Öffnungszeiten immer auf der Detailseite oder direkt beim Anbieter — dies ist keine Buchung.`,
    limited: (requested, available) => `Sie haben ${requested} Tage angefragt, aber der geprüfte Katalog enthält nur Inhalte für ${available} Tage. Zum Auffüllen werden keine ungeprüften Orte hinzugefügt.`,
    none: "Für diese Anfrage wurde im geprüften Katalog kein passender Vorschlag gefunden. Versuchen Sie es mit Begriffen wie Sauna, Ferienhaus, Restaurant, Schären oder Natur oder wählen Sie oben Interessen aus.",
    dayTitle: (day) => `Tag ${day}`,
    fits: (interests) => `Passt zu Ihren Interessen: ${interests}.`,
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

interface Scored {
  type: AdvisorItemType;
  item: AdvisorCatalogItem & { price?: number };
  score: number;
  matchedInterests: ConciergeInterest[];
}

/**
 * Deterministic personal proposal from the verified catalogue, used when no
 * paid AI key is configured (or the AI call fails) so the Concierge always
 * works. The free-text request and selected interests rank catalogue items
 * with the multilingual synonym matching from lib/search; nothing is
 * invented — every card comes from the catalogue.
 */
export function buildConciergePlan(
  catalog: AdvisorCatalog,
  options: {
    question: string;
    interests: string[];
    days: number;
    people: number;
    budget: number;
    language: AdvisorLanguage;
  },
): ConciergePlan {
  const { question, people, budget, language } = options;
  const requestedDays = Number.isFinite(options.days) ? Math.max(1, Math.floor(options.days)) : 1;
  const interests = options.interests.filter(
    (item): item is ConciergeInterest => item in interestTerms,
  );
  const tokens = normalizeSearchText(question).split(" ").filter((t) => t.length > 1);

  const groups: { type: AdvisorItemType; items: AdvisorCatalogItem[] }[] = [
    { type: "accommodation", items: catalog.accommodations },
    { type: "experience", items: catalog.experiences },
    { type: "destination", items: catalog.destinations },
    { type: "event", items: catalog.events ?? [] },
  ];

  const scored: Scored[] = [];
  for (const group of groups) {
    for (const item of group.items) {
      const values = searchableValues(item);
      const matchedInterests = interests.filter((interest) =>
        interestTerms[interest]
          .split(" ")
          .some((term) => matchesSearchQuery(term, values)),
      );
      let score =
        tokens.filter((token) => matchesSearchQuery(token, values)).length * 2 +
        matchedInterests.length * 3;
      const price = (item as { price?: number }).price;
      if (
        group.type === "accommodation" &&
        budget > 0 &&
        typeof price === "number" &&
        price > 0
      ) {
        score += price <= budget ? 2 : -2;
      }
      if (score > 0) scored.push({ type: group.type, item, score, matchedInterests });
    }
  }
  scored.sort((a, b) => b.score - a.score);

  const interestText = interests.map((i) => interestLabels[language][i]).join(", ");
  if (!scored.length) {
    return { summary: copy[language].none, days: [], recommendations: [] };
  }

  const toRecommendation = ({ type, item, matchedInterests }: Scored): AdvisorRecommendation => {
    const description =
      item.description[language] || item.description.en || item.description.fi || "";
    const fits = matchedInterests.length
      ? copy[language].fits(
          matchedInterests.map((i) => interestLabels[language][i]).join(", "),
        )
      : "";
    return {
      type,
      slug: item.slug,
      reason: [fits, description.slice(0, 200)].filter(Boolean).join(" "),
      name: item.name[language] || item.name.en || item.name.fi || item.slug,
      image: item.image,
      href: item.href,
      externalUrl: item.externalUrl,
      meta: item.meta || item.location || item.region,
    };
  };

  // Balanced proposal: prefer one stay, one food/experience, one destination
  // or event up front, then fill the days with the next best unique items.
  const used = new Set<string>();
  const pick = (predicate: (entry: Scored) => boolean): Scored | undefined => {
    const found = scored.find(
      (entry) => !used.has(entry.type + ":" + entry.item.slug) && predicate(entry),
    );
    if (found) used.add(found.type + ":" + found.item.slug);
    return found;
  };
  const isFood = (entry: Scored) =>
    entry.matchedInterests.includes("food") ||
    matchesSearchQuery("ravintola", searchableValues(entry.item));

  const anchors: Scored[] = [];
  const stay = pick((entry) => entry.type === "accommodation");
  if (stay) anchors.push(stay);
  const food = pick((entry) => entry.type === "experience" && isFood(entry));
  if (food) anchors.push(food);
  const experience = pick((entry) => entry.type === "experience");
  if (experience) anchors.push(experience);
  const place = pick((entry) => entry.type === "destination" || entry.type === "event");
  if (place) anchors.push(place);

  const dayCount = Math.min(requestedDays, 6);
  const planDays: ConciergePlanDay[] = Array.from({ length: dayCount }, (_, index) => ({
    day: index + 1,
    title: copy[language].dayTitle(index + 1),
    items: [],
  }));
  anchors.forEach((entry, index) => {
    planDays[index % dayCount].items.push(toRecommendation(entry));
  });
  for (const day of planDays) {
    while (day.items.length < 2) {
      const next = pick(() => true);
      if (!next) break;
      day.items.push(toRecommendation(next));
    }
  }

  const recommendations = anchors.slice(0, 3).map(toRecommendation);
  const populatedDays = planDays.filter((day) => day.items.length > 0);
  const summary = copy[language].summary(populatedDays.length, people, interestText);
  return {
    summary: requestedDays > populatedDays.length ? `${summary} ${copy[language].limited(requestedDays, populatedDays.length)}` : summary,
    days: populatedDays,
    recommendations,
  };
}
