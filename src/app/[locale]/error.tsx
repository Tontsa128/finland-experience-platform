"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const copy = {
  fi: {
    title: "Jokin meni pieleen",
    text: "Sivun lataaminen epäonnistui. Yritä uudelleen tai palaa etusivulle.",
    retry: "Yritä uudelleen",
    home: "Takaisin etusivulle",
  },
  en: {
    title: "Something went wrong",
    text: "The page could not be loaded. Please try again or return to the homepage.",
    retry: "Try again",
    home: "Back to the homepage",
  },
  es: {
    title: "Algo salió mal",
    text: "No se pudo cargar la página. Inténtalo de nuevo o vuelve a la página de inicio.",
    retry: "Intentar de nuevo",
    home: "Volver a la página de inicio",
  },
  de: {
    title: "Etwas ist schiefgelaufen",
    text: "Die Seite konnte nicht geladen werden. Bitte versuchen Sie es erneut oder kehren Sie zur Startseite zurück.",
    retry: "Erneut versuchen",
    home: "Zurück zur Startseite",
  },
} as const;

export default function LocaleError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const pathname = usePathname() || "";
  const segment = pathname.split("/")[1];
  const locale = (["fi", "en", "es", "de"].includes(segment) ? segment : "fi") as keyof typeof copy;
  const c = copy[locale];

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-4xl font-bold text-brand-900">{c.title}</h1>
      <p className="mb-8 mt-4 max-w-md text-lg text-slate-600">{c.text}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => reset()} className="btn-primary">
          {c.retry}
        </button>
        <Link href={`/${locale}`} className="rounded-full border border-brand-200 bg-white px-5 py-3 text-sm font-bold text-brand-900 hover:border-brand-400">
          {c.home}
        </Link>
      </div>
    </div>
  );
}
