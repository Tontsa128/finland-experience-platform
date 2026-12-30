/**
 * Seasonal homepage hero (Phase 4, 2026-12-30).
 *
 * The homepage opens with ONE seasonal image, heading and search — no
 * carousel. The season follows the Europe/Helsinki calendar day:
 * winter Dec–Feb, spring Mar–May, summer Jun–Aug, autumn Sep–Nov.
 *
 * CMS note: a CMS `heroImageUrl` may override the seasonal image only.
 * Seasonal heading/intro/CTA always come from here, and CMS homepage
 * slides (`homepageSlides`) are no longer rendered on the homepage, so
 * publishing slides cannot bring the carousel back. To change the single
 * homepage image in the CMS, set the hero image URL (and its credit in
 * the CMS media library); clear it to return to the seasonal image.
 *
 * Default images are the licensed Pexels hero photos already credited in
 * src/lib/photo-library.ts and on /photo-credits.
 */

export type Season = "winter" | "spring" | "summer" | "autumn";
export type SeasonLocale = "fi" | "en" | "es" | "de";

export function seasonForDay(day: string): Season {
  const month = Number(day.slice(5, 7));
  if (month === 12 || month <= 2) return "winter";
  if (month <= 5) return "spring";
  if (month <= 8) return "summer";
  return "autumn";
}

export type SeasonalHeroCopy = {
  title: string;
  intro: string;
  cta: string;
  image: string;
  imageAlt: string;
  credit: string;
  creditUrl: string;
};

const cta: Record<SeasonLocale, string> = {
  fi: "Katso tämän viikon tapahtumat",
  en: "See this week's events",
  es: "Ver los eventos de esta semana",
  de: "Veranstaltungen dieser Woche ansehen",
};

