const synonymGroups: Record<string, string[]> = {
  sauna: ["sauna", "saun", "saunat", "saunominen", "savusauna", "loyly", "smoke", "steam", "bano", "dampfsauna", "rauchsauna"],
  wellbeing: ["wellbeing", "wellness", "hyvinvointi", "massage", "hieronta", "yoga", "jooga", "relaxation", "recovery", "spa", "wohlbefinden", "entspannung"],
  food: ["food", "ruoka", "ravintola", "ravintolat", "kahvila", "kahvilat", "restaurant", "restaurants", "cafe", "cafes", "gastronomia", "comida", "restaurante", "essen", "kaffee", "gastronomie", "kuche"],
  cruise: ["cruise", "risteily", "risteilyt", "veneily", "vene", "purjehdus", "veneilysatama", "venesatama", "vierasvenesatama", "vieraslaituri", "vieraslaiturit", "venepaikka", "satama", "marina", "harbour", "harbor", "boat", "boating", "sailing", "barco", "navegacion", "kreuzfahrt", "boot", "segeln", "hafen", "gastehafen", "bootstour"],
  archipelago: ["archipelago", "archipielago", "saaristo", "saaristomeri", "island", "islands", "coast", "coastal", "merellinen", "isla", "islas", "schären", "scharen", "insel", "inseln", "kuste", "meer"],
  shopping: ["shopping", "shop", "shops", "store", "stores", "market", "marketplace", "kauppa", "kaupat", "ostokset", "ostoksia", "boutique", "souvenir", "compras", "tienda", "tiendas", "einkaufen", "geschaft", "laden", "handwerk"],
  hiking: ["nature", "luonto", "retkeily", "vaellus", "hiking", "trail", "outdoors", "naturaleza", "senderismo", "forest", "metsa", "natur", "wandern", "wanderweg", "wald", "nationalpark"],
  culture: ["culture", "kulttuuri", "museo", "museum", "historia", "history", "heritage", "ruukki", "cultura", "kultur", "geschichte", "sehenswurdigkeiten"],
  stay: ["stay", "overnight", "yopya", "yopyminen", "yopymispaikka", "majoitus", "majoitukset", "alojamiento", "accommodation", "hotel", "hotellit", "cabin", "cottage", "mokki", "guesthouse", "unterkunft", "unterkunfte", "ferienhaus", "pension", "ubernachtung"],
  family: ["perheaktiviteetit", "perheaktiviteetti", "aktiviteetit", "aktiviteetti", "activities", "activity", "actividades", "aktivitaten", "family", "families", "kids", "children", "child", "perhe", "perheille", "lapset", "lapsille", "lasten", "familia", "ninos", "familie", "kinder", "familienfreundlich"],
  pets: ["dog", "dogs", "pet", "pets", "koira", "koiran", "koirat", "lemmikki", "lemmikit", "perro", "perros", "mascotas", "hund", "hunde", "haustiere"],
  winter: ["winter", "talvi", "talvella", "revontulet", "aurora", "northern lights", "hiihto", "lumikenkaily", "invierno", "auroras", "boreales", "nordlichter", "polarlichter", "schnee", "ski"],
  beach: ["beach", "swimming", "swim", "uimaranta", "ranta", "uinti", "uiminen", "playa", "nadar", "strand", "schwimmen", "badestrand"],
  fishing: ["fishing", "fish", "kalastus", "kalastaa", "onginta", "pesca", "pescar", "angeln", "fischen"],
  cycling: ["cycling", "bike", "bicycle", "pyoraily", "pyora", "ciclismo", "bicicleta", "radfahren", "fahrrad", "radtour"],
  accessible: ["accessible", "accessibility", "wheelchair", "esteeton", "esteettomyys", "pyoratuoli", "accesible", "silla de ruedas", "barrierefrei", "rollstuhl"],
  free: ["free", "ilmainen", "ilmaiseksi", "maksuton", "gratis", "gratuito", "kostenlos"],
  breakfast: ["breakfast", "aamiainen", "aamiaise", "aamupala", "desayuno", "fruhstuck"],
  parking: ["parking", "pysakointi", "parkkipaikka", "aparcamiento", "parkplatz", "parken"],
  event: ["event", "events", "tapahtuma", "tapahtumat", "evento", "eventos", "veranstaltung", "veranstaltungen", "fest", "konzert"],
};
const tokenToGroup = new Map<string, string>();
for (const [group, aliases] of Object.entries(synonymGroups)) {
  for (const alias of aliases) {
    for (const token of normalizeSearchText(alias).split(" ")) {
      if (token.length > 1) tokenToGroup.set(token, group);
    }
  }
}
const ignoredQueryTokens = new Set([
  // connectors
  "and", "the", "for", "with", "from", "near", "in", "at", "on", "to", "by", "of",
  "ja", "tai", "seka", "de", "del", "la", "el", "los", "las", "y", "en", "con", "para", "por",
  "und", "der", "die", "das", "im", "am", "von", "mit", "fur", "auf", "ein", "eine", "einen",
  // natural-language question / intent words (fi/en/es/de)
  "missa", "mista", "mita", "mika", "voin", "voiko", "haluan", "etsin", "loytyyko", "onko",
  "paras", "parhaat", "hyva", "kiva", "lahella", "kanssa", "ilman",
  "where", "what", "which", "can", "could", "want", "looking", "find", "best", "good", "nice", "there", "any",
  "donde", "que", "puedo", "quiero", "busco", "buscando", "mejor", "hay", "cerca",
  "wo", "was", "kann", "sehen", "ver", "nahda", "ich", "suche", "mochte", "gibt", "beste", "besten", "nahe",
]);
export function normalizeSearchText(value: string): string {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}
function valuesToTokens(values: readonly unknown[]): string[] {
  return normalizeSearchText(values.flat(Infinity).filter((value): value is string | number => typeof value === "string" || typeof value === "number").join(" ")).split(" ").filter(Boolean);
}
function groupForToken(queryToken: string): string | undefined {
  const exact = tokenToGroup.get(queryToken);
  if (exact) return exact;
  // Inflected forms ("aamiaisella", "saunoissa") resolve via a known alias prefix.
  let found: string | undefined;
  tokenToGroup.forEach((group, alias) => {
    if (!found && alias.length >= 5 && queryToken.startsWith(alias)) found = group;
  });
  return found;
}
function tokenMatches(queryToken: string, haystackTokens: string[]): boolean {
  const group = groupForToken(queryToken);
  const candidates = group ? synonymGroups[group].flatMap((alias) => normalizeSearchText(alias).split(" ")) : [queryToken];
  return haystackTokens.some((haystackToken) => candidates.some((candidate) =>
    haystackToken === candidate
    || (candidate.length >= 3 && haystackToken.startsWith(candidate))
    // Finnish compounds: "perhemajoitus" must match the stay alias "majoitus".
    || (candidate.length >= 6 && haystackToken.includes(candidate))
    || (haystackToken.length >= 4 && candidate.startsWith(haystackToken))));
}
/** Every meaningful query word must match, with accent-insensitive and multilingual aliases. */
export function matchesSearchQuery(query: string, searchableValues: readonly unknown[]): boolean {
  const queryTokens = normalizeSearchText(query).split(" ").filter((token) => token.length > 1 && !ignoredQueryTokens.has(token));
  if (queryTokens.length === 0) return true;
  const haystackTokens = valuesToTokens(searchableValues);
  return queryTokens.every((token) => tokenMatches(token, haystackTokens));
}
/**
 * Legacy loose matcher kept for free-text style checks only. Search category
 * filters must NOT use this (it matches description text, which put golf
 * courses and grocery shops into food search) — use the strict derived
 * service tags in src/lib/search-classification.ts instead.
 */
export function matchesServiceFilter(service: string, category: string | readonly string[], searchableValues: readonly unknown[]): boolean {
  const categoryTokens = valuesToTokens(Array.isArray(category) ? category : [category]);
  const searchableTokens = valuesToTokens(searchableValues);
  const requestedTokens = normalizeSearchText(service).split(" ").filter(Boolean);
  if (requestedTokens.length === 0) return true;
  return requestedTokens.every((token) => tokenMatches(token, [...categoryTokens, ...searchableTokens]));
}
export function matchesServiceFilters(services: readonly string[], category: string | readonly string[], searchableValues: readonly unknown[]): boolean {
  return services.every((service) => matchesServiceFilter(service, category, searchableValues));
}
