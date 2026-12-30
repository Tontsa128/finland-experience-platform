import { normalizeSearchText } from "./search";

/**
 * Single place where every search result gets ONE primary type/category plus
 * structured service tags, derived from the data each source already carries
 * (formal categories, structured tags/features, the venue name and — only to
 * clarify a food subtype, see below — the description).
 *
 * Category/service filters are STRICT: they only ever check the derived
 * `serviceTags` (and primary category), never free description text. Free-text
 * `q` search is unchanged and still searches descriptions.
 *
 * Food rule (the reason this module exists):
 * - A food service tag (restaurant/cafe/brewery/bakery/farm-shop) requires
 *   explicit evidence: the venue name or a structured tag/feature naming the
 *   service (ravintola, kahvila, café, bistro, panimo, leipomo, tilapuoti…).
 * - A bare food category in a multi-category listing is NOT enough: golf
 *   courses with group dining, grocery shops (K-Market…), harbours with a
 *   separate restaurant listing and hotels without a stated restaurant do
 *   not get a food tag.
 * - When a formal food category IS present (primary, or alongside
 *   accommodation/shopping), the description may clarify the subtype, e.g. a
 *   hotel whose description states it has its own restaurant, or a shop with
 *   a café. Description mentions alone (nearby restaurants, a café in the
 *   village, incidental food words) never create a food tag.
 * - Catering-only businesses without dine-in/lunch/à-la-carte evidence get no
 *   food tag; a lunch/à-la-carte service counts as `restaurant`, an
 *   ice-cream kiosk as `cafe`, a cider-producer shop as `farm-shop`.
 */

export type PrimaryType = "accommodation" | "experience" | "destination" | "event" | "article";
export type ServiceTag =
  | "restaurant" | "cafe" | "brewery" | "bakery" | "farm-shop"
  | "sauna" | "accommodation" | "shopping" | "harbour" | "cruise"
  | "nature" | "hiking" | "culture" | "activity" | "wellbeing"
  | "archipelago" | "transport";
export type AudienceCode = "couples" | "family" | "group" | "caravan";
export type SeasonCode = "spring" | "summer" | "autumn" | "winter";

export const FOOD_SERVICE_TAGS: readonly ServiceTag[] = ["restaurant", "cafe", "brewery", "bakery", "farm-shop"];

export type SearchClassification = {
  primaryType: PrimaryType;
  /** Canonical primary category: stay, food, sauna, culture, … */
  primaryCategory: string;
  serviceTags: ServiceTag[];
  audience: AudienceCode[];
  seasons: SeasonCode[];
  /** Search `type` values this item may appear under (multi-category providers: both). */
  typeMatches: PrimaryType[];
};

export type ClassificationInput = {
  kind: "destination" | "accommodation" | "experience" | "provider" | "event" | "article";
  /** Formal categories in source order (first = primary), any source language/code. */
  categories?: readonly (string | undefined | null)[];
  /** Structured tags/features/experienceTags — not free text. */
  tags?: readonly (string | undefined | null)[];
  audienceTags?: readonly string[];
  seasonTags?: readonly string[];
  /** Venue name(s), all locales. */
  name?: string | readonly (string | undefined | null)[];
  /** Description(s), all locales. Only used to clarify a food subtype (see header). */
  description?: string | readonly (string | undefined | null)[];
  /** Event start date (ISO) — season is derived from the real date. */
  startDate?: string;
};

