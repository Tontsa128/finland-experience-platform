import { photoLibrary } from "@/lib/photo-library";

/**
 * Event card images.
 *
 * Curated events in salo.ts / naantali.ts mostly have no image of their own,
 * which previously made every search card fall back to one hardcoded smoke
 * sauna photo. Resolution order:
 *   1. the event's own image (data / CMS, rights verified upstream)
 *   2. a curated organizer or venue image for that specific event
 *   3. a venue image matched from the location text (CMS events)
 *   4. a clearly labelled category generic — never presented as the
 *      organizer's own photo, and different per category.
 */

export type EventImageKind = "organizer" | "venue" | "place" | "generic";

export type EventImageResolution = {
  image: string;
  /** What the image actually shows; the card label must match this. */
  kind: EventImageKind;
  /** True when the image is a labelled generic, not the event/venue itself. */
  isGeneric: boolean;
  /** Actual photographer/source credit for curated/venue images. */
  credit?: string;
  /** True only when the image is genuinely the organizer's own (event.image).
   *  Venue/curated photos must show their credit, never "Organizer image". */
  isOrganizerImage?: boolean;
};

type EventLike = {
  id?: string;
  location?: string;
  category?: string;
  image?: string;
};

const venue = (image: string, credit: string): EventImageResolution => ({
  image,
  kind: "venue",
  isGeneric: false,
  credit,
});

/** Locality photo: honest place illustration, not the event or its venue. */
const place = (image: string, credit: string): EventImageResolution => ({
  image,
  kind: "place",
  isGeneric: false,
  credit,
});

/**
 * Organizer/venue images verified against the organizer page or the venue's
 * existing listing photo in this catalogue. Keyed by curated event id.
 */
