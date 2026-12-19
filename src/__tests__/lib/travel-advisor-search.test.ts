import test from "node:test";
import assert from "node:assert/strict";
import { searchAdvisorCatalog } from "../../lib/travel-advisor-search";

const catalog = {
  destinations: [
    { slug: "salo", name: { fi: "Salo & Mathildedal", en: "Salo & Mathildedal", es: "Salo y Mathildedal", de: "Salo & Mathildedal" }, description: { fi: "Ruukkikylä ja ravintolat", en: "Ironworks village and restaurants", es: "Pueblo industrial y restaurantes", de: "Hüttendorf und Restaurants" }, tags: ["saaristo"] },
  ],
  accommodations: [
    { slug: "mokki", name: { fi: "Rauhallinen mökki", en: "Quiet cottage", es: "Cabaña tranquila", de: "Ruhiges Ferienhaus" }, description: { fi: "Mökki saunalla järven rannalla", en: "Cottage with sauna by the lake", es: "Cabaña con sauna junto al lago", de: "Ferienhaus mit Sauna am See" }, location: "Teijo", features: ["sauna"] },
  ],
  experiences: [
    { slug: "perhe", name: { fi: "Perheaktiviteetit", en: "Family activities", es: "Planes en familia", de: "Aktivitäten für Familien" }, description: { fi: "Tekemistä lapsille", en: "Things to do for children", es: "Actividades para niños", de: "Aktivitäten für Kinder" }, region: "Salo", tags: ["family"] },
  ],
};

test("advisor catalogue search works without an AI key in Finnish", () => {
  const result = searchAdvisorCatalog(catalog, "rauhallinen mökki sauna", "fi");
  assert.equal(result.recommendations[0]?.slug, "mokki");
  assert.match(result.answer, /Löysin/);
});

test("advisor catalogue search understands Spanish and German", () => {
  assert.equal(searchAdvisorCatalog(catalog, "cabaña tranquila con sauna", "es").recommendations[0]?.slug, "mokki");
  assert.equal(searchAdvisorCatalog(catalog, "Ferienhaus mit Sauna", "de").recommendations[0]?.slug, "mokki");
  assert.equal(searchAdvisorCatalog(catalog, "restaurantes en Mathildedal", "es").recommendations[0]?.slug, "salo");
});

test("advisor catalogue search reports an empty result clearly", () => {
  const result = searchAdvisorCatalog(catalog, "avaruusraketti", "fi");
  assert.equal(result.recommendations.length, 0);
  assert.match(result.answer, /ei löytynyt/);
});
