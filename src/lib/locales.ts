import type { Locale } from "@/types";

/**
 * Single registry of supported site locales.
 *
 * To add a language later (e.g. "sv", "fr", "zh", "ja"):
 * 1. Add the code to the `Locale` union in src/types/index.ts.
 * 2. Add an entry here.
 * 3. Add src/i18n/locales/<code>.json with the same keys as en.json.
 * 4. Add the code to the middleware locale regexes in middleware.ts.
 * Content that is not translated yet falls back to English via `localized()`.
 */
export const localeRegistry: Array<{
  code: Locale;
  label: string;
  full: string;
  flag: string;
  ogLocale: string;
  numberLocale: string;
}> = [
  { code: "fi", label: "FI", full: "Suomi", flag: "🇫🇮", ogLocale: "fi_FI", numberLocale: "fi-FI" },
  { code: "es", label: "ES", full: "Español", flag: "🇪🇸", ogLocale: "es_ES", numberLocale: "es-ES" },
  { code: "en", label: "EN", full: "English", flag: "🇬🇧", ogLocale: "en_GB", numberLocale: "en-IE" },
  { code: "de", label: "DE", full: "Deutsch", flag: "🇩🇪", ogLocale: "de_DE", numberLocale: "de-DE" },
];

export const locales: Locale[] = localeRegistry.map((entry) => entry.code);
export const defaultLocale: Locale = "en";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && locales.includes(value as Locale);
}

/**
 * Read localized content with fallback: requested locale -> English -> Finnish.
 * Use this instead of indexing Localized objects directly.
 */
export function localized<T>(value: LocalizedContent<T> | null | undefined, locale: Locale): T | undefined {
  if (!value) return undefined;
  return value[locale] ?? value.en ?? value.fi;
}

export function localizedString(
  value: LocalizedString | string | null | undefined,
  locale: Locale,
): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  return localized(value, locale) ?? "";
}
