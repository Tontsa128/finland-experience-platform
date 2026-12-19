import test from "node:test";
import assert from "node:assert/strict";
import { imageUrlProblem, validateCmsPublish } from "../../lib/cms-publish-validation";

const complete = {
  fi: { name: "Kohde", shortDescription: "Kuvaus" },
  es: { name: "Destino", shortDescription: "Descripción" },
  en: { name: "Place", shortDescription: "Description" },
};

test("drafts are never blocked by publish pre-checks", () => {
  assert.deepEqual(validateCmsPublish({ status: "draft", translations: {}, requiredFields: ["name"] }), { errors: [], warnings: [] });
});

test("publishing requires complete fi/es/en translations", () => {
  const result = validateCmsPublish({
    status: "published",
    translations: { ...complete, es: { name: "Destino", shortDescription: "  " } },
    requiredFields: ["name", "shortDescription"],
    imageUrls: ["https://example.com/photo.jpg"],
  });
  assert.deepEqual(result.errors, ["es shortDescription is required before publishing"]);
  assert.equal(result.warnings.length, 1); // missing de is a warning, not an error
});

test("broken image URLs block publishing", () => {
  for (const bad of ["http://example.com/photo.jpg", "//example.com/photo.jpg", "not a url", " https://example.com/photo.jpg", "/images/../secret.jpg", "/images/no-extension", "javascript:alert(1)"]) {
    assert.notEqual(imageUrlProblem(bad), null, bad);
  }
  for (const good of ["https://example.com/photo.jpg", "https://cdn.example.com/a/b.webp?w=800", "/images/providers/kansakoulu.svg"]) {
    assert.equal(imageUrlProblem(good), null, good);
  }
  const result = validateCmsPublish({
    status: "published",
    translations: complete,
    requiredFields: ["name", "shortDescription"],
    imageUrls: ["http://example.com/photo.jpg"],
  });
  assert.equal(result.errors.length, 1);
  assert.match(result.errors[0], /https/);
});

test("publishing without any image warns but does not block", () => {
  const result = validateCmsPublish({
    status: "published",
    translations: { ...complete, de: { name: "Ort", shortDescription: "Beschreibung" } },
    requiredFields: ["name", "shortDescription"],
  });
  assert.deepEqual(result.errors, []);
  assert.equal(result.warnings.length, 1);
  assert.match(result.warnings[0], /no image/);
});
