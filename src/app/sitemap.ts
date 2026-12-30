import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { destinationPath, locales } from "@/lib/utils";
import {
  getPublishedDestinations,
  getPublishedExperiences,
  getPublishedProperties,
  getPublishedBlogPosts,
} from "@/lib/public-content";
import { supabaseAdmin } from "@/lib/supabase";
import { saloProviders } from "@/lib/salo";
import { naantaliProviders } from "@/lib/naantali";
import { luxuryDirectory } from "@/lib/luxury-directory";
import { kimitoonProviders } from "@/lib/kimitoon-providers";
import { areaProviderIds } from "@/lib/salo-areas";
import { getSaloAreaCategories, saloCategorySlugs } from "@/lib/salo-categories";
import { placeDetails } from "@/lib/place-details";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { helsinkiToday, isEventPast } from "@/lib/event-dates";
import { caravanPlaces, caravanSlug } from "@/lib/caravan";
import { blogPosts as fallbackBlogPosts } from "@/lib/data";

export const revalidate = 3600;

/** hreflang alternates for a locale-independent path, incl. x-default. */
function alternates(path: string) {
  return {
    languages: {
      ...Object.fromEntries(locales.map((locale) => [locale, siteUrl + "/" + locale + (path ? "/" + path : "")])),
      "x-default": siteUrl + "/en" + (path ? "/" + path : ""),
    },
  };
}

function entry(path: string, locale: string, changeFrequency: "daily" | "weekly" | "monthly", priority: number, images?: string[]) {
  return {
    url: siteUrl + "/" + locale + (path ? "/" + path : ""),
    changeFrequency,
    priority,
    alternates: alternates(path),
    ...(images && images.length ? { images } : {}),
  };
}

