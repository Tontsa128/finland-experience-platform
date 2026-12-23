import assert from "node:assert/strict";
import test from "node:test";
import { placeDetails } from "../../lib/place-details";
import { caravanPlaces, caravanSlug } from "../../lib/caravan";
import { varsinaissuomiEvents } from "../../lib/varsinaissuomi-events";

test("every place detail has all four locales and a source", () => {
  for (const place of placeDetails) {
    for (const locale of ["fi", "en", "es", "de"] as const) {
      assert.ok(place.title[locale].length > 2, place.slug);
      assert.ok(place.intro[locale].length > 40, place.slug);
      assert.ok(place.what[locale].length > 2, place.slug);
      assert.ok(place.tips[locale].length > 1, place.slug);
    }
    assert.match(place.sourceUrl, /^https:\/\//);
  }
  assert.equal(new Set(placeDetails.map((p) => p.slug)).size, placeDetails.length);
  assert.ok(placeDetails.some((p) => p.slug === "eastern-gulf-archipelago"));
  assert.ok(placeDetails.filter((p) => p.group === "cycling").length >= 4);
});

test("caravan slugs are unique and events have ids and source urls", () => {
  assert.equal(new Set(caravanPlaces.map((p) => caravanSlug(p.name))).size, caravanPlaces.length);
  assert.ok(varsinaissuomiEvents.every((e) => e.id && e.url.startsWith("https://")));
});
