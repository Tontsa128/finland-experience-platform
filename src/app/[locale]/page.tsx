import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Utensils, Waves, BedDouble, MapPin, Sparkles, CalendarDays, TreePine, ShoppingBag, Landmark, Flame } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { VisitorCounter } from "@/components/home/VisitorCounter";
import TravelAdvisor from "@/components/TravelAdvisor";
import PaidAdSlideshow from "@/components/ads/PaidAdSlideshow";
import { OfferBanners } from "@/components/home/OfferBanners";
import { destinations, cabins, experiences } from "@/lib/data";
import { photoLibrary } from "@/lib/photo-library";
import { getHomepagePhotoCredit, getHomepagePhotoUsageNote } from "@/lib/homepage-destination-features";
import { siteUrl } from "@/lib/seo";
import { HomePortalTop, HomePortalBottom } from "@/components/portal/HomePortalSections";
import {
  getHomepageSettings,
  getPublishedDestinations,
  getPublishedProperties,
  getPublishedExperiences,
  getActiveAdCampaigns,
  getActiveBanners,
} from "@/lib/public-content";

// Homepage data (including the CMS-managed hero slideshow) must be loaded at request time.
// Static generation would bake an empty CMS result into the FI/ES/EN production pages.
export const dynamic = "force-dynamic";

type Locale = "fi" | "es" | "en" | "de";

const copy = {
  fi: {
    subtitle: "Tutustu paikallisiin palveluihin, löydä uusia suosikkeja ja suunnittele oma reittisi.",
    searchPlaceholder: "Hae kohdetta tai palvelua...",
    allServices: "Kaikki palvelut", allAreas: "Kaikki alueet", search: "Etsi",
    categories: ["Majoitus", "Ruoka", "Elämykset", "Luonto", "Saunat", "Kulttuuri", "Paikalliset putiikit", "Tapahtumat"],
    categorySub: ["Hotellit, mökit ja majatalot", "Ravintolat ja kahvilat", "Aktiviteetit ja tekeminen", "Kansallispuistot ja retkeily", "Perinteiset ja modernit saunat", "Museot ja nähtävyydet", "Paikalliset tuotteet ja käsityöt", "Tapahtumat ympäri Suomen"],
    popular: "Suositut kohteet", stays: "Suositellut majoitukset", experiences: "Suositellut elämykset",
    showAll: "Näytä kaikki", viewStay: "Katso majoitus", viewExperience: "Katso lisää",
    advisorTitle: "Kysy matkailuavustajalta",
    advisorText: "Löydä täydellinen majoitus, aktiviteetti tai ravintola helposti.",
    advisorQuick: ["Mökki kahdelle", "Lähimmät ravintolat", "Perheaktiviteetit", "Saunaelämys"],
    events: "Tapahtumat", guides: "Alueoppaat", favourites: "Suunnittele matka",
    eventsText: "Näe mitä tapahtuu lähialueella", guidesText: "Suunnittele matkasi helposti", favouritesText: "Rakenna oma matkasuunnitelmasi",
    locationUnknown: "Tutustu kohteeseen", priceCheck: "Tarkista hinta", imageSourceLabel: "©",
  },
  es: {
    subtitle: "Descubre servicios locales, encuentra nuevos favoritos y crea tu propia ruta.",
    searchPlaceholder: "Busca un destino o servicio...",
    allServices: "Todos los servicios", allAreas: "Todas las zonas", search: "Buscar",
    categories: ["Alojamiento", "Gastronomía", "Experiencias", "Naturaleza", "Saunas", "Cultura", "Tiendas locales", "Eventos"],
    categorySub: ["Hoteles, cabañas y casas rurales", "Restaurantes y cafeterías", "Actividades y planes", "Parques nacionales y rutas", "Saunas tradicionales y modernas", "Museos y lugares de interés", "Productos locales y artesanía", "Eventos en toda Finlandia"],
    popular: "Destinos populares", stays: "Alojamientos recomendados", experiences: "Experiencias recomendadas",
    showAll: "Ver todos", viewStay: "Ver alojamiento", viewExperience: "Ver más",
    advisorTitle: "Pregunta al asistente de viaje",
    advisorText: "Encuentra fácilmente alojamiento, actividades o restaurantes.",
    advisorQuick: ["Cabaña para dos", "Restaurantes cercanos", "Planes en familia", "Experiencia de sauna"],
    events: "Eventos", guides: "Guías de zonas", favourites: "Planifica tu viaje",
    eventsText: "Descubre qué ocurre cerca", guidesText: "Planifica tu viaje fácilmente", favouritesText: "Crea tu propio plan de viaje",
    locationUnknown: "Descubrir destino", priceCheck: "Consultar precio", imageSourceLabel: "©",
  },
  en: {
    subtitle: "Explore local services, find new favourites and shape your own journey.",
    searchPlaceholder: "Search destinations or services...",
    allServices: "All services", allAreas: "All areas", search: "Search",
    categories: ["Accommodation", "Food", "Experiences", "Nature", "Saunas", "Culture", "Local shops", "Events"],
    categorySub: ["Hotels, cottages and guesthouses", "Restaurants and cafés", "Activities and things to do", "National parks and trails", "Traditional and modern saunas", "Museums and attractions", "Local products and crafts", "Events across Finland"],
    popular: "Popular destinations", stays: "Recommended stays", experiences: "Recommended experiences",
    showAll: "View all", viewStay: "View stay", viewExperience: "View more",
    advisorTitle: "Ask the travel assistant",
    advisorText: "Find the right accommodation, activity or restaurant with ease.",
    advisorQuick: ["Cottage for two", "Nearby restaurants", "Family activities", "Sauna experience"],
    events: "Events", guides: "Area guides", favourites: "Plan your trip",
    eventsText: "See what is happening nearby", guidesText: "Plan your trip with ease", favouritesText: "Build your own travel plan",
    locationUnknown: "Explore destination", priceCheck: "Check price", imageSourceLabel: "©",
  },
  de: {
    subtitle: "Entdecken Sie lokale Angebote, finden Sie neue Favoriten und gestalten Sie Ihre eigene Reise.",
    searchPlaceholder: "Reiseziel oder Angebot suchen...",
    allServices: "Alle Angebote", allAreas: "Alle Regionen", search: "Suchen",
    categories: ["Unterkünfte", "Essen & Trinken", "Erlebnisse", "Natur", "Saunen", "Kultur", "Lokale Geschäfte", "Veranstaltungen"],
    categorySub: ["Hotels, Ferienhäuser und Pensionen", "Restaurants und Cafés", "Aktivitäten und Unternehmungen", "Nationalparks und Wanderwege", "Traditionelle und moderne Saunen", "Museen und Sehenswürdigkeiten", "Lokale Produkte und Handwerk", "Veranstaltungen in ganz Finnland"],
    popular: "Beliebte Reiseziele", stays: "Empfohlene Unterkünfte", experiences: "Empfohlene Erlebnisse",
    showAll: "Alle ansehen", viewStay: "Unterkunft ansehen", viewExperience: "Mehr erfahren",
    advisorTitle: "Fragen Sie den Reiseassistenten",
    advisorText: "Finden Sie ganz einfach die passende Unterkunft, Aktivität oder das passende Restaurant.",
    advisorQuick: ["Ferienhaus für zwei", "Restaurants in der Nähe", "Aktivitäten für Familien", "Saunaerlebnis"],
    events: "Veranstaltungen", guides: "Regionsführer", favourites: "Reise planen",
    eventsText: "Sehen Sie, was in der Umgebung los ist", guidesText: "Planen Sie Ihre Reise ganz einfach", favouritesText: "Stellen Sie Ihren eigenen Reiseplan zusammen",
    locationUnknown: "Reiseziel entdecken", priceCheck: "Preis prüfen", imageSourceLabel: "©",
  },
} as const;


