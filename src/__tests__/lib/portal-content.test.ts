import assert from "node:assert/strict";
import test from "node:test";
import { themes, seasons, routes, guides } from "@/lib/portal-content";
import { caravanPlaces } from "@/lib/caravan";

const locales = ["fi", "en", "es", "de"] as const;

test("portal entries are complete in all four languages", () => {
  for (const entry of [...themes, ...seasons, ...routes, ...guides]) {
    assert.ok(entry.slug, "slug");
    assert.ok(entry.image, entry.slug + " image");
    assert.ok(entry.searchQuery, entry.slug + " searchQuery");
    for (const locale of locales) {
      assert.ok(entry.title[locale]?.length > 2, entry.slug + " title " + locale);
      assert.ok(entry.intro[locale]?.length > 20, entry.slug + " intro " + locale);
      assert.equal(entry.highlights[locale].length, 3, entry.slug + " highlights " + locale);
      assert.ok(entry.imageAlt[locale], entry.slug + " alt " + locale);
    }
  }
});

test("themes, seasons, routes and guides cover the planned sections", () => {
  assert.deepEqual(themes.map((t) => t.slug), [
    "couples", "families", "countryside", "sauna-wellbeing", "adventure",
    "cycling", "fishing", "unique-stays", "local-food",
  ]);
  assert.deepEqual(seasons.map((s) => s.slug), ["spring", "summer", "autumn", "winter"]);
  assert.equal(routes.length, 3);
  for (const route of routes) {
    for (const locale of locales) assert.ok(route.stops[locale].length >= 3, route.slug + " stops " + locale);
  }
  assert.ok(guides.length >= 4);
});

test("caravan places are verified, typed and linked to operators", () => {
  assert.ok(caravanPlaces.length >= 15, "at least 15 caravan places");
  const municipalities = new Set(caravanPlaces.map((place) => place.municipality));
  assert.ok(municipalities.size >= 10, "at least 10 municipalities");
  for (const place of caravanPlaces) {
    assert.ok(["leirinta", "matkaparkki", "palvelupiste"].includes(place.type), place.name + " type");
    assert.ok(["kylla", "ei", "ei-tietoa"].includes(place.winter), place.name + " winter");
    assert.match(place.url, /^https:\/\//, place.name + " operator url");
    assert.ok(place.sourceNote.length > 10, place.name + " source note");
    assert.ok(!/@/.test(place.descriptionFi), place.name + " must not publish emails");
  }
  assert.ok(caravanPlaces.some((place) => place.winter === "kylla"), "winter pitches exist");
  assert.ok(caravanPlaces.some((place) => place.type === "palvelupiste"), "service points exist");
});

import { portalSubpages } from "@/lib/portal-subpages";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";

test("every homepage card subpage has tips and event matching", () => {
  for (const entry of [...themes, ...seasons, ...routes, ...guides]) {
    const extra = portalSubpages[entry.slug];
    assert.ok(extra, entry.slug + " subpage extra");
    for (const locale of locales) {
      assert.ok(extra.tips[locale].length >= 2, entry.slug + " tips " + locale);
      for (const tip of extra.tips[locale]) assert.ok(tip.length > 15, entry.slug + " tip text");
    }
  }
  for (const season of seasons) {
    const months = portalSubpages[season.slug].eventMonths ?? [];
    assert.equal(months.length, 3, season.slug + " months");
    const matched = varsinaissuomiEvents.filter((e) => months.includes(Number(e.start.slice(5, 7))));
    assert.ok(matched.length > 0, season.slug + " has events in its months");
  }
});

import { caravanDescription } from "@/lib/caravan-descriptions";
import { naantaliProviders } from "@/lib/naantali";

test("caravan descriptions exist in all four languages", () => {
  for (const place of caravanPlaces) {
    for (const locale of locales) {
      const text = caravanDescription(place, locale);
      assert.ok(text.length > 40, place.name + " description " + locale);
      if (locale !== "fi") assert.notEqual(text, place.descriptionFi, place.name + " translated " + locale);
    }
  }
});

test("naantali providers have detail-page data without published emails", () => {
  assert.ok(naantaliProviders.length >= 25, "naantali providers");
  for (const provider of naantaliProviders) {
    assert.ok(provider.id && provider.name && provider.url.startsWith("https://"), provider.id);
    for (const locale of ["fi", "en", "es"] as const) assert.ok(provider.description[locale]?.length > 10, provider.id + " " + locale);
    assert.ok(!/@/.test(JSON.stringify(provider.description)), provider.id + " no email");
  }
});

import { practicalBasics, practicalGlossary } from "@/lib/portal-content";
import { cabins } from "@/lib/data";

test("routes are labelled curated or indicative in all languages", () => {
  for (const route of routes) {
    assert.ok(["curated", "indicative"].includes(route.curation.kind), route.slug);
    for (const locale of locales) {
      assert.ok(route.curation.label[locale]?.length > 3, route.slug + " label " + locale);
      assert.ok(route.curation.note[locale]?.length > 40, route.slug + " note " + locale);
    }
  }
  assert.ok(routes.some((r) => r.curation.kind === "curated"));
  assert.ok(routes.some((r) => r.curation.kind === "indicative"));
});

test("theme card intros stay within two sentences", () => {
  for (const theme of themes) {
    for (const locale of locales) {
      const sentences = theme.intro[locale].split(/[.!?]+/).filter((s) => s.trim().length > 0);
      assert.ok(sentences.length <= 2, theme.slug + " " + locale + " sentences");
      assert.ok(theme.intro[locale].length <= 160, theme.slug + " " + locale + " length");
    }
  }
});

test("practical guide glossary and basics cover all languages without invented schedules", () => {
  assert.ok(practicalGlossary.length >= 3);
  for (const item of practicalGlossary) {
    for (const locale of locales) {
      assert.ok(item.term[locale]?.length > 2, item.term.fi + " term " + locale);
      assert.ok(item.explanation[locale]?.length > 60, item.term.fi + " explanation " + locale);
    }
  }
  for (const locale of locales) {
    assert.equal(practicalBasics[locale].length, 5, locale + " basics");
    const joined = practicalBasics[locale].join(" ");
    assert.ok(joined.includes("HEL") && joined.includes("TKU") && joined.includes("EUR"), locale + " facts");
    assert.ok(!/\d{1,2}[:.]\d{2}/.test(joined), locale + " no invented times");
  }
});

test("cabin locations are localized, no English place names in Finnish", () => {
  for (const cabin of cabins) {
    for (const locale of locales) {
      assert.ok(cabin.locationByLocale?.[locale], cabin.slug + " location " + locale);
    }
    assert.ok(!/National Park|Kimitoön|near Salo|harbour|archipelago/i.test(cabin.locationByLocale?.fi ?? ""), cabin.slug + " fi location");
  }
});
