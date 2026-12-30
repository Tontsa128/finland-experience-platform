import assert from "node:assert/strict";
import test from "node:test";
import { seasonForDay, seasonalHero } from "@/lib/season";

test("seasonForDay maps Helsinki calendar months to seasons", () => {
  assert.equal(seasonForDay("2026-12-30"), "winter");
  assert.equal(seasonForDay("2027-01-15"), "winter");
  assert.equal(seasonForDay("2027-02-28"), "winter");
  assert.equal(seasonForDay("2027-03-01"), "spring");
  assert.equal(seasonForDay("2027-05-31"), "spring");
  assert.equal(seasonForDay("2027-06-01"), "summer");
  assert.equal(seasonForDay("2027-08-31"), "summer");
  assert.equal(seasonForDay("2027-09-01"), "autumn");
  assert.equal(seasonForDay("2027-11-30"), "autumn");
});

test("every season has fi/en/es/de hero copy with a credited image", () => {
  for (const season of ["winter", "spring", "summer", "autumn"] as const) {
    for (const locale of ["fi", "en", "es", "de"] as const) {
      const hero = seasonalHero[season][locale];
      assert.ok(hero.title.length > 10, `${season}/${locale} title`);
      assert.ok(hero.intro.length > 10, `${season}/${locale} intro`);
      assert.ok(hero.cta.length > 5, `${season}/${locale} cta`);
      assert.ok(hero.image.startsWith("/images/hero/"), `${season}/${locale} image`);
      assert.ok(hero.credit.includes("Pexels"), `${season}/${locale} credit`);
      assert.ok(hero.imageAlt.length > 5, `${season}/${locale} alt`);
    }
  }
  assert.equal(
    seasonalHero.winter.fi.title,
    "Talvi rannikolla: saunaa, kyläjouluja ja rauhaa",
  );
});
