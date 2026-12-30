import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { VisitorCounter } from "@/components/home/VisitorCounter";
import TravelAdvisor from "@/components/TravelAdvisor";
import PaidAdSlideshow from "@/components/ads/PaidAdSlideshow";
import { OfferBanners } from "@/components/home/OfferBanners";
import { destinations, cabins, experiences } from "@/lib/data";
import { cabinPriceLabel, hasSourcedPrice, sourcedPrice } from "@/lib/price-display";
import { siteUrl } from "@/lib/seo";
import {
  AreasSection,
  NewsletterBusiness,
  RoutesSection,
  SeasonalHero,
  SectionHeading,
  ThemesSection,
  ThisWeekEvents,
} from "@/components/portal/HomePortalSections";
import {
  getHomepageSettings,
  getPublishedDestinations,
  getPublishedProperties,
  getPublishedExperiences,
  getActiveAdCampaigns,
  getActiveBanners,
} from "@/lib/public-content";

// Homepage data (season, this week's events, CMS catalogue) must be loaded
// at request time. Static generation would bake a stale season/CMS result
// into the production pages.
export const dynamic = "force-dynamic";

type Locale = "fi" | "es" | "en" | "de";

/**
 * Phase 4 homepage order (2026-12-30), nothing duplicated:
 * 1 seasonal hero + search, 2 this week's events, 3 stays, 4 themes,
 * 5 areas + map, 6 routes, 7 AI assistant, 8 newsletter + businesses.
 * Paid ads render only when active campaigns/banners exist (labelled by
 * their own components), between the assistant and the newsletter.
 * Removed from the homepage only (subpages stay): hero carousel, category
 * cards (they repeated themes/search), popular destinations + second area
 * section, Kemiönsaari spotlight (now an area card), recommended
 * experiences, both season sections, caravan/guides sections, ad
 * placeholder/second business call, "Inspiration and what's on".
 */

const copy = {
  fi: {
    subtitle: "Tapahtumat, majoitukset ja reitit Varsinais-Suomessa ja rannikolla. Varaa suoraan paikalliselta.",
    staysTitle: "Majoitukset",
    staysIntro: "Paikalliset yritykset, varaus suoraan tarjoajalta.",
    allStays: "Kaikki majoitukset",
    viewStay: "Katso majoitus",
    priceChecked: "Hinta tarkistettu tarjoajan sivulta",
    priceSource: "lähde",
    advisorTitle: "Tekoälyavustaja",
    advisorIntro: "Kuvaile omin sanoin, millaista paikkaa, majoitusta tai elämystä etsit. Avustaja ehdottaa vaihtoehtoja sivuston kohteista.",
    advisorQuick: ["Mökki kahdelle", "Lähimmät ravintolat", "Perheaktiviteetit", "Saunaelämys"],
    adsLabel: "Esittelyssä olevat kumppanit",
  },
  en: {
    subtitle: "Events, stays and routes in Varsinais-Suomi and on the coast. Book directly with local providers.",
    staysTitle: "Accommodation",
    staysIntro: "Local businesses, booking directly with the provider.",
    allStays: "All accommodation",
    viewStay: "View stay",
    priceChecked: "Price checked on the provider's site",
    priceSource: "source",
    advisorTitle: "AI assistant",
    advisorIntro: "Describe the place, accommodation or experience you are looking for. The assistant suggests options from this site's catalogue.",
    advisorQuick: ["Cottage for two", "Nearby restaurants", "Family activities", "Sauna experience"],
    adsLabel: "Featured partners",
  },
  es: {
    subtitle: "Eventos, alojamientos y rutas en Varsinais-Suomi y en la costa. Reserva directamente con proveedores locales.",
    staysTitle: "Alojamientos",
    staysIntro: "Empresas locales, reserva directamente con el proveedor.",
    allStays: "Todos los alojamientos",
    viewStay: "Ver alojamiento",
    priceChecked: "Precio comprobado en la web del proveedor",
    priceSource: "fuente",
    advisorTitle: "Asistente de IA",
    advisorIntro: "Describe el lugar, alojamiento o experiencia que buscas. El asistente sugiere opciones del catálogo de este sitio.",
    advisorQuick: ["Cabaña para dos", "Restaurantes cercanos", "Planes en familia", "Experiencia de sauna"],
    adsLabel: "Socios destacados",
  },
  de: {
    subtitle: "Veranstaltungen, Unterkünfte und Routen in Varsinais-Suomi und an der Küste. Buchen Sie direkt bei lokalen Anbietern.",
    staysTitle: "Unterkünfte",
    staysIntro: "Lokale Unternehmen, Buchung direkt beim Anbieter.",
    allStays: "Alle Unterkünfte",
    viewStay: "Unterkunft ansehen",
    priceChecked: "Preis auf der Anbieterseite geprüft",
    priceSource: "Quelle",
    advisorTitle: "KI-Assistent",
    advisorIntro: "Beschreiben Sie in eigenen Worten, welchen Ort, welche Unterkunft oder welches Erlebnis Sie suchen. Der Assistent schlägt Optionen aus dem Katalog dieser Seite vor.",
    advisorQuick: ["Ferienhaus für zwei", "Restaurants in der Nähe", "Aktivitäten für Familien", "Saunaerlebnis"],
    adsLabel: "Ausgewählte Partner",
  },
} as const;