export const seasonalHero: Record<Season, Record<SeasonLocale, SeasonalHeroCopy>> = {
  winter: {
    fi: {
      title: "Talvi rannikolla: saunaa, kyläjouluja ja rauhaa",
      intro: "Löydä tämän viikon tapahtumat ja talvella avoinna oleva majoitus. Varaa suoraan paikalliselta.",
      cta: cta.fi,
      image: "/images/hero/sauna.svg",
      imageAlt: "Lämmin sauna talvi-iltana, ikkunan takana lunta",
      credit: "HUUM sauna heaters / Pexels",
      creditUrl: "https://www.pexels.com/photo/cozy-winter-sauna-with-ambient-lighting-31092926/",
    },
    en: {
      title: "Winter on the coast: sauna, village Christmas markets and quiet",
      intro: "Find this week's events and accommodation open in winter. Book directly with a local provider.",
      cta: cta.en,
      image: "/images/hero/sauna.svg",
      imageAlt: "A warm sauna on a winter evening, snow outside the window",
      credit: "HUUM sauna heaters / Pexels",
      creditUrl: "https://www.pexels.com/photo/cozy-winter-sauna-with-ambient-lighting-31092926/",
    },
    es: {
      title: "Invierno en la costa: sauna, mercados navideños de pueblo y calma",
      intro: "Encuentra los eventos de esta semana y alojamiento abierto en invierno. Reserva directamente con un proveedor local.",
      cta: cta.es,
      image: "/images/hero/sauna.svg",
      imageAlt: "Una sauna cálida en una noche de invierno, con nieve tras la ventana",
      credit: "HUUM sauna heaters / Pexels",
      creditUrl: "https://www.pexels.com/photo/cozy-winter-sauna-with-ambient-lighting-31092926/",
    },
    de: {
      title: "Winter an der Küste: Sauna, dörfliche Weihnachtsmärkte und Ruhe",
      intro: "Finden Sie Veranstaltungen dieser Woche und im Winter geöffnete Unterkünfte. Buchen Sie direkt bei einem lokalen Anbieter.",
      cta: cta.de,
      image: "/images/hero/sauna.svg",
      imageAlt: "Eine warme Sauna an einem Winterabend, Schnee vor dem Fenster",
      credit: "HUUM sauna heaters / Pexels",
      creditUrl: "https://www.pexels.com/photo/cozy-winter-sauna-with-ambient-lighting-31092926/",
    },
  },
  spring: {
    fi: {
      title: "Kevät rannikolla: valoa, lintuja ja rauhallisia kyliä",
      intro: "Luontopolut aukeavat ja satamat heräävät. Löydä majoitus ja tämän viikon tapahtumat, varaa suoraan paikalliselta.",
      cta: cta.fi,
      image: "/images/hero/cabin.svg",
      imageAlt: "Pieni punainen mökki järven rannalla keväällä",
      credit: "Eva Bronzini / Pexels",
      creditUrl: "https://www.pexels.com/photo/red-house-by-the-lake-6420088/",
    },
    en: {
      title: "Spring on the coast: light, birds and quiet villages",
      intro: "Trails open and harbours wake up. Find stays and this week's events, and book directly with a local provider.",
      cta: cta.en,
      image: "/images/hero/cabin.svg",
      imageAlt: "A small red cottage by a lake in spring",
      credit: "Eva Bronzini / Pexels",
      creditUrl: "https://www.pexels.com/photo/red-house-by-the-lake-6420088/",
    },
    es: {
      title: "Primavera en la costa: luz, aves y pueblos tranquilos",
      intro: "Los senderos se abren y los puertos despiertan. Encuentra alojamiento y los eventos de esta semana, y reserva directamente con un proveedor local.",
      cta: cta.es,
      image: "/images/hero/cabin.svg",
      imageAlt: "Una pequeña cabaña roja junto a un lago en primavera",
      credit: "Eva Bronzini / Pexels",
      creditUrl: "https://www.pexels.com/photo/red-house-by-the-lake-6420088/",
    },
    de: {
      title: "Frühling an der Küste: Licht, Vögel und ruhige Dörfer",
      intro: "Die Wege öffnen sich und die Häfen erwachen. Finden Sie Unterkünfte und Veranstaltungen dieser Woche und buchen Sie direkt bei einem lokalen Anbieter.",
      cta: cta.de,
      image: "/images/hero/cabin.svg",
      imageAlt: "Ein kleines rotes Ferienhaus am See im Frühling",
      credit: "Eva Bronzini / Pexels",
      creditUrl: "https://www.pexels.com/photo/red-house-by-the-lake-6420088/",
    },
  },
  summer: {
    fi: {
      title: "Kesä saaristossa: satamia, uimapaikkoja ja valoisia iltoja",
      intro: "Saaristo, mökit ja kesätapahtumat odottavat. Varaa majoitus ajoissa suoraan paikalliselta.",
      cta: cta.fi,
      image: "/images/hero/marina.svg",
      imageAlt: "Venesatama kesällä",
      credit: "Margo Evardson / Pexels",
      creditUrl: "https://www.pexels.com/photo/scenic-summer-marina-in-baronsalmi-finland-37625534/",
    },
    en: {
      title: "Summer in the archipelago: harbours, swimming spots and light evenings",
      intro: "The archipelago, cottages and summer events are waiting. Book your stay early, directly with a local provider.",
      cta: cta.en,
      image: "/images/hero/marina.svg",
      imageAlt: "A marina in summer",
      credit: "Margo Evardson / Pexels",
      creditUrl: "https://www.pexels.com/photo/scenic-summer-marina-in-baronsalmi-finland-37625534/",
    },
    es: {
      title: "Verano en el archipiélago: puertos, lugares para nadar y tardes luminosas",
      intro: "El archipiélago, las cabañas y los eventos de verano te esperan. Reserva tu alojamiento con tiempo, directamente con un proveedor local.",
      cta: cta.es,
      image: "/images/hero/marina.svg",
      imageAlt: "Un puerto deportivo en verano",
      credit: "Margo Evardson / Pexels",
      creditUrl: "https://www.pexels.com/photo/scenic-summer-marina-in-baronsalmi-finland-37625534/",
    },
    de: {
      title: "Sommer in den Schären: Häfen, Badestellen und helle Abende",
      intro: "Schären, Ferienhäuser und Sommerveranstaltungen warten. Buchen Sie Ihre Unterkunft früh, direkt bei einem lokalen Anbieter.",
      cta: cta.de,
      image: "/images/hero/marina.svg",
      imageAlt: "Ein Yachthafen im Sommer",
      credit: "Margo Evardson / Pexels",
      creditUrl: "https://www.pexels.com/photo/scenic-summer-marina-in-baronsalmi-finland-37625534/",
    },
  },
  autumn: {
    fi: {
      title: "Syksy rannikolla: lähiruokaa, markkinoita ja saunaa",
      intro: "Ruska, sienimetsät ja kylämarkkinat. Löydä syksyn tapahtumat ja majoitus, varaa suoraan paikalliselta.",
      cta: cta.fi,
      image: "/images/hero/food.svg",
      imageAlt: "Grillattua lohta ja kasviksia",
      credit: "Nano Erdozain / Pexels",
      creditUrl: "https://www.pexels.com/photo/gourmet-grilled-salmon-with-fresh-vegetables-29168406/",
    },
    en: {
      title: "Autumn on the coast: local food, markets and sauna",
      intro: "Autumn colours, mushroom forests and village markets. Find autumn events and stays, and book directly with a local provider.",
      cta: cta.en,
      image: "/images/hero/food.svg",
      imageAlt: "Grilled salmon with vegetables",
      credit: "Nano Erdozain / Pexels",
      creditUrl: "https://www.pexels.com/photo/gourmet-grilled-salmon-with-fresh-vegetables-29168406/",
    },
    es: {
      title: "Otoño en la costa: comida local, mercados y sauna",
      intro: "Colores de otoño, bosques de setas y mercados de pueblo. Encuentra eventos y alojamiento de otoño, y reserva directamente con un proveedor local.",
      cta: cta.es,
      image: "/images/hero/food.svg",
      imageAlt: "Salmón a la parrilla con verduras",
      credit: "Nano Erdozain / Pexels",
      creditUrl: "https://www.pexels.com/photo/gourmet-grilled-salmon-with-fresh-vegetables-29168406/",
    },
    de: {
      title: "Herbst an der Küste: Regionalküche, Märkte und Sauna",
      intro: "Herbstfarben, Pilzwälder und Dorfmärkte. Finden Sie Herbstveranstaltungen und Unterkünfte und buchen Sie direkt bei einem lokalen Anbieter.",
      cta: cta.de,
      image: "/images/hero/food.svg",
      imageAlt: "Gegrillter Lachs mit Gemüse",
      credit: "Nano Erdozain / Pexels",
      creditUrl: "https://www.pexels.com/photo/gourmet-grilled-salmon-with-fresh-vegetables-29168406/",
    },
  },
};
