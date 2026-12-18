import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Locale } from "@/types";
import type { SiteBanner } from "@/lib/public-content";

const headings: LocalizedContent<string> = {
  fi: "Tarjoukset ja ajankohtaista",
  es: "Ofertas y novedades",
  en: "Offers and highlights",
  de: "Angebote und Aktuelles",
};

const sponsoredLabels: LocalizedContent<string> = {
  fi: "Mainos",
  es: "Publicidad",
  en: "Advertisement",
  de: "Werbung",
};

/**
 * CMS-managed offer/ad cards for the homepage (Admin -> Bannerit).
 * Renders nothing when there are no active banners, so the homepage
 * layout is unchanged until the owner publishes an offer.
 */
export function OfferBanners({ banners, locale }: { banners: SiteBanner[]; locale: Locale }) {
  if (!banners.length) return null;
  const heading = headings[locale] ?? headings.en;
  const sponsored = sponsoredLabels[locale] ?? sponsoredLabels.en;

  return (
    <section className="container-narrow pb-7 sm:pb-9" aria-label={heading}>
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-brand-700" aria-hidden="true" />
        <h2 className="font-display text-xl font-bold tracking-tight text-brand-950 sm:text-2xl">{heading}</h2>
      </div>
      <div className={`grid gap-4 ${banners.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {banners.map((banner) => {
          const external = /^https?:\/\//i.test(banner.ctaUrl);
          const card = (
            <article className="group relative isolate flex min-h-52 overflow-hidden rounded-3xl bg-brand-950 text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-card sm:min-h-60">
              {banner.imageUrl ? (
                <Image
                  src={banner.imageUrl}
                  alt={banner.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, 600px"
                  className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              ) : null}
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
              <span className="flex w-full flex-col items-start justify-end gap-2 p-5 sm:p-7">
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.16em] backdrop-blur">
                  {sponsored}
                </span>
                <span className="font-display text-2xl font-bold leading-tight sm:text-3xl">{banner.title}</span>
                {banner.text ? <span className="max-w-xl text-sm leading-6 text-white/85">{banner.text}</span> : null}
                {banner.ctaLabel ? (
                  <span className="mt-1 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-950 transition group-hover:gap-3">
                    {banner.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                ) : null}
              </span>
            </article>
          );
          if (!banner.ctaUrl) return <div key={banner.id}>{card}</div>;
          return external ? (
            <a key={banner.id} href={banner.ctaUrl} target="_blank" rel="noopener noreferrer sponsored" className="block">
              {card}
            </a>
          ) : (
            <Link key={banner.id} href={banner.ctaUrl} className="block">
              {card}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
