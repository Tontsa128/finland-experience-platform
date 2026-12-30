import test from "node:test";
import assert from "node:assert/strict";
import {
  canonicalAudience,
  canonicalSeason,
  classifySearchItem,
  matchesAudienceSeason,
  matchesCategoryFilter,
  paginateSearchResults,
  parseSearchPage,
  searchDedupeKey,
} from "../../lib/search-classification";
import { kimitoonProviders } from "../../lib/kimitoon-providers";
import { saloProviders } from "../../lib/salo";
import { luxuryDirectory } from "../../lib/luxury-directory";
import { experiences } from "../../lib/data";
import { areaCopy, areaProviderIds, type SaloArea } from "../../lib/salo-areas";

const food = (input: Parameters<typeof classifySearchItem>[0]) =>
  matchesCategoryFilter(classifySearchItem(input), "food");

test("food filter requires an explicit restaurant/cafe/brewery/bakery/farm-shop service", () => {
  assert.equal(food({ kind: "provider", categories: ["ruoka"], name: "Ravintola Amos Krog", tags: ["ravintola"] }), true);
  assert.equal(food({ kind: "provider", categories: ["food"], name: "Café Vinssi" }), true);
  assert.equal(food({ kind: "provider", categories: ["food"], name: "Mathildedalin Kyläpanimo" }), true);
  assert.equal(food({ kind: "provider", categories: ["ruoka", "ostokset"], name: "Konditori Mazarin", tags: ["konditoria", "leipomo", "kahvila"] }), true);
  assert.equal(food({ kind: "provider", categories: ["ostokset", "ruoka"], name: "Glassgaraget – tilapuoti ja kahvila", tags: ["tilapuoti", "kahvila"] }), true);
});

test("food filter excludes golf, grocery shops, harbours and hotels without a stated restaurant", () => {
  // Multi-category listings: a bare food category is not enough.
  assert.equal(food({ kind: "provider", categories: ["aktiviteetit", "majoitus", "ruoka"], name: "Bjärkas Golf", tags: ["golf", "ryhmäruokailu"], description: ["Golfkenttä, majoitus ja ruokailujen järjestäminen ryhmille."] }), false);
  assert.equal(food({ kind: "provider", categories: ["ostokset", "ruoka"], name: "K-Market Kompis", tags: ["ruokakauppa", "päivittäistavarat"], description: ["Paikallinen ruokakauppa."] }), false);
  assert.equal(food({ kind: "provider", categories: ["ostokset", "ruoka"], name: "K-Supermarket Kompass", tags: ["ruokakauppa", "palvelutiski"] }), false);
  assert.equal(food({ kind: "provider", categories: ["saaristo", "ruoka", "aktiviteetit"], name: "Kalkholmen Marina", tags: ["vierasvenesatama", "sauna"], description: ["Vierasvenesatama, jossa voi ruokailla ja saunoa."] }), false);
  assert.equal(food({ kind: "provider", categories: ["majoitus", "ruoka"], name: "Hotel Galaxy", tags: ["hotelli", "keittiö"], description: ["Pieni hotelli, 10 huonetta."] }), false);
  assert.equal(food({ kind: "provider", categories: ["majoitus", "ruoka", "hyvinvointi"], name: "Ekniemen lomakylä", tags: ["lomakylä", "majoitus"], description: ["Lomakylä meren äärellä."] }), false);
  // Catering-only and incidental description mentions do not count.
  assert.equal(food({ kind: "provider", categories: ["ruoka"], name: "Catering Thomas Åhlberg", tags: ["catering", "ruokatuotanto"], description: ["Catering- ja ruokatuotantopalvelu."] }), false);
  assert.equal(food({ kind: "experience", categories: ["culture"], name: "Rosalan Viikinkikeskus -päivä", description: ["Viikinkikylä, näyttelyt, kahvila ja museokauppa."] }), false);
  assert.equal(food({ kind: "provider", categories: ["stay"], name: "Matri House", description: ["Kävelyetäisyydellä kylän ravintoloista ja kahviloista."] }), false);
  assert.equal(food({ kind: "experience", categories: ["cruise"], name: "Chill & Grill – veneretki saareen", tags: ["boat", "archipelago"] }), false);
  assert.equal(food({ kind: "provider", categories: ["ruoka"], name: "Laituri Grilli", tags: ["lounas"], description: ["Sataman vieressä sijaitseva ravintola."] }), true);
});

