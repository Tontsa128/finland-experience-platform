import { getSupabasePublicAsync, supabaseAdmin } from "@/lib/supabase";
import { displayNameFromSlug, firstValidHttpUrl, isSafeUrlOrPath } from "@/lib/utils";
import type { Cabin, Destination, Experience, ExperienceStatus, Locale, BlogPost } from "@/types";
import { getSaloExperienceFallback } from "@/lib/salo-experience-fallback";
import { destinations as fallbackDestinations, cabins as fallbackCabins, experiences as fallbackExperiences } from "@/lib/data";

const locales: Locale[] = ["fi", "es", "en", "de"];

/** Invented stays removed from publication 2026-12-30 (Phase 1). CMS rows
 *  with these slugs must never resurrect them in listings/search/sitemap/AI. */
export const REMOVED_PROPERTY_SLUGS = new Set([
  "aland-seaside-cottage",
  "hanko-villa",
  "southeast-cottage",
]);

/** Curated catalogue is the single source of truth; CMS rows override by slug.
 *  Listing and detail pages must never disagree about what exists (audit K1). */
function mergeBySlug<T extends { slug: string }>(curated: T[], cms: T[]): T[] {
  const cmsSlugs = new Set(cms.map((item) => item.slug));
  return [...cms, ...curated.filter((item) => !cmsSlugs.has(item.slug))];
}

type IdRow = { id: string | number };
type ProviderLinkRow = { provider_id: string | number; property_id?: string | number; experience_id?: string | number };

type PropertyTranslationRow = {
  locale?: string;
  name?: string | null;
  short_description?: string | null;
  description?: string | null;
  location_name?: string | null;
  amenities_text?: string | null;
};
type PropertyMediaRow = { sort_order?: number | null; media?: { url?: string | null } | null };
type PropertyRow = {
  id: string | number;
  slug: string;
  property_type?: string | null;
  region?: string | null;
  latitude?: number | string | null;
  longitude?: number | string | null;
  max_guests?: number | null;
  bedrooms?: number | null;
  base_price_eur?: number | string | null;
  provider_name?: string | null;
  provider_url?: string | null;
  property_translations?: PropertyTranslationRow[] | null;
  property_media?: PropertyMediaRow[] | null;
};

type DestinationTranslationRow = {
  language_code?: string;
  name?: string | null;
  short_description?: string | null;
  full_description?: string | null;
  highlights?: string | null;
  travel_information?: string | null;
};
type DestinationMediaRow = { sort_order?: number | null; media?: { url?: string | null } | null };
type DestinationRow = {
  id: string | number;
  slug: string;
  region?: string | null;
  latitude?: number | string | null;
  longitude?: number | string | null;
  hero_image_url?: string | null;
  status?: string | null;
  seo_title_fi?: string | null;
  seo_title_es?: string | null;
  seo_title_en?: string | null;
  seo_description_fi?: string | null;
  seo_description_es?: string | null;
  seo_description_en?: string | null;
  destination_media?: DestinationMediaRow[] | null;
  destination_translations?: DestinationTranslationRow[] | null;
};

type ExperienceTranslationRow = {
  language_code?: string;
  title?: string | null;
  short_description?: string | null;
  full_description?: string | null;
};
type PricingRow = { base_price_eur?: number | string | null; adult_price_eur?: number | string | null; child_price_eur?: number | string | null };
type ExperienceMediaRow = { sort_order?: number | null; media?: { url?: string | null } | null };
type ExperienceCategoryRow = { slug?: string | null };
type ExperienceRow = {
  id: string | number;
  destination_id?: string | number | null;
  category_id?: string | number | null;
  slug: string;
  duration_minutes?: number | null;
  min_group_size?: number | null;
  max_group_size?: number | null;
  difficulty_level?: string | null;
  status?: ExperienceStatus | null;
  experience_translations?: ExperienceTranslationRow[] | null;
  pricing_rules?: PricingRow[] | null;
  experience_categories?: ExperienceCategoryRow | ExperienceCategoryRow[] | null;
  experience_media?: ExperienceMediaRow[] | null;
  latitude?: number | string | null;
  longitude?: number | string | null;
  address?: string | null;
  provider_direct_url?: string | null;
  source_url?: string | null;
  editorial_verified?: boolean | null;
  audience_tags?: string[] | null;
  season_tags?: string[] | null;
  experience_tags?: string[] | null;
};

