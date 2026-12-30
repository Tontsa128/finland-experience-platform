import type { Metadata } from "next";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

// The page below is a client component, so its metadata lives in this
// segment layout; without it the page would inherit the homepage title
// and canonical from the locale layout.
const copy = {
  fi: { title: "Luo asiakastili | Finland Experience", description: "Tallenna yhteystietosi ja matkatoiveesi samaan paikkaan." },
  en: { title: "Create an account | Finland Experience", description: "Save your contact details and travel preferences in one place." },
  es: { title: "Crear cuenta | Finland Experience", description: "Guarda tus datos de contacto y tus preferencias de viaje en un solo lugar." },
  de: { title: "Konto erstellen | Finland Experience", description: "Speichern Sie Ihre Kontaktdaten und Reisewünsche an einem Ort." },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as Locale;
  const c = copy[locale as keyof typeof copy];
  return buildLocalizedMetadata({ locale, title: c.title, description: c.description, path: "account/register", noindex: true });
}

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
