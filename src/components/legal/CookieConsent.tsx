"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";

export function CookieConsent() {
  const locale = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(document.cookie.indexOf("cookie_consent=") === -1);
    const reopen = () => setVisible(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  function choose(value: "necessary" | "analytics") {
    document.cookie = `cookie_consent=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
    // Let consent-gated features (visitor counter) react without a reload.
    window.dispatchEvent(new CustomEvent("cookie-consent", { detail: value }));
    setVisible(false);
  }

  if (!visible) return null;

  const copy = {
    fi: {
      label: "Evästeasetukset",
      text: "Käytämme välttämätöntä asetusevästettä, jotta muistamme valintasi. Jos hyväksyt, käytämme lisäksi kävijälaskurin evästettä sivuston kävijämäärien mittaamiseen. Markkinointievästeitä emme käytä.",
      accept: "Hyväksy kävijämittaus",
      decline: "Vain välttämättömät",
    },
    es: {
      label: "Preferencias de cookies",
      text: "Usamos una cookie necesaria para recordar tu elección. Si aceptas, usaremos además una cookie de contador de visitantes para medir las visitas al sitio. No usamos cookies de marketing.",
      accept: "Aceptar medición de visitas",
      decline: "Solo necesarias",
    },
    de: {
      label: "Cookie-Einstellungen",
      text: "Wir verwenden ein notwendiges Einstellungs-Cookie, um Ihre Wahl zu speichern. Mit Ihrer Zustimmung verwenden wir zusätzlich ein Besucherzähler-Cookie zur Messung der Besucherzahlen. Marketing-Cookies verwenden wir nicht.",
      accept: "Besuchermessung akzeptieren",
      decline: "Nur notwendige",
    },
    en: {
      label: "Cookie settings",
      text: "We use one necessary preference cookie to remember your choice. If you accept, we also use a visitor-counter cookie to measure how many people visit the site. We do not use marketing cookies.",
      accept: "Accept visitor measurement",
      decline: "Necessary only",
    },
  } as const;
  const t = copy[locale as keyof typeof copy] || copy.en;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.label}
      className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
    >
      <h2 className="font-semibold text-slate-950">{t.label}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{t.text}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={() => choose("analytics")} className="min-h-11 rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
          {t.accept}
        </button>
        <button onClick={() => choose("necessary")} className="min-h-11 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900">
          {t.decline}
        </button>
      </div>
    </div>
  );
}
