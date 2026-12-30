import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { blogPosts, cabins, destinations, experiences } from "@/lib/data";
import { genericCategoryAlt, genericImageLabel, providerImageAlt } from "@/lib/image-alt";
import { kimitoonProviders } from "@/lib/kimitoon-providers";
import { luxuryDirectory } from "@/lib/luxury-directory";
import { naantaliProviders } from "@/lib/naantali";
import { photoCredits, photoLibrary } from "@/lib/photo-library";
import { saloProviders } from "@/lib/salo";
import { homepageDestinationFeatures } from "@/lib/homepage-destination-features";
import { heroDefaultSlides } from "@/lib/hero-default-slides";

const LOCALES = ["fi", "en", "es", "de"] as const;

type CardImage = { owner: string; image: string };

function cardImages(): CardImage[] {
  const cards: CardImage[] = [];
  for (const d of destinations) if (d.images[0]) cards.push({ owner: `destinations:${d.slug}`, image: d.images[0] });
  for (const c of cabins) if (c.images[0]) cards.push({ owner: `cabins:${c.id}`, image: c.images[0] });
  for (const e of experiences) if (e.images[0]) cards.push({ owner: `experiences:${e.id}`, image: e.images[0] });
  for (const p of kimitoonProviders) if (p.image) cards.push({ owner: `kimitoon:${p.id}`, image: p.image });
  for (const p of saloProviders) if (p.image) cards.push({ owner: `salo:${p.id}`, image: p.image });
  for (const p of naantaliProviders) if (p.image) cards.push({ owner: `naantali:${p.id}`, image: p.image });
  for (const p of luxuryDirectory) if (p.image) cards.push({ owner: `luxury:${p.id}`, image: p.image });
  return cards;
}

/**
 * The same business may appear in two directories with its own photo.
 * Every other shared card image is a duplicate presented as another
 * provider's own photo and must fail this test.
 */
const SAME_PROVIDER_ALLOWLIST = new Set([
  "cabins:c2|luxury:matri-house", // Matri House
  "cabins:c3|luxury:mathildan-marina", // Mathildan Marina
  "experiences:e5|naantali:muumimaailma", // Moominworld
]);

test("no destination, cabin or experience repeats an image within itself", () => {
  for (const item of [...destinations, ...cabins, ...experiences]) {
    assert.equal(new Set(item.images).size, item.images.length, `${item.id} repeats an image`);
  }
});

test("card images are not shared between different providers", () => {
  const byImage = new Map<string, string[]>();
  for (const { owner, image } of cardImages()) {
    byImage.set(image, [...(byImage.get(image) ?? []), owner]);
  }
  const duplicates: string[] = [];
  byImage.forEach((owners, image) => {
    if (owners.length < 2) return;
    const key = [...owners].sort().join("|");
    if (!SAME_PROVIDER_ALLOWLIST.has(key)) duplicates.push(`${owners.join(", ")} -> ${image}`);
  });
  assert.deepEqual(duplicates, []);
});

test("known audit regressions stay fixed", () => {
  const bySlug = new Map(destinations.map((d) => [d.slug, d]));
  // Southeast Finland must not show Porvoo.
  assert.ok(!bySlug.get("southeast-finland")?.images.includes(photoLibrary.porvoo));
  // Naantali, Åland, Turku and Hanko each have two different genuine images.
  for (const slug of ["naantali", "aland", "turku", "hanko"]) {
    const images = bySlug.get(slug)?.images ?? [];
    assert.ok(images.length >= 2 && new Set(images).size === images.length, slug);
  }
  // Invented stays were removed from publication (Phase 1, 2026-12-30);
  // any remaining generic cabin card must be explicitly labelled generic.
  for (const slug of ["aland-seaside-cottage", "hanko-villa", "southeast-cottage"]) {
    assert.equal(cabins.some((c) => c.slug === slug), false, slug);
  }
  for (const cabin of cabins) {
    if (cabin.imageIsGeneric) assert.ok(cabin.imageAlts?.[0]?.fi, cabin.id);
  }
});

test("destinations, cabins and experiences have fi/en/es/de alt text per image", () => {
  for (const item of [...destinations, ...cabins, ...experiences]) {
    assert.equal(item.imageAlts?.length, item.images.length, `${item.id} alt count`);
    for (const alt of item.imageAlts ?? []) {
      for (const locale of LOCALES) {
        assert.ok(alt[locale]?.trim(), `${item.id} missing ${locale} alt`);
      }
    }
  }
  for (const post of blogPosts) {
    for (const locale of LOCALES) assert.ok(post.imageAlt?.[locale]?.trim(), `${post.id} ${locale}`);
  }
});

test("homepage features and hero slides have fi/en/es/de alt text", () => {
  for (const [slug, feature] of Object.entries(homepageDestinationFeatures)) {
    for (const locale of LOCALES) assert.ok(feature.imageAlt[locale]?.trim(), `${slug} ${locale}`);
  }
  for (const slide of heroDefaultSlides) {
    for (const locale of LOCALES) assert.ok(slide.copy[locale].alt.trim(), `hero ${locale}`);
  }
});

test("provider and generic alt helpers cover fi/en/es/de", () => {
  for (const locale of LOCALES) {
    assert.ok(providerImageAlt("Example", locale).includes("Example"));
    assert.ok(genericImageLabel[locale].trim());
    assert.ok(genericCategoryAlt("stay", locale).startsWith(genericImageLabel[locale]));
  }
});

test("photo library has no duplicate URLs and every image has a credit", () => {
  const urls = Object.values(photoLibrary);
  assert.equal(new Set(urls).size, urls.length, "duplicate photoLibrary URL");
  const creditUrls = photoCredits.map((c) => c.url);
  assert.equal(new Set(creditUrls).size, creditUrls.length, "duplicate photoCredits URL");
  for (const url of urls) {
    const credit = photoCredits.find((c) => c.url === url);
    assert.ok(credit?.credit.trim() && credit.sourcePage.startsWith("http"), `missing credit for ${url}`);
  }
});

test("local card images exist under public/", () => {
  for (const { owner, image } of cardImages()) {
    if (!image.startsWith("/")) continue;
    assert.ok(existsSync(path.join(process.cwd(), "public", image)), `${owner}: ${image}`);
  }
});
