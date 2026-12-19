"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { readFavorites, toggleFavorite, writeFavorites, type FavoriteItem } from "@/lib/favorites";

const labels = {
  fi: { title: "Suosikkisi", empty: "Et ole vielä tallentanut suosikkeja. Avaa palveluntarjoajan sivu ja paina “Tallenna suosikkeihin”.", remove: "Poista suosikeista" },
  en: { title: "Your favourites", empty: "You have not saved any favourites yet. Open a provider page and choose “Save to favourites”.", remove: "Remove from favourites" },
  es: { title: "Tus favoritos", empty: "Todavía no has guardado favoritos. Abre la página de un proveedor y elige «Guardar en favoritos».", remove: "Quitar de favoritos" },
  de: { title: "Ihre Favoriten", empty: "Sie haben noch keine Favoriten gespeichert. Öffnen Sie eine Anbieterseite und wählen Sie „Zu Favoriten speichern“.", remove: "Aus Favoriten entfernen" },
} as const;

export function FavoritesList({ locale }: { locale: string }) {
  const [items, setItems] = useState<FavoriteItem[]>([]);
  const [ready, setReady] = useState(false);
  const t = labels[locale as keyof typeof labels] ?? labels.en;

  useEffect(() => {
    const sync = () => {
      setItems(readFavorites());
      setReady(true);
    };
    sync();
    window.addEventListener("finland-experience:favorites-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("finland-experience:favorites-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (!ready) return null;

  return (
    <section aria-label={t.title} className="mb-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-brand-950">
        <Heart className="h-5 w-5 text-rose-600" aria-hidden="true" />
        {t.title}
      </h2>
      {items.length === 0 ? (
        <p className="mt-3 text-sm leading-6 text-slate-600">{t.empty}</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
              <Link href={item.href} className="min-w-0">
                <span className="block truncate font-semibold text-brand-950">{item.title}</span>
                {item.location ? <span className="block truncate text-xs text-slate-500">{item.location}</span> : null}
              </Link>
              <button
                type="button"
                aria-label={`${t.remove}: ${item.title}`}
                onClick={() => {
                  const next = toggleFavorite(readFavorites(), item);
                  writeFavorites(next);
                  setItems(next);
                }}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-rose-50 hover:text-rose-700"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
