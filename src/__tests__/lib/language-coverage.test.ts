import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { destinations, cabins, experiences, blogPosts } from "@/lib/data";
import { homepageDestinationFeatures } from "@/lib/homepage-destination-features";

const LOCALES = ["fi", "en", "es", "de"] as const;

function collectLocalized(value: unknown, trail: string, out: Array<[string, Record<string, unknown>]>) {
  if (!value || typeof value !== "object") return;
  const record = value as Record<string, unknown>;
  if ("fi" in record && "en" in record && "es" in record) out.push([trail, record]);
  for (const [key, child] of Object.entries(record)) collectLocalized(child, `${trail}.${key}`, out);
}

test("core content data has non-empty fi/en/es/de for every localized field", () => {
  const found: Array<[string, Record<string, unknown>]> = [];
  collectLocalized({ destinations, cabins, experiences, blogPosts, homepageDestinationFeatures }, "root", found);
  // 144 after removing 3 invented stays (Phase 1, 2026-12-30).
  assert.ok(found.length >= 140, `expected at least 140 localized fields, got ${found.length}`);
  const missing: string[] = [];
  for (const [trail, record] of found) {
    for (const locale of LOCALES) {
      const text = record[locale];
      if (typeof text !== "string" || text.trim().length === 0) missing.push(`${trail} [${locale}]`);
    }
  }
  assert.deepEqual(missing, []);
});

test("locale message files have identical, non-empty key sets", () => {
  const flatten = (value: unknown, prefix = "", out = new Map<string, unknown>()) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      for (const [key, child] of Object.entries(value)) flatten(child, prefix ? `${prefix}.${key}` : key, out);
    } else out.set(prefix, value);
    return out;
  };
  const byLocale = Object.fromEntries(
    LOCALES.map((locale) => [
      locale,
      flatten(JSON.parse(readFileSync(path.resolve(`src/i18n/locales/${locale}.json`), "utf8"))),
    ]),
  );
  const reference = Array.from(byLocale.en.keys()).sort();
  for (const locale of LOCALES) {
    assert.deepEqual(Array.from(byLocale[locale].keys()).sort(), reference, `${locale}.json key set`);
    for (const [key, value] of Array.from(byLocale[locale].entries())) {
      const texts = Array.isArray(value) ? value : [value];
      assert.ok(
        texts.length > 0 && texts.every((text) => typeof text === "string" && text.trim().length > 0),
        `${locale}.json ${key} empty`,
      );
    }
  }
});

test("key public pages carry German copy instead of leaking Finnish to de visitors", () => {
  const pages = [
    "src/app/[locale]/travel-guide/page.tsx",
    "src/app/[locale]/privacy/page.tsx",
    "src/app/[locale]/terms/page.tsx",
    "src/app/[locale]/photo-credits/page.tsx",
    "src/app/[locale]/account/page.tsx",
    "src/app/[locale]/account/login/page.tsx",
    "src/app/[locale]/account/register/page.tsx",
  ];
  for (const page of pages) {
    const source = readFileSync(path.resolve(page), "utf8");
    assert.match(source, /\bde:\s*\{/, `${page} must define German copy`);
    assert.match(source, /"de"/, `${page} must route the de locale`);
  }
  const travelGuide = readFileSync(path.resolve("src/app/[locale]/travel-guide/page.tsx"), "utf8");
  assert.match(travelGuide, /Viajar a Finlandia desde España/);
  const sitemap = readFileSync(path.resolve("src/app/sitemap.ts"), "utf8");
  assert.match(sitemap, /"travel-guide"/);
});

test("no public page maps the de locale to Finnish copy", () => {
  const root = path.resolve("src/app/[locale]");
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (full.endsWith(".tsx")) files.push(full);
    }
  };
  walk(root);
  const leakPattern = /=== "es" \? "es" : (?:raw)?[Ll]ocale === "en" \? "en" : "fi"/;
  const leaks = files.filter((file) => leakPattern.test(readFileSync(file, "utf8")));
  assert.deepEqual(leaks, []);
});