const categoryMap: Record<string, string> = {
  majoitus: "stay", stay: "stay", accommodation: "stay", hotel: "stay", villa: "stay",
  cabin: "stay", glamping: "stay", cottage: "stay", hostel: "stay", camping: "stay",
  ruoka: "food", food: "food", restaurant: "food",
  aktiviteetit: "experience", experience: "experience", activity: "experience", activities: "experience",
  saaristo: "archipelago", archipelago: "archipelago",
  luonto: "nature", nature: "nature", hiking: "nature",
  kulttuuri: "culture", culture: "culture", sight: "culture", sights: "culture",
  hyvinvointi: "wellbeing", wellbeing: "wellbeing", wellness: "wellbeing",
  kuljetukset: "transport", transport: "transport",
  ostokset: "shopping", shopping: "shopping",
  talviaktiviteetit: "experience",
  tapahtumapaikat: "culture", tapahtumat: "culture", event: "culture", events: "culture",
  christmas: "culture", "new-year": "culture", sport: "experience", autumn: "culture",
  sauna: "sauna", cruise: "cruise", tourism: "tourism",
  "muut-palvelut": "experience", destination: "destination", article: "article",
};

const categoryServiceTags: Record<string, ServiceTag[]> = {
  stay: ["accommodation"],
  experience: ["activity"],
  archipelago: ["archipelago"],
  nature: ["nature", "hiking"],
  culture: ["culture"],
  wellbeing: ["wellbeing"],
  transport: ["transport"],
  shopping: ["shopping"],
  sauna: ["sauna"],
  cruise: ["cruise"],
  // food deliberately absent: a food tag needs subtype evidence (see header).
};

/** Stems matched as substrings of normalized tokens, so compounds count
 *  (saaristokahvila, kyläpanimo, kesäravintola, vierasvenesatama). */
const tagStems: [ServiceTag, string[]][] = [
  ["restaurant", ["ravintola", "restaurant", "restaurante", "bistro"]], // "grill" alone is not a venue (boat-trip grilling)
  ["cafe", ["kahvila", "cafe", "cafeteria", "konditoria"]],
  ["brewery", ["panimo", "brewery", "cerveceria", "brauerei"]],
  ["bakery", ["leipomo", "bakery", "panaderia", "backerei", "konditoria"]],
  ["farm-shop", ["tilapuoti", "tilamyymala", "siiderimyymala", "farm shop", "farmshop", "hofladen"]],
  ["sauna", ["sauna"]],
  ["wellbeing", ["spa", "kylpyla", "wellness", "hyvinvointi", "wellbeing", "jooga", "yoga", "hieronta", "massage", "relaxation"]],
  ["harbour", ["satama", "marina", "harbour", "harbor", "vieraslaituri", "gastehafen", "puerto deportivo"]],
  ["cruise", ["risteily", "cruise", "veneily", "purjehdus", "sailing", "charter", "venetaksi", "taksivene"]],
  ["shopping", ["kauppa", "shop", "puoti", "myymala", "boutique", "market", "antikvariaatti", "lahjat", "souvenir"]],
  ["nature", ["luonto", "nature", "kansallispuisto", "national park", "retkeily", "luontopolku", "naturaleza"]],
  ["hiking", ["hiking", "vaellus", "trail", "wanderweg", "senderismo", "retkeily", "luontopolku"]],
  ["culture", ["museo", "museum", "historia", "history", "kartano", "ruukki", "galleria", "taide", "nayttely", "heritage", "viikinki", "viking", "kulttuuri", "culture"]],
  ["archipelago", ["saaristo", "archipelago", "archipielago", "scharen"]],
  ["accommodation", ["majoitus", "hotelli", "hotel", "villa", "mokki", "cottage", "cabin", "hostelli", "hostel", "lomakyla", "leirinta", "camping", "caravan", "guesthouse", "huvila"]],
  ["activity", ["golf", "kalastus", "fishing", "pyoraily", "cycling", "kiipeily", "ratsastus", "padel", "kajakki", "kayak", "melonta", "aktiviteetti", "activity", "hiihto", "ski"]],
  ["transport", ["kuljetus", "taksi", "taxi", "autolautta", "ferry", "linja auto", "bussi"]],
];