type BlogTranslationRow = { locale?: string; title?: string | null; excerpt?: string | null; content?: string | null };
type BlogPostRow = {
  id: string | number;
  slug: string;
  author_name?: string | null;
  published_at?: string | null;
  cover_media_id?: string | null;
  blog_post_translations?: BlogTranslationRow[] | null;
};
type MediaRow = { id: string | number; url?: string | null };
type NavigationRow = { id: string; locale: string; label: string; href: string; sort_order: number };
type BannerRow = {
  id: string;
  title: string;
  text?: string | null;
  cta_label?: string | null;
  cta_url?: string | null;
  image_url?: string | null;
  sort_order: number;
  start_at?: string | null;
  end_at?: string | null;
};

function idList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string | number => typeof item === "string" || typeof item === "number").map(String)
    : [];
}

function localized<T extends Record<string, unknown>>(translations: Array<T & { locale?: string; language_code?: string }>, field: keyof T) {
  const byLocale = Object.fromEntries(
    translations.map((translation) => [translation.locale ?? translation.language_code, translation])
  ) as Record<string, T | undefined>;
  return Object.fromEntries(
    locales.map((locale) => [locale, String(byLocale[locale]?.[field] ?? "")])
  ) as LocalizedContent<string>;
}

function normalizeTranslation(value: string): string {
  return value.normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase();
}

/**
 * A populated CMS translation is not necessarily translated. Never present a
 * value copied from Finnish in an English or Spanish field: use the curated
 * localized catalogue fallback, or leave the field empty rather than leaking
 * Finnish text to visitors.
 */
function translatedValue(locale: Locale, values: LocalizedContent<string>, fallback = ""): string {
  const candidate = (values[locale] ?? "").trim();
  if (!candidate) return fallback;
  if (locale !== "fi") {
    const finnish = (values.fi ?? "").trim();
    if (finnish && normalizeTranslation(candidate) === normalizeTranslation(finnish)) return fallback;
  }
  return candidate;
}

async function getVerifiedExperienceIds(): Promise<Set<string>> {
  const [{ data: links }, { data: providers }] = await Promise.all([
    supabaseAdmin.from("provider_experience_links").select("experience_id,provider_id"),
    supabaseAdmin.from("providers").select("id,website_url,booking_url").eq("active", true).eq("verified", true),
  ]);
  const verifiedIds = new Set(
    ((providers as unknown as Array<{ id: string | number; website_url?: string | null; booking_url?: string | null }>) ?? [])
      .filter((provider) => Boolean(firstValidHttpUrl(provider.booking_url, provider.website_url)))
      .map((provider) => String(provider.id)),
  );
  return new Set((links as ProviderLinkRow[] ?? []).filter((link) => link.experience_id != null && verifiedIds.has(String(link.provider_id))).map((link) => String(link.experience_id)));
}
async function getVerifiedPropertyProviders(): Promise<Map<string, { name?: string; url?: string; region?: string }>> {
  const [{ data: links }, { data: providers }] = await Promise.all([
    supabaseAdmin.from("provider_property_links").select("property_id,provider_id"),
    supabaseAdmin.from("providers").select("id,name,website_url,booking_url,region").eq("active", true).eq("verified", true).order("name"),
  ]);
  const providerRows = (providers ?? []) as unknown as Array<{ id: string | number; name?: string | null; website_url?: string | null; booking_url?: string | null; region?: string | null }>;
  const providerMap = new Map(
    providerRows
      .map((provider) => ({
        ...provider,
        url: firstValidHttpUrl(provider.booking_url, provider.website_url),
      }))
      .filter((provider): provider is typeof provider & { url: string } => Boolean(provider.url))
      .map((provider) => [
        String(provider.id),
        { name: provider.name || undefined, url: provider.url, region: provider.region || undefined },
      ]),
  );
  const result = new Map<string, { name?: string; url?: string; region?: string }>();
  for (const link of (links ?? []) as unknown as ProviderLinkRow[]) {
    if (link.property_id == null) continue;
    const provider = providerMap.get(String(link.provider_id));
    if (provider && !result.has(String(link.property_id))) result.set(String(link.property_id), provider);
  }
  return result;
}
async function getVerifiedExperienceProviders(): Promise<Map<string, { name?: string; url?: string; region?: string }>> {
  const [{ data: links }, { data: providers }] = await Promise.all([
    supabaseAdmin.from("provider_experience_links").select("experience_id,provider_id"),
    supabaseAdmin.from("providers").select("id,name,website_url,booking_url,region").eq("active", true).eq("verified", true),
  ]);
  const providerRows = (providers ?? []) as unknown as Array<{ id: string | number; name?: string | null; website_url?: string | null; booking_url?: string | null; region?: string | null }>;
  const providerMap = new Map(
    providerRows
      .map((provider) => ({
        ...provider,
        url: firstValidHttpUrl(provider.booking_url, provider.website_url),
      }))
      .filter((provider): provider is typeof provider & { url: string } => Boolean(provider.url))
      .map((provider) => [
        String(provider.id),
        { name: provider.name || undefined, url: provider.url, region: provider.region || undefined },
      ]),
  );
  const result = new Map<string, { name?: string; url?: string; region?: string }>();
  for (const link of (links ?? []) as unknown as ProviderLinkRow[]) {
    if (link.experience_id == null) continue;
    const provider = providerMap.get(String(link.provider_id));
    if (provider) result.set(String(link.experience_id), provider);
  }
  return result;
}