test("hotel or shop with a stated own restaurant/café does show in food search", () => {
  assert.equal(food({ kind: "provider", categories: ["majoitus", "ruoka", "hyvinvointi"], name: "Strandhotellet", tags: ["hotelli", "ravintola"], description: ["Alakerran ravintola tarjoilee bistromenua."] }), true);
  assert.equal(food({ kind: "provider", categories: ["majoitus", "ruoka"], name: "Storfinnhova Gård", tags: ["huvilat", "catering"], description: ["Palveluihin kuuluvat ravintola ja catering."] }), true);
  assert.equal(food({ kind: "provider", categories: ["ostokset", "ruoka", "saaristo"], name: "Holmströms Lanthandel", tags: ["saaristokauppa", "kahvila", "lounas"], description: ["Saaristokauppa, Café Vikinnessä lounasta."] }), true);
  // Lunch/à-la-carte service counts as a restaurant.
  assert.equal(food({ kind: "provider", categories: ["ruoka", "tapahtumapaikat"], name: "Ren-Lyx & Saaristorapu", tags: ["catering"], description: ["Tarjoaa aamiaista, lounaspöytää ja à la carte -ruokaa."] }), true);
});

test("primary type/category is single and multi-category providers match both types", () => {
  const hotel = classifySearchItem({ kind: "provider", categories: ["majoitus", "ruoka"], name: "Hotelli & Ravintola Merikruunu", tags: ["hotelli", "ravintola"] });
  assert.equal(hotel.primaryType, "accommodation");
  assert.equal(hotel.primaryCategory, "stay");
  assert.deepEqual(hotel.typeMatches, ["accommodation", "experience"]);
  assert.ok(hotel.serviceTags.includes("restaurant"));
  const stayOnly = classifySearchItem({ kind: "provider", categories: ["stay"], name: "Hotel Amandis" });
  assert.deepEqual(stayOnly.typeMatches, ["accommodation"]);
});

test("category filters are strict: description text alone never matches", () => {
  const culture = classifySearchItem({ kind: "experience", categories: ["culture"], name: "Museopäivä", description: ["Päivän aikana sauna, ravintola ja veneily."] });
  assert.equal(matchesCategoryFilter(culture, "sauna"), false);
  assert.equal(matchesCategoryFilter(culture, "cruise"), false);
  assert.equal(matchesCategoryFilter(culture, "culture"), true);
  const cabin = classifySearchItem({ kind: "accommodation", categories: ["villa"], name: "Villa", tags: ["private sauna"] });
  assert.equal(matchesCategoryFilter(cabin, "sauna"), true);
});

test("who/when use language-independent codes with Finnish URL aliases, AND logic", () => {
  assert.equal(canonicalAudience("kahdelle"), "couples");
  assert.equal(canonicalAudience("perhe"), "family");
  assert.equal(canonicalAudience("ryhmä"), "group");
  assert.equal(canonicalAudience("caravaani"), "caravan");
  assert.equal(canonicalAudience("couples"), "couples");
  assert.equal(canonicalSeason("kevät"), "spring");
  assert.equal(canonicalSeason("kesä"), "summer");
  assert.equal(canonicalSeason("syksy"), "autumn");
  assert.equal(canonicalSeason("talvi"), "winter");
  assert.equal(canonicalSeason("winter"), "winter");

  const cms = classifySearchItem({
    kind: "experience", categories: ["sauna"], name: "Savusauna",
    audienceTags: ["couples", "families"], seasonTags: ["winter"], tags: ["sauna"],
  });
  assert.equal(matchesAudienceSeason(cms, "couples", "winter"), true);
  assert.equal(matchesAudienceSeason(cms, "family", "winter"), true);
  assert.equal(matchesAudienceSeason(cms, "group", "winter"), false);
  assert.equal(matchesAudienceSeason(cms, "couples", "summer"), false);
  // No invented audience/season, and unknown codes match nothing.
  const plain = classifySearchItem({ kind: "provider", categories: ["food"], name: "Café Vinssi" });
  assert.equal(matchesAudienceSeason(plain, "family", ""), false);
  assert.equal(matchesAudienceSeason(plain, null, ""), false);
  assert.equal(matchesAudienceSeason(plain, "", ""), true);
  // Event season comes from its real date.
  const event = classifySearchItem({ kind: "event", categories: ["culture"], name: "Konsertti", startDate: "2027-01-15" });
  assert.deepEqual(event.seasons, ["winter"]);
});

test("dedupe key is name + place, not name alone", () => {
  assert.notEqual(searchDedupeKey("Café Vinssi", "Förby"), searchDedupeKey("Café Vinssi", "Naantali"));
  assert.equal(searchDedupeKey("Mathildedalin Kyläpanimo", "Mathildedal · Salo"), searchDedupeKey("Mathildedalin Kyläpanimo", "Mathildedal, Salo"));
});

