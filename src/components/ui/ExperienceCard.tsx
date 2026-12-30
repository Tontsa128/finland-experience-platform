"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Experience, Locale } from "@/types";
import { genericCategoryAlt, genericImageLabel, providerImageAlt } from "@/lib/image-alt";
import { formatPrice } from "@/lib/utils";
import { durationLabel } from "@/lib/duration-label";
import { checkPriceLabel } from "@/lib/price-display";
import { localizeRegion } from "@/lib/region-labels";

export function ExperienceCard({ experience, index = 0 }: { experience: Experience; index?: number }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("common");
  // Category-matched neutral illustration only — never Teijo's Punassuo (or
  // any named place) presented as this experience's own photo.
  const fallbackImage =
    experience.category === "sauna" ? "/images/hero/sauna.svg"
    : experience.category === "food" ? "/images/hero/food.svg"
    : "/images/hero/archipelago.svg";
  const [imageSrc, setImageSrc] = useState(experience.images?.[0] || fallbackImage);
  const isGeneric = imageSrc === fallbackImage;
  const name = experience.name[locale] || experience.name.en;
  const alt = isGeneric
    ? genericCategoryAlt(experience.category, locale)
    : experience.imageAlts?.[0]?.[locale] || providerImageAlt(name, locale);

  return (
    <Link href={`/${locale}/experiences/${experience.slug}`} className="group relative block overflow-hidden rounded-2xl bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={imageSrc} alt={alt} fill priority={index < 2} sizes="(max-width:768px) 100vw,33vw" onError={() => { if (imageSrc !== fallbackImage) setImageSrc(fallbackImage); }} className="object-cover transition duration-700 ease-out group-hover:scale-110" />
        {isGeneric ? <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">{genericImageLabel[locale]}</span> : null}
      </div>
      <div className="p-5">
        <div className="mb-1 text-xs uppercase tracking-wider text-brand-600">{localizeRegion(experience.region, locale)}</div>
        <h3 className="font-display text-xl font-semibold text-brand-900">{experience.name[locale as keyof typeof experience.name] || experience.name.en}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{experience.shortDescription[locale as keyof typeof experience.shortDescription] || experience.shortDescription.en}</p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="font-semibold text-brand-900">{experience.price > 0 ? formatPrice(experience.price, locale as Locale) : checkPriceLabel[locale]}</span>
          <span className="text-slate-500">{durationLabel(experience.duration, locale)} · {t("perPerson")}</span>
        </div>
      </div>
    </Link>
  );
}