export async function getPublishedProperties(): Promise<Cabin[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from("properties")
      .select("id,slug,property_type,region,latitude,longitude,max_guests,bedrooms,base_price_eur,provider_name,property_translations(locale,name,short_description,description,location_name,amenities_text),property_media(sort_order,media(url,alt_fi,alt_es,alt_en,alt_text))")
      .eq("status", "published")
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false });

    if (error || !data?.length) return fallbackCabins.filter((c) => !REMOVED_PROPERTY_SLUGS.has(c.slug));
    const verifiedPropertyProviders = await getVerifiedPropertyProviders();

    const properties = data as unknown as PropertyRow[];
    const cmsProperties = properties.map((property) => {
      const fallback = fallbackCabins.find((item) => item.slug === property.slug);
      const translations = property.property_translations ?? [];
      const first = translations.find((t) => t.locale === "fi") ?? translations[0];
      const images = (property.property_media ?? [])
        .slice()
        .sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0))
        .map((item) => item.media?.url)
        .filter((url): url is string => typeof url === "string" && url.length > 0);

      const names = localized(translations, "name");
      const descriptions = localized(translations, "description");
      const locations = localized(translations, "location_name");
      const amenities = String(first?.amenities_text ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      return {
        id: String(property.id),
        slug: property.slug,
        name: {
          fi: translatedValue("fi", names, fallback?.name.fi || names.en || property.slug),
          es: translatedValue("es", names, fallback?.name.es || translatedValue("en", names) || property.slug),
          en: translatedValue("en", names, fallback?.name.en || property.slug),
          de: translatedValue("de", names, fallback?.name.de || translatedValue("en", names) || property.slug),
        },
        description: {
          fi: translatedValue("fi", descriptions, fallback?.description.fi || names.fi || ""),
          es: translatedValue("es", descriptions, fallback?.description.es || translatedValue("en", descriptions)),
          en: translatedValue("en", descriptions, fallback?.description.en || ""),
          de: translatedValue("de", descriptions, fallback?.description.de || translatedValue("en", descriptions)),
        },
        // Curated localized place names win over CMS location_name, which
        // has carried English labels (e.g. "Teijo National Park, Salo")
        // into the Finnish field; CMS values fill in only for new slugs.
        location: fallback?.location || locations.en || locations.fi || property.region || "",
        locationByLocale: {
          fi: fallback?.locationByLocale?.fi || translatedValue("fi", locations, property.region || ""),
          es: fallback?.locationByLocale?.es || translatedValue("es", locations, translatedValue("en", locations, property.region || "")),
          en: fallback?.locationByLocale?.en || translatedValue("en", locations, property.region || ""),
          de: fallback?.locationByLocale?.de || translatedValue("de", locations, translatedValue("en", locations, property.region || "")),
        },
        region: property.region || "",
        pricePerNight: Number(property.base_price_eur || 0),
        images,
        features: amenities,
        maxGuests: Number(property.max_guests || 0),
        bedrooms: Number(property.bedrooms || 0),
        coordinates:
          property.latitude != null && property.longitude != null
            ? { lat: Number(property.latitude), lng: Number(property.longitude) }
            : undefined,
        type: ["cabin", "igloo", "hotel", "villa", "glamping"].includes(property.property_type || "")
          ? property.property_type as Cabin["type"]
          : "cabin",
        bookingUrl: verifiedPropertyProviders.get(String(property.id))?.url || fallback?.bookingUrl,
        provider: verifiedPropertyProviders.get(String(property.id))?.name || fallback?.provider,
        // CMS base_price has no recorded source/check date, so it is not
        // shown numerically unless it matches the curated sourced price.
        priceSourceUrl:
          fallback && Number(property.base_price_eur || 0) === fallback.pricePerNight
            ? fallback.priceSourceUrl
            : undefined,
        priceCheckedAt:
          fallback && Number(property.base_price_eur || 0) === fallback.pricePerNight
            ? fallback.priceCheckedAt
            : undefined,
        priceUnit: fallback?.priceUnit,
        verified: verifiedPropertyProviders.has(String(property.id)),
        priceNote: fallback?.priceNote ?? {
          fi: "Tarkista hinta palveluntarjoajalta.",
          es: "Consulta el precio con el proveedor.",
          en: "Check the price with the provider.",
          de: "Preis beim Anbieter prüfen.",
        },
      } satisfies Cabin;
    }).filter((cabin) => cabin.images.length > 0 && cabin.verified === true);
    return mergeBySlug(fallbackCabins, cmsProperties).filter((c) => !REMOVED_PROPERTY_SLUGS.has(c.slug));
  } catch {
    return fallbackCabins.filter((c) => !REMOVED_PROPERTY_SLUGS.has(c.slug));
  }
}