test("pagination shows 24 cards per page and the count matches visible cards", () => {
  const items = Array.from({ length: 50 }, (_, index) => index);
  const first = paginateSearchResults(items, 1);
  assert.equal(first.total, 50);
  assert.equal(first.showing, 24);
  assert.equal(first.pageCount, 3);
  assert.equal(paginateSearchResults(items, 2).visible[0], 24);
  assert.equal(paginateSearchResults(items, 3).showing, 2);
  const clamped = paginateSearchResults(items, 99);
  assert.equal(clamped.currentPage, 3);
  assert.equal(clamped.showing, 2);
  assert.equal(parseSearchPage(undefined), 1);
  assert.equal(parseSearchPage("abc"), 1);
  assert.equal(parseSearchPage("2"), 2);
  assert.equal(paginateSearchResults([], 1).total, 0);
});

test("real local data: homepage food search (type=experience&category=food) is strict", () => {
  const desc = (value: { fi?: string; en?: string }) => [value.fi, value.en].filter(Boolean) as string[];
  type Row = { name: string; place: string; classification: ReturnType<typeof classifySearchItem> };
  const rows: Row[] = [];
  const catalogueKeys = new Set<string>();
  for (const item of experiences) {
    const classification = classifySearchItem({ kind: "experience", categories: [item.category], name: Object.values(item.name), description: desc(item.description) });
    if (classification.typeMatches.includes("experience") && matchesCategoryFilter(classification, "food")) {
      rows.push({ name: item.name.fi, place: item.region, classification });
      catalogueKeys.add(searchDedupeKey(item.name.fi, item.region));
    }
  }
  const providerAreaById = new Map(Object.entries(areaProviderIds).flatMap(([area, ids]) => ids.map((id) => [id, area as SaloArea] as const)));
  const providers: Row[] = [
    ...saloProviders.map((provider) => {
      const area = providerAreaById.get(provider.id);
      return { name: provider.name, place: area ? areaCopy[area].fi.eyebrow : "Salo", classification: classifySearchItem({ kind: "provider", categories: [provider.category], name: [provider.name, ...Object.values(provider.nameByLocale || {})], description: desc(provider.description) }) };
    }),
    ...luxuryDirectory.map((provider) => ({ name: provider.name, place: provider.location, classification: classifySearchItem({ kind: "provider", categories: [provider.category], tags: provider.tags, name: [provider.name, ...Object.values(provider.nameByLocale || {})], description: desc(provider.description) }) })),
    ...kimitoonProviders.map((provider) => ({ name: provider.name.fi, place: provider.location.fi, classification: classifySearchItem({ kind: "provider", categories: provider.categories, tags: provider.tags, name: Object.values(provider.name), description: desc(provider.description) }) })),
  ];
  const seen = new Set<string>();
  for (const row of providers) {
    if (!row.classification.typeMatches.includes("experience") || !matchesCategoryFilter(row.classification, "food")) continue;
    const key = searchDedupeKey(row.name, row.place);
    if (catalogueKeys.has(key) || seen.has(key)) continue;
    seen.add(key);
    rows.push(row);
  }
  const names = rows.map((row) => row.name);
  for (const excluded of ["Bjärkas Golf", "K-Market Kompis", "K-Supermarket Kompass", "Kasnäs Handel", "Kalkholmen Marina", "Lillbackan vieraslaituri", "Hotel Galaxy", "Ekniemen lomakylä", "Örön linnakesaari", "Söderlångvikin kartano", "Catering Thomas Åhlberg", "Rigges Thai", "Herrankukkaro", "Förby Marina", "Visit Salo"]) {
    assert.equal(names.includes(excluded), false, `${excluded} must not appear in food search`);
  }
  for (const included of ["Ravintola Amos Krog", "Farmors Café", "Mathildedalin Kyläpanimo", "Konditori Mazarin", "Glassgaraget – tilapuoti ja kahvila", "Strandhotellet", "Spa Hotel Kasnäs", "Café Vinssi", "Bistro Bruket", "Lepola Drinks"]) {
    assert.equal(names.includes(included), true, `${included} must appear in food search`);
  }
  // 38 with local data on 2026-12-30 (was 60 with the old description-matching
  // filter); update deliberately when provider data changes.
  assert.equal(rows.length, 38);
  assert.equal(new Set(names).size, names.length, "no duplicate cards");
});
