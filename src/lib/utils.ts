import type { Locale } from "@/types";
import { localeRegistry, locales, defaultLocale } from "@/lib/locales";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function firstValidHttpUrl(...values: unknown[]): string | null {
  for (const value of values) {
    if (typeof value !== "string") continue;
    const candidate = value.trim();
    if (!candidate) continue;
    try {
      const url = new URL(candidate);
      if ((url.protocol === "http:" || url.protocol === "https:") && url.hostname) return url.toString();
    } catch {
      // Ignore malformed URLs and continue with the next candidate.
    }
  }
  return null;
}

export function isSafeUrlOrPath(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const candidate = value.trim();
  if (!candidate) return false;
  if (candidate.startsWith("/") && !candidate.startsWith("//")) return true;
  try {
    const url = new URL(candidate);
    return (url.protocol === "http:" || url.protocol === "https:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

export function formatPrice(price: number, locale: Locale = "en"): string {
  const numberLocale = localeRegistry.find((entry) => entry.code === locale)?.numberLocale ?? "en-IE";

  return new Intl.NumberFormat(numberLocale, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}

export const formatCurrency = formatPrice;

export { locales, defaultLocale, localeRegistry, isLocale, localized, localizedString } from "@/lib/locales";

export function getLocaleFromPath(pathname: string): Locale {
  const segment = pathname.split("/")[1];
  return locales.includes(segment as Locale) ? (segment as Locale) : defaultLocale;
}


/** Demo/fallback content is opt-in and should stay disabled in production. */
export const allowDemoFallback = process.env.NEXT_PUBLIC_ALLOW_DEMO_FALLBACK === "true";


export function canonicalDestinationSlug(slug: string): string {
  return slug === "mathildedal" ? "salo-mathildedal" : slug;
}

/** Locale-relative path of a destination; Mathildedal's canonical page is
 *  the Salo area guide, destinations/salo-mathildedal only redirects. */
export function destinationPath(slug: string): string {
  return slug === "mathildedal" || slug === "salo-mathildedal"
    ? "salo/mathildedal"
    : "destinations/" + slug;
}

const KNOWN_SLUG_NAMES: Record<string, string> = {
  "meri-teijo-bike-park": "Meri-Teijo Bike Park",
  "meri-teijo-golf": "Meri-Teijo Golf",
  "rosala-viking-centre": "Rosala Viking Centre",
};

/** Human-readable fallback name from a slug — never show the raw slug. */
export function displayNameFromSlug(slug: string): string {
  if (KNOWN_SLUG_NAMES[slug]) return KNOWN_SLUG_NAMES[slug];
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