export async function getPublishedDestinations(): Promise<Destination[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from("destinations")
      .select("id,slug,region,latitude,longitude,hero_image_url,status,published_at,publish_at,seo_title_fi,seo_title_es,seo_title_en,seo_description_fi,seo_description_es,seo_description_en,destination_media(sort_order,media(url,alt_fi,alt_es,alt_en,alt_text)),destination_translations(language_code,name,short_description,full_description,highlights,travel_information)")
      .eq("status", "published")
      .is("deleted_at", null)
      .or(`publish_at.is.null,publish_at.lte.${new Date().toISOString()}`)
      .order("created_at", { ascending: false });

    if (error || !data?.length) return fallbackDestinations;

    const destinations = data as unknown as DestinationRow[];
    const cmsDestinations = destinations.map((destination) => {
      const fallback = fallbackDestinations.find((item) => item.slug === destination.slug);
      const translations = destination.destination_translations ?? [];
      const names = localized(translations, "name");
      const shortDescriptions = localized(translations, "short_description");
      const descriptions = localized(translations, "full_description");
      const firstDescription = descriptions.fi || descriptions.en || shortDescriptions.fi || "";
      const highlights = String(
        translations.find((t) => t.language_code === "fi")?.highlights ??
        translations.find((t) => t.language_code === "en")?.highlights ??
        ""
      ).split(",").map((item) => item.trim()).filter(Boolean);

      const gallery = (destination.destination_media ?? []).slice().sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0)).map((item) => item.media?.url).filter(Boolean);
      const image = destination.hero_image_url || gallery[0] || "";
      return {
        id: destination.id,
        slug: destination.slug,
        name: {
          fi: translatedValue("fi", names, fallback?.name.fi || names.en || destination.slug),
          es: translatedValue("es", names, fallback?.name.es || translatedValue("en", names) || destination.slug),
          en: translatedValue("en", names, fallback?.name.en || destination.slug),
          de: translatedValue("de", names, fallback?.name.de || translatedValue("en", names) || destination.slug),
        },
        shortDescription: {
          fi: translatedValue("fi", shortDescriptions, fallback?.shortDescription.fi || shortDescriptions.en || ""),
          es: translatedValue("es", shortDescriptions, fallback?.shortDescription.es || translatedValue("en", shortDescriptions)),
          en: translatedValue("en", shortDescriptions, fallback?.shortDescription.en || ""),
          de: translatedValue("de", shortDescriptions, fallback?.shortDescription.de || translatedValue("en", shortDescriptions)),
        },
        description: {
          fi: translatedValue("fi", descriptions, fallback?.description.fi || descriptions.en || firstDescription),
          es: translatedValue("es", descriptions, fallback?.description.es || translatedValue("en", descriptions)),
          en: translatedValue("en", descriptions, fallback?.description.en || ""),
          de: translatedValue("de", descriptions, fallback?.description.de || translatedValue("en", descriptions)),
        },
        region: destination.region || "",
        images: Array.from(new Set([image, ...gallery].filter((url): url is string => typeof url === "string" && url.length > 0))),
        priceFrom: 0,
        featured: false,
        coordinates:
          destination.latitude != null && destination.longitude != null
            ? { lat: Number(destination.latitude), lng: Number(destination.longitude) }
            : undefined,
        tags: highlights,
        activities: [],
        seo: {
          fi: { title: destination.seo_title_fi || "", description: destination.seo_description_fi || "" },
          es: { title: destination.seo_title_es || "", description: destination.seo_description_es || "" },
          en: { title: destination.seo_title_en || "", description: destination.seo_description_en || "" },
        },
        status: destination.status || undefined,
        verified: true,
        travel_info_fi: translations.find((t) => t.language_code === "fi")?.travel_information ?? "",
        travel_info_es: translations.find((t) => t.language_code === "es")?.travel_information ?? "",
        travel_info_en: translations.find((t) => t.language_code === "en")?.travel_information ?? "",
      } satisfies Destination;
    });
    return mergeBySlug(fallbackDestinations, cmsDestinations);
  } catch {
    return fallbackDestinations;
  }
}

