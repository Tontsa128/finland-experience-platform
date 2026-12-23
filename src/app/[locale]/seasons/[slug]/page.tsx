import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { seasons, portalLocale } from "@/lib/portal-content";
import { PortalEntryPage, portalUi } from "@/components/portal/PortalEntryPage";
import { buildLocalizedMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return seasons.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = portalLocale(raw);
  const entry = seasons.find((item) => item.slug === slug);
  if (!entry) return {};
  return buildLocalizedMetadata({ locale, title: entry.title[locale] + " | Finland Experience", description: entry.intro[locale], path: "seasons/" + slug, image: entry.image.startsWith("http") ? entry.image : undefined });
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = portalLocale(raw);
  setRequestLocale(locale);
  const entry = seasons.find((item) => item.slug === slug);
  if (!entry) notFound();
  return <PortalEntryPage entry={entry} locale={locale} backHref={`/${locale}/seasons`} backLabel={portalUi[locale].allSeasons} />;
}
