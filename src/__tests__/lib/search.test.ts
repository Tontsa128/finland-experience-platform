import test from "node:test";
import assert from "node:assert/strict";
import { matchesSearchQuery, matchesServiceFilter, matchesServiceFilters, normalizeSearchText } from "../../lib/search";

test("normalizes Finnish and Spanish diacritics consistently", () => {
  assert.equal(normalizeSearchText("Kemiönsaari, Rymättylä & navegación"), "kemionsaari rymattyla navegacion");
});
test("finds sauna across Finnish inflections and English aliases", () => {
  assert.equal(matchesSearchQuery("saunat", ["Savusauna Mathildedal"]), true);
  assert.equal(matchesSearchQuery("smoke sauna", ["Aito savusauna saaristossa"]), true);
  assert.equal(matchesSearchQuery("sauna Mathildedal", ["Mathildedal", "oma sauna ja terassi"]), true);
});
test("requires every meaningful search word to match", () => {
  assert.equal(matchesSearchQuery("sauna Mathildedal", ["Sauna Naantalissa"]), false);
});
test("ignores connector words in natural-language searches", () => {
  assert.equal(matchesSearchQuery("sauna in Naantali", ["Naantali", "seaside hotel with sauna world"]), true);
  assert.equal(matchesSearchQuery("sauna near Salo", ["Salo", "public sauna sessions"]), true);
});

test("service filters match amenities even when the main category is accommodation", () => {
  assert.equal(matchesServiceFilter("sauna", "stay", ["Villa", "oma sauna", "merinäköala"]), true);
  assert.equal(matchesServiceFilter("sauna", "stay", ["Villa", "terassi", "merinäköala"]), false);
});
test("keeps boating, archipelago and shopping categories distinct", () => {
  assert.equal(matchesServiceFilter("cruise", "archipelago", ["island accommodation"]), false);
  assert.equal(matchesServiceFilter("archipelago", "saaristo", []), true);
  assert.equal(matchesServiceFilter("shopping", "ostokset", []), true);
  assert.equal(matchesServiceFilter("food", "shopping", ["gift shop"]), false);
  assert.equal(matchesServiceFilter("cruise", "marina", ["boat berths"]), true);
  assert.equal(matchesServiceFilter("cruise", "sauna", ["lake pier and beach sauna"]), false);
});

test("service filters support multilingual categories and AND combinations", () => {
  assert.equal(matchesServiceFilter("food", "restaurant", ["local dining"]), true);
  assert.equal(matchesServiceFilter("sauna", "sauna", ["savusauna"]), true);
  assert.equal(matchesServiceFilter("sauna", "wellbeing", ["massage", "wellness trail"]), false);
  assert.equal(matchesServiceFilter("sauna", "wellbeing", ["traditional sauna and massage"]), true);
  assert.equal(matchesServiceFilter("wellbeing", "hyvinvointi", ["massage"]), true);
  assert.equal(matchesServiceFilters(["sauna", "cruise"], "experience", ["savusauna", "boat trip"]), true);
  assert.equal(matchesServiceFilters(["sauna", "food"], "experience", ["savusauna", "boat trip"]), false);
});

test("natural-language queries in fi/en/es/de match by intent", () => {
  assert.equal(matchesSearchQuery("missä voin yöpyä koiran kanssa", ["Majoitus", "koirat tervetulleita"]), true);
  assert.equal(matchesSearchQuery("where can I stay with kids", ["Perhemajoitus lapsille"]), true);
  assert.equal(matchesSearchQuery("busco alojamiento con perro", ["Majoitus, koira sallittu"]), true);
  assert.equal(matchesSearchQuery("wo kann ich im Winter Nordlichter sehen", ["Talvi ja revontulet"]), true);
  assert.equal(matchesSearchQuery("ilmainen uimaranta lapsille", ["Uimaranta, ilmainen sisäänpääsy, lastenallas"]), true);
  assert.equal(matchesSearchQuery("esteetön majoitus aamiaisella", ["Esteetön majoitus, aamiainen sisältyy"]), true);
});