export async function getPublishedExperiences(): Promise<Experience[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from("experiences")
      .select("id,destination_id,category_id,slug,duration_minutes,min_group_size,max_group_size,difficulty_level,status,latitude,longitude,address,provider_direct_url,source_url,editorial_verified,audience_tags,season_tags,experience_tags,experience_translations(language_code,title,short_description,full_description),pricing_rules(base_price_eur,adult_price_eur,child_price_eur),experience_categories(slug,name_fi,name_es),experience_media(sort_order,media(url,alt_fi,alt_es,alt_en,alt_text))")
      .eq("status", "published")
      .order("created_at", { ascending: false });

    if (error || !data?.length) return mergeBySlug([...fallbackExperiences, ...getSaloExperienceFallback()], []).filter((e) => e.slug !== "viking-island-naantali");
    const verifiedExperienceIds = await getVerifiedExperienceIds();
    const verifiedExperienceProviders = await getVerifiedExperienceProviders();

    const experiences = data as unknown as ExperienceRow[];
    const published = experiences.map((experience) => {
      const fallback = fallbackExperiences.find((item) => item.slug === experience.slug);
      const translations = experience.experience_translations ?? [];
      const names = localized(translations, "title");
      const descriptions = localized(translations, "full_description");
      const shorts = localized(translations, "short_description");
      const pricing = experience.pricing_rules?.[0];
      const images = (experience.experience_media ?? []).slice().sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0)).map((item) => item.media?.url).filter((url): url is string => typeof url === "string" && url.length > 0);
      const categoryValue = Array.isArray(experience.experience_categories) ? experience.experience_categories[0] : experience.experience_categories;
      const category = categoryValue?.slug || "experience";

      return {
        id: experience.id,
        slug: experience.slug,
        name: {
          fi: translatedValue("fi", names, fallback?.name.fi || names.en || displayNameFromSlug(experience.slug)),
          es: translatedValue("es", names, fallback?.name.es || translatedValue("en", names) || displayNameFromSlug(experience.slug)),
          en: translatedValue("en", names, fallback?.name.en || displayNameFromSlug(experience.slug)),
          de: translatedValue("de", names, fallback?.name.de || translatedValue("en", names) || displayNameFromSlug(experience.slug)),
        },
        description: {
          fi: translatedValue("fi", descriptions, fallback?.description.fi || shorts.fi || ""),
          es: translatedValue("es", descriptions, fallback?.description.es || translatedValue("en", descriptions) || translatedValue("es", shorts)),
          en: translatedValue("en", descriptions, fallback?.description.en || translatedValue("en", shorts)),
          de: translatedValue("de", descriptions, fallback?.description.de || translatedValue("en", descriptions)),
        },
        shortDescription: {
          fi: translatedValue("fi", shorts, fallback?.shortDescription.fi || ""),
          es: translatedValue("es", shorts, fallback?.shortDescription.es || translatedValue("en", shorts)),
          en: translatedValue("en", shorts, fallback?.shortDescription.en || ""),
          de: translatedValue("de", shorts, fallback?.shortDescription.de || translatedValue("en", shorts)),
        },
        price: Number(pricing?.adult_price_eur ?? pricing?.base_price_eur ?? 0),
        duration: experience.duration_minutes ? `${experience.duration_minutes} min` : "",
        images,
        category,
        region: verifiedExperienceProviders.get(String(experience.id))?.region || "",
        providerName: verifiedExperienceProviders.get(String(experience.id))?.name,
        providerUrl: experience.provider_direct_url || verifiedExperienceProviders.get(String(experience.id))?.url,
        sourceUrl: experience.source_url || undefined,
        address: experience.address || undefined,
        coordinates:
          experience.latitude != null && experience.longitude != null
            ? { lat: Number(experience.latitude), lng: Number(experience.longitude) }
            : undefined,
        maxParticipants: Number(experience.max_group_size || 0),
        destination_id: String(experience.destination_id),
        category_id: String(experience.category_id),
        duration_minutes: experience.duration_minutes ?? undefined,
        status: experience.status || undefined,
        verified: Boolean(experience.editorial_verified) || verifiedExperienceIds.has(String(experience.id)),
        audienceTags: experience.audience_tags ?? [],
        seasonTags: experience.season_tags ?? [],
        experienceTags: experience.experience_tags ?? [],
        pricing: pricing
          ? {
              adult: Number(pricing.adult_price_eur ?? pricing.base_price_eur ?? 0),
              child: pricing.child_price_eur != null ? Number(pricing.child_price_eur) : undefined,
              currency: "EUR",
            }
          : undefined,
      } satisfies Experience;
    }).filter((experience) => experience.images.length > 0 && experience.verified === true);
    return mergeBySlug([...fallbackExperiences, ...getSaloExperienceFallback()], published).filter((e) => e.slug !== "viking-island-naantali");
  } catch {
    return mergeBySlug([...fallbackExperiences, ...getSaloExperienceFallback()], []).filter((e) => e.slug !== "viking-island-naantali");
  }
}

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from("blog_posts")
      .select("id,slug,author_name,published_at,cover_media_id,blog_post_translations(locale,title,excerpt,content)")
      .eq("status", "published")
      .or(`published_at.is.null,published_at.lte.${new Date().toISOString()}`)
      .order("published_at", { ascending: false });

    if (error || !data?.length) return [];

    const posts = data as unknown as BlogPostRow[];
    const coverIds = posts.map((post) => post.cover_media_id).filter(Boolean) as string[];
    const { data: mediaRows } = coverIds.length
      ? await supabaseAdmin.from("media").select("id,url,alt_fi,alt_es,alt_en").in("id", coverIds)
      : { data: [] };
    const mediaById = new Map((mediaRows ?? []).map((media) => [String((media as MediaRow).id), media as MediaRow]));

    return posts.map((post) => {
      const cover = post.cover_media_id ? mediaById.get(String(post.cover_media_id)) : null;
      const translations = post.blog_post_translations ?? [];
      const titles = localized(translations, "title");
      const excerpts = localized(translations, "excerpt");
      const contents = localized(translations, "content");
      return {
        id: String(post.id),
        slug: post.slug,
        title: {
          fi: translatedValue("fi", titles, titles.en || post.slug),
          es: translatedValue("es", titles, translatedValue("en", titles) || post.slug),
          en: translatedValue("en", titles, post.slug),
          de: translatedValue("de", titles, translatedValue("en", titles) || post.slug),
        },
        excerpt: {
          fi: translatedValue("fi", excerpts, excerpts.en || ""),
          es: translatedValue("es", excerpts, translatedValue("en", excerpts)),
          en: translatedValue("en", excerpts, ""),
          de: translatedValue("de", excerpts, translatedValue("en", excerpts)),
        },
        content: {
          fi: translatedValue("fi", contents, contents.en || ""),
          es: translatedValue("es", contents, translatedValue("en", contents)),
          en: translatedValue("en", contents, ""),
          de: translatedValue("de", contents, translatedValue("en", contents)),
        },
        image: cover?.url || "",
        author: post.author_name || "Finland Experience",
        publishedAt: post.published_at || "",
        tags: [],
      };
    });
  } catch {
    return [];
  }
}