const basePaths = [
  "",
  "destinations",
  "places",
  "destinations/kemionsaari",
  "destinations/kemionsaari/majoitus",
  "destinations/kemionsaari/ruoka",
  "destinations/kemionsaari/aktiviteetit",
  "destinations/kemionsaari/hyvinvointi",
  "destinations/kemionsaari/kuljetukset",
  "destinations/kemionsaari/ostokset",
  "destinations/kemionsaari/talviaktiviteetit",
  "destinations/kemionsaari/tapahtumapaikat",
  "destinations/kemionsaari/muut-palvelut",
  "destinations/kemionsaari/luonto",
  "destinations/kemionsaari/kulttuuri",
  "destinations/kemionsaari/saaristo",
  "destinations/kemionsaari/tapahtumat",
  "destinations/kemionsaari/kohde/taalintehdas",
  "destinations/kemionsaari/kohde/kasnas",
  "destinations/kemionsaari/kohde/soderlangvik",
  "destinations/kemionsaari/kohde/sagalund",
  "destinations/kemionsaari/kohde/oro",
  "destinations/kemionsaari/kohde/kansakoulu",
  "destinations/kemionsaari/kohde/kansakoulu-ravintola",
  "destinations/rosala",
  "destinations/bengtskar",
  "destinations/teijon-ruukkikyla",
  // "salo" itself redirects to salo/kylat, so only the target is listed.
  "salo/kylat",
  "map",
  "turku",
  "naantali",
  "hanko",
  "kimitoon",
  "aland",
  "porvoo",
  "southeast-finland",
  "accommodations",
  "experiences",
  "sauna",
  "rural-finland",
  "city-breaks",
  "coastal-finland",
  "luxury-finland",
  "plan",
  "blog",
  "events",
  "contact",
  "faq",
  "travel-guide",
  "themes",
  "themes/couples",
  "themes/families",
  "themes/countryside",
  "themes/sauna-wellbeing",
  "themes/adventure",
  "themes/cycling",
  "themes/fishing",
  "themes/unique-stays",
  "themes/local-food",
  "seasons",
  "seasons/spring",
  "seasons/summer",
  "seasons/autumn",
  "seasons/winter",
  "routes",
  "routes/weekend-southwest",
  "routes/seven-days-archipelago",
  "routes/fourteen-days-finland",
  "guides",
  "guides/arriving-in-finland",
  "guides/finland-without-a-car",
  "guides/practical-finland",
  "guides/first-trip-to-finland",
  "caravan",
  "for-businesses",
  "providers",
  "photo-credits",
  "about",
  "accessibility",
  "privacy",
  "terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The Mathildedal area alias redirects to the canonical destination page.
  const saloAreas = Object.keys(areaProviderIds);
  const saloAreaPaths = saloAreas.map((area) => `salo/${area}`);
  const saloCategoryPaths = saloAreas.flatMap((area) =>
    getSaloAreaCategories(area as keyof typeof areaProviderIds).map(
      (category) => `salo/${area}/${saloCategorySlugs[category]}`,
    ),
  );
  const staticEntries = locales.flatMap((locale) =>
    [...basePaths, ...saloAreaPaths, ...saloCategoryPaths].map((path) =>
      entry(path, locale, path === "" ? "daily" : "weekly", path === "" ? 1 : 0.8),
    ),
  );

  const providerEntries: MetadataRoute.Sitemap = [
    ...saloProviders.flatMap((provider) =>
      locales.map((locale) => entry("providers/salo-" + provider.id, locale, "monthly", 0.6, provider.image ? [provider.image] : undefined)),
    ),
    ...kimitoonProviders.flatMap((provider) =>
      locales.map((locale) => entry("providers/kimitoon-" + provider.id, locale, "monthly", 0.65, provider.image ? [provider.image] : undefined)),
    ),
    ...luxuryDirectory.flatMap((provider) =>
      locales.map((locale) => entry("providers/directory-" + provider.id, locale, "monthly", 0.6, provider.image ? [provider.image] : undefined)),
    ),
    ...naantaliProviders.flatMap((provider) =>
      locales.map((locale) => entry("providers/naantali-" + provider.id, locale, "monthly", 0.6, provider.image ? [provider.image] : undefined)),
    ),
    ...placeDetails.flatMap((place) => locales.map((locale) => entry("places/" + place.slug, locale, "monthly", 0.65, [place.image]))),
    ...varsinaissuomiEvents
      .filter((event) => !isEventPast(event, helsinkiToday()))
      .flatMap((event) => locales.map((locale) => ({ ...entry("events/" + event.id, locale, "weekly", 0.6), lastModified: new Date(event.start) }))),
    ...caravanPlaces.flatMap((place) => locales.map((locale) => entry("caravan/" + caravanSlug(place.name), locale, "monthly", 0.6, place.imageUrl ? [place.imageUrl] : undefined))),
    // Curated fallback articles render publicly, so they belong in the
    // sitemap even when the CMS has no copy of them (dedupe below).
    ...fallbackBlogPosts.flatMap((post) => locales.map((locale) => entry("blog/" + post.slug, locale, "monthly", 0.6))),
  ];

  try {
    const [destinations, properties, experiences, blogPosts, pagesResult] = await Promise.all([
      getPublishedDestinations(),
      getPublishedProperties(),
      getPublishedExperiences(),
      getPublishedBlogPosts(),
      supabaseAdmin
        .from("site_pages")
        .select("slug,locale,updated_at")
        .eq("published", true)
        .eq("noindex", false)
        .in("locale", locales),
    ]);

    const dynamicEntries: MetadataRoute.Sitemap = [
      ...destinations.flatMap((item) =>
        locales.map((locale) => entry(destinationPath(item.slug), locale, "weekly", 0.7)),
      ),
      ...properties.flatMap((item) =>
        locales.map((locale) => entry("accommodations/" + item.slug, locale, "weekly", 0.7)),
      ),
      ...experiences.flatMap((item) =>
        locales.map((locale) => entry("experiences/" + item.slug, locale, "weekly", 0.7)),
      ),

      ...blogPosts.flatMap((post) =>
        locales.map((locale) => entry("blog/" + post.slug, locale, "monthly", 0.6)),
      ),
      // CMS pages: hreflang only for locales where the slug is published.
      ...((pagesResult.data ?? []).map((page) => {
        const existingLocales = locales.filter((candidate) =>
          (pagesResult.data ?? []).some((row) => row.slug === page.slug && row.locale === candidate),
        );
        return {
          url: siteUrl + "/" + page.locale + "/pages/" + page.slug,
          ...(page.updated_at && Number.isFinite(Date.parse(page.updated_at))
            ? { lastModified: new Date(page.updated_at) }
            : {}),
          changeFrequency: "monthly" as const,
          priority: 0.5,
          alternates: {
            languages: {
              ...Object.fromEntries(
                existingLocales.map((candidate) => [candidate, siteUrl + "/" + candidate + "/pages/" + page.slug]),
              ),
              ...(existingLocales.includes("en")
                ? { "x-default": siteUrl + "/en/pages/" + page.slug }
                : {}),
            },
          },
        };
      })),
    ];

    return [...staticEntries, ...providerEntries, ...dynamicEntries].filter(
      (entry, index, entries) => entries.findIndex((candidate) => candidate.url === entry.url) === index,
    );
  } catch {
    return [...staticEntries, ...providerEntries];
  }
}