function localized(value: LocalizedContent<string> | undefined, locale: Locale): string {
  return value?.[locale] || value?.en || "";
}

function localizedRegion(region: string | undefined, locale: Locale): string {
  if (!region) return locale === "fi" ? "Koko Suomi" : locale === "es" ? "Toda Finlandia" : locale === "de" ? "Ganz Finnland" : "Across Finland";
  const regions: Record<string, LocalizedContent<string>> = {
    "Southwest Finland": { fi: "Lounais-Suomi", es: "Suroeste de Finlandia", en: "Southwest Finland", de: "Südwestfinnland" },
    "Western Finland": { fi: "Länsi-Suomi", es: "Oeste de Finlandia", en: "Western Finland", de: "Westfinnland" },
    "Southern Finland": { fi: "Etelä-Suomi", es: "Sur de Finlandia", en: "Southern Finland", de: "Südfinnland" },
    "Eastern Uusimaa": { fi: "Itä-Uusimaa", es: "Uusimaa oriental", en: "Eastern Uusimaa", de: "Ost-Uusimaa" },
    "Åland": { fi: "Ahvenanmaa", es: "Åland", en: "Åland", de: "Åland" },
    "Mathildedal harbour": { fi: "Mathildedalin satama", es: "Puerto de Mathildedal", en: "Mathildedal harbour", de: "Hafen von Mathildedal" },
  };
  return regions[region]?.[locale] || region;
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = (["fi", "es", "en", "de"].includes(rawLocale) ? rawLocale : "fi") as Locale;
  setRequestLocale(locale);

  const [homepage, cmsDestinations, cmsCabins, cmsExperiences, paidAdCampaigns, offerBanners] = await Promise.all([
    getHomepageSettings(),
    getPublishedDestinations(),
    getPublishedProperties(),
    getPublishedExperiences(),
    getActiveAdCampaigns("homepage", "finland"),
    getActiveBanners(locale),
  ]);

  // Prefer published CMS records. Curated local records remain the safe fallback
  // until the corresponding CMS collection has published content.
  const catalogDestinations = cmsDestinations.length ? cmsDestinations : destinations;
  const catalogCabins = cmsCabins.length ? cmsCabins : cabins;
  const catalogExperiences = cmsExperiences.length ? cmsExperiences : experiences;
  const t = copy[locale];

  const destinationIds = homepage?.featuredDestinationIds ?? [];
  const cabinIds = homepage?.featuredPropertyIds ?? [];
  const experienceIds = homepage?.featuredExperienceIds ?? [];
  const featuredDestinations = (destinationIds.length
    ? destinationIds.map((id) => catalogDestinations.find((item) => String(item.id) === id)).filter(Boolean)
    : catalogDestinations.filter((item) => item.featured)).slice(0, 4) as typeof destinations;
  const featuredCabins = (cabinIds.length
    ? cabinIds.map((id) => catalogCabins.find((item) => String(item.id) === id)).filter(Boolean)
    : catalogCabins.slice(0, 3)).slice(0, 3) as typeof cabins;
  const featuredExperiences = (experienceIds.length
    ? experienceIds.map((id) => catalogExperiences.find((item) => String(item.id) === id)).filter(Boolean)
    : catalogExperiences.slice(0, 2)).slice(0, 2) as typeof experiences;

  // Allocate homepage imagery once, in display order, so duplicate CMS/gallery
  // URLs cannot silently produce repeated cards across different homepage sections.
  const usedHomepageImages = new Set<string>();
  const imageKey = (value: string) => {
    try {
      const url = new URL(value);
      url.hash = "";
      return url.toString();
    } catch {
      return value.trim();
    }
  };
  const uniqueHomepageImage = (candidates: Array<string | undefined>, fallbacks: string[] = []) => {
    for (const image of [...candidates, ...fallbacks]) {
      if (!image) continue;
      const key = imageKey(image);
      if (!usedHomepageImages.has(key)) {
        usedHomepageImages.add(key);
        return image;
      }
    }
    // No unused supplied or curated image remains. Keep the first real source
    // rather than fabricate an image or silently substitute unrelated content.
    return "";
  };

  const altForImage = (
    item: { name: LocalizedContent<string>; images?: string[]; imageAlts?: LocalizedContent<string>[] },
    image: string,
  ) => {
    const index = item.images?.indexOf(image) ?? -1;
    return (index >= 0 ? item.imageAlts?.[index]?.[locale] : undefined) || localized(item.name, locale);
  };

  const categoryCards = [
    // Provider images are used where we have a known provider-owned asset.
    { title: t.categories[0], subtitle: t.categorySub[0], href: `/${locale}/search?type=accommodation`, image: uniqueHomepageImage([featuredCabins[0]?.images?.[1], featuredCabins[0]?.images?.[0], photoLibrary.storfinnhova]), alt: { fi: "Majoitus Mathildedalissa", en: "Accommodation in Mathildedal", es: "Alojamiento en Mathildedal", de: "Unterkunft in Mathildedal" }, icon: BedDouble },
    { title: t.categories[1], subtitle: t.categorySub[1], href: `/${locale}/search?type=experience&category=food`, image: uniqueHomepageImage(["https://flopshots.1g.fi/kuvat/Jukkas+pictures/Olut+sekalaisia/Mathildedalin+Kyl%C3%A4panimo.jpg?img=img2048"]), alt: { fi: "Mathildedalin Kyläpanimo", en: "Mathildedal Village Brewery", es: "Cervecería del pueblo de Mathildedal", de: "Dorfbrauerei Mathildedal" }, icon: Utensils },
    { title: t.categories[2], subtitle: t.categorySub[2], href: `/${locale}/search?type=experience`, image: uniqueHomepageImage([photoLibrary.saunaBoat]), alt: { fi: "Saunalautta vedellä", en: "A sauna boat on the water", es: "Una sauna flotante en el agua", de: "Ein Saunaboot auf dem Wasser" }, icon: Waves },
    { title: t.categories[3], subtitle: t.categorySub[3], href: `/${locale}/search?palvelut=hiking`, image: uniqueHomepageImage([photoLibrary.teijoNationalPark]), alt: { fi: "Punassuon suo Teijon kansallispuistossa", en: "Punassuo bog in Teijo National Park", es: "Turbera de Punassuo en el Parque Nacional de Teijo", de: "Punassuo-Moor im Nationalpark Teijo" }, icon: TreePine },
    { title: t.categories[4], subtitle: t.categorySub[4], href: `/${locale}/search?palvelut=sauna`, image: uniqueHomepageImage([photoLibrary.herrankukkaroSauna, photoLibrary.saunaTraditionalSmoke]), alt: { fi: "Savusauna meren rannalla", en: "A smoke sauna by the sea", es: "Una sauna de humo junto al mar", de: "Eine Rauchsauna am Meer" }, icon: Flame },
    { title: t.categories[5], subtitle: t.categorySub[5], href: `/${locale}/search?palvelut=culture`, image: uniqueHomepageImage([photoLibrary.rosalaVikingCentre]), alt: { fi: "Rosalan Viikinkikeskus", en: "Rosala Viking Centre", es: "Centro Vikingo de Rosala", de: "Wikingerzentrum Rosala" }, icon: Landmark },
    { title: t.categories[6], subtitle: t.categorySub[6], href: `/${locale}/search?palvelut=shopping`, image: uniqueHomepageImage([photoLibrary.matildanKesakauppa]), alt: { fi: "Matildan kesäkauppa Mathildedalissa", en: "Matilda summer shop in Mathildedal", es: "Tienda de verano Matilda en Mathildedal", de: "Sommerladen Matilda in Mathildedal" }, icon: ShoppingBag },
    { title: t.categories[7], subtitle: t.categorySub[7], href: `/${locale}/search?type=event`, image: uniqueHomepageImage([photoLibrary.pumpkinWeeks]), alt: { fi: "Kurpitsaviikot Salossa", en: "Pumpkin Weeks in Salo", es: "Semanas de la calabaza en Salo", de: "Kürbiswochen in Salo" }, icon: CalendarDays },
  ];

  const advisorCatalog = {
    destinations: catalogDestinations.map((d) => ({ slug: d.slug, name: d.name, description: d.shortDescription, tags: d.tags || [], activities: d.activities || [], verified: d.verified })),
    accommodations: catalogCabins.map((c) => ({ slug: c.slug, name: c.name, description: c.description, location: c.location, features: c.features || [], price: c.pricePerNight, verified: c.verified })),
    experiences: catalogExperiences.map((e) => ({ slug: e.slug, name: e.name, description: e.shortDescription, region: e.region, tags: e.tags || [], price: e.price, verified: e.verified })),
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Finland Experience",
        url: siteUrl + "/" + locale,
        inLanguage: locale,
        potentialAction: {
          "@type": "SearchAction",
          target: siteUrl + "/" + locale + "/search?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": siteUrl + "/#organization",
        name: "Finland Experience",
        url: siteUrl + "/" + locale,
        logo: siteUrl + "/opengraph-image",
        description: t.subtitle,
      },
      {
        "@type": "TouristDestination",
        name: locale === "fi" ? "Salo, Mathildedal, Teijo ja Kemiönsaari" : "Salo, Mathildedal, Teijo and Kimitoön",
        description: t.subtitle,
        url: siteUrl + "/" + locale,
        image: siteUrl + "/opengraph-image",
        includesAttraction: ["Mathildedal", "Teijo National Park", locale === "fi" ? "Kemiönsaari" : "Kimitoön", "Rosala", "Bengtskär"].map((name) => ({ "@type": "TouristAttraction", name })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <VisitorCounter locale={locale} />
      <Hero settings={homepage} />
      <HomePortalTop locale={locale} />

      <section aria-labelledby="travel-advisor-heading" className="relative z-20 isolate mx-auto w-full min-w-0 max-w-5xl overflow-x-clip px-4 pt-5 pb-6 sm:pt-7 sm:pb-8">
        <div className="mb-3 text-center"><h2 id="travel-advisor-heading" className="font-display text-xl font-bold tracking-tight text-brand-950 sm:text-2xl">{locale === "fi" ? "Suunnittele matkasi tekoälyn avulla" : locale === "es" ? "Planifica tu viaje con ayuda de IA" : locale === "de" ? "Planen Sie Ihre Reise mit KI" : "Plan your trip with AI"}</h2><p className="mx-auto mt-1 max-w-2xl text-sm leading-6 text-slate-600">{t.subtitle}</p></div>
        <div className="mx-auto max-w-4xl rounded-2xl border border-brand-100 bg-[#f4f7f3] p-3 shadow-[0_8px_28px_rgba(20,45,35,.07)] sm:p-4">
          <div className="mb-2 flex items-center gap-2"><Sparkles className="h-5 w-5 shrink-0 text-brand-700" /><h3 className="min-w-0 break-words font-display text-base font-bold text-brand-950 sm:text-lg">{t.advisorTitle}</h3></div>
          <p className="mb-3 text-sm text-slate-600">{locale === "fi" ? "Kuvaile omin sanoin millaista paikkaa, majoitusta tai elämystä etsit. AI auttaa löytämään sopivia vaihtoehtoja." : locale === "es" ? "Describe el lugar, alojamiento o experiencia que buscas. La IA te ayudará a encontrar opciones adecuadas." : locale === "de" ? "Beschreiben Sie in eigenen Worten, welchen Ort, welche Unterkunft oder welches Erlebnis Sie suchen. Die KI hilft Ihnen, passende Optionen zu finden." : "Describe the place, accommodation or experience you are looking for. AI will help you find suitable options."}</p>
          <TravelAdvisor language={locale} catalog={advisorCatalog} embedded suggestions={[...t.advisorQuick]} />
        </div>
      </section>



      <OfferBanners banners={offerBanners} locale={locale} />

      {paidAdCampaigns.length > 0 && (
        <section className="container-narrow pb-7 sm:pb-9" aria-label={locale === "fi" ? "Esittelyssä olevat kumppanit" : locale === "es" ? "Socios destacados" : locale === "de" ? "Ausgewählte Partner" : "Featured partners"}>
          <PaidAdSlideshow campaigns={paidAdCampaigns} locale={locale} />
        </section>
      )}

      <section className="container-narrow py-8 sm:py-10">
        <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {categoryCards.map(({ title, subtitle, href, image, alt, icon: Icon }) => {
            const photo = getHomepagePhotoCredit(image);
            const usageNote = getHomepagePhotoUsageNote(photo, locale);
            return (
              <article key={title} className="min-w-0 overflow-hidden rounded-2xl bg-white shadow-soft">
                <Link href={href} className="group relative isolate flex min-h-40 min-w-0 max-w-full overflow-hidden rounded-2xl bg-brand-950 text-white transition hover:-translate-y-1 hover:shadow-card sm:min-h-48">
                  <Image src={image} alt={alt[locale] || alt.en} fill sizes="(max-width:640px) 50vw,25vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/15 to-black/5" />
                  <span className="mt-auto w-full p-4 sm:p-5"><Icon className="mb-3 h-6 w-6" /><span className="block break-words font-display text-base font-bold leading-tight sm:text-xl">{title}</span><span className="mt-1 block break-words text-xs leading-snug text-white/85">{subtitle}</span></span>
                </Link>
                {photo && <div className="flex items-center justify-between gap-2 px-3 py-2 text-[10px] leading-4 text-slate-500"><span>{photo.credit} · {usageNote}</span><a href={photo.sourcePage} target="_blank" rel="noopener noreferrer" className="shrink-0 font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-950">{t.imageSourceLabel}</a></div>}
              </article>
            );
          })}
        </div>
      </section>



      <section className="container-narrow pb-8 sm:pb-10">
        <div className="mb-4 flex items-end justify-between gap-3"><h2 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">{t.popular}</h2><Link href={`/${locale}/destinations`} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-900 hover:text-brand-600">{t.showAll}<ArrowRight className="h-4 w-4" /></Link></div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {featuredDestinations.filter((d) => d.images?.length).map((d, i) => {
            const image = uniqueHomepageImage(d.images || []);
            if (!image) return null;
            const photo = getHomepagePhotoCredit(image);
            const usageNote = getHomepagePhotoUsageNote(photo, locale);
            return (
              <article key={d.slug} className="overflow-hidden rounded-xl bg-white shadow-soft">
                <Link href={`/${locale}/destinations/${d.slug}`} className="group relative isolate flex aspect-[1.35] overflow-hidden bg-brand-950 text-white">
                  <Image src={image} alt={altForImage(d, image)} fill priority={i < 2} sizes="(max-width:640px) 50vw,25vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="mt-auto p-3 sm:p-4"><span className="block font-display text-lg font-bold">{localized(d.name, locale)}</span><span className="mt-1 flex items-center gap-1 text-xs text-white/85"><MapPin className="h-3 w-3" />{localizedRegion(d.region, locale)}</span></span>
                </Link>
                {photo && <div className="flex items-center justify-between gap-2 px-3 py-2 text-[10px] leading-4 text-slate-500"><span>{photo.credit} · {usageNote}</span><a href={photo.sourcePage} target="_blank" rel="noopener noreferrer" className="shrink-0 font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-950">{t.imageSourceLabel}</a></div>}
              </article>
            );
          })}
        </div>
      </section>

      


      <section className="container-narrow pb-9 sm:pb-12" aria-labelledby="kemionsaari-heading">
        <div className="grid overflow-hidden rounded-3xl bg-brand-950 text-white shadow-card sm:grid-cols-2">
          <div className="relative min-h-56 sm:min-h-full">
            <Image src={photoLibrary.bengtskarLighthouse} alt={locale === "fi" ? "Bengtskärin majakka Kemiönsaaren ulkosaaristossa" : locale === "es" ? "Faro de Bengtskär en el archipiélago exterior de Kimitoön" : locale === "de" ? "Leuchtturm Bengtskär in den äußeren Schären von Kimitoön" : "Bengtskär lighthouse in the outer archipelago of Kimitoön"} fill sizes="(max-width:640px) 100vw,50vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-200">{locale === "fi" ? "Saariston helmi" : locale === "es" ? "La joya del archipiélago" : locale === "de" ? "Die Perle der Schären" : "Jewel of the archipelago"}</p>
            <h2 id="kemionsaari-heading" className="mt-2 font-display text-3xl font-bold sm:text-4xl">{locale === "fi" ? "Kemiönsaari" : "Kimitoön"}</h2>
            <p className="mt-3 text-sm leading-6 text-white/85">{locale === "fi" ? "Taalintehdas, Kasnäs, Rosala ja Bengtskärin majakka — majoitus, ravintolat, satamat ja elämykset yhdessä oppaassa. Varaa aina suoraan paikalliselta palveluntarjoajalta." : locale === "es" ? "Dalsbruk, Kasnäs, Rosala y el faro de Bengtskär: alojamiento, restaurantes, puertos y experiencias en una sola guía. Reserva siempre directamente con el proveedor local." : locale === "de" ? "Dalsbruk, Kasnäs, Rosala und der Leuchtturm Bengtskär – Unterkünfte, Restaurants, Häfen und Erlebnisse in einem Führer. Buchen Sie immer direkt beim lokalen Anbieter." : "Dalsbruk, Kasnäs, Rosala and the Bengtskär lighthouse – stays, restaurants, harbours and experiences in one guide. Always book directly with the local provider."}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={`/${locale}/kimitoon`} className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-brand-950 transition hover:bg-brand-100">{locale === "fi" ? "Avaa Kemiönsaaren opas" : locale === "es" ? "Abrir la guía de Kimitoön" : locale === "de" ? "Kimitoön-Führer öffnen" : "Open the Kimitoön guide"}<ArrowRight className="h-4 w-4" /></Link>
              <Link href={`/${locale}/destinations/kemionsaari/majoitus`} className="inline-flex items-center gap-1 rounded-full border border-white/40 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10">{locale === "fi" ? "Majoitus" : locale === "es" ? "Alojamiento" : locale === "de" ? "Unterkünfte" : "Stays"}</Link>
              <Link href={`/${locale}/destinations/kemionsaari/ruoka`} className="inline-flex items-center gap-1 rounded-full border border-white/40 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10">{locale === "fi" ? "Ruoka" : locale === "es" ? "Gastronomía" : locale === "de" ? "Essen & Trinken" : "Food"}</Link>
              <Link href={`/${locale}/destinations/kemionsaari/aktiviteetit`} className="inline-flex items-center gap-1 rounded-full border border-white/40 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10">{locale === "fi" ? "Aktiviteetit" : locale === "es" ? "Actividades" : locale === "de" ? "Aktivitäten" : "Activities"}</Link>
            </div>
          </div>
        </div>
        <ul className="mt-4 grid gap-3 text-center text-xs font-semibold text-brand-950 sm:grid-cols-3">
          <li className="rounded-2xl bg-brand-50 px-4 py-3">{locale === "fi" ? "Varaa suoraan palveluntarjoajalta — ei välikäsiä" : locale === "es" ? "Reserva directamente con el proveedor, sin intermediarios" : locale === "de" ? "Direkt beim Anbieter buchen – ohne Zwischenhändler" : "Book directly with providers – no middlemen"}</li>
          <li className="rounded-2xl bg-brand-50 px-4 py-3">{locale === "fi" ? "Paikalliset yritykset Salosta Kemiönsaarelle" : locale === "es" ? "Empresas locales de Salo a Kimitoön" : locale === "de" ? "Lokale Unternehmen von Salo bis Kimitoön" : "Local businesses from Salo to Kimitoön"}</li>
          <li className="rounded-2xl bg-brand-50 px-4 py-3">{locale === "fi" ? "Opas neljällä kielellä: FI · EN · ES · DE" : locale === "es" ? "Guía en cuatro idiomas: FI · EN · ES · DE" : locale === "de" ? "Führer in vier Sprachen: FI · EN · ES · DE" : "Guide in four languages: FI · EN · ES · DE"}</li>
        </ul>
      </section>

      <section className="container-narrow pb-9 sm:pb-12">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">{locale === "fi" ? "Löydä Suomi alueittain" : locale === "es" ? "Descubre Finlandia por regiones" : locale === "de" ? "Finnland nach Regionen entdecken" : "Explore Finland by region"}</h2>
            <p className="mt-1 text-sm text-slate-600">{locale === "fi" ? "Tutustu eri puolilla Suomea sijaitseviin kohteisiin." : locale === "es" ? "Explora destinos de distintas partes de Finlandia." : locale === "de" ? "Entdecken Sie Reiseziele in verschiedenen Teilen Finnlands." : "Discover destinations in different parts of Finland."}</p>
          </div>
          <Link href={`/${locale}/destinations`} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-900 hover:text-brand-600">{t.showAll}<ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {catalogDestinations.filter((destination) => destination.images?.length && !featuredDestinations.some((featured) => featured.slug === destination.slug)).slice(0, 6).map((destination) => {
            const image = uniqueHomepageImage(destination.images || []);
            if (!image) return null;
            return <Link key={destination.slug} href={`/${locale}/search?area=${encodeURIComponent(destination.slug)}`} className="group relative isolate flex min-h-36 overflow-hidden rounded-xl bg-brand-950 text-white shadow-soft sm:min-h-44">
              <Image src={image} alt={altForImage(destination, image)} fill sizes="(max-width:640px) 50vw,33vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <span className="mt-auto p-3 sm:p-4"><strong className="block font-display text-lg">{localized(destination.name, locale)}</strong><span className="mt-1 flex items-center gap-1 text-xs text-white/85"><MapPin className="h-3 w-3" />{localizedRegion(destination.region, locale)}</span></span>
            </Link>;
          })}
        </div>
      </section>

      <section className="container-narrow pb-9 sm:pb-12">
        <div className="mb-4 flex items-end justify-between gap-3"><h2 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">{t.stays}</h2><Link href={`/${locale}/accommodations`} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-900 hover:text-brand-600">{t.showAll}<ArrowRight className="h-4 w-4" /></Link></div>
        <div className="grid gap-4 sm:grid-cols-3">
          {featuredCabins.filter((c) => c.images?.length).map((c, i) => {
            const image = uniqueHomepageImage(c.images || []);
            if (!image) return null;
            return <Link key={c.slug} href={`/${locale}/accommodations/${c.slug}`} className="group overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1 hover:shadow-card">
            <div className="relative aspect-[16/9] overflow-hidden"><Image src={image} alt={altForImage(c, image)} fill priority={i === 0} sizes="(max-width:640px) 100vw,33vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
            <div className="p-4"><h3 className="font-display text-lg font-bold text-brand-950">{localized(c.name, locale)}</h3><p className="mt-1 text-xs text-slate-500">{c.locationByLocale?.[locale] || c.location}</p><div className="mt-3 flex items-center justify-between gap-2"><span className="text-sm font-bold text-brand-900">{c.pricePerNight > 0 ? new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(c.pricePerNight) + (locale === "fi" ? " / yö" : locale === "es" ? " / noche" : locale === "de" ? " / Nacht" : " / night") : t.priceCheck}</span><span className="rounded-full bg-brand-950 px-3 py-2 text-[11px] font-bold text-white">{t.viewStay}<ArrowRight className="ml-1 inline h-3 w-3" /></span></div></div>
          </Link>;
          })}
        </div>
      </section>

      <section className="container-narrow pb-12 sm:pb-16">
        <div className="mb-4 flex items-end justify-between gap-3"><h2 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">{t.experiences}</h2><Link href={`/${locale}/experiences`} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-900 hover:text-brand-600">{t.showAll}<ArrowRight className="h-4 w-4" /></Link></div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredExperiences.filter((e) => e.images?.length).map((e) => {
            const image = uniqueHomepageImage(e.images || []);
            if (!image) return null;
            return <Link key={e.slug} href={`/${locale}/experiences/${e.slug}`} className="group grid overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] sm:grid-cols-[.95fr_1.05fr]">
            <div className="relative min-h-44 overflow-hidden"><Image src={image} alt={altForImage(e, image)} fill sizes="(max-width:640px) 100vw,50vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
            <div className="flex flex-col justify-center p-4"><h3 className="font-display text-lg font-bold text-brand-950">{localized(e.name, locale)}</h3><p className="mt-1 text-xs text-slate-500">{e.region}</p><p className="mt-2 line-clamp-2 text-sm text-slate-600">{localized(e.shortDescription, locale)}</p><span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-900">{t.viewExperience}<ArrowRight className="h-4 w-4" /></span></div>
          </Link>;
          })}
        </div>
      </section>


      <section className="container-narrow pb-9 sm:pb-12" aria-labelledby="seasons-heading">
        <h2 id="seasons-heading" className="mb-4 font-display text-2xl font-bold text-brand-950 sm:text-3xl">{locale === "fi" ? "Neljä vuodenaikaa, neljä erilaista matkaa" : locale === "es" ? "Cuatro estaciones, cuatro viajes distintos" : locale === "de" ? "Vier Jahreszeiten, vier verschiedene Reisen" : "Four seasons, four different journeys"}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { img: "/images/hero/marina.svg", alt: { fi: "Yleiskuva: venesatama kesällä", es: "Imagen genérica: puerto deportivo en verano", en: "Generic illustration: a marina in summer", de: "Symbolbild: ein Yachthafen im Sommer" }, href: `/${locale}/search?palvelut=cruise`, title: { fi: "Kesä", es: "Verano", en: "Summer", de: "Sommer" }, text: { fi: "Satamat, saaristoristeilyt ja valoisat illat", es: "Puertos, cruceros por el archipiélago y noches luminosas", en: "Harbours, archipelago cruises and light evenings", de: "Häfen, Schärenkreuzfahrten und helle Abende" } },
            { img: "/images/hero/food.svg", alt: { fi: "Yleiskuva: lähiruokaa syksyllä", es: "Imagen genérica: comida local en otoño", en: "Generic illustration: local food in autumn", de: "Symbolbild: regionale Küche im Herbst" }, href: `/${locale}/events`, title: { fi: "Syksy", es: "Otoño", en: "Autumn", de: "Herbst" }, text: { fi: "Lähiruoka, markkinat ja ruskan värit", es: "Gastronomía local, mercados y colores de otoño", en: "Local food, markets and autumn colours", de: "Regionale Küche, Märkte und Herbstfarben" } },
            { img: "/images/hero/aurora.svg", alt: { fi: "Yleiskuva: revontulet talviyönä", es: "Imagen genérica: auroras en una noche de invierno", en: "Generic illustration: northern lights on a winter night", de: "Symbolbild: Nordlichter in einer Winternacht" }, href: `/${locale}/sauna`, title: { fi: "Talvi", es: "Invierno", en: "Winter", de: "Winter" }, text: { fi: "Sauna, lumi ja revontulten mahdollisuus", es: "Sauna, nieve y posibilidad de auroras", en: "Sauna, snow and a chance of northern lights", de: "Sauna, Schnee und die Chance auf Nordlichter" } },
            { img: "/images/hero/cabin.svg", alt: { fi: "Yleiskuva: mökki järven rannalla keväällä", es: "Imagen genérica: cabaña junto a un lago en primavera", en: "Generic illustration: a cottage by a lake in spring", de: "Symbolbild: Ferienhaus am See im Frühling" }, href: `/${locale}/search?palvelut=hiking`, title: { fi: "Kevät", es: "Primavera", en: "Spring", de: "Frühling" }, text: { fi: "Luontopolut heräävät ja linnut palaavat", es: "Los senderos despiertan y vuelven las aves", en: "Trails wake up and the birds return", de: "Die Wege erwachen und die Vögel kehren zurück" } },
          ].map((season) => (
            <Link key={season.title.en} href={season.href} className="group relative isolate flex min-h-40 overflow-hidden rounded-2xl bg-brand-950 text-white shadow-soft sm:min-h-48">
              <Image src={season.img} alt={season.alt[locale] || season.alt.en} fill sizes="(max-width:640px) 50vw,25vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <span className="mt-auto p-4"><strong className="block font-display text-xl">{season.title[locale]}</strong><span className="mt-1 block text-xs leading-snug text-white/85">{season.text[locale]}</span></span>
            </Link>
          ))}
        </div>
      </section>

      <HomePortalBottom locale={locale} hasPaidAds={paidAdCampaigns.length > 0} />

      <section className="container-narrow pb-12 sm:pb-16">
        <h2 className="mb-4 font-display text-2xl font-bold text-brand-950">{locale === "fi" ? "Inspiraatiota ja ajankohtaista" : locale === "es" ? "Inspiración y actualidad" : locale === "de" ? "Inspiration und Aktuelles" : "Inspiration and what’s on"}</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { title: t.events, text: t.eventsText, href: `/${locale}/events`, image: uniqueHomepageImage([photoLibrary.mathildedalChristmas]), alt: { fi: "Mathildedalin valimo jouluna", es: "La fundición de Mathildedal en Navidad", en: "Mathildedal foundry at Christmas", de: "Die Gießerei von Mathildedal zu Weihnachten" }, Icon: CalendarDays },
            { title: t.guides, text: t.guidesText, href: `/${locale}/destinations`, image: uniqueHomepageImage([photoLibrary.turkuCastle]), alt: { fi: "Turun linna", es: "Castillo de Turku", en: "Turku Castle", de: "Burg Turku" }, Icon: MapPin },
            { title: t.favourites, text: t.favouritesText, href: `/${locale}/plan`, image: uniqueHomepageImage([photoLibrary.alandBadhusparken]), alt: { fi: "Badhusparken Maarianhaminassa", es: "Badhusparken en Mariehamn", en: "Badhusparken in Mariehamn", de: "Badhusparken in Mariehamn" }, Icon: CalendarDays },
          ].map(({ title, text, href, image, alt, Icon }) => <Link key={title} href={href} className="group relative isolate flex min-h-32 overflow-hidden rounded-xl bg-brand-950 text-white"><Image src={image} alt={alt[locale] || alt.en} fill sizes="(max-width:640px) 100vw,33vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" /><span className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 to-black/20" /><span className="m-auto w-full p-5"><Icon className="mb-2 h-6 w-6" /><strong className="block font-display text-lg">{title}</strong><span className="mt-1 block text-xs text-white/85">{text}</span></span></Link>)}
        </div>
      </section>
    </>
  );
}