export type HomepageSettings = {
  heroImageUrl: string;
  heroEyebrow: LocalizedContent<string>;
  heroTitle: LocalizedContent<string>;
  heroDescription: LocalizedContent<string>;
  heroCtaLabel: LocalizedContent<string>;
  heroCtaUrl: string;
  heroSecondaryLabel: LocalizedContent<string>;
  heroSecondaryUrl: string;
  featuredDestinationIds: string[];
  featuredPropertyIds: string[];
  featuredExperienceIds: string[];
  homepageSlides: HomepageSlide[];
};

export type HomepageSlide = { id:string; imageUrl:string; credit?:string; creditUrl?:string; href:string; external?:boolean; sortOrder:number; durationMs?:number; enabled?:boolean; copy: LocalizedContent<{eyebrow:string;title:string;text:string;cta:string}> };

export async function getHomepageSettings(): Promise<HomepageSettings | null> {
  try {
    // This is a request-time CMS read. Use OpenNext's async Cloudflare
    // context so Worker secrets are available to the Supabase server client.
    const supabase = await getSupabasePublicAsync();
    const { data, error } = await supabase
      .from("site_settings")
      .select("hero_image_url,hero_eyebrow_fi,hero_eyebrow_es,hero_eyebrow_en,hero_title_fi,hero_title_es,hero_title_en,hero_description_fi,hero_description_es,hero_description_en,hero_cta_label_fi,hero_cta_label_es,hero_cta_label_en,hero_cta_url,hero_secondary_label_fi,hero_secondary_label_es,hero_secondary_label_en,hero_secondary_url,homepage_slides,homepage_featured_destination_ids,homepage_featured_property_ids,homepage_featured_experience_ids")
      .eq("singleton", true)
      .maybeSingle();

    if (error) {
      console.error("[homepage-settings] Supabase query failed", {
        code: error.code ?? null,
        message: error.message,
      });
      return null;
    }
    if (!data) {
      console.warn("[homepage-settings] site_settings singleton row was not found");
      return null;
    }

    const value = (key: string) => String((data as Record<string, unknown>)[key] ?? "");
    const heroEyebrow = { fi: value("hero_eyebrow_fi"), es: value("hero_eyebrow_es"), en: value("hero_eyebrow_en") };
    const heroTitle = { fi: value("hero_title_fi"), es: value("hero_title_es"), en: value("hero_title_en") };
    const heroDescription = { fi: value("hero_description_fi"), es: value("hero_description_es"), en: value("hero_description_en") };
    const heroCtaLabel = { fi: value("hero_cta_label_fi"), es: value("hero_cta_label_es"), en: value("hero_cta_label_en") };
    const heroSecondaryLabel = { fi: value("hero_secondary_label_fi"), es: value("hero_secondary_label_es"), en: value("hero_secondary_label_en") };
    return {
      heroImageUrl: value("hero_image_url"),
      heroEyebrow: { fi: heroEyebrow.fi, es: translatedValue("es", heroEyebrow), en: translatedValue("en", heroEyebrow) },
      heroTitle: { fi: heroTitle.fi, es: translatedValue("es", heroTitle), en: translatedValue("en", heroTitle) },
      heroDescription: { fi: heroDescription.fi, es: translatedValue("es", heroDescription), en: translatedValue("en", heroDescription) },
      heroCtaLabel: { fi: heroCtaLabel.fi, es: translatedValue("es", heroCtaLabel), en: translatedValue("en", heroCtaLabel) },
      heroCtaUrl: value("hero_cta_url") || "/destinations",
      heroSecondaryLabel: { fi: heroSecondaryLabel.fi, es: translatedValue("es", heroSecondaryLabel), en: translatedValue("en", heroSecondaryLabel) },
      heroSecondaryUrl: value("hero_secondary_url") || "/destinations",
      featuredDestinationIds: idList((data as Record<string, unknown>).homepage_featured_destination_ids),
      featuredPropertyIds: idList((data as Record<string, unknown>).homepage_featured_property_ids),
      featuredExperienceIds: idList((data as Record<string, unknown>).homepage_featured_experience_ids),
      homepageSlides: Array.isArray((data as Record<string, unknown>).homepage_slides) ? (data as Record<string, unknown>).homepage_slides as HomepageSlide[] : [],
    };
  } catch (error) {
    console.error("[homepage-settings] Unexpected CMS settings failure", {
      message: error instanceof Error ? error.message : "Unknown error",
    });
    return null;
  }
}


