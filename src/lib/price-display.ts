import type { Cabin, Locale } from "@/types";
import { formatPrice } from "@/lib/utils";

/**
 * Sourced-prices-only rule (Phase 1, 2026-12-30): a numeric accommodation
 * price may be shown only when it was verified on the provider's own page,
 * recorded as priceSourceUrl + priceCheckedAt. Otherwise every surface
 * shows "Check price" instead of an unsourced number.
 */
export const checkPriceLabel: Record<Locale, string> = {
  fi: "Tarkista hinta",
  en: "Check price",
  es: "Consultar precio",
  de: "Preis prüfen",
};

type PricedStay = Pick<Cabin, "pricePerNight" | "priceSourceUrl" | "priceCheckedAt" | "priceUnit">;

export function hasSourcedPrice(stay: PricedStay): boolean {
  return (
    stay.pricePerNight > 0 &&
    Boolean(stay.priceSourceUrl?.trim()) &&
    /^\d{4}-\d{2}-\d{2}$/.test(stay.priceCheckedAt ?? "")
  );
}

/** Numeric price for display/AI catalogues, or null when unsourced. */
export function sourcedPrice(stay: PricedStay): number | null {
  return hasSourcedPrice(stay) ? stay.pricePerNight : null;
}

const unitLabel: Record<"night" | "person", Record<Locale, string>> = {
  night: { fi: "yö", en: "night", es: "noche", de: "Nacht" },
  person: { fi: "hlö", en: "person", es: "persona", de: "Person" },
};

/** e.g. "184 € / yö", "70 € / hlö", or "Tarkista hinta" when unsourced. */
export function cabinPriceLabel(stay: PricedStay, locale: Locale): string {
  if (!hasSourcedPrice(stay)) return checkPriceLabel[locale] ?? checkPriceLabel.en;
  const unit = unitLabel[stay.priceUnit ?? "night"][locale] ?? unitLabel.night.en;
  return `${formatPrice(stay.pricePerNight, locale)} / ${unit}`;
}
