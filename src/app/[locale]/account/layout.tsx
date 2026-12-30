import type { Metadata } from "next";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

// The page below is a client component, so its metadata lives in this
// segment layout; without it the page would inherit the homepage title
// and canonical from the locale layout.
const copy = {
  fi: { title: "Asiakastili | Finland Experience", description: "Hallitse asiakastilisi yhteystietoja ja kieliasetusta." },
  en: { title: "Account | Finland Experience", description: "Manage your account contact details and language preference." },
  es: { title: "Cuenta | Finland Experience", description: "Gestiona los datos de contacto y el idioma de tu cuenta." },
  de: { title: "Kundenkonto | Finland Experience", description: "Verwalten Sie Ihre Kontaktdaten und Spracheinstellung." },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as Locale;
  const c = copy[locale as keyof typeof copy];
  return buildLocalizedMetadata({ locale, title: c.title, description: c.description, path: "account", noindex: true });
}

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