export type NavigationItem = { id: string; locale: Locale; label: string; href: string; sortOrder: number };

export async function getPublishedNavigation(locale: Locale, location = "header"): Promise<NavigationItem[]> {
  try {
    const { data, error } = await supabaseAdmin.from("site_navigation")
      .select("id,locale,label,href,sort_order")
      .eq("location", location).eq("locale", locale).eq("active", true)
      .order("sort_order");
    if (error) return [];
    const rows = (data || []) as unknown as NavigationRow[];
    // New locales (e.g. de) may not have CMS navigation yet: fall back to English labels.
    if (!rows.length && locale !== "en") return getPublishedNavigation("en", location);
    return rows.map((item) => ({
      id: item.id, locale: item.locale as Locale, label: item.label, href: item.href, sortOrder: item.sort_order,
    }));
  } catch { return []; }
}


export type SiteBanner = { id: string; title: string; text: string; ctaLabel: string; ctaUrl: string; imageUrl: string; sortOrder: number };

export async function getActiveBanners(locale: Locale): Promise<SiteBanner[]> {
  try {
    const now = new Date().toISOString();
    const { data, error } = await supabaseAdmin.from("site_banners").select("id,title,text,cta_label,cta_url,image_url,sort_order,start_at,end_at")
      .eq("locale", locale).eq("active", true).order("sort_order");
    if (error) return [];
    const rows = (data || []) as unknown as BannerRow[];
    const active = rows.filter((b) => (!b.start_at || b.start_at <= now) && (!b.end_at || b.end_at >= now));
    // Offers created before a locale existed (e.g. de) still show via English fallback.
    if (!active.length && locale !== "en") return getActiveBanners("en");
    return active.map((b) => ({
      id: b.id,
      title: b.title,
      text: b.text || "",
      ctaLabel: b.cta_label || "",
      ctaUrl: isSafeUrlOrPath(b.cta_url) ? b.cta_url.trim() : "",
      imageUrl: isSafeUrlOrPath(b.image_url) ? b.image_url.trim() : "",
      sortOrder: b.sort_order,
    }));
  } catch { return []; }
}

