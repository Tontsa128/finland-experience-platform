import assert from "node:assert/strict";
import test from "node:test";
import { firstValidHttpUrl, isSafeUrlOrPath } from "@/lib/utils";

test("firstValidHttpUrl prefers the first valid HTTP(S) URL", () => {
  assert.equal(
    firstValidHttpUrl("https://provider.example.invalid/booking", "https://provider.example.invalid/"),
    "https://provider.example.invalid/booking",
  );
});

test("firstValidHttpUrl skips malformed and unsafe protocols", () => {
  assert.equal(
    firstValidHttpUrl("javascript:alert(1)", "ftp://example.com", "https://example.com/path"),
    "https://example.com/path",
  );
});

test("firstValidHttpUrl returns null when no safe URL exists", () => {
  assert.equal(firstValidHttpUrl("", null, "not-a-url"), null);
});


test("isSafeUrlOrPath accepts internal paths and HTTP(S) URLs only", () => {
  assert.equal(isSafeUrlOrPath("/fi/destinations"), true);
  assert.equal(isSafeUrlOrPath("https://example.com"), true);
  assert.equal(isSafeUrlOrPath("javascript:alert(1)"), false);
  assert.equal(isSafeUrlOrPath("//evil.example"), false);
});

import { withUtm } from "@/lib/outbound";

test("withUtm adds referral parameters and preserves existing ones", () => {
  const url = withUtm("https://provider.example.invalid/book?x=1", "event-test");
  assert.match(url, /utm_source=finland-experience/);
  assert.match(url, /utm_campaign=event-test/);
  assert.match(url, /x=1/);
  assert.equal(withUtm("not a url", "x"), "not a url");
});
