declare global {
  /**
   * Localized content: fi/es/en are always present, additional locales
   * (de today, more later) may be missing until translated. Always read
   * through a fallback helper (see `localized` in @/lib/utils) instead of
   * indexing directly, so untranslated content falls back to English.
   */
  type LocalizedContent<T> = { fi: T; es: T; en: T } & Partial<Record<string, T>>;
  type LocalizedString = LocalizedContent<string>;
}

export {};