function tokensOf(values: readonly (string | undefined | null)[]): string[] {
  return normalizeSearchText(values.filter(Boolean).join(" ")).split(" ").filter(Boolean);
}
function asArray(value: string | readonly (string | undefined | null)[] | undefined): string[] {
  if (!value) return [];
  return typeof value === "string" ? [value] : value.filter((item): item is string => Boolean(item));
}
/** Does any token contain the stem (compounds), or equal a short stem? */
function hasStem(tokens: string[], stem: string): boolean {
  if (stem.includes(" ")) {
    const joined = ` ${tokens.join(" ")} `;
    return joined.includes(` ${stem} `) || joined.includes(` ${stem}`);
  }
  return tokens.some((token) => {
    if (stem.length <= 3) return token === stem;
    if (stem === "villa" && token.startsWith("village")) return false; // village ≠ villa
    return token.includes(stem);
  });
}
function tagsFromStems(tokens: string[], only?: readonly ServiceTag[]): ServiceTag[] {
  const found: ServiceTag[] = [];
  for (const [tag, stems] of tagStems) {
    if (only && !only.includes(tag)) continue;
    if (stems.some((stem) => hasStem(tokens, stem))) found.push(tag);
  }
  return found;
}

const audienceStems: [AudienceCode, string[]][] = [
  ["couples", ["couples", "couple", "kahdelle", "romantic", "romanttinen", "romantico"]],
  ["family", ["family", "families", "perhe", "lapset", "lapsille", "kids", "children", "familia", "familie", "kinder"]],
  ["group", ["groups", "group", "ryhma", "ryhmat", "grupo", "gruppe"]],
  ["caravan", ["caravan", "caravana", "caravaani", "matkaparkki", "wohnmobil", "camping", "leirinta"]],
];
const seasonStems: [SeasonCode, string[]][] = [
  ["spring", ["spring", "kevat", "primavera", "fruhling"]],
  ["summer", ["summer", "kesa", "verano", "sommer", "juhannus", "midsummer"]],
  ["autumn", ["autumn", "fall", "syksy", "otono", "herbst"]],
  ["winter", ["winter", "talvi", "invierno", "joulu", "christmas", "navidad", "weihnachten"]],
];