export const curatedEventImages: Record<string, EventImageResolution> = {
  // Organizer's own event image (tapahtumat.salo.fi og:image, checked 2026-12-19)
  "visit-valo": venue(
    "https://tapahtumat.salo.fi/wp-content/uploads/sites/3/2026/04/Visit-Valo-pienilogo-crop-vaakakayttoon-scaled.jpg",
    "Salon taidemuseo Veturitalli / tapahtumat.salo.fi",
  ),
  "kolme-yota-jouluun": venue(
    "https://tapahtumat.salo.fi/wp-content/uploads/sites/3/2026/10/Pb-Promo-4-4.jpg",
    "Tapahtuman järjestäjä / tapahtumat.salo.fi",
  ),
  // Venue / place images already credited in photo-library.ts
  "ghost-museum": venue(photoLibrary.mathildedalVillage, "Kotivalo · CC BY-SA 3.0 — Mathildedal"),
  "ghost-museum-november": venue(photoLibrary.mathildedalVillage, "Kotivalo · CC BY-SA 3.0 — Mathildedal"),
  "new-year": venue(photoLibrary.mathildedalHarbour, "Kotivalo · CC BY-SA 4.0 — Mathildedal harbour"),
  "mathildedal-christmas-1": venue(photoLibrary.mathildedalChristmas, "Visit Mathildedal — Mathildedal ironworks"),
  "mathildedal-christmas-2": venue(photoLibrary.mathildedalChristmas, "Visit Mathildedal — Mathildedal ironworks"),
  "ghost-trail": venue(
    "https://cdn-datahub.visitfinland.com/images/2c7e7830-f614-11f0-ad78-29bd5b45e175.jpeg?s=1280",
    "Visit Finland DataHub / Matilda Villas",
  ),
  "father-day-marina": venue(photoLibrary.mathildanMarinaDining, "Visit Finland DataHub / Mathildan Marina"),
  "marina-new-year": venue(
    "https://cdn-datahub.visitfinland.com/images/e6b2c520-c1cf-11ed-8fb6-cd05a147400e.jpeg?s=1280",
    "Visit Finland DataHub / Mathildan Marina",
  ),
  "wiurila-christmas": venue(
    "https://launokorpi.com/sites/default/files/2026-03/Wiurilan-kartano-talousrakennus.-Kuva-Satu-Maaria-Makipuro-e1704382032903.jpg",
    "Satu-Maaria Mäkipuro — Wiurila Manor",
  ),
  "wiurila-avoimet-pikkujoulut": venue(
    "https://launokorpi.com/sites/default/files/2026-03/Wiurilan-kartano-talousrakennus.-Kuva-Satu-Maaria-Makipuro-e1704382032903.jpg",
    "Satu-Maaria Mäkipuro — Wiurila Manor",
  ),
  pumpkin: venue(photoLibrary.pumpkinWeeks, "Visit Salo / Kurpitsaviikot"),
  kekri: venue(photoLibrary.pumpkinWeeks, "Visit Salo / Kurpitsaviikot"),
  "rikalanmaki-christmas": venue(photoLibrary.pumpkinWeeks, "Visit Salo — Rikalanmäki / Kurpitsaviikot"),
  // Naantali venue/area images already credited in photo-library.ts
  "naantali-christmas": venue(photoLibrary.naantaliOldTown, "Tatu Kosonen · CC BY-SA 4.0 — Naantali Old Town"),
  "lux-gratiae-naantali": venue(photoLibrary.naantaliHarbour, "Pöllö · CC BY-SA 3.0 — Naantali harbour and church"),
  "saints-pilgrimages": venue(photoLibrary.naantaliHarbour, "Pöllö · CC BY-SA 3.0 — Naantali harbour and church"),
  "music-festival-oct": venue(photoLibrary.naantaliHarbour, "Pöllö · CC BY-SA 3.0 — Naantali harbour and church"),
  "raati-henki": venue(photoLibrary.naantaliOldTown, "Tatu Kosonen · CC BY-SA 4.0 — Naantali Old Town"),
  "ruf-design-auction": venue(photoLibrary.naantaliOldTown, "Tatu Kosonen · CC BY-SA 4.0 — Naantali Old Town"),
  "heli-laaksonen": venue(photoLibrary.naantaliOldTown, "Tatu Kosonen · CC BY-SA 4.0 — Naantali Old Town"),
  "reissubroidit": venue(
    "https://visitnaantali.com/wp-content/uploads/2026/01/naantalispa-aerial-2021-1-1800x750-1-870x580.jpg",
    "Visit Naantali — Naantali Spa",
  ),
  "neon-2": venue(
    "https://visitnaantali.com/wp-content/uploads/2026/01/naantalispa-aerial-2021-1-1800x750-1-870x580.jpg",
    "Visit Naantali — Naantali Spa",
  ),
  "four-roses": venue(
    "https://visitnaantali.com/wp-content/uploads/2026/01/naantalispa-aerial-2021-1-1800x750-1-870x580.jpg",
    "Visit Naantali — Naantali Spa",
  ),
  "naantali-spa-christmas-market": venue(
    "https://visitnaantali.com/wp-content/uploads/2026/01/naantalispa-aerial-2021-1-1800x750-1-870x580.jpg",
    "Visit Naantali — Naantali Spa",
  ),
};

/** Venue match for CMS/managed events that carry a location but no image.
 *  Rules must name the actual venue; a locality name alone never makes a
 *  venue photo (that mislabelled e.g. Naantali Old Town as the venue of
 *  events at Kristoffer-sali, Emma Teatteri and Muumimaailma). */
