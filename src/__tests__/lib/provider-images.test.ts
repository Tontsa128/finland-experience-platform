import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { providerImages } from "@/lib/provider-images";
import { kimitoonProviders } from "@/lib/kimitoon-providers";
import { saloProviders } from "@/lib/salo";
import { naantaliProviders } from "@/lib/naantali";
import { luxuryDirectory } from "@/lib/luxury-directory";
import { cabins } from "@/lib/data";

test("provider images are local, credited and present on disk", () => {
  const entries = Object.entries(providerImages);
  assert.ok(entries.length >= 70);
  for (const [key, value] of entries) {
    assert.match(value.image, /^\/images\/providers\/.+\.svg$/, key);
    assert.ok(value.credit.length > 0, key);
    assert.match(value.source, /^https:\/\//, key);
    const file = path.join(process.cwd(), "public", value.image);
    assert.ok(existsSync(file), key);
    assert.ok(statSync(file).size < 250_000, key);
  }
});

test("provider image overrides are applied to card data", () => {
  const sets: Record<string, { id: string; image?: string }[]> = {
    kimitoon: kimitoonProviders,
    salo: saloProviders,
    naantali: naantaliProviders,
    luxury: luxuryDirectory,
  };
  for (const [key, value] of Object.entries(providerImages)) {
    const [set, id] = key.split(":");
    if (set === "cabins") {
      assert.equal(cabins.find((c) => c.id === id)?.images[0], value.image, key);
    } else {
      assert.equal(sets[set].find((p) => p.id === id)?.image, value.image, key);
    }
  }
});