function localized(value: LocalizedContent<string> | undefined, locale: Locale): string {
  return value?.[locale] || value?.en || "";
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

  // Prefer published CMS records. Curated local records remain the safe
  // fallback until the corresponding CMS collection has published content.
  const catalogDestinations = cmsDestinations.length ? cmsDestinations : destinations;
  const catalogCabins = cmsCabins.length ? cmsCabins : cabins;
  const catalogExperiences = cmsExperiences.length ? cmsExperiences : experiences;
  const t = copy[locale];

  // 3. Stays: 3–6 real catalogue stays, spread across localities when
  // possible. CMS-featured stays come first; the rest of the catalogue
  // fills in for locality diversity. Prices follow the Phase 1 rule.
  const featuredIds = homepage?.featuredPropertyIds ?? [];
  const featured = featuredIds
    .map((id) => catalogCabins.find((item) => String(item.id) === id))
    .filter((item): item is (typeof catalogCabins)[number] => Boolean(item));
  const pool = [...featured, ...catalogCabins.filter((item) => !featured.some((f) => f.slug === item.slug))]
    .filter((item) => item.images?.length);
  const localityKey = (location: string) => location.split(/[,\s]+/)[0]?.toLocaleLowerCase("fi") ?? "";
  const homeStays: typeof pool = [];
  const usedLocalities = new Set<string>();
  for (const stay of pool) {
    if (homeStays.length >= 6) break;
    const key = localityKey(stay.location);
    if (!usedLocalities.has(key)) {
      homeStays.push(stay);
      usedLocalities.add(key);
    }
  }
  for (const stay of pool) {
    if (homeStays.length >= 6) break;
    if (!homeStays.some((item) => item.slug === stay.slug)) homeStays.push(stay);
  }

  const advisorCatalog = {
    destinations: catalogDestinations.map((d) => ({ slug: d.slug, name: d.name, description: d.shortDescription, tags: d.tags || [], activities: d.activities || [], verified: d.verified })),
    accommodations: catalogCabins.map((c) => ({ slug: c.slug, name: c.name, description: c.description, location: c.location, features: c.features || [], price: sourcedPrice(c) ?? 0, verified: c.verified })),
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

      {/* 1. Seasonal hero + search (CMS heroImageUrl may override image) */}
      <SeasonalHero locale={locale} cmsImageUrl={homepage?.heroImageUrl} />

      {/* 2. This week's events, max 6 */}
      <ThisWeekEvents locale={locale} />

      {/* 3. Stays */}
      {homeStays.length > 0 && (
        <section className="container-narrow min-w-0 pb-8 sm:pb-10" aria-labelledby="stays-heading">
          <SectionHeading id="stays-heading" title={t.staysTitle} intro={t.staysIntro} href={`/${locale}/accommodations`} linkLabel={t.allStays} />
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeStays.map((stay) => {
              const name = localized(stay.name, locale);
              const alt = stay.imageAlts?.[0]?.[locale] || stay.imageAlts?.[0]?.en || name;
              return (
                <article key={stay.slug} className="min-w-0 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_5px_20px_rgba(25,45,35,.08)] transition hover:-translate-y-1 hover:shadow-card">
                  <Link href={`/${locale}/accommodations/${stay.slug}`} className="group block min-w-0">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image src={stay.images[0]} alt={alt} fill sizes="(max-width:640px) 100vw,33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                    <div className="min-w-0 p-4 pb-0">
                      <h3 className="break-words font-display text-lg font-bold leading-tight text-brand-950">{name}</h3>
                      <p className="mt-1 flex min-w-0 items-center gap-1 text-xs text-slate-500">
                        <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span className="min-w-0 break-words">{stay.locationByLocale?.[locale] || stay.location}</span>
                      </p>
                    </div>
                  </Link>
                  <div className="min-w-0 p-4 pt-3">
                    <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                      <span className="min-w-0 break-words text-sm font-bold text-brand-900">{cabinPriceLabel(stay, locale)}</span>
                      <Link href={`/${locale}/accommodations/${stay.slug}`} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-950 px-3 py-2 text-[11px] font-bold text-white">
                        {t.viewStay}<ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                    {hasSourcedPrice(stay) && (
                      <p className="mt-2 break-words text-[11px] leading-4 text-slate-500">
                        {t.priceChecked} {stay.priceCheckedAt} ·{" "}
                        <a href={stay.priceSourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{t.priceSource}</a>
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Themes, 5. Areas + map, 6. Routes */}
      <ThemesSection locale={locale} />
      <AreasSection locale={locale} destinations={catalogDestinations} />
      <RoutesSection locale={locale} />

      {/* 7. AI assistant */}
      <section aria-labelledby="travel-advisor-heading" className="container-narrow min-w-0 overflow-x-clip pb-8 sm:pb-10">
        <SectionHeading id="travel-advisor-heading" title={t.advisorTitle} intro={t.advisorIntro} />
        <div className="min-w-0 rounded-2xl border border-brand-100 bg-[#f4f7f3] p-3 shadow-[0_8px_28px_rgba(20,45,35,.07)] sm:p-4">
          <div className="mb-3 flex min-w-0 items-center gap-2">
            <Sparkles className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />
            <span className="min-w-0 break-words font-display text-base font-bold text-brand-950 sm:text-lg">{t.advisorTitle}</span>
          </div>
          <TravelAdvisor language={locale} catalog={advisorCatalog} embedded suggestions={[...t.advisorQuick]} />
        </div>
      </section>

      {/* Paid ads only when active campaigns/banners exist; both
          components label themselves as advertising. */}
      <OfferBanners banners={offerBanners} locale={locale} />
      {paidAdCampaigns.length > 0 && (
        <section className="container-narrow min-w-0 pb-7 sm:pb-9" aria-label={t.adsLabel}>
          <PaidAdSlideshow campaigns={paidAdCampaigns} locale={locale} />
        </section>
      )}

      {/* 8. Newsletter + one business call */}
      <NewsletterBusiness locale={locale} />
    </>
  );
}
