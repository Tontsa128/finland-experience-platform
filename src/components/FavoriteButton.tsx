"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { readFavorites, toggleFavorite, writeFavorites } from "@/lib/favorites";

const labels = {
  fi: { save: "Tallenna suosikkeihin", saved: "Suosikeissa", remove: "Poista suosikeista" },
  en: { save: "Save to favourites", saved: "Saved to favourites", remove: "Remove from favourites" },
  es: { save: "Guardar en favoritos", saved: "En favoritos", remove: "Quitar de favoritos" },
  de: { save: "Zu Favoriten speichern", saved: "In Favoriten", remove: "Aus Favoriten entfernen" },
} as const;

export function FavoriteButton({
  id,
  title,
  href,
  location,
  locale,
}: {
  id: string;
  title: string;
  href: string;
  location?: string;
  locale: string;
}) {
  const [saved, setSaved] = useState(false);
  const t = labels[locale as keyof typeof labels] ?? labels.en;

  useEffect(() => {
    const sync = () => setSaved(readFavorites().some((item) => item.id === id));
    sync();
    window.addEventListener("finland-experience:favorites-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("finland-experience:favorites-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, [id]);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `${t.remove}: ${title}` : `${t.save}: ${title}`}
      onClick={() => {
        const next = toggleFavorite(readFavorites(), { id, title, href, location });
        writeFavorites(next);
        setSaved(next.some((item) => item.id === id));
      }}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
        saved
          ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
          : "border-white/40 bg-black/20 text-white hover:bg-black/40"
      }`}
    >
      <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} aria-hidden="true" />
      {saved ? t.saved : t.save}
    </button>
  );
}
