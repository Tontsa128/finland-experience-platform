import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { genericEventImages, resolveEventImage } from "@/lib/event-images";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { photoLibrary } from "@/lib/photo-library";

const allEvents = varsinaissuomiEvents;

test("every curated event resolves to an existing image", () => {
  for (const event of allEvents) {
    const resolved = resolveEventImage(event);
    assert.ok(resolved.image, event.id);
    if (resolved.image.startsWith("/")) {
      assert.ok(
        existsSync(path.join(process.cwd(), "public", resolved.image)),
        `${event.id}: ${resolved.image}`,
      );
    } else {
      assert.ok(resolved.image.startsWith("https://"), `${event.id}: ${resolved.image}`);
    }
  }
});

test("no single fallback image is used for all event cards", () => {
  const resolved = allEvents.map((event) => resolveEventImage(event));
  const byImage = new Map<string, number>();
  for (const { image } of resolved) byImage.set(image, (byImage.get(image) ?? 0) + 1);
  // A labelled category generic may repeat; an unlabelled venue/place
  // photo must not cover the list like the old smoke-sauna fallback did.
  const unlabelled = resolved.filter((item) => !item.isGeneric);
  const unlabelledByImage = new Map<string, number>();
  for (const { image } of unlabelled) unlabelledByImage.set(image, (unlabelledByImage.get(image) ?? 0) + 1);
  const mostUsed = Math.max(...Array.from(unlabelledByImage.values()));
  assert.ok(mostUsed <= 12, `one unlabelled image used ${mostUsed} times`);
  assert.ok(byImage.size >= 8, `only ${byImage.size} distinct event images`);
  assert.ok(
    !resolved.some(({ image }) => image === photoLibrary.saunaTraditionalSmoke),
    "smoke sauna fallback must not return",
  );
});

test("most curated events show an organizer/venue image, generics are labelled", () => {
  const resolved = allEvents.map((event) => ({ event, ...resolveEventImage(event) }));
  const own = resolved.filter((item) => !item.isGeneric);
  assert.ok(own.length >= 15, `only ${own.length}/${allEvents.length} own/venue images`);
  for (const item of own) {
    assert.ok(item.credit?.trim() || item.event.image, `${item.event.id} missing credit`);
  }
  for (const item of resolved.filter((entry) => entry.isGeneric)) {
    assert.ok(
      Object.values(genericEventImages).includes(item.image),
      `${item.event.id} generic image must come from the labelled category set`,
    );
  }
});

test("category generics are labelled and category-true", () => {
  const categories = ["culture", "christmas", "new-year", "food", "sport"];
  const images = categories.map((category) =>
    resolveEventImage({ id: "unknown-event", location: "Tuntematon", category }),
  );
  assert.ok(images.every((item) => item.isGeneric));
  assert.ok(new Set(images.map((item) => item.image)).size >= 3);
});

test("event's own image and venue match win over the generic", () => {
  assert.deepEqual(
    resolveEventImage({ id: "x", image: "https://example.com/own.jpg", category: "culture" }),
    { image: "https://example.com/own.jpg", kind: "organizer", isGeneric: false, isOrganizerImage: true },
  );
  const veturitalli = resolveEventImage({ location: "Salon taidemuseo Veturitalli", category: "culture" });
  assert.equal(veturitalli.image, photoLibrary.saloVeturitalli);
  assert.equal(veturitalli.isGeneric, false);
});

test("varsinaissuomi events are upcoming, localized and grouped by locality", () => {
  const localities = new Set(allEvents.map((e) => e.locality));
  assert.ok(localities.size >= 10, `only ${localities.size} localities`);
  for (const event of allEvents) {
    assert.ok((event.end ?? event.start) >= "2026-12-22", `${event.id} already ended`);
    assert.ok(event.url.startsWith("https://"), event.id);
    for (const locale of ["fi", "en", "es", "de"]) {
      assert.ok(event.title[locale]?.trim(), `${event.id} title ${locale}`);
      assert.ok(event.description[locale]?.trim(), `${event.id} description ${locale}`);
    }
  }
});

test("locality name alone never makes a venue photo", () => {
  // Emma Teatteri is not Naantali Old Town; the old-town photo may only
  // appear labelled as a place photo.
  const emma = resolveEventImage({ id: "naantali-vares", location: "Emma Teatteri, Kailon saari, Naantali", category: "culture" });
  assert.equal(emma.kind, "place");
  const kubu = resolveEventImage({ id: "kemionsaari-kubu", location: "Kulturhus Björkboda, Smedskullavägen 3, Kemiönsaari", category: "culture" });
  assert.equal(kubu.kind, "generic");
  const disco = resolveEventImage({ id: "mynamaki-perhedisco", location: "Kunnanviraston liikuntatila, Vehmaantie 111, Mynämäki", category: "new-year" });
  assert.equal(disco.kind, "generic");
});

test("generic illustration matches the event category", () => {
  assert.equal(resolveEventImage({ id: "a", location: "Tuntematon", category: "culture" }).image, "/images/hero/archipelago.svg");
  assert.equal(resolveEventImage({ id: "b", location: "Tuntematon", category: "food" }).image, "/images/hero/food.svg");
  assert.equal(resolveEventImage({ id: "c", location: "Tuntematon", category: "new-year" }).image, "/images/hero/aurora.svg");
});
