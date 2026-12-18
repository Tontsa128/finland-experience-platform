import assert from "node:assert/strict";
import test from "node:test";
import { locales, isLocale, localized, localizedString, localeRegistry } from "@/lib/locales";

test("German is a supported locale with registry metadata", () => {
  assert.ok(locales.includes("de"));
  assert.equal(isLocale("de"), true);
  assert.equal(isLocale("xx"), false);
  const german = localeRegistry.find((entry) => entry.code === "de");
  assert.equal(german?.full, "Deutsch");
  assert.equal(german?.ogLocale, "de_DE");
});

test("localized falls back to English when German is not translated yet", () => {
  const value = { fi: "Sauna", es: "Sauna", en: "Sauna experience" };
  assert.equal(localized(value, "de"), "Sauna experience");
  assert.equal(localized({ ...value, de: "Saunaerlebnis" }, "de"), "Saunaerlebnis");
  assert.equal(localizedString(value, "fi"), "Sauna");
  assert.equal(localizedString(undefined, "de"), "");
});
