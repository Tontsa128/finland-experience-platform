import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, MapPin, Sparkles, Tag } from "lucide-react";
import type { Locale } from "@/types";
import { providerImageAlt } from "@/lib/image-alt";
import { luxuryDirectory } from "@/lib/luxury-directory";
import { localized } from "@/lib/utils";

const labels = {
  fi: {
    eyebrow: "Luxury & Authentic Finland",
    title: "Sauna, saaristo, lähiruoka ja uniikit yöpymiset.",
    intro: "Kuratoitu hakemisto matkailijoille, jotka haluavat kokea Suomen itse ja varata jokaisen kohteen suoraan palveluntarjoajalta.",
    stay: "Majoitus",
    sauna: "Sauna & hyvinvointi",
    food: "Ruoka & juoma",
    nature: "Luonto",
    experience: "Elämys",
    price: "Hintaesimerkki",
    visit: "Siirry palveluntarjoajalle",
    direct: "Varaa ja maksa suoraan palveluntarjoajalle.", details: "Avaa kohdesivu",
  },
  es: {
    eyebrow: "Luxury & Authentic Finland",
    title: "Sauna, archipiélago, gastronomía local y estancias únicas.",
    intro: "Un directorio curado para viajeros que quieren descubrir Finlandia y reservar cada experiencia directamente con el proveedor.",
    stay: "Alojamiento",
    sauna: "Sauna & bienestar",
    food: "Gastronomía",
    nature: "Naturaleza",
    experience: "Experiencia",
    price: "Precio orientativo",
    visit: "Ir al proveedor",
    direct: "Reserva y paga directamente con el proveedor.", details: "Ver ficha del lugar",
  },
  en: {
    eyebrow: "Luxury & Authentic Finland",
    title: "Sauna, archipelago, local food and unique stays.",
    intro: "A curated directory for travellers who want to discover Finland and book each place directly with the provider.",
    stay: "Stay",
    sauna: "Sauna & wellness",
    food: "Food & drink",
    nature: "Nature",
    experience: "Experience",
    price: "Price example",
    visit: "Visit provider",
    direct: "Book and pay directly with the provider.", details: "View provider page",
  },
  de: { eyebrow: "Luxury & Authentic Finland", title: "Sauna, Schären, regionale Küche und besondere Übernachtungen.", intro: "Ein kuratiertes Verzeichnis für Reisende, die Finnland entdecken und jeden Ort direkt beim Anbieter buchen möchten.", stay: "Übernachten", sauna: "Sauna & Wellness", food: "Essen & Trinken", nature: "Natur", experience: "Erlebnis", price: "Preisbeispiel", visit: "Zum Anbieter", direct: "Direkt beim Anbieter buchen und bezahlen.", details: "Anbieterseite ansehen" },
} as const;

const categoryKeys = ["stay", "sauna", "food", "nature", "experience"] as const;

export function LuxuryDirectory({ locale }: { locale: Locale }) {
  const l = localized(labels, locale) ?? labels.en;
  const photoCreditLabel = locale === "fi" ? "Kuva:" : locale === "es" ? "Foto:" : locale === "de" ? "Foto:" : "Photo:";

  return (
    <section className="bg-brand-50 py-16 sm:py-24">
      <div className="container-narrow">
        <div className="mb-12 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-brand-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold-500" />
            {l.eyebrow}
          </div>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-brand-950 sm:text-6xl">{l.title}</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{l.intro}</p>
          <p className="mt-4 text-sm font-semibold text-brand-800">{l.direct}</p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categoryKeys.map((key) => (
            <span key={key} className="rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-800">
              {l[key]}
            </span>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {luxuryDirectory.map((entry) => (
            <article key={entry.id} className="group overflow-hidden rounded-[1.75rem] bg-white shadow-soft">
              {entry.image ? (
                <Link href={`/${locale}/providers/directory-${entry.id}`} aria-label={`${entry.nameByLocale?.[locale] || entry.nameByLocale?.en || entry.name} — ${l.details}`} className="relative block aspect-[16/10] overflow-hidden bg-brand-100">
                  <Image src={entry.image} alt={providerImageAlt(entry.nameByLocale?.[locale] || entry.nameByLocale?.en || entry.name, locale)} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </Link>
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center bg-brand-950 p-8 text-white">
                  <ExternalLink className="h-9 w-9 text-gold-300" />
                </div>
              )}

              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-brand-600">
                  <MapPin className="h-3.5 w-3.5" />
                  {entry.locationByLocale?.[locale] || entry.locationByLocale?.en || entry.location}
                </div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-[.14em] text-terracotta">{l[entry.category]}</div>
                <h3 className="mt-2 font-display text-2xl font-bold text-brand-950">{entry.nameByLocale?.[locale] || entry.nameByLocale?.en || entry.name}</h3>
                <p className="mt-3 leading-7 text-slate-600">{entry.description[locale] ?? entry.description.en}</p>

                {(entry.priceByLocale?.[locale] || entry.priceByLocale?.en || (locale === "fi" ? entry.price : undefined)) ? (
                  <div className="mt-4 flex gap-2 rounded-2xl bg-brand-50 p-3 text-sm text-brand-900">
                    <Tag className="mt-0.5 h-4 w-4 shrink-0" />
                    <span><strong>{l.price}:</strong> {entry.priceByLocale?.[locale] || entry.priceByLocale?.en || entry.price}</span>
                  </div>
                ) : null}

                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">{tag}</span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link href={`/${locale}/providers/directory-${entry.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-brand-950 underline underline-offset-4">{l.details}</Link>
                  <a href={entry.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-brand-800">
                    {entry.linkLabel?.[locale] || entry.linkLabel?.en || l.visit}<ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
                {entry.imageCredit ? <p className="mt-4 text-[11px] text-slate-500">{photoCreditLabel} {entry.imageCredit}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
