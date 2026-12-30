import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { buildLocalizedMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { destinations, cabins, experiences, blogPosts } from "@/lib/data";
import { photoLibrary } from "@/lib/photo-library";
import { saloProviders } from "@/lib/salo";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { luxuryDirectory } from "@/lib/luxury-directory";
import { kimitoonProviders, type KimitoonCategory } from "@/lib/kimitoon-providers";
import { areaProviderIds, areaCopy, type SaloArea } from "@/lib/salo-areas";
import { getPublishedDestinations, getPublishedProperties, getPublishedExperiences, getPublishedBlogPosts } from "@/lib/public-content";
import { cabinPriceLabel } from "@/lib/price-display";
import { getPublishedEvents } from "@/lib/public-events";
import { naantaliProviders } from "@/lib/naantali";
import { matchesSearchQuery, normalizeSearchText } from "@/lib/search";
import { canonicalAudience, canonicalCategoryFilter, canonicalSeason, classifySearchItem, matchesAudienceSeason, matchesCategoryFilters, paginateSearchResults, parseSearchPage, searchDedupeKey, type SearchClassification } from "@/lib/search-classification";
import { localized as localizedCopy } from "@/lib/utils";
import { featuredSaunaPlaces } from "@/components/sauna/FeaturedSaunas";
import { genericCategoryAlt, genericImageLabel, providerImageAlt } from "@/lib/image-alt";
import { resolveEventImage } from "@/lib/event-images";
import { eventLocation, formatEventRange, helsinkiToday, isEventPast, mergeEvents, sortEventsForListing } from "@/lib/event-dates";
import { localizeRegion } from "@/lib/region-labels";

type Locale = "fi" | "es" | "en" | "de";
type SearchParams = { q?: string; type?: string; area?: string; category?: string; kategoria?: string; palvelut?: string; who?: string; when?: string; page?: string };

type ProviderSearchResult = {
  id: string;
  href: string;
  name: string;
  description: string;
  location: string;
  category: string;
  image: string;
  imageIsGeneric?: boolean;
  imageCredit?: string;
  price?: string;
  dedupeKey: string;
  primaryType: SearchClassification["primaryType"];
  primaryCategory: string;
  serviceTags: SearchClassification["serviceTags"];
  external?: boolean;
};

// Category-matched neutral illustration, always labelled generic in the UI —
// never a named place's photo presented as the provider's own.
const genericFallbackImage = (category: string) =>
  category === "stay" ? "/images/hero/cabin.svg"
  : category === "food" || category === "shopping" ? "/images/hero/food.svg"
  : category === "sauna" || category === "wellbeing" ? "/images/hero/sauna.svg"
  : category === "cruise" || category === "archipelago" ? "/images/hero/marina.svg"
  : category === "culture" ? "/images/hero/aurora.svg"
  : "/images/hero/archipelago.svg";

type EventSearchResult = { id: string; title: string; description: string; location: string; start: string; end?: string; url: string; image: string; imageIsGeneric: boolean; imageCredit?: string };
type ArticleSearchResult = { id: string; slug: string; title: string; excerpt: string; image?: string; publishedAt?: string };

const areaAliases: Record<string, string[]> = {
  "salo-mathildedal": ["salo", "mathildedal", "teijo", "särkisalo", "perniö", "halikko", "suomusjärvi", "vaskio", "förby", "kirjakkala"],
  kemionsaari: ["kemiö", "kemiönsaari", "kimitoön", "kasnäs", "taalintehdas", "dalsbruk", "rosala", "högsåra", "bengtskär", "söderlångvik", "örö"],
  naantali: ["naantali", "rymättylä", "aasla"],
  turku: ["turku", "parainen", "pargas"],
  hanko: ["hanko"],
  aland: ["ahvenanmaa", "åland", "mariehamn"],
  porvoo: ["porvoo", "emäsalo"],
  "southeast-finland": ["kotka", "hamina", "loviisa"],
};

const areaStopWords = new Set(["archipelago", "saaristo", "and", "the", "islands", "coast", "western", "eastern", "y", "el", "ja", "de", "region", "area"]);

function normalizedTokens(value: string) {
  return normalizeSearchText(value).split(/\s+/).filter(Boolean);
}

function getAreaTerms(area: (typeof destinations)[number], locale: Locale) {
  return Array.from(new Set([
    ...[area.slug, area.name?.fi, area.name?.es, area.name?.en]
      .filter((term): term is string => Boolean(term))
      .flatMap(normalizedTokens),
    ...(areaAliases[area.slug] || []),
  ])).filter((term) => term.length > 2 && !areaStopWords.has(term));
}

function matchesAreaText(value: string, area: (typeof destinations)[number] | undefined, locale: Locale) {
  if (!area) return true;
  const locationTokens = new Set(normalizedTokens(value));
  if (area.slug === "salo-mathildedal" && (locationTokens.has("kimitoon") || locationTokens.has("kemionsaari"))) return false;
  if (area.slug === "kemionsaari" && locationTokens.has("salo") && !locationTokens.has("kimitoon") && !locationTokens.has("kemionsaari")) return false;
  return getAreaTerms(area, locale).some((term) => locationTokens.has(term));
}

const labels = {
  fi: { title: "Löydä sopivat palvelut", results: "Hakutulokset", empty: "Hakuehdoilla ei löytynyt tuloksia. Kokeile toista hakusanaa tai aluetta.", stays: "Majoitukset", experiences: "Elämykset", destinations: "Kohteet", search: "Hae", placeholder: "Mitä etsit?", all: "Kaikki palvelut", accommodation: "Majoitus", experience: "Elämykset", destination: "Kohteet", category: "Palvelun teema", allCategories: "Kaikki teemat", food: "Ruoka ja ravintolat", sauna: "Sauna", wellbeing: "Hyvinvointi ja rentoutuminen", cruise: "Risteilyt ja veneily", archipelago: "Saaristo ja rannikko", shopping: "Ostokset ja paikalliset liikkeet", hiking: "Luonto ja retkeily", culture: "Kulttuuri", providers: "Paikalliset palveluntarjoajat", events: "Tapahtumat", articles: "Artikkelit", eventProvider: "Tapahtuman sivulle", price: "Hinta tarkistettava", showing: "Näytetään {visible} / {total}", clearFilters: "Tyhjennä suodattimet", previous: "Edellinen", next: "Seuraava", page: "Sivu {page} / {pages}", couples: "Kahdelle", family: "Perheelle", group: "Ryhmälle", caravan: "Caravaanille", spring: "Kevät", summer: "Kesä", autumn: "Syksy", winter: "Talvi" },
  es: { title: "Encuentra los servicios adecuados", results: "Resultados de búsqueda", empty: "No se encontraron resultados. Prueba con otra palabra o zona.", stays: "Alojamientos", experiences: "Experiencias", destinations: "Destinos", search: "Buscar", placeholder: "¿Qué estás buscando?", all: "Todos los servicios", accommodation: "Alojamiento", experience: "Experiencias", destination: "Destinos", category: "Tipo de experiencia", allCategories: "Todas las categorías", food: "Gastronomía", sauna: "Sauna", wellbeing: "Bienestar y relajación", cruise: "Cruceros y navegación", archipelago: "Archipiélago y costa", shopping: "Tiendas y compras locales", hiking: "Naturaleza y senderismo", culture: "Cultura", providers: "Proveedores locales", events: "Eventos", articles: "Artículos", eventProvider: "Ver evento", price: "Consultar precio", showing: "Mostrando {visible} / {total}", clearFilters: "Borrar filtros", previous: "Anterior", next: "Siguiente", page: "Página {page} / {pages}", couples: "Para dos", family: "Familias", group: "Grupos", caravan: "Caravana", spring: "Primavera", summer: "Verano", autumn: "Otoño", winter: "Invierno" },
  en: { title: "Find the right services", results: "Search results", empty: "No results found. Try another search term or area.", stays: "Accommodation", experiences: "Experiences", destinations: "Destinations", search: "Search", placeholder: "What are you looking for?", all: "All services", accommodation: "Accommodation", experience: "Experiences", destination: "Destinations", category: "Experience category", allCategories: "All categories", food: "Food and dining", sauna: "Sauna", wellbeing: "Wellbeing and relaxation", cruise: "Cruises and boating", archipelago: "Archipelago and coast", shopping: "Shops and local shopping", hiking: "Nature and hiking", culture: "Culture", providers: "Local providers", events: "Events", articles: "Articles", eventProvider: "View event", price: "Check price", showing: "Showing {visible} / {total}", clearFilters: "Clear filters", previous: "Previous", next: "Next", page: "Page {page} / {pages}", couples: "For two", family: "Families", group: "Groups", caravan: "Caravan", spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" },
  de: { title: "Finden Sie passende Angebote", results: "Suchergebnisse", empty: "Keine Ergebnisse gefunden. Versuchen Sie einen anderen Suchbegriff oder eine andere Region.", stays: "Unterkünfte", experiences: "Erlebnisse", destinations: "Reiseziele", search: "Suchen", placeholder: "Wonach suchen Sie?", all: "Alle Angebote", accommodation: "Unterkunft", experience: "Erlebnisse", destination: "Reiseziele", category: "Erlebniskategorie", allCategories: "Alle Kategorien", food: "Essen und Restaurants", sauna: "Sauna", wellbeing: "Wohlbefinden und Entspannung", cruise: "Kreuzfahrten und Bootstouren", archipelago: "Schären und Küste", shopping: "Einkaufen und lokale Geschäfte", hiking: "Natur und Wandern", culture: "Kultur", providers: "Lokale Anbieter", events: "Veranstaltungen", articles: "Artikel", eventProvider: "Zur Veranstaltung", price: "Preis auf Anfrage", showing: "Angezeigt {visible} / {total}", clearFilters: "Filter zurücksetzen", previous: "Zurück", next: "Weiter", page: "Seite {page} / {pages}", couples: "Für zwei", family: "Familien", group: "Gruppen", caravan: "Wohnmobil", spring: "Frühling", summer: "Sommer", autumn: "Herbst", winter: "Winter" },
};

function localized(value: LocalizedContent<string> | undefined, locale: Locale): string {
  return value?.[locale] || value?.en || "";
}

type SearchableItem = {
  id?: string | number;
  slug?: string;
  name?: LocalizedContent<string>;
  description?: LocalizedContent<string>;
  shortDescription?: LocalizedContent<string>;
  location?: string;
  locationByLocale?: LocalizedContent<string>;
  region?: string;
  category?: string;
  destination_id?: string;
  destinationId?: string | number;
  destination_slug?: string;
  destinationSlug?: string;
  city?: string;
  town?: string;
  areaName?: string;
  destinationName?: string;
  tags?: string[];
  features?: string[];
  activities?: string[];
  audienceTags?: string[];
  seasonTags?: string[];
  experienceTags?: string[];
  address?: string;
  provider?: string;
  providerName?: string;
};

function matches(item: SearchableItem, query: string, locale: Locale, area?: (typeof destinations)[number]) {
  const searchableValues = [
    item.slug,
    ...Object.values(item.name || {}), ...Object.values(item.description || {}), ...Object.values(item.shortDescription || {}),
    item.location, ...Object.values(item.locationByLocale || {}), item.region,
    item.category, item.address, item.provider, item.providerName,
    ...(item.tags || []), ...(item.features || []), ...(item.activities || []),
    ...(item.audienceTags || []), ...(item.seasonTags || []), ...(item.experienceTags || []),
  ];
  if (query && !matchesSearchQuery(query, searchableValues)) return false;
  if (!area) return true;

  const linkedDestinationId = item.destination_id ?? item.destinationId;
  const normalizedDestinationId = linkedDestinationId == null ? "" : String(linkedDestinationId).trim();
  if (normalizedDestinationId && normalizedDestinationId !== "null" && normalizedDestinationId !== "undefined" && normalizedDestinationId === String(area.id)) {
    return true;
  }
  if (String(item.id) === String(area.id) || item.slug === area.slug || item.destination_slug === area.slug || item.destinationSlug === area.slug) {
    return true;
  }

  const locationText = [
    item.location, item.locationByLocale?.fi, item.locationByLocale?.es, item.locationByLocale?.en,
    item.region, item.city, item.town, item.areaName, item.destinationName,
    ...(item.tags || []),
  ].filter(Boolean).join(" ");
  return matchesAreaText(locationText, area, locale);
}


const searchMeta = {
  fi: { title: "Haku | Finland Experience", description: "Hae majoituksia, elämyksiä, kohteita, palveluntarjoajia ja tapahtumia Suomessa." },
  en: { title: "Search | Finland Experience", description: "Search stays, experiences, destinations, local providers and events in Finland." },
  es: { title: "Buscar | Finland Experience", description: "Busca alojamientos, experiencias, destinos, proveedores locales y eventos en Finlandia." },
  de: { title: "Suche | Finland Experience", description: "Suchen Sie Unterkünfte, Erlebnisse, Reiseziele, lokale Anbieter und Veranstaltungen in Finnland." },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as keyof typeof searchMeta;
  return buildLocalizedMetadata({ locale, title: searchMeta[locale].title, description: searchMeta[locale].description, path: "search", noindex: true });
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const [{ locale: rawLocale }, paramsValue] = await Promise.all([params, searchParams]);
  const locale = (["fi", "es", "en", "de"].includes(rawLocale) ? rawLocale : "fi") as Locale;
  setRequestLocale(locale);
  const t = localizedCopy(labels, locale) ?? labels.en;
  // Free-text q only; who/when are structured filters (codes, Finnish aliases accepted).
  const query = (paramsValue.q || "").trim();
  const who = canonicalAudience(paramsValue.who);
  const when = canonicalSeason(paramsValue.when);
  const typeAliases: Record<string, string> = { majoitus: "accommodation", accommodation: "accommodation", elamykset: "experience", "elämykset": "experience", experience: "experience", kohteet: "destination", destination: "destination", tapahtumat: "event", events: "event", event: "event", blogi: "article", blog: "article", article: "article", articles: "article", kaikki: "all", all: "all" };
  const rawType = (paramsValue.type || paramsValue.kategoria || "all").toLocaleLowerCase();
  const type = typeAliases[rawType] || "all";
  const rawServiceFilters = paramsValue.palvelut || paramsValue.category || (paramsValue.kategoria && !typeAliases[paramsValue.kategoria.toLocaleLowerCase()] ? paramsValue.kategoria : "");
  const serviceFilters = rawServiceFilters.split(",").map((value) => value.trim()).filter(Boolean);
  const category = serviceFilters[0] ? canonicalCategoryFilter(serviceFilters[0]) : "";
  const [cmsDestinations, cmsCabins, cmsExperiences, cmsEvents, cmsBlogPosts] = await Promise.all([
    getPublishedDestinations(), getPublishedProperties(), getPublishedExperiences(), getPublishedEvents(), getPublishedBlogPosts(),
  ]);
  const mergeBySlug = <T extends { slug: string }>(fallback: T[], published: T[]) => {
    const merged = new Map(fallback.map((item) => [item.slug, item]));
    for (const item of published) merged.set(item.slug, item);
    return Array.from(merged.values());
  };
  // Published CMS rows override matching curated entries; they must not hide unrelated catalogue items.
  const allDestinations = mergeBySlug(destinations, cmsDestinations);
  const allCabins = mergeBySlug(cabins, cmsCabins);
  const allExperiences = mergeBySlug(experiences, cmsExperiences);
  // CMS + curated merged, deduped by id (curated wins) — a single CMS event
  // must not hide the whole curated calendar.
  const curatedEventIds = new Set(varsinaissuomiEvents.map((event) => event.id));
  const eventCatalog = mergeEvents(varsinaissuomiEvents, cmsEvents);
  const articleCatalog = [...cmsBlogPosts, ...blogPosts.filter((f) => !cmsBlogPosts.some((c) => c.slug === f.slug))];
  const selectedArea = allDestinations.find((item) => item.slug === paramsValue.area);

  // Strict filters: type + category/service tags + area + who + when, all AND.
  // Category filters check derived service tags only, never description text
  // (see src/lib/search-classification.ts for the classification rules).
  const passesFilters = (classification: SearchClassification) =>
    matchesCategoryFilters(classification, serviceFilters) && matchesAudienceSeason(classification, who, when);
  const typePasses = (classification: SearchClassification) =>
    type === "all" || classification.typeMatches.includes(type as SearchClassification["primaryType"]);
  // Food-subtype evidence is read from fi/en descriptions; es/de are translations
  // of the same text and would only duplicate (or distort, e.g. café = coffee).
  const descEvidence = (value?: Partial<LocalizedContent<string>>): string[] => {
    const primary = [value?.fi, value?.en].filter((item): item is string => Boolean(item));
    return primary.length ? primary : Object.values(value || {}).filter((item): item is string => Boolean(item));
  };

  const foundDestinations = type === "all" || type === "destination"
    ? allDestinations.filter((item) => matches(item, query, locale, selectedArea)
      && passesFilters(classifySearchItem({ kind: "destination", categories: ["destination"], tags: item.tags || [], name: Object.values(item.name || {}), description: descEvidence(item.description) }))) : [];
  const foundCabins = type === "all" || type === "accommodation"
    ? allCabins.filter((item) => matches(item, query, locale, selectedArea)
      && passesFilters(classifySearchItem({ kind: "accommodation", categories: [item.type], tags: item.features || [], name: Object.values(item.name || {}), description: descEvidence(item.description) }))) : [];
  const foundExperiences = type === "all" || type === "experience"
    ? allExperiences.filter((item) => matches(item, query, locale, selectedArea)
      && passesFilters(classifySearchItem({ kind: "experience", categories: [item.category], tags: [...(item.tags || []), ...(item.features || []), ...(item.experienceTags || [])], audienceTags: item.audienceTags || [], seasonTags: item.seasonTags || [], name: Object.values(item.name || {}), description: descEvidence(item.description) }))) : [];
  const today = helsinkiToday();
  const foundEvents: EventSearchResult[] = (type === "all" || type === "event")
    ? sortEventsForListing(eventCatalog.filter((event) => !isEventPast(event, today)
      && matchesSearchQuery(query, [...Object.values(event.title), ...Object.values(event.description), event.location, ...Object.values(event.locationByLocale || {}), ("locality" in event ? event.locality : "")])
      && matchesAreaText([event.location, eventLocation(event, locale), ("locality" in event ? event.locality : "")].join(" "), selectedArea, locale)
      && passesFilters(classifySearchItem({ kind: "event", categories: [(event as { category?: string }).category || "culture"], name: Object.values(event.title), description: descEvidence(event.description), startDate: event.start }))), today)
      // Curated events have a detail page; CMS-only events link to the organizer.
      .map((event) => { const resolved = resolveEventImage(event); return { id: String(event.id), title: event.title[locale] || event.title.en, description: event.description[locale] || event.description.en, location: eventLocation(event, locale), start: event.start, end: event.end, url: curatedEventIds.has(event.id) ? `/${locale}/events/${event.id}` : event.url, image: resolved.image, imageIsGeneric: resolved.isGeneric, imageCredit: resolved.credit }; })
    : [];

  const foundArticles: ArticleSearchResult[] = (type === "all" || type === "article")
    ? articleCatalog.filter((article) => {
        const searchable = [...Object.values(article.title), ...Object.values(article.excerpt), ...Object.values(article.content), ...(article.tags || [])];
        return matchesSearchQuery(query, searchable)
          && passesFilters(classifySearchItem({ kind: "article", categories: ["article"], tags: article.tags || [], name: Object.values(article.title), description: descEvidence(article.excerpt) }))
          && matchesAreaText(searchable.join(" "), selectedArea, locale);
      })
      .map((article) => ({
        id: String(article.id),
        slug: article.slug,
        title: article.title[locale] || article.title.en,
        excerpt: article.excerpt[locale] || article.excerpt.en,
        image: article.image,
        publishedAt: article.publishedAt,
      }))
    : [];

  const selectedSaloArea = selectedArea?.slug === "salo-mathildedal"
    ? "mathildedal"
    : selectedArea?.slug && Object.prototype.hasOwnProperty.call(areaProviderIds, selectedArea.slug)
      ? selectedArea.slug as SaloArea
      : undefined;
  const providerAreaById = new Map<string, SaloArea>(
    Object.entries(areaProviderIds).flatMap(([area, ids]) => ids.map((id) => [id, area as SaloArea] as const)),
  );
  const saloClassification = (provider: (typeof saloProviders)[number]) => classifySearchItem({
    kind: "provider", categories: [provider.category],
    name: [provider.name, ...Object.values(provider.nameByLocale || {})],
    description: descEvidence(provider.description),
  });
  const saloProviderResults: ProviderSearchResult[] = saloProviders
    .filter((provider) => {
      const classification = saloClassification(provider);
      if (!typePasses(classification) || !passesFilters(classification)) return false;
      const providerArea = providerAreaById.get(provider.id);
      if (selectedArea && (!selectedSaloArea || providerArea !== selectedSaloArea)) return false;
      const name = provider.nameByLocale?.[locale] || provider.nameByLocale?.en || provider.name;
      const haystack = [name, ...Object.values(provider.nameByLocale || {}), ...Object.values(provider.description), provider.category, providerArea ? (areaCopy[providerArea][locale] ?? areaCopy[providerArea].en).eyebrow : ""];
      return matchesSearchQuery(query, haystack);
    })
    .map((provider) => {
      const providerArea = providerAreaById.get(provider.id);
      const classification = saloClassification(provider);
      return {
        id: `salo-${provider.id}`,
        href: `/${locale}/providers/salo-${provider.id}`,
        name: provider.nameByLocale?.[locale] || provider.nameByLocale?.en || provider.name,
        description: provider.description[locale] ?? provider.description.en,
        location: providerArea ? (areaCopy[providerArea][locale] ?? areaCopy[providerArea].en).eyebrow : "Salo",
        category: provider.category,
        image: provider.image || genericFallbackImage(provider.category),
        imageIsGeneric: !provider.image,
        imageCredit: provider.imageCredit,
        price: provider.priceByLocale?.[locale] || provider.priceByLocale?.en || provider.price,
        dedupeKey: searchDedupeKey(provider.name, providerArea ? areaCopy[providerArea].fi.eyebrow : "Salo"),
        primaryType: classification.primaryType,
        primaryCategory: classification.primaryCategory,
        serviceTags: classification.serviceTags,
      };
    });

  const directoryClassification = (provider: (typeof luxuryDirectory)[number]) => classifySearchItem({
    kind: "provider", categories: [provider.category], tags: provider.tags,
    name: [provider.name, ...Object.values(provider.nameByLocale || {})],
    description: descEvidence(provider.description),
  });
  const directoryProviderResults: ProviderSearchResult[] = luxuryDirectory
    .filter((provider) => {
      const classification = directoryClassification(provider);
      if (!typePasses(classification) || !passesFilters(classification)) return false;
      const name = provider.nameByLocale?.[locale] || provider.nameByLocale?.en || provider.name;
      const location = provider.locationByLocale?.[locale] || provider.locationByLocale?.en || provider.location;
      const haystack = [name, ...Object.values(provider.nameByLocale || {}), ...Object.values(provider.description), location, ...Object.values(provider.locationByLocale || {}), ...provider.tags];
      return matchesSearchQuery(query, haystack)
        && matchesAreaText([location, provider.location, provider.locationByLocale?.fi, provider.locationByLocale?.es, provider.locationByLocale?.en].filter(Boolean).join(" "), selectedArea, locale);
    })
    .map((provider) => {
      const classification = directoryClassification(provider);
      return {
      id: `directory-${provider.id}`,
      href: `/${locale}/providers/directory-${provider.id}`,
      name: provider.nameByLocale?.[locale] || provider.nameByLocale?.en || provider.name,
      description: provider.description[locale] ?? provider.description.en,
      location: provider.locationByLocale?.[locale] || provider.locationByLocale?.en || provider.location,
      category: provider.category,
      image: provider.image || genericFallbackImage(provider.category),
      imageIsGeneric: !provider.image,
      imageCredit: provider.imageCredit,
      price: provider.priceByLocale?.[locale] || provider.priceByLocale?.en || provider.price,
      dedupeKey: searchDedupeKey(provider.name, provider.location),
      primaryType: classification.primaryType,
      primaryCategory: classification.primaryCategory,
      serviceTags: classification.serviceTags,
      };
    });

  const kimitoonCategoryMap: Record<KimitoonCategory, string> = {
    majoitus: "stay",
    ruoka: "food",
    aktiviteetit: "experience",
    saaristo: "archipelago",
    luonto: "hiking",
    kulttuuri: "culture",
    hyvinvointi: "wellbeing",
    kuljetukset: "experience",
    ostokset: "shopping",
    talviaktiviteetit: "experience",
    tapahtumapaikat: "culture",
    "muut-palvelut": "experience",
    tapahtumat: "culture",
  };
  const kimitoonClassification = (provider: (typeof kimitoonProviders)[number]) => classifySearchItem({
    kind: "provider", categories: provider.categories, tags: provider.tags,
    name: Object.values(provider.name),
    description: descEvidence(provider.description),
  });
  const kimitoonProviderResults: ProviderSearchResult[] = kimitoonProviders
    .filter((provider) => {
      const classification = kimitoonClassification(provider);
      if (!typePasses(classification) || !passesFilters(classification)) return false;
      const location = provider.location[locale] ?? provider.location.en;
      const haystack = [provider.name[locale] ?? provider.name.en, ...Object.values(provider.name), ...Object.values(provider.description), location, ...Object.values(provider.location), ...provider.tags, ...provider.categories];
      return matchesSearchQuery(query, haystack)
        && matchesAreaText([provider.location.fi, provider.location.en, provider.location.es].join(" "), selectedArea, locale);
    })
    .map((provider) => {
      const categories = provider.categories.map((item) => kimitoonCategoryMap[item]);
      const classification = kimitoonClassification(provider);
      return {
        id: `kimitoon-${provider.id}`,
        href: `/${locale}/providers/kimitoon-${provider.id}`,
        name: provider.name[locale] ?? provider.name.en,
        description: provider.description[locale] ?? provider.description.en,
        location: provider.location[locale] ?? provider.location.en,
        category: categories[0] || "experience",
        image: provider.image || genericFallbackImage(categories.includes("sauna") ? "sauna" : categories[0] || "experience"),
        imageIsGeneric: !provider.image,
        imageCredit: provider.imageCredit,
        dedupeKey: searchDedupeKey(provider.name.fi, provider.location.fi),
        primaryType: classification.primaryType,
        primaryCategory: classification.primaryCategory,
        serviceTags: classification.serviceTags,
      };
    });

  const naantaliCategoryMap: Record<string, string> = {
    tourism: "tourism",
    sight: "culture",
    stay: "stay",
    experience: "experience",
    nature: "hiking",
    food: "food",
  };
  const naantaliClassification = (provider: (typeof naantaliProviders)[number]) => classifySearchItem({
    kind: "provider", categories: [provider.category],
    name: provider.name,
    description: descEvidence(provider.description),
  });
  const naantaliProviderResults: ProviderSearchResult[] = naantaliProviders
    .filter((provider) => {
      const classification = naantaliClassification(provider);
      if (!typePasses(classification) || !passesFilters(classification)) return false;
      const category = naantaliCategoryMap[provider.category];
      const haystack = [provider.name, ...Object.values(provider.description), category, "Naantali", "Naantali archipelago"];
      return matchesSearchQuery(query, haystack)
        && matchesAreaText("Naantali Naantalin saaristo", selectedArea, locale);
    })
    .map((provider) => {
      const category = naantaliCategoryMap[provider.category];
      const classification = naantaliClassification(provider);
      return {
        id: `naantali-${provider.id}`,
        href: `/${locale}/providers/naantali-${provider.id}`,
        name: provider.name,
        description: provider.description[locale] ?? provider.description.en,
        location: "Naantali",
        category,
        image: provider.image || genericFallbackImage(category),
        imageIsGeneric: !provider.image,
        imageCredit: provider.imageCredit,
        price: provider.price,
        dedupeKey: searchDedupeKey(provider.name, "Naantali"),
        primaryType: classification.primaryType,
        primaryCategory: classification.primaryCategory,
        serviceTags: classification.serviceTags,
        external: false,
      };
    });

  const saunaClassification = (place: (typeof featuredSaunaPlaces)[number]) => classifySearchItem({
    kind: "provider", categories: ["sauna"], name: place.name, description: descEvidence(place.description),
  });
  const featuredSaunaResults: ProviderSearchResult[] = featuredSaunaPlaces
    .filter((place) => {
      const classification = saunaClassification(place);
      if (!typePasses(classification) || !passesFilters(classification)) return false;
      const searchable = [place.name, place.location, ...Object.values(place.description), ...Object.values(place.access), ...Object.values(place.type), ...Object.values(place.status || {}), place.capacity || ""];
      return matchesSearchQuery(query, searchable)
        && matchesAreaText(place.location, selectedArea, locale);
    })
    .map((place) => {
      const classification = saunaClassification(place);
      return {
        id: `sauna-${normalizeSearchText(place.name).replace(/ /g, "-")}`,
        href: place.booking || place.source,
        name: place.name,
        description: (place.status?.[locale] ?? place.status?.en) ? `${place.description[locale] ?? place.description.en} ${place.status?.[locale] ?? place.status?.en}` : place.description[locale] ?? place.description.en,
        location: place.location,
        category: "sauna",
        image: place.image,
        imageCredit: place.imageCredit,
        dedupeKey: searchDedupeKey(place.name, place.location),
        primaryType: classification.primaryType,
        primaryCategory: classification.primaryCategory,
        serviceTags: classification.serviceTags,
        external: true,
      };
    });

  // Dedupe by name + place (not name alone): same-named places in different
  // towns both show; the same venue from two sources in one town shows once.
  const catalogueKeys = new Set([
    ...foundDestinations.map((item) => searchDedupeKey(item.name?.fi || item.name?.en || "", item.region || "")),
    ...foundCabins.map((item) => searchDedupeKey(item.name?.fi || item.name?.en || "", item.location || item.region || "")),
    ...foundExperiences.map((item) => searchDedupeKey(item.name?.fi || item.name?.en || "", item.region || "")),
  ]);
  const eventKeys = new Set(foundEvents.map((event) => searchDedupeKey(event.title, event.location)));
  const foundProviders = [...saloProviderResults, ...directoryProviderResults, ...kimitoonProviderResults, ...naantaliProviderResults, ...featuredSaunaResults]
    .filter((provider) => !catalogueKeys.has(provider.dedupeKey) && !eventKeys.has(provider.dedupeKey))
    .filter((provider, index, all) => all.findIndex((item) => item.dedupeKey === provider.dedupeKey) === index);

  // One ordered result list, 24 cards per page; the count always matches the
  // full result set and "showing" matches the cards on this page.
  const allResults = [
    ...foundDestinations.map((item) => ({ kind: "destination" as const, item })),
    ...foundCabins.map((item) => ({ kind: "cabin" as const, item })),
    ...foundExperiences.map((item) => ({ kind: "experience" as const, item })),
    ...foundProviders.map((item) => ({ kind: "provider" as const, item })),
    ...foundEvents.map((item) => ({ kind: "event" as const, item })),
    ...foundArticles.map((item) => ({ kind: "article" as const, item })),
  ];
  const { visible, total, pageCount, currentPage, showing } = paginateSearchResults(allResults, parseSearchPage(paramsValue.page));
  const visibleDestinations = visible.flatMap((entry) => entry.kind === "destination" ? [entry.item] : []);
  const visibleCabins = visible.flatMap((entry) => entry.kind === "cabin" ? [entry.item] : []);
  const visibleExperiences = visible.flatMap((entry) => entry.kind === "experience" ? [entry.item] : []);
  const visibleProviders = visible.flatMap((entry) => entry.kind === "provider" ? [entry.item] : []);
  const visibleEvents = visible.flatMap((entry) => entry.kind === "event" ? [entry.item] : []);
  const visibleArticles = visible.flatMap((entry) => entry.kind === "article" ? [entry.item] : []);
  const pageHref = (page: number) => {
    const params = new URLSearchParams();
    for (const key of ["q", "type", "area", "category", "kategoria", "palvelut", "who", "when"] as const) {
      if (paramsValue[key]) params.set(key, paramsValue[key] as string);
    }
    if (page > 1) params.set("page", String(page));
    const queryString = params.toString();
    return `/${locale}/search${queryString ? `?${queryString}` : ""}`;
  };

  return (
    <div className="container-narrow min-h-[65vh] min-w-0 overflow-x-clip py-8 sm:py-14">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-700">FINLAND EXPERIENCE</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-brand-950 sm:text-4xl">{t.title}</h1>
        <p aria-live="polite" className="mt-2 text-sm text-slate-600"><strong className="font-bold text-brand-950">{t.results}: {total}</strong> · {t.showing.replace("{visible}", String(showing)).replace("{total}", String(total))}</p>
      </div>
      <form action={`/${locale}/search`} method="GET" className="mb-10 grid w-full min-w-0 gap-2 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-soft sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_150px_160px_160px_140px_140px_auto]">
        <input name="q" type="search" aria-label={t.placeholder} defaultValue={paramsValue.q || ""} placeholder={t.placeholder} className="min-h-11 w-full min-w-0 rounded-xl border border-slate-200 px-3 text-base outline-none focus:border-brand-700 sm:text-sm" />
        <select name="type" aria-label={t.all} defaultValue={type} className="min-h-11 w-full min-w-0 max-w-full rounded-xl border border-slate-200 px-3 text-base sm:text-sm"><option value="all">{t.all}</option><option value="accommodation">{t.accommodation}</option><option value="experience">{t.experience}</option><option value="destination">{t.destination}</option><option value="event">{t.events}</option><option value="article">{t.articles}</option></select>
        <select name="palvelut" defaultValue={category} aria-label={t.category} className="min-h-11 w-full min-w-0 max-w-full rounded-xl border border-slate-200 px-3 text-sm"><option value="">{t.allCategories}</option>{(["food", "sauna", "wellbeing", "cruise", "archipelago", "shopping", "hiking", "culture"] as const).map((key) => <option key={key} value={key}>{t[key]}</option>)}</select>
        <select name="area" aria-label={locale === "fi" ? "Alue" : locale === "es" ? "Zona" : locale === "de" ? "Region" : "Area"} defaultValue={paramsValue.area || ""} className="min-h-11 w-full min-w-0 max-w-full rounded-xl border border-slate-200 px-3 text-sm"><option value="">{locale === "fi" ? "Kaikki alueet" : locale === "es" ? "Todas las zonas" : locale === "de" ? "Alle Regionen" : "All areas"}</option>{allDestinations.map((item) => <option key={item.slug} value={item.slug}>{localized(item.name, locale)}</option>)}</select>
        <button type="submit" className="inline-flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-full bg-brand-950 px-6 text-sm font-bold text-white sm:w-auto"><Search className="h-4 w-4" />{t.search}</button>
        <select name="who" aria-label={locale === "fi" ? "Kenelle" : locale === "es" ? "Para quién" : locale === "de" ? "Für wen" : "Who for"} defaultValue={who || ""} className="min-h-11 w-full min-w-0 max-w-full rounded-xl border border-slate-200 px-3 text-sm"><option value="">{locale === "fi" ? "Kaikille" : locale === "es" ? "Para todos" : locale === "de" ? "Für alle" : "For everyone"}</option>{(["couples", "family", "group", "caravan"] as const).map((value) => <option key={value} value={value}>{t[value]}</option>)}</select>
        <select name="when" aria-label={locale === "fi" ? "Milloin" : locale === "es" ? "Cuándo" : locale === "de" ? "Wann" : "When"} defaultValue={when || ""} className="min-h-11 w-full min-w-0 max-w-full rounded-xl border border-slate-200 px-3 text-sm"><option value="">{locale === "fi" ? "Milloin tahansa" : locale === "es" ? "En cualquier momento" : locale === "de" ? "Jederzeit" : "Any time"}</option>{(["spring", "summer", "autumn", "winter"] as const).map((value) => <option key={value} value={value}>{t[value]}</option>)}</select>
      </form>
      {/* Quick picks backed by real search filters: sauna service tag,
          accommodation type, caravan audience and ferry (lautta) text
          matches in the catalogue (e.g. the Kasnäs–Rosala car ferry). */}
      <nav aria-label={locale === "fi" ? "Pikavalinnat" : locale === "es" ? "Accesos rápidos" : locale === "de" ? "Schnellauswahl" : "Quick picks"} className="mb-4 flex min-w-0 flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{locale === "fi" ? "Pikavalinnat" : locale === "es" ? "Accesos rápidos" : locale === "de" ? "Schnellauswahl" : "Quick picks"}:</span>
        {([
          { label: t.sauna, href: `/${locale}/search?palvelut=sauna`, active: category === "sauna" },
          { label: locale === "fi" ? "Mökki & majoitus" : locale === "es" ? "Cabañas y alojamientos" : locale === "de" ? "Ferienhäuser & Unterkünfte" : "Cottages & stays", href: `/${locale}/search?type=accommodation`, active: type === "accommodation" },
          { label: locale === "fi" ? "Autolla / caravaanilla" : locale === "es" ? "En coche / caravana" : locale === "de" ? "Mit Auto / Wohnmobil" : "By car / caravan", href: `/${locale}/search?who=caravan`, active: who === "caravan" },
          { label: locale === "fi" ? "Lautalla" : locale === "es" ? "En ferry" : locale === "de" ? "Mit der Fähre" : "By ferry", href: `/${locale}/search?q=lautta`, active: normalizeSearchText(query) === "lautta" },
        ] as const).map((pick) => (
          <Link key={pick.href} href={pick.href} aria-current={pick.active ? "page" : undefined} className={`inline-flex min-h-10 max-w-full items-center rounded-full border px-3.5 py-2 text-xs font-bold transition ${pick.active ? "border-brand-950 bg-brand-950 text-white" : "border-brand-200 bg-brand-50 text-brand-950 hover:bg-brand-100"}`}>
            <span className="min-w-0 break-words">{pick.label}</span>
          </Link>
        ))}
      </nav>
      <div className="mb-8 flex gap-2">
        <span className="rounded-full bg-brand-950 px-4 py-2 text-xs font-bold text-white">{locale === "fi" ? "Lista" : locale === "es" ? "Lista" : locale === "de" ? "Liste" : "List"}</span>
        <a href={`/${locale}/map`} className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-bold text-brand-950 transition hover:bg-brand-100">{locale === "fi" ? "Kartta" : locale === "es" ? "Mapa" : locale === "de" ? "Karte" : "Map"}</a>
        <a href={`/${locale}/caravan`} className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-bold text-brand-950 transition hover:bg-brand-100">{locale === "fi" ? "Caravaani" : locale === "es" ? "Caravana" : locale === "de" ? "Wohnmobil" : "Caravan"}</a>
      </div>

      {total === 0 && <div className="rounded-2xl bg-brand-50 p-6 text-sm text-slate-700"><p>{t.empty}</p><Link href={`/${locale}/search`} className="mt-3 inline-flex items-center gap-1 font-bold text-brand-900 underline">{t.clearFilters}<ArrowRight className="h-4 w-4" /></Link></div>}

      {visibleDestinations.length > 0 && <section className="mb-10"><h2 className="mb-4 font-display text-2xl font-bold text-brand-950">{t.destinations}</h2><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{visibleDestinations.map((item) => <Link key={item.slug} href={`/${locale}/destinations/${item.slug}`} className="group relative isolate flex aspect-[1.3] min-w-0 max-w-full overflow-hidden rounded-xl bg-brand-950 text-white"><Image src={item.images?.[0] || photoLibrary.turkuArchipelago} alt={item.imageAlts?.[0]?.[locale] || providerImageAlt(localized(item.name, locale), locale)} fill sizes="(max-width:640px) 50vw,25vw" className="absolute inset-0 -z-20 object-cover" /><span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 to-transparent" /><span className="mt-auto min-w-0 max-w-full break-words p-3 font-display text-base font-bold leading-tight sm:text-lg">{localized(item.name, locale)}<span className="mt-1 flex min-w-0 items-center gap-1 break-words font-sans text-xs font-normal"><MapPin className="h-3 w-3 shrink-0" />{localizeRegion(item.region, locale)}</span></span></Link>)}</div></section>}

      {visibleCabins.length > 0 && <section className="mb-10"><h2 className="mb-4 font-display text-2xl font-bold text-brand-950">{t.stays}</h2><div className="grid gap-4 sm:grid-cols-3">{visibleCabins.map((item) => <Link key={item.slug} href={`/${locale}/accommodations/${item.slug}`} className="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-100 bg-white shadow-soft"><div className="relative aspect-[16/9]"><Image src={item.images?.[0] || "/images/hero/cabin.svg"} alt={item.imageIsGeneric || !item.images?.[0] ? genericCategoryAlt("stay", locale) : item.imageAlts?.[0]?.[locale] || providerImageAlt(localized(item.name, locale), locale)} fill sizes="(max-width:640px) 100vw,33vw" className="object-cover" />{item.imageIsGeneric || !item.images?.[0] ? <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">{genericImageLabel[locale]}</span> : null}</div><div className="min-w-0 p-4"><h3 className="break-words font-display text-lg font-bold text-brand-950">{localized(item.name, locale)}</h3><p className="mt-1 break-words text-xs text-slate-500">{item.locationByLocale?.[locale] || item.locationByLocale?.en || item.location}</p><p className="mt-3 text-sm font-bold text-brand-900">{cabinPriceLabel(item, locale)}</p></div></Link>)}</div></section>}

      {visibleExperiences.length > 0 && <section className="mb-10"><h2 className="mb-4 font-display text-2xl font-bold text-brand-950">{t.experiences}</h2><div className="grid gap-4 sm:grid-cols-2">{visibleExperiences.map((item) => <Link key={item.slug} href={`/${locale}/experiences/${item.slug}`} className="grid min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-100 bg-white shadow-soft sm:grid-cols-[.9fr_1.1fr]"><div className="relative min-h-40"><Image src={item.images?.[0] || genericFallbackImage(item.category || "experience")} alt={item.imageIsGeneric || !item.images?.[0] ? genericCategoryAlt(item.category || "experience", locale) : item.imageAlts?.[0]?.[locale] || providerImageAlt(localized(item.name, locale), locale)} fill sizes="(max-width:640px) 100vw,50vw" className="object-cover" />{item.imageIsGeneric || !item.images?.[0] ? <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">{genericImageLabel[locale]}</span> : null}</div><div className="min-w-0 break-words p-4"><h3 className="break-words font-display text-lg font-bold text-brand-950">{localized(item.name, locale)}</h3><p className="mt-1 break-words text-xs text-slate-500">{localizeRegion(item.region, locale)}</p><p className="mt-2 break-words text-sm text-slate-600">{localized(item.shortDescription, locale)}</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-900">{locale === "fi" ? "Katso palvelu" : locale === "es" ? "Ver servicio" : "View service"}<ArrowRight className="h-4 w-4" /></span></div></Link>)}</div></section>}
      {visibleProviders.length > 0 && <section className="mb-10"><h2 className="mb-4 font-display text-2xl font-bold text-brand-950">{t.providers}</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visibleProviders.map((provider) => {
        const content = <><div className="relative aspect-[16/9]"><Image src={provider.image} alt={provider.imageIsGeneric ? genericCategoryAlt(provider.category, locale) : providerImageAlt(provider.name, locale)} fill sizes="(max-width:640px) 100vw,33vw" className="object-cover" />{provider.imageIsGeneric ? <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">{genericImageLabel[locale]}</span> : null}</div><div className="min-w-0 break-words p-4"><p className="break-words text-[10px] font-bold uppercase tracking-[.14em] text-brand-700">{provider.location}</p><h3 className="mt-1 break-words font-display text-lg font-bold text-brand-950">{provider.name}</h3><p className="mt-2 break-words text-sm leading-6 text-slate-600">{provider.description}</p>{provider.price && <p className="mt-3 text-sm font-semibold text-brand-900">{provider.price}</p>}{provider.imageCredit && <p className="mt-3 border-t border-slate-100 pt-2 text-[10px] leading-4 text-slate-500">{provider.imageCredit}</p>}</div></>;
        return provider.external
          ? <a key={provider.id} href={provider.href} target="_blank" rel="noopener noreferrer" className="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-100 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card">{content}</a>
          : <Link key={provider.id} href={provider.href} className="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-100 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card">{content}</Link>;
      })}</div></section>}
      {visibleEvents.length > 0 && <section className="mb-10"><h2 className="mb-4 font-display text-2xl font-bold text-brand-950">{t.events}</h2><div className="grid gap-4 sm:grid-cols-2">{visibleEvents.map((event) => <Link key={event.id} href={event.url} className="grid min-w-0 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-soft sm:grid-cols-[.8fr_1.2fr]"><div className="relative min-h-36"><Image src={event.image} alt={event.imageIsGeneric ? genericCategoryAlt("experience", locale) : providerImageAlt(event.title, locale)} fill sizes="(max-width:640px) 100vw,40vw" className="object-cover" />{event.imageIsGeneric ? <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">{genericImageLabel[locale]}</span> : null}</div><div className="min-w-0 p-4"><p className="text-xs font-semibold text-brand-700">{formatEventRange(event.start, event.end, locale)} · {event.location}</p><h3 className="mt-2 font-display text-lg font-bold text-brand-950">{event.title}</h3><p className="mt-2 text-sm text-slate-600">{event.description}</p>{event.imageCredit && <p className="mt-3 border-t border-slate-100 pt-2 text-[10px] leading-4 text-slate-500">{event.imageCredit}</p>}<span className="mt-3 inline-flex text-xs font-bold text-brand-900">{t.eventProvider} <ArrowRight className="ml-1 h-4 w-4" /></span></div></Link>)}</div></section>}
      {visibleArticles.length > 0 && <section className="mb-10"><h2 className="mb-4 font-display text-2xl font-bold text-brand-950">{t.articles}</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visibleArticles.map((article) => <Link key={article.id} href={`/${locale}/blog/${article.slug}`} className="min-w-0 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card"><div className="relative aspect-[16/9]"><Image src={article.image || photoLibrary.mathildedalVillage} alt={article.title} fill sizes="(max-width:640px) 100vw,33vw" className="object-cover" /></div><div className="min-w-0 p-4">{article.publishedAt && <p className="text-xs font-semibold text-brand-700">{new Date(article.publishedAt).toLocaleDateString(locale === "fi" ? "fi-FI" : locale === "es" ? "es-ES" : "en-GB")}</p>}<h3 className="mt-2 font-display text-lg font-bold text-brand-950">{article.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{article.excerpt}</p></div></Link>)}</div></section>}

      {pageCount > 1 && <nav aria-label={t.page.replace("{page}", String(currentPage)).replace("{pages}", String(pageCount))} className="mt-4 flex flex-wrap items-center gap-3">
        {currentPage > 1 && <Link href={pageHref(currentPage - 1)} className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-bold text-brand-950 transition hover:bg-brand-100">{t.previous}</Link>}
        <span className="text-sm text-slate-600">{t.page.replace("{page}", String(currentPage)).replace("{pages}", String(pageCount))} · {t.showing.replace("{visible}", String(showing)).replace("{total}", String(total))}</span>
        {currentPage < pageCount && <Link href={pageHref(currentPage + 1)} className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-bold text-brand-950 transition hover:bg-brand-100">{t.next}</Link>}
      </nav>}
    </div>
  );
}