export function classifySearchItem(input: ClassificationInput): SearchClassification {
  const rawCategories = (input.categories || []).filter((c): c is string => Boolean(c)).map((c) => normalizeSearchText(c).replace(/ /g, "-"));
  const categories = rawCategories.map((c) => categoryMap[c] || c);
  const primaryCategory = categories[0]
    || (input.kind === "destination" ? "destination"
      : input.kind === "accommodation" ? "stay"
      : input.kind === "event" ? "culture"
      : input.kind === "article" ? "article"
      : "experience");

  const nameTokens = tokensOf(asArray(input.name));
  const structuredTokens = tokensOf([...(input.tags || []), ...(input.audienceTags || []), ...(input.seasonTags || [])]);
  const descriptionTokens = tokensOf(asArray(input.description));

  const serviceTags = new Set<ServiceTag>();
  for (const category of categories) {
    for (const tag of categoryServiceTags[category] || []) serviceTags.add(tag);
  }
  // Name + structured tags may evidence a service; free description may not
  // (except the food-subtype clarification below).
  for (const tag of tagsFromStems([...nameTokens, ...structuredTokens])) serviceTags.add(tag);
  if (input.kind === "accommodation") serviceTags.add("accommodation");

  // --- Food service tags (strict rule, see header) ---
  const formalFood = categories.includes("food");
  const explicitFood = tagsFromStems([...nameTokens, ...structuredTokens], FOOD_SERVICE_TAGS);
  const describedFood = tagsFromStems(descriptionTokens, FOOD_SERVICE_TAGS);
  let foodTags: ServiceTag[] = [];
  if (primaryCategory === "food") {
    foodTags = [...new Set([...explicitFood, ...describedFood])];
    if (foodTags.length === 0) {
      // Dine-in evidence without a named venue type still counts as a
      // restaurant; catering/food-production alone does not.
      if (["lounas", "a la carte", "kotiruoka", "lunch"].some((stem) => hasStem([...structuredTokens, ...descriptionTokens], stem))) {
        foodTags = ["restaurant"];
      } else if (["jaatelo", "ice cream"].some((stem) => hasStem([...nameTokens, ...structuredTokens, ...descriptionTokens], stem))) {
        foodTags = ["cafe"];
      }
    }
  } else if (formalFood && (primaryCategory === "stay" || primaryCategory === "shopping")) {
    // Hotel with its own restaurant / shop with a café: description may clarify.
    foodTags = [...new Set([...explicitFood, ...describedFood])];
  } else {
    // No formal food category, or food is incidental to a culture/nature/
    // activity/archipelago listing: only an explicit name/tag counts.
    foodTags = explicitFood;
  }
  // A grocery shop is shopping, not a food service, unless it also evidences
  // a café/restaurant above (explicitFood/describedFood already require that).
  for (const tag of foodTags) serviceTags.add(tag);

  // --- Audience / season: structured data only, never invented ---
  const audienceSource = tokensOf([...(input.audienceTags || []), ...(input.tags || []), ...asArray(input.name)]);
  const audience = audienceStems.filter(([, stems]) => stems.some((stem) => hasStem(audienceSource, stem))).map(([code]) => code);
  const seasonSource = tokensOf([...(input.seasonTags || []), ...(input.tags || []), ...rawCategories]);
  const seasons = new Set<SeasonCode>(
    seasonStems.filter(([, stems]) => stems.some((stem) => hasStem(seasonSource, stem))).map(([code]) => code),
  );
  if (input.startDate) {
    const month = Number(input.startDate.slice(5, 7));
    if (month >= 3 && month <= 5) seasons.add("spring");
    else if (month >= 6 && month <= 8) seasons.add("summer");
    else if (month >= 9 && month <= 11) seasons.add("autumn");
    else if (month === 12 || month === 1 || month === 2) seasons.add("winter");
  }

  const primaryType: PrimaryType =
    input.kind === "destination" ? "destination"
    : input.kind === "accommodation" ? "accommodation"
    : input.kind === "event" ? "event"
    : input.kind === "article" ? "article"
    : primaryCategory === "stay" ? "accommodation"
    : "experience";

  // Multi-category providers appear under both accommodation and experiences;
  // a stay-only provider (single formal stay category) does not, even if its
  // description mentions a restaurant. Catalogue items keep their own type.
  const typeMatches: PrimaryType[] = input.kind === "provider"
    ? [
        ...(categories.includes("stay") ? ["accommodation" as const] : []),
        ...(categories.some((c) => c !== "stay") || categories.length === 0 ? ["experience" as const] : []),
      ]
    : [primaryType];

  return {
    primaryType,
    primaryCategory,
    serviceTags: [...serviceTags],
    audience,
    seasons: [...seasons],
    typeMatches,
  };
}

/** Canonical category-filter values and their accepted aliases (URLs keep working). */
const categoryFilterAliases: Record<string, string> = {
  food: "food", ruoka: "food", ravintola: "food", ravintolat: "food", kahvila: "food", restaurant: "food", cafe: "food",
  sauna: "sauna", saunat: "sauna",
  wellbeing: "wellbeing", hyvinvointi: "wellbeing", wellness: "wellbeing",
  cruise: "cruise", risteily: "cruise", veneily: "cruise", satama: "cruise", marina: "cruise",
  archipelago: "archipelago", saaristo: "archipelago",
  shopping: "shopping", ostokset: "shopping", kauppa: "shopping", kaupat: "shopping",
  hiking: "hiking", luonto: "hiking", nature: "hiking", retkeily: "hiking",
  culture: "culture", kulttuuri: "culture",
  stay: "stay", majoitus: "stay", accommodation: "stay",
  experience: "experience", aktiviteetit: "experience",
};
export function canonicalCategoryFilter(value: string): string {
  const key = normalizeSearchText(value).replace(/ /g, "-");
  return categoryFilterAliases[key] || key;
}

