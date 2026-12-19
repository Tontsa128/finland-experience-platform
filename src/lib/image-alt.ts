import type { Locale } from "@/types";

/**
 * Shared alt-text and generic-image labelling helpers.
 *
 * A generic illustration must never read as a provider's own photo: cards that
 * fall back to a category image show the generic label below and use a
 * generic alt text instead of the provider's name alone.
 */
export const genericImageLabel: Record<Locale, string> = {
  fi: "Yleiskuva",
  en: "Generic illustration",
  es: "Imagen genérica",
  de: "Symbolbild",
};

export function genericImageAlt(subject: string, locale: Locale): string {
  const label = genericImageLabel[locale] ?? genericImageLabel.en;
  return `${label}: ${subject}`;
}

/** Alt text for a provider's own / official listing photo, in every locale. */
export function providerImageAlt(name: string, locale: Locale): string {
  switch (locale) {
    case "fi":
      return `${name} – kohteen kuva`;
    case "es":
      return `${name}: foto del lugar`;
    case "de":
      return `${name} – Foto des Anbieters`;
    default:
      return `${name} – photo of the place`;
  }
}

/** Category-matched neutral fallback subjects (never a named provider). */
export const genericCategorySubject: Record<string, Record<Locale, string>> = {
  stay: {
    fi: "mökki järven rannalla",
    en: "a cottage by a lake",
    es: "una cabaña junto a un lago",
    de: "ein Ferienhaus am See",
  },
  food: {
    fi: "ruokailu meren äärellä",
    en: "dining by the sea",
    es: "comida junto al mar",
    de: "Essen am Meer",
  },
  sauna: {
    fi: "perinteinen savusauna",
    en: "a traditional smoke sauna",
    es: "una sauna de humo tradicional",
    de: "eine traditionelle Rauchsauna",
  },
  nature: {
    fi: "suomalaista luontoa",
    en: "Finnish nature",
    es: "naturaleza finlandesa",
    de: "finnische Natur",
  },
  experience: {
    fi: "saaristomaisema",
    en: "an archipelago landscape",
    es: "un paisaje del archipiélago",
    de: "eine Schärenlandschaft",
  },
};

export function genericCategoryAlt(category: string, locale: Locale): string {
  const subject =
    genericCategorySubject[category]?.[locale] ??
    genericCategorySubject.experience[locale] ??
    genericCategorySubject.experience.en;
  return genericImageAlt(subject, locale);
}
