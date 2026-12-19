import type { Metadata } from "next";
import type { Locale } from "@/types";

// Canonical site origin. Set NEXT_PUBLIC_SITE_URL in Vercel once a custom
// domain is connected; until then fall back to the live deployment URL so
// sitemap/canonical/hreflang never point at a domain that does not exist.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://finland-experience-platform.vercel.app").replace(/\/$/, "");

const ogLocales: LocalizedContent<string> = { fi: "fi_FI", es: "es_ES", en: "en_GB", de: "de_DE" };

export function localizedUrl(locale: Locale, path = "") {
  const clean = path.replace(/^\//, "");
  return siteUrl + "/" + locale + (clean ? "/" + clean : "");
}

export function buildLocalizedMetadata(input: {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  image?: string;
  noindex?: boolean;
}): Metadata {
  const { locale, title, description, path = "", noindex = false } = input;
  const canonical = localizedUrl(locale, path);
  // Every indexable page gets a social preview image, even when the page
  // does not supply its own. The hero archipelago slide ships with the site.
  const image = input.image || siteUrl + "/images/hero/archipelago.svg";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        fi: localizedUrl("fi", path),
        es: localizedUrl("es", path),
        en: localizedUrl("en", path),
        de: localizedUrl("de", path),
        "x-default": localizedUrl("en", path),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Finland Experience",
      locale: ogLocales[locale] ?? ogLocales.en,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

/** schema.org BreadcrumbList for a page, home first. */
export function breadcrumbSchema(locale: Locale, trail: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Finland Experience", item: localizedUrl(locale) },
      ...trail.map((step, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: step.name,
        item: localizedUrl(locale, step.path),
      })),
    ],
  };
}
