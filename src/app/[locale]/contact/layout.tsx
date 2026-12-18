import type { Metadata } from "next";
import type { Locale } from "@/types";
import { buildLocalizedMetadata } from "@/lib/seo";

// The contact page itself is a client component, so its metadata lives here
// instead of inheriting the homepage title/description from the locale layout.
const copy = {
  fi: {
    title: "Ota yhteyttä",
    description: "Kerro, millaista matkaa suunnittelet. Autamme sinua löytämään sopivia kohteita ja paikallisia palveluja.",
  },
  es: {
    title: "Contáctanos",
    description: "Cuéntanos qué tipo de viaje tienes en mente. Te ayudaremos a descubrir destinos y servicios locales que encajen con tus intereses.",
  },
  en: {
    title: "Contact Us",
    description: "Tell us what kind of trip you have in mind. We can help you discover suitable destinations and local services.",
  },
  de: {
    title: "Kontakt",
    description: "Erzählen Sie uns, welche Reise Sie planen. Wir helfen Ihnen, passende Reiseziele und lokale Angebote zu entdecken.",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "es" ? "es" : rawLocale === "en" ? "en" : rawLocale === "de" ? "de" : "fi";
  const t = copy[locale];
  return buildLocalizedMetadata({ locale, title: t.title, description: t.description, path: "contact" });
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
