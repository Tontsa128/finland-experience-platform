import type { Metadata } from "next";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

// The page below is a client component, so its metadata lives in this
// segment layout; without it the page would inherit the homepage title
// and canonical from the locale layout.
const copy = {
  fi: { title: "Kirjaudu sisään | Finland Experience", description: "Kirjaudu asiakastilillesi hallitaksesi tietojasi ja matkatoiveitasi." },
  en: { title: "Log in | Finland Experience", description: "Log in to manage your account details and travel preferences." },
  es: { title: "Iniciar sesión | Finland Experience", description: "Accede a tu cuenta para gestionar tus datos y tus preferencias de viaje." },
  de: { title: "Anmelden | Finland Experience", description: "Melden Sie sich an, um Ihre Kontodaten und Reisewünsche zu verwalten." },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as Locale;
  const c = copy[locale as keyof typeof copy];
  return buildLocalizedMetadata({ locale, title: c.title, description: c.description, path: "account/login", noindex: true });
}

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
