import { destinations } from "@/lib/data";
import { saloProviders } from "@/lib/salo";
import { kimitoonProviders } from "@/lib/kimitoon-providers";
import { luxuryDirectory } from "@/lib/luxury-directory";
import { localizedString, locales } from "@/lib/locales";
import { matchesSearchQuery } from "@/lib/search";
import { siteUrl } from "@/lib/seo";
import type { Locale } from "@/types";

/**
 * Public, read-only API data layer.
 *
 * Only already-published marketing content is exposed: destination and
 * provider names, descriptions, public website/booking links and images.
 * Contact details (emails, phone numbers) are deliberately never included.
 */

export function parseLocale(value: string | null): Locale {
  return value && (locales as string[]).includes(value) ? (value as Locale) : "en";
}

export function parsePagination(params: URLSearchParams) {
  const page = Math.max(1, Math.min(1000, Number(params.get("page")) || 1));
  const perPage = Math.max(1, Math.min(100, Number(params.get("per_page")) || 24));
  return { page, perPage };
}

export function paginate<T>(items: T[], page: number, perPage: number) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage;
  return {
    data: items.slice(start, start + perPage),
    pagination: { page, per_page: perPage, total, total_pages: totalPages },
  };
}

export type PublicDestination = ReturnType<typeof destinationView>;
export type PublicProvider = ReturnType<typeof providerViews>[number];

function absoluteImage(image?: string) {
  if (!image) return undefined;
  return image.startsWith("http") ? image : siteUrl + (image.startsWith("/") ? image : "/" + image);
}

function destinationView(destination: (typeof destinations)[number], locale: Locale) {
  return {
    id: String(destination.id),
    slug: destination.slug,
    name: localizedString(destination.name, locale),
    description: localizedString(destination.description, locale),
    short_description: localizedString(destination.shortDescription, locale),
    region: destination.region,
    tags: destination.tags ?? [],
    activities: destination.activities ?? [],
    coordinates: destination.coordinates ?? null,
    images: (destination.images ?? []).map(absoluteImage).filter(Boolean),
    url: `${siteUrl}/${locale}/destinations/${destination.slug}`,
    urls: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}/destinations/${destination.slug}`])),
  };
}

export function listDestinations(locale: Locale, filters: { region?: string; tag?: string; q?: string }) {
  return destinations
    .filter((d) => !filters.region || d.region.toLowerCase().includes(filters.region.toLowerCase()))
    .filter((d) => !filters.tag || (d.tags ?? []).some((t) => t.toLowerCase() === filters.tag!.toLowerCase()))
    .filter(
      (d) =>
        !filters.q ||
        matchesSearchQuery(filters.q, [
          localizedString(d.name, locale),
          localizedString(d.description, locale),
          d.region,
          d.tags ?? [],
          d.activities ?? [],
        ]),
    )
    .map((d) => destinationView(d, locale));
}

function providerViews(locale: Locale) {
  const salo = saloProviders.map((p) => ({
    id: `salo-${p.id}`,
    source: "salo" as const,
    name: (p.nameByLocale?.[locale] ?? p.nameByLocale?.en ?? p.name),
    description: localizedString(p.description, locale),
    category: p.category,
    categories: [p.category],
    location: "Salo",
    region: "Salo",
    website_url: p.url,
    booking_url: p.url,
    image: absoluteImage(p.image),
    tags: [] as string[],
    url: `${siteUrl}/${locale}/providers/salo-${p.id}`,
  }));
  const kimitoon = kimitoonProviders.map((p) => ({
    id: `kimitoon-${p.id}`,
    source: "kimitoon" as const,
    name: localizedString(p.name, locale),
    description: localizedString(p.description, locale),
    category: p.categories[0] ?? "muut-palvelut",
    categories: [...p.categories],
    location: localizedString(p.location, locale),
    region: "Kemiönsaari",
    website_url: p.websiteUrl,
    booking_url: p.websiteUrl,
    image: absoluteImage(p.image),
    tags: p.tags ?? [],
    url: `${siteUrl}/${locale}/providers/kimitoon-${p.id}`,
  }));
  const directory = luxuryDirectory.map((p) => ({
    id: `directory-${p.id}`,
    source: "directory" as const,
    name: p.name,
    description: localizedString(p.description, locale),
    category: p.category,
    categories: [p.category],
    location: (p.locationByLocale?.[locale] ?? p.locationByLocale?.en ?? p.location),
    region: p.location,
    website_url: p.url,
    booking_url: p.url,
    image: absoluteImage(p.image),
    tags: p.tags ?? [],
    url: `${siteUrl}/${locale}/providers/directory-${p.id}`,
  }));
  return [...salo, ...kimitoon, ...directory];
}

export function listProviders(
  locale: Locale,
  filters: { region?: string; category?: string; q?: string },
) {
  return providerViews(locale)
    .filter((p) => !filters.region || `${p.region} ${p.location}`.toLowerCase().includes(filters.region.toLowerCase()))
    .filter(
      (p) =>
        !filters.category ||
        p.categories.some((c) => c.toLowerCase() === filters.category!.toLowerCase()),
    )
    .filter(
      (p) =>
        !filters.q ||
        matchesSearchQuery(filters.q, [p.name, p.description, p.location, p.region, p.categories, p.tags]),
    );
}

export function searchAll(locale: Locale, q: string) {
  const destinationResults = listDestinations(locale, { q }).map((d) => ({
    type: "destination" as const,
    id: d.id,
    name: d.name,
    description: d.short_description || d.description,
    url: d.url,
    image: d.images[0],
  }));
  const providerResults = listProviders(locale, { q }).map((p) => ({
    type: "provider" as const,
    id: p.id,
    name: p.name,
    description: p.description,
    url: p.url,
    image: p.image,
    category: p.category,
    location: p.location,
  }));
  return [...destinationResults, ...providerResults];
}