/** Strict category filter: derived tags / primary category only. */
export function matchesCategoryFilter(classification: SearchClassification, rawFilter: string): boolean {
  const filter = canonicalCategoryFilter(rawFilter);
  if (!filter) return true;
  const tags = new Set(classification.serviceTags);
  switch (filter) {
    case "food":
      // Food events (formal food category) are food-themed even without a venue.
      return FOOD_SERVICE_TAGS.some((tag) => tags.has(tag))
        || (classification.primaryType === "event" && classification.primaryCategory === "food");
    case "sauna": return tags.has("sauna");
    case "wellbeing": return tags.has("wellbeing");
    case "cruise": return tags.has("cruise") || tags.has("harbour");
    case "archipelago": return tags.has("archipelago");
    case "shopping": return tags.has("shopping") || tags.has("farm-shop");
    case "hiking": return tags.has("hiking") || tags.has("nature");
    case "culture": return tags.has("culture");
    case "stay": return tags.has("accommodation");
    case "experience": return tags.has("activity") || classification.primaryCategory === "experience";
    default:
      return classification.primaryCategory === filter || tags.has(filter as ServiceTag);
  }
}
export function matchesCategoryFilters(classification: SearchClassification, filters: readonly string[]): boolean {
  return filters.every((filter) => matchesCategoryFilter(classification, filter));
}

const audienceAliases: Record<string, AudienceCode> = {
  couples: "couples", couple: "couples", kahdelle: "couples", pariskunta: "couples", "para-dos": "couples", "fur-zwei": "couples",
  family: "family", families: "family", perhe: "family", perheelle: "family", familia: "family", familie: "family",
  group: "group", groups: "group", ryhma: "group", ryhmalle: "group", grupo: "group", gruppe: "group",
  caravan: "caravan", caravaani: "caravan", caravana: "caravan", wohnmobil: "caravan", matkaparkki: "caravan",
};
const seasonAliases: Record<string, SeasonCode> = {
  spring: "spring", kevat: "spring", primavera: "spring", fruhling: "spring",
  summer: "summer", kesa: "summer", verano: "summer", sommer: "summer",
  autumn: "autumn", fall: "autumn", syksy: "autumn", otono: "autumn", herbst: "autumn",
  winter: "winter", talvi: "winter", invierno: "winter",
};
/** Language-independent who/when codes; old Finnish URL values stay valid aliases. */
export function canonicalAudience(value: string | undefined): AudienceCode | "" | null {
  if (!value) return "";
  return audienceAliases[normalizeSearchText(value).replace(/ /g, "-")] ?? null;
}
export function canonicalSeason(value: string | undefined): SeasonCode | "" | null {
  if (!value) return "";
  return seasonAliases[normalizeSearchText(value).replace(/ /g, "-")] ?? null;
}
export function matchesAudienceSeason(
  classification: SearchClassification,
  who: AudienceCode | "" | null,
  when: SeasonCode | "" | null,
): boolean {
  if (who === null || when === null) return false; // unknown code: no invented matches
  if (who && !classification.audience.includes(who)) return false;
  if (when && !classification.seasons.includes(when)) return false;
  return true;
}

/** Dedupe by name + place, so same-named places in different towns both show. */
export function searchDedupeKey(name: string, place: string): string {
  const primaryPlace = place.split(/[·,]/)[0] || "";
  return `${normalizeSearchText(name)}|${normalizeSearchText(primaryPlace)}`;
}

export const SEARCH_PAGE_SIZE = 24;
export function parseSearchPage(value: string | undefined): number {
  const page = Number.parseInt(value || "1", 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}
export function paginateSearchResults<T>(items: readonly T[], page: number, perPage = SEARCH_PAGE_SIZE) {
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const visible = items.slice((currentPage - 1) * perPage, currentPage * perPage);
  return { visible, total, pageCount, currentPage, showing: visible.length };
}
