import test from "node:test";
import assert from "node:assert/strict";
import { listDestinations, listProviders, paginate, parseLocale, searchAll } from "../../lib/public-api";
import { llmsFullTxt, llmsTxt } from "../../lib/llms-content";

test("public API lists destinations in every locale with canonical URLs", () => {
  for (const locale of ["fi", "en", "es", "de"] as const) {
    const items = listDestinations(locale, {});
    assert.ok(items.length > 0);
    assert.ok(items.every((item) => item.name && item.url.includes(`/${locale}/destinations/`)));
  }
});

test("public API providers never expose contact details", () => {
  const items = listProviders("en", {});
  assert.ok(items.length > 100);
  const serialized = JSON.stringify(items);
  assert.ok(!serialized.includes("@"), "no email addresses in public API output");
  assert.ok(items.every((item) => item.website_url.startsWith("http")));
});

test("provider filters and multilingual search work", () => {
  const kimitoon = listProviders("fi", { region: "Kemiönsaari", category: "majoitus" });
  assert.ok(kimitoon.length > 0);
  assert.ok(kimitoon.every((item) => (item.categories as string[]).includes("majoitus")));
  const results = searchAll("de", "sauna");
  assert.ok(results.length > 0);
});

test("pagination and locale parsing are bounded", () => {
  const page = paginate([1, 2, 3, 4, 5], 2, 2);
  assert.deepEqual(page.data, [3, 4]);
  assert.equal(page.pagination.total_pages, 3);
  assert.equal(parseLocale("de"), "de");
  assert.equal(parseLocale("xx"), "en");
  assert.equal(parseLocale(null), "en");
});

test("llms.txt describes the site and API without contact details", () => {
  const text = llmsTxt();
  assert.ok(text.includes("Finland Experience"));
  assert.ok(text.includes("/api/v1/providers"));
  assert.ok(!text.includes("@gmail"));
  assert.ok(llmsFullTxt().includes("All listed local providers"));
});

test("public API responses vary the CDN cache by query string", async () => {
  const { publicApiJson } = await import("../../lib/public-api-http");
  const response = publicApiJson(new Request("https://example.com/api/v1/search?q=sauna"), { ok: true });
  assert.equal(response.headers.get("netlify-vary"), "query");
  assert.match(response.headers.get("cache-control") ?? "", /s-maxage=3600/);
});
