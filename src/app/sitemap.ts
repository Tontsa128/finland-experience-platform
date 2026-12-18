import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { canonicalDestinationSlug, locales } from "@/lib/utils";
import {
  getPublishedDestinations,
  getPublishedExperiences,
  getPublishedProperties,
  getPublishedBlogPosts,
} from "@/lib/public-content";
import { supabaseAdmin } from "@/lib/supabase";
import { saloProviders } from "@/lib/salo";
import { luxuryDirectory } from "@/lib/luxury-directory";
import { kimitoonProviders } from "@/lib/kimitoon-providers";
import { areaProviderIds } from "@/lib/salo-areas";
import { getSaloAreaCategories, saloCategorySlugs } from "@/lib/salo-categories";

export const revalidate = 3600;

const basePaths = [
  "",
  "destinations",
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
  "salo",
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
  "photo-credits",
  "privacy",
  "terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The Mathildedal area alias redirects to the canonical destination page.
  const saloAreas = Object.keys(areaProviderIds).filter((area) => area !== "mathildedal");
  const saloAreaPaths = saloAreas.map((area) => `salo/${area}`);
  const saloCategoryPaths = saloAreas.flatMap((area) =>
    getSaloAreaCategories(area as keyof typeof areaProviderIds).map(
      (category) => `salo/${area}/${saloCategorySlugs[category]}`,
    ),
  );
  const staticEntries = locales.flatMap((locale) =>
    [...basePaths, ...saloAreaPaths, ...saloCategoryPaths].map((path) => ({
      url: siteUrl + "/" + locale + (path ? "/" + path : ""),
      changeFrequency: path === "" ? "daily" as const : "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
  );

  const providerEntries: MetadataRoute.Sitemap = [
    ...saloProviders.flatMap((provider) =>
      locales.map((locale) => ({
        url: siteUrl + "/" + locale + "/providers/salo-" + provider.id,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ),
    ...kimitoonProviders.flatMap((provider) =>
      locales.map((locale) => ({
        url: siteUrl + "/" + locale + "/providers/kimitoon-" + provider.id,
        changeFrequency: "monthly" as const,
        priority: 0.65,
      })),
    ),
    ...luxuryDirectory.flatMap((provider) =>
      locales.map((locale) => ({
        url: siteUrl + "/" + locale + "/providers/directory-" + provider.id,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ),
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
        locales.map((locale) => ({
          url: siteUrl + "/" + locale + "/destinations/" + canonicalDestinationSlug(item.slug),
          changeFrequency: "weekly" as const,
          priority: 0.7,
        })),
      ),
      ...properties.flatMap((item) =>
        locales.map((locale) => ({
          url: siteUrl + "/" + locale + "/accommodations/" + item.slug,
          changeFrequency: "weekly" as const,
          priority: 0.7,
        })),
      ),
      ...experiences.flatMap((item) =>
        locales.map((locale) => ({
          url: siteUrl + "/" + locale + "/experiences/" + item.slug,
          changeFrequency: "weekly" as const,
          priority: 0.7,
        })),
      ),

      ...blogPosts.flatMap((post) =>
        locales.map((locale) => ({
          url: siteUrl + "/" + locale + "/blog/" + post.slug,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        })),
      ),
      ...((pagesResult.data ?? []).map((page) => ({
        url: siteUrl + "/" + page.locale + "/pages/" + page.slug,
        ...(page.updated_at && Number.isFinite(Date.parse(page.updated_at))
          ? { lastModified: new Date(page.updated_at) }
          : {}),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }))),
    ];

    return [...staticEntries, ...providerEntries, ...dynamicEntries].filter(
      (entry, index, entries) => entries.findIndex((candidate) => candidate.url === entry.url) === index,
    );
  } catch {
    return [...staticEntries, ...providerEntries];
  }
}