export type PaidAdSlide = {
  imageUrl: string;
  href: string;
  title: LocalizedContent<string>;
  text: LocalizedContent<string>;
  ctaLabel: LocalizedContent<string>;
  alt: LocalizedContent<string>;
};
export type PaidAdCampaign = {
  id: string;
  campaignName: string;
  advertiserName: string;
  providerUrl: string;
  placement: "homepage" | "map" | "directory" | "category";
  region: string;
  slideIntervalMs: number;
  slides: PaidAdSlide[];
};

function localizedAdCopy(value: unknown): LocalizedContent<string> {
  const source = value && typeof value === "object" ? value as Record<string, unknown> : {};
  return {
    fi: typeof source.fi === "string" ? source.fi.trim() : "",
    es: typeof source.es === "string" ? source.es.trim() : "",
    en: typeof source.en === "string" ? source.en.trim() : "",
  };
}

export async function getActiveAdCampaigns(
  placement: PaidAdCampaign["placement"],
  region = "southwest_finland",
): Promise<PaidAdCampaign[]> {
  try {
    const now = new Date().toISOString();
    const { data, error } = await supabaseAdmin
      .from("ad_campaigns")
      .select("id,campaign_name,advertiser_name,provider_url,placement,region,slide_interval_ms,slides,starts_at,ends_at")
      .eq("status", "approved")
      .eq("placement", placement)
      .eq("region", region)
      .order("created_at", { ascending: false });
    if (error || !data?.length) return [];

    // Filter the schedule before limiting the visible campaigns. Limiting the
    // database query first could hide an older campaign that is still active
    // behind newer drafts that have already expired.
    const activeCampaigns = data.filter(
      (row) => (!row.starts_at || row.starts_at <= now) && (!row.ends_at || row.ends_at >= now),
    ).flatMap((row) => {
      const slides = Array.isArray(row.slides) ? row.slides : [];
      if (slides.length < 3 || slides.length > 5 || !isSafeUrlOrPath(row.provider_url)) return [];
      const cleanSlides = slides.flatMap((item) => {
        if (!item || typeof item !== "object") return [];
        const slide = item as Record<string, unknown>;
        if (typeof slide.imageUrl !== "string" || !isSafeUrlOrPath(slide.imageUrl)) return [];
        const href = typeof slide.href === "string" && isSafeUrlOrPath(slide.href) ? slide.href : row.provider_url;
        const title = localizedAdCopy(slide.title);
        const text = localizedAdCopy(slide.text);
        const ctaLabel = localizedAdCopy(slide.ctaLabel);
        const alt = localizedAdCopy(slide.alt);
        if (!title.fi || !title.es || !title.en) return [];
        return [{ imageUrl: slide.imageUrl.trim(), href, title, text, ctaLabel, alt }];
      });
      if (cleanSlides.length !== slides.length) return [];
      return [{
        id: String(row.id),
        campaignName: String(row.campaign_name),
        advertiserName: String(row.advertiser_name),
        providerUrl: row.provider_url.trim(),
        placement: row.placement as PaidAdCampaign["placement"],
        region: String(row.region),
        slideIntervalMs: Math.max(5000, Math.min(7000, Number(row.slide_interval_ms) || 6000)),
        slides: cleanSlides,
      }];
    });

    return activeCampaigns.slice(0, 3);
  } catch {
    return [];
  }
}
