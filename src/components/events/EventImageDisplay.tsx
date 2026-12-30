"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/types";
import { localized } from "@/lib/utils";
import { genericImageLabel } from "@/lib/image-alt";

type Props = {
  imageUrl: string | null;
  alt: string;
  locale: Locale;
  /** Labelled category generic, not the organizer's own photo. */
  isGeneric?: boolean;
  /** Actual credit for curated/venue photos; shown instead of "Organizer image". */
  credit?: string;
  /** True only for the organizer's own image. */
  isOrganizerImage?: boolean;
  /** Locality photo, labelled as such instead of as the venue. */
  isPlaceImage?: boolean;
};

const copy = {
  fi: {
    missing: "Järjestäjän tapahtumakuvaa ei saatu ladattua.",
    credit: "Järjestäjän kuva",
  },
  es: {
    missing: "No se pudo cargar la imagen del organizador.",
    credit: "Imagen del organizador",
  },
  en: {
    missing: "The organizer's event image could not be loaded.",
    credit: "Organizer image",
  },
  de: {
    missing: "Das Veranstaltungsbild des Organisators konnte nicht geladen werden.",
    credit: "Bild des Veranstalters",
  },
};

export function EventImageDisplay({ imageUrl, alt, locale, isGeneric, credit, isOrganizerImage, isPlaceImage }: Props) {
  const [failed, setFailed] = useState(false);
  const text = localized(copy, locale) ?? copy.en;

  if (!imageUrl || failed) {
    return (
      <div
        role="img"
        aria-label={`${alt}. ${text.missing}`}
        className="mb-5 flex aspect-[16/9] items-center justify-center rounded-[1.25rem] bg-brand-50 px-6 text-center text-sm text-brand-700"
      >
        {text.missing}
      </div>
    );
  }

  return (
    <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-[1.25rem] bg-slate-100">
      <Image
        src={imageUrl}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        unoptimized
        onError={() => setFailed(true)}
      />
      <div className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
        {isGeneric
          ? genericImageLabel[locale] ?? genericImageLabel.en
          : credit
            ? `${isPlaceImage ? (locale === "fi" ? "Paikkakuntakuva" : locale === "es" ? "Foto del lugar" : locale === "de" ? "Ortsfoto" : "Place photo") : locale === "fi" ? "Kuva" : locale === "es" ? "Foto" : "Photo"}: ${credit}`
            : isOrganizerImage
              ? text.credit
              : genericImageLabel[locale] ?? genericImageLabel.en}
      </div>
    </div>
  );
}
