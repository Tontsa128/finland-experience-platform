import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { activityTitle } from "@/lib/activity-titles";
import { cardImageFor } from "@/lib/card-images";
import { destinations } from "@/lib/data";
import { photoLibrary } from "@/lib/photo-library";

test("activity card titles are localized and every activity has a topic image", () => {
  assert.equal(activityTitle("beaches", "fi"), "Hiekkarannat");
  assert.equal(activityTitle("cycling", "es"), "Ciclismo");
  assert.equal(activityTitle("sailing", "de"), "Segeln");
  for (const destination of destinations) {
    for (const activity of destination.activities ?? []) {
      assert.notEqual(activityTitle(activity, "fi"), activity, activity);
      assert.ok(cardImageFor(activity).length > 0, activity);
    }
  }
  assert.equal(cardImageFor("beaches"), photoLibrary.hankoRegattaBeach);
  assert.equal(cardImageFor("cycling"), photoLibrary.archipelagoCycling);
});

test("Hanko leads with the sunny Regatta beach photo", () => {
  const hanko = destinations.find((d) => d.slug === "hanko");
  assert.equal(hanko?.images[0], photoLibrary.hankoRegattaBeach);
});

test("main menu does not include Kemiönsaari", () => {
  const header = readFileSync("src/components/layout/Header.tsx", "utf8");
  assert.ok(!header.includes('["kemionsaari", "kimitoon"]'));
  assert.ok(header.includes('key !== "kemionsaari"'));
});

test("place names win over generic harbour/event rules", () => {
  assert.equal(cardImageFor("Naantali harbour event"), photoLibrary.naantaliHarbour);
  assert.equal(cardImageFor("Mathildedal harbour event"), photoLibrary.mathildedalHarbour);
  assert.equal(cardImageFor("Helsinki harbour"), photoLibrary.helsinkiHarbour);
});
