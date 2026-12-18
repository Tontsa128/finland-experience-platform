import assert from "node:assert/strict";
import test from "node:test";
import { heroDefaultSlides } from "@/lib/hero-default-slides";

test("hero defaults have 5-6 slides with local images and credits", () => {
  assert.ok(heroDefaultSlides.length >= 5 && heroDefaultSlides.length <= 6);
  for (const slide of heroDefaultSlides) {
    assert.match(slide.image, /^\/images\/hero\/.+\.webp$/);
    assert.ok(slide.credit.length > 0);
    assert.match(slide.creditUrl, /^https:\/\/www\.pexels\.com\/photo\//);
    assert.ok(slide.href.startsWith("/"));
  }
});

test("hero defaults have complete copy and alt text in fi, en, es and de", () => {
  for (const slide of heroDefaultSlides) {
    for (const locale of ["fi", "en", "es", "de"] as const) {
      const copy = slide.copy[locale];
      assert.ok(copy.eyebrow.length > 0);
      assert.ok(copy.title.length > 0);
      assert.ok(copy.text.length > 20);
      assert.ok(copy.cta.length > 0);
      assert.ok(copy.alt.length > 10);
    }
  }
});