const venueImageRules: Array<{ match: RegExp; resolution: EventImageResolution }> = [
  { match: /veturitalli/i, resolution: venue(photoLibrary.saloVeturitalli, "Motopark / Wikimedia Commons — Veturitalli, Salo (public domain)") },
  { match: /mathildan marina/i, resolution: venue(photoLibrary.mathildanMarinaDining, "Visit Finland DataHub / Mathildan Marina") },
  { match: /mathildedal/i, resolution: place(photoLibrary.mathildedalVillage, "Kotivalo · CC BY-SA 3.0 — Mathildedal") },
  { match: /teijon masuuni/i, resolution: venue("https://www.teijonmasuuni.fi/wp-content/uploads/2020/01/kahvila_masuuni-1-839x1024.jpg", "Teijon Masuuni — official website") },
  { match: /wiurila/i, resolution: curatedEventImages["wiurila-christmas"] },
  { match: /naantalin kylpylä|naantali spa/i, resolution: curatedEventImages["neon-2"] },
  { match: /itsenäisyydenpuisto|naantalin kirkko|vanhakaupunki, naantali/i, resolution: place(photoLibrary.naantaliOldTown, "Tatu Kosonen · CC BY-SA 4.0 — Naantali Old Town") },
  { match: /fuuga|sigyn|vanha suurtori|aurajoen|aura river/i, resolution: place(photoLibrary.turkuAura, "Anssi Koskinen · CC BY 2.0 — Aura river, Turku") },
  { match: /taalintehdas|dalsbruk/i, resolution: place(photoLibrary.dalsbrukIronworks, "Teollisuusperintöreitti — Dalsbruk ironworks") },
];

/** Locality photo fallback, labelled as a place photo with its credit.
 *  Only localities with a verified, credited photo are listed. */
const placeImageRules: Array<{ match: RegExp; resolutions: EventImageResolution[] }> = [
  { match: /, naantali$/i, resolutions: [
    place(photoLibrary.naantaliOldTown, "Tatu Kosonen · CC BY-SA 4.0 — Naantali Old Town"),
    place(photoLibrary.naantaliHarbour, "Pöllö · CC BY-SA 3.0 — Naantali harbour and church"),
  ] },
  { match: /, turku$/i, resolutions: [
    place(photoLibrary.turkuAura, "Anssi Koskinen · CC BY 2.0 — Aura river, Turku"),
    place(photoLibrary.turkuCastle, "Markus Koljonen · CC BY-SA 3.0 — Turku Castle"),
  ] },
];

/** Labelled generic per event category — distinct images, never one for all. */
export const genericEventImages: Record<string, string> = {
  culture: "/images/hero/archipelago.svg",
  autumn: "/images/hero/food.svg",
  christmas: "/images/hero/aurora.svg",
  "new-year": "/images/hero/marina.svg",
  food: "/images/hero/food.svg",
  sport: "/images/hero/cabin.svg",
  "culture-cabin": "/images/hero/cabin.svg",
  "culture-food": "/images/hero/food.svg",
  "culture-marina": "/images/hero/marina.svg",
  "culture-sauna": "/images/hero/sauna.svg",
  default: "/images/hero/archipelago.svg",
};

export function resolveEventImage(event: EventLike): EventImageResolution {
  if (event.image) return { image: event.image, kind: "organizer", isGeneric: false, isOrganizerImage: true };
  const curated = event.id ? curatedEventImages[event.id] : undefined;
  if (curated) return curated;
  if (event.location) {
    const rule = venueImageRules.find(({ match }) => match.test(event.location as string));
    if (rule) return rule.resolution;
    const placeRule = placeImageRules.find(({ match }) => match.test(event.location as string));
    if (placeRule) {
      const seed = Array.from(event.id ?? event.location).reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
      return placeRule.resolutions[seed % placeRule.resolutions.length];
    }
  }
  // Category-true labelled generic only: a culture event must not get a
  // sauna or food illustration just to vary the cards.
  const categoryGenerics: Record<string, string> = {
    christmas: "/images/hero/aurora.svg",
    "new-year": "/images/hero/aurora.svg",
    food: "/images/hero/food.svg",
    sport: "/images/hero/archipelago.svg",
    culture: "/images/hero/archipelago.svg",
  };
  return {
    image: (event.category && categoryGenerics[event.category]) || "/images/hero/archipelago.svg",
    kind: "generic",
    isGeneric: true,
  };
}
