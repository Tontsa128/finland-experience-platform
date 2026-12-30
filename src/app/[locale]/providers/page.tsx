import type { Metadata } from "next";
import Link from "next/link";
import { saloProviders } from "@/lib/salo";
import { kimitoonProviders } from "@/lib/kimitoon-providers";
import { naantaliProviders } from "@/lib/naantali";
import { luxuryDirectory } from "@/lib/luxury-directory";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

const copy = {
  fi: {
    title: "Palveluntarjoajat | Finland Experience",
    description: "Kaikki Finland Experiencen paikalliset palveluntarjoajat Salossa, Kemiönsaarella, Naantalissa ja Etelä-Suomessa.",
    heading: "Palveluntarjoajat",
    intro: "Selaa paikallisia majoituksia, ravintoloita, saunoja ja elämyksiä. Jokaisella tarjoajalla on oma sivunsa; varaus tehdään suoraan tarjoajalta.",
    groups: { salo: "Salo ja ympäristö", kimitoon: "Kemiönsaari", naantali: "Naantali", directory: "Etelä-Suomen poiminnat" },
  },
  en: {
    title: "Local providers | Finland Experience",
    description: "All Finland Experience local providers in Salo, Kimitoön, Naantali and Southern Finland.",
    heading: "Local providers",
    intro: "Browse local stays, restaurants, saunas and experiences. Every provider has its own page; booking is made directly with the provider.",
    groups: { salo: "Salo and surroundings", kimitoon: "Kimitoön", naantali: "Naantali", directory: "Southern Finland picks" },
  },
  es: {
    title: "Proveedores locales | Finland Experience",
    description: "Todos los proveedores locales de Finland Experience en Salo, Kimitoön, Naantali y el sur de Finlandia.",
    heading: "Proveedores locales",
    intro: "Explora alojamientos, restaurantes, saunas y experiencias locales. Cada proveedor tiene su propia página; la reserva se hace directamente con él.",
    groups: { salo: "Salo y alrededores", kimitoon: "Kimitoön", naantali: "Naantali", directory: "Selección del sur de Finlandia" },
  },
  de: {
    title: "Lokale Anbieter | Finland Experience",
    description: "Alle lokalen Anbieter von Finland Experience in Salo, Kimitoön, Naantali und Südfinnland.",
    heading: "Lokale Anbieter",
    intro: "Stöbern Sie in lokalen Unterkünften, Restaurants, Saunen und Erlebnissen. Jeder Anbieter hat eine eigene Seite; gebucht wird direkt beim Anbieter.",
    groups: { salo: "Salo und Umgebung", kimitoon: "Kimitoön", naantali: "Naantali", directory: "Auswahl aus Südfinnland" },
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as Locale;
  const c = copy[locale as keyof typeof copy];
  return buildLocalizedMetadata({ locale, title: c.title, description: c.description, path: "providers" });
}

export default async function ProvidersIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as Locale;
  const c = copy[locale as keyof typeof copy];

  const groups: Array<{ heading: string; items: Array<{ slug: string; name: string }> }> = [
    {
      heading: c.groups.salo,
      items: saloProviders.map((p) => ({ slug: `salo-${p.id}`, name: p.nameByLocale?.[locale] || p.nameByLocale?.en || p.name })),
    },
    {
      heading: c.groups.kimitoon,
      items: kimitoonProviders.map((p) => ({ slug: `kimitoon-${p.id}`, name: p.name[locale] ?? p.name.en })),
    },
    {
      heading: c.groups.naantali,
      items: naantaliProviders.map((p) => ({ slug: `naantali-${p.id}`, name: p.name })),
    },
    {
      heading: c.groups.directory,
      items: luxuryDirectory.map((p) => ({ slug: `directory-${p.id}`, name: p.nameByLocale?.[locale] || p.nameByLocale?.en || p.name })),
    },
  ];

  return (
    <div className="container-narrow py-10 sm:py-14">
      <h1 className="font-display text-3xl font-bold text-brand-950 sm:text-4xl">{c.heading}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{c.intro}</p>
      {groups.map((group) => (
        <section key={group.heading} className="mt-10">
          <h2 className="font-display text-2xl font-bold text-brand-950">
            {group.heading} <span className="text-base font-semibold text-slate-500">({group.items.length})</span>
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/${locale}/providers/${item.slug}`}
                  className="block rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-brand-950 shadow-soft transition hover:-translate-y-0.5 hover:border-brand-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
