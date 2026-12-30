"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { Menu, UserRound, X, Heart } from "lucide-react";
import { useEffect, useState } from "react";

type NavigationItem = { id: string; label: string; href: string; sortOrder: number };

const languageOptions = [
  { locale: "es", label: "ES", full: "Español", flag: "🇪🇸" },
  { locale: "fi", label: "FI", full: "Suomi", flag: "🇫🇮" },
  { locale: "en", label: "EN", full: "English", flag: "🇬🇧" },
  { locale: "de", label: "DE", full: "Deutsch", flag: "🇩🇪" },
] as const;

export function Header({ navigation = [] }: { navigation?: NavigationItem[] }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const fallbackItems = [
    ["home", ""], ["destinations", "destinations"], ["experiences", "experiences"],
    ["events", "events"], ["coastalFinland", "coastal-finland"], ["accommodations", "accommodations"],
    ["plan", "plan"], ["sauna", "sauna"], ["themes", "themes"], ["routes", "routes"], ["caravan", "caravan"],
    ["seasons", "seasons"], ["guides", "guides"], ["forBusinesses", "for-businesses"], ["blog", "blog"], ["contact", "contact"],
  ] as const;
  // Kemiönsaari stays reachable through destination content, not the main menu.
  const baseItems = (navigation.length ? navigation.map((item) => [item.id, item.href] as const) : fallbackItems)
    .filter(([key, target]) => key !== "kemionsaari" && key !== "kimitoon" && !/(^|\/)kimitoon(\/|$)/.test(target));
  const withMap = baseItems.some(([key]) => key === "map") ? baseItems : [...baseItems.slice(0, 2), ["map", "map"] as const, ...baseItems.slice(2)];
  const portalItems = [["themes", "themes"], ["routes", "routes"], ["caravan", "caravan"], ["seasons", "seasons"], ["guides", "guides"], ["forBusinesses", "for-businesses"]] as const;
  const withPortal = [...withMap, ...portalItems.filter(([key]) => !withMap.some(([existing]) => existing === key))];
  const items = withPortal.some(([key]) => key === "home") ? withPortal : [["home", ""] as const, ...withPortal];
  // Main navigation is condensed to six items (home is the logo).
  // Everything else (themes, sauna, caravan, seasons, guides, blog,
  // contact, for businesses, …) stays reachable from the footer.
  // "Plan" and "My account" are action buttons, not nav items.
  const desktopOrder = ["home", "destinations", "accommodations", "experiences", "routes", "about"];
  // These six must reach the main menu even if the CMS navigation
  // does not list them.
  const ensuredItems = [["home", ""], ["destinations", "destinations"], ["accommodations", "accommodations"], ["experiences", "experiences"], ["routes", "routes"], ["about", "about"]] as const;
  const desktopSource = [...items, ...ensuredItems.filter(([key]) => !items.some(([id]) => id === key))];
  const desktopItems = desktopOrder.flatMap((key) => {
    const item = desktopSource.find(([id]) => id === key);
    return item ? [item] : [];
  });
  const labels = new Map(navigation.map((item) => [item.id, item.label]));
  const ui = locale === "fi"
    ? { account: "Oma tili", login: "Kirjaudu", close: "Sulje valikko", open: "Avaa valikko", plan: "Suunnittele matkasi", languages: "Valitse kieli" }
    : locale === "es"
      ? { account: "Mi cuenta", login: "Iniciar sesión", close: "Cerrar menú", open: "Abrir menú", plan: "Diseña tu viaje", languages: "Seleccionar idioma" }
      : locale === "de"
        ? { account: "Mein Konto", login: "Anmelden", close: "Menü schließen", open: "Menü öffnen", plan: "Reise planen", languages: "Sprache wählen" }
        : { account: "My account", login: "Log in", close: "Close menu", open: "Open menu", plan: "Plan your trip", languages: "Choose language" };

  const href = (value: string) => {
    if (/^https?:\/\//i.test(value)) return value;
    const normalized = value.replace(/^\/(fi|es|en|de)(?=\/|$)/, "").replace(/^\//, "");
    return `/${locale}${normalized ? `/${normalized}` : ""}`;
  };
  const languageHref = (targetLocale: string) => {
    const withoutLocale = path.replace(/^\/(fi|es|en|de)(?=\/|$)/, "");
    return `/${targetLocale}${withoutLocale || ""}`;
  };
  const labelFor = (key: string) => {
    if (key === "map") return locale === "fi" ? "Kartta" : locale === "es" ? "Mapa" : locale === "de" ? "Karte" : "Map";
    if (key === "about") return locale === "fi" ? "Tietoa" : locale === "es" ? "Información" : locale === "de" ? "Über uns" : "About";
    if (key === "accommodations" && locale === "fi") return "Majoitus";
    const portalLabels: Record<string, Record<string, string>> = {
      themes: { fi: "Teemat", es: "Temas", en: "Themes", de: "Themen" },
      routes: { fi: "Reitit", es: "Rutas", en: "Routes", de: "Routen" },
      caravan: { fi: "Caravaani", es: "Caravana", en: "Caravan", de: "Wohnmobil" },
      seasons: { fi: "Vuodenajat", es: "Estaciones", en: "Seasons", de: "Jahreszeiten" },
      guides: { fi: "Oppaat", es: "Guías", en: "Guides", de: "Führer" },
      forBusinesses: { fi: "Yrityksille", es: "Para empresas", en: "For businesses", de: "Für Unternehmen" },
    };
    if (portalLabels[key]) return portalLabels[key][locale] || portalLabels[key].en;
    const translatedKeys = new Set(["home", "destinations", "accommodations", "experiences", "sauna", "plan", "coastalFinland", "blog", "contact", "events"]);
    return translatedKeys.has(key) ? t(key) : labels.get(key) || key;
  };

  return (
    <header className="sticky top-0 z-50 w-full max-w-full border-b border-[#e9eee9] bg-white/95 backdrop-blur-xl">
      <div className="container-narrow flex min-h-[64px] w-full min-w-0 items-center justify-between gap-2 sm:min-h-[68px] sm:gap-3">
        <Link href={href("")} aria-label="Finland Experience – home" className="flex min-w-0 shrink items-center gap-2 text-brand-950 sm:gap-2.5">
          <span aria-hidden="true" className="relative block h-7 w-10 shrink-0 overflow-hidden rounded-[4px] border border-slate-200 bg-white shadow-sm sm:h-8 sm:w-12">
            <span className="absolute inset-y-0 left-[30%] w-[18%] bg-navy" />
            <span className="absolute inset-x-0 top-[40%] h-[20%] bg-navy" />
          </span>
          <span className="flex min-w-0 flex-col whitespace-nowrap font-display text-[10px] font-extrabold leading-[1.05] tracking-[.08em] sm:text-sm sm:tracking-[.12em]">
            <span>FINLAND</span><span>EXPERIENCE</span>
          </span>
        </Link>

        <nav aria-label={locale === "fi" ? "Päänavigaatio" : locale === "es" ? "Navegación principal" : locale === "de" ? "Hauptnavigation" : "Main navigation"} className="hidden min-w-0 flex-1 items-center justify-center gap-3 2xl:gap-5 xl:flex">
          {desktopItems.map(([key, target]) => (
            <Link key={key} href={href(target)} aria-current={path === href(target) ? "page" : undefined} className={`whitespace-nowrap border-b-2 px-0.5 py-2 text-[13px] font-semibold transition ${path === href(target) ? "border-brand-800 text-brand-950" : "border-transparent text-slate-700 hover:border-brand-300 hover:text-brand-900"}`}>
              {labelFor(key)}
            </Link>
          ))}
        </nav>

        <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-3">
          <nav aria-label={ui.languages} translate="no" className="notranslate flex shrink-0 items-center gap-0.5 rounded-full border border-slate-200 bg-slate-50 p-0.5 sm:gap-1 sm:p-1">
            {languageOptions.map(({ locale: targetLocale, label, full, flag }) => {
              const active = targetLocale === locale;
              return (
                <Link
                  key={targetLocale}
                  href={languageHref(targetLocale)}
                  onClick={(event) => {
                    // Preserve search filters etc. when switching language.
                    const search = window.location.search;
                    if (search) { event.preventDefault(); router.push(languageHref(targetLocale) + search); }
                  }}
                  aria-current={active ? "page" : undefined}
                  aria-label={`${full} (${label})`}
                  title={full}
                  lang={targetLocale}
                  translate="no"
                  className={`notranslate inline-flex min-h-10 min-w-8 items-center justify-center gap-1 rounded-full px-1.5 text-[11px] font-extrabold tracking-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 sm:min-w-10 sm:px-2 ${active ? "bg-brand-950 text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-brand-950"}`}
                >
                  <span aria-hidden="true" className="hidden min-[420px]:inline">{flag}</span>
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
          <Link href={`/${locale}/plan`} aria-label={ui.plan} title={ui.plan} className="hidden min-h-10 items-center justify-center gap-1.5 rounded-full border border-brand-950/25 bg-sun px-3.5 text-xs font-bold text-ink transition hover:brightness-105 sm:inline-flex"><Heart className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" /><span className="xl:hidden 2xl:inline">{ui.plan}</span></Link>
          <Link href={`/${locale}/account/login`} className="hidden min-h-10 items-center gap-2 rounded-full bg-brand-950 px-4 text-xs font-bold text-white transition hover:bg-brand-800 sm:inline-flex"><UserRound className="h-4 w-4" />{ui.account}</Link>
          <button type="button" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-950 shadow-sm sm:h-10 sm:w-10 xl:hidden" onClick={() => setOpen((value) => !value)} aria-label={open ? ui.close : ui.open} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && <nav id="mobile-menu" aria-label={locale === "fi" ? "Mobiilivalikko" : locale === "es" ? "Menú móvil" : locale === "de" ? "Mobiles Menü" : "Mobile menu"} className="border-t border-slate-100 bg-white px-4 py-3 shadow-lg xl:hidden"><div className="container-narrow grid gap-1 sm:grid-cols-2">
        {desktopItems.map(([key, target]) => <Link key={key} href={href(target)} onClick={() => setOpen(false)} aria-current={path === href(target) ? "page" : undefined} className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-950">{labelFor(key)}</Link>)}
        <Link href={`/${locale}/plan`} onClick={() => setOpen(false)} className="inline-flex items-center gap-2 rounded-xl bg-sun px-3 py-3 text-sm font-bold text-ink"><Heart className="h-4 w-4 shrink-0" aria-hidden="true" />{ui.plan}</Link>
        <Link href={`/${locale}/account/login`} onClick={() => setOpen(false)} className="inline-flex items-center gap-2 rounded-xl bg-brand-950 px-3 py-3 text-sm font-bold text-white"><UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />{ui.account} · {ui.login}</Link>
      </div></nav>}
    </header>
  );
}
