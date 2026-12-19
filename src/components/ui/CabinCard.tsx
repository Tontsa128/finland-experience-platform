"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "next-intl";
import type { Cabin, Locale } from "@/types";
import { genericCategoryAlt, genericImageLabel, providerImageAlt } from "@/lib/image-alt";
import { formatPrice } from "@/lib/utils";

export function CabinCard({ cabin, index = 0 }: { cabin: Cabin; index?: number }) {
  const locale = useLocale() as Locale;
  // Neutral generic illustration only — never another place's photo (the old
  // Särkisalo bridge fallback) presented as this accommodation's own image.
  const fallbackImage = "/images/hero/cabin.svg";
  const [imageSrc, setImageSrc] = useState(cabin.images?.[0] || fallbackImage);
  const isGeneric = Boolean(cabin.imageIsGeneric) || imageSrc === fallbackImage;
  const name = cabin.name[locale] || cabin.name.en;
  const alt = isGeneric
    ? cabin.imageAlts?.[0]?.[locale] || genericCategoryAlt("stay", locale)
    : cabin.imageAlts?.[0]?.[locale] || providerImageAlt(name, locale);
  const price = cabin.pricePerNight > 0
    ? formatPrice(cabin.pricePerNight, locale as Locale) + " / " + (locale === "fi" ? "yö" : locale === "es" ? "noche" : "night")
    : (locale === "fi" ? "Tarkista hinta" : locale === "es" ? "Consultar precio" : "Check price");

  return (
    <Link href={`/${locale}/accommodations/${cabin.slug}`} className="group relative block overflow-hidden rounded-2xl bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={imageSrc} alt={alt} fill priority={index < 2} sizes="(max-width:768px) 100vw,33vw" onError={() => { if (imageSrc !== fallbackImage) setImageSrc(fallbackImage); }} className="object-cover transition duration-700 ease-out group-hover:scale-110" />
        {isGeneric ? <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">{genericImageLabel[locale]}</span> : null}
      </div>
      <div className="p-5">
        <div className="mb-1 text-xs uppercase tracking-wider text-brand-600">{cabin.locationByLocale?.[locale as Locale] || cabin.location}</div>
        <h3 className="font-display text-xl font-semibold text-brand-900">{cabin.name[locale as keyof typeof cabin.name] || cabin.name.en}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{cabin.description[locale as keyof typeof cabin.description] || cabin.description.en}</p>
        <div className="mt-4 text-sm font-semibold text-brand-900">{price}</div>
        <div className="mt-2 text-xs text-slate-500">{locale === "fi" ? "Varaus palveluntarjoajalta" : locale === "es" ? "Reserva con el proveedor" : "Booking with provider"}</div>
      </div>
    </Link>
  );
}
