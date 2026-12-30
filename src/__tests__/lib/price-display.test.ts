import assert from "node:assert/strict";
import test from "node:test";
import { cabins } from "@/lib/data";
import { cabinPriceLabel, hasSourcedPrice, sourcedPrice } from "@/lib/price-display";
import { displayNameFromSlug } from "@/lib/utils";

test("numeric stay price requires source URL and check date", () => {
  assert.equal(hasSourcedPrice({ pricePerNight: 100 }), false);
  assert.equal(hasSourcedPrice({ pricePerNight: 100, priceSourceUrl: "https://example.com" }), false);
  assert.equal(hasSourcedPrice({ pricePerNight: 100, priceCheckedAt: "2026-12-30" }), false);
  assert.equal(
    hasSourcedPrice({ pricePerNight: 100, priceSourceUrl: "https://example.com", priceCheckedAt: "2026-12-30" }),
    true,
  );
  assert.equal(sourcedPrice({ pricePerNight: 100 }), null);
  assert.equal(cabinPriceLabel({ pricePerNight: 100 }, "fi"), "Tarkista hinta");
  assert.equal(cabinPriceLabel({ pricePerNight: 100 }, "de"), "Preis prüfen");
});

test("per-person price is labelled per person, not per night", () => {
  const storfinnhova = cabins.find((c) => c.slug === "storfinnhova-glamping");
  assert.ok(storfinnhova);
  assert.equal(storfinnhova.priceUnit, "person");
  assert.match(cabinPriceLabel(storfinnhova, "fi"), /\/ hlö$/);
});

test("every sourced cabin price was checked on the provider page", () => {
  for (const cabin of cabins) {
    if (cabin.priceSourceUrl || cabin.priceCheckedAt) {
      assert.ok(cabin.priceSourceUrl?.startsWith("https://"), cabin.slug);
      assert.match(cabin.priceCheckedAt ?? "", /^\d{4}-\d{2}-\d{2}$/, cabin.slug);
    }
  }
  const marina = cabins.find((c) => c.slug === "mathildan-marina");
  assert.equal(marina?.pricePerNight, 184); // 2027 double room, checked 2026-12-30
});

test("slug fallback names are human-readable", () => {
  assert.equal(displayNameFromSlug("meri-teijo-bike-park"), "Meri-Teijo Bike Park");
  assert.equal(displayNameFromSlug("some-new-place"), "Some New Place");
});
