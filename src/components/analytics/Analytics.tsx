"use client";
import { useEffect } from "react";
import Script from "next/script";
import { useLocale } from "next-intl";

/** Privacy-friendly measurement (audit K6):
 *  - Plausible when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set (no cookies).
 *  - Anonymous outbound-click beacons to our own API for provider referrals. */
export function Analytics() {
  const locale = useLocale();
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      let url: URL;
      try { url = new URL(anchor.href); } catch { return; }
      if (url.hostname === window.location.hostname) return;
      const payload = JSON.stringify({ target: url.toString(), sourcePath: window.location.pathname, locale });
      if (navigator.sendBeacon) {
        navigator.sendBeacon("/api/analytics/outbound", new Blob([payload], { type: "application/json" }));
      } else {
        fetch("/api/analytics/outbound", { method: "POST", body: payload, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
      }
      const plausible = (window as unknown as { plausible?: (name: string, opts?: object) => void }).plausible;
      plausible?.("Outbound Link: Click", { props: { url: url.hostname + url.pathname } });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [locale]);

  if (!domain) return null;
  return <Script defer data-domain={domain} src="https://plausible.io/js/script.outbound-links.js" strategy="afterInteractive" />;
}
