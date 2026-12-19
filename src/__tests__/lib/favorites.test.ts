import test from "node:test";
import assert from "node:assert/strict";
import { parseFavorites, toggleFavorite } from "../../lib/favorites";

test("favourites round-trip through localStorage JSON", () => {
  const items = toggleFavorite([], { id: "provider:x", title: "Kansakoulu", href: "/fi/providers/kansakoulu", location: "Västanfjärd" }, 123);
  assert.equal(items.length, 1);
  assert.deepEqual(parseFavorites(JSON.stringify(items)), items);
});

test("toggling a saved favourite removes it", () => {
  const saved = toggleFavorite([], { id: "a", title: "A", href: "/fi/a" }, 1);
  assert.deepEqual(toggleFavorite(saved, { id: "a", title: "A", href: "/fi/a" }), []);
});

test("corrupt or unsafe stored favourites are dropped", () => {
  assert.deepEqual(parseFavorites("not json"), []);
  assert.deepEqual(parseFavorites(null), []);
  const parsed = parseFavorites(JSON.stringify([
    { id: "ok", title: "OK", href: "/fi/providers/ok", savedAt: 1 },
    { id: "ok", title: "Duplicate", href: "/fi/providers/ok", savedAt: 2 },
    { id: "evil", title: "Evil", href: "https://example.com", savedAt: 3 },
    { id: "proto", title: "Proto", href: "//example.com", savedAt: 4 },
    { title: "No id", href: "/fi/x", savedAt: 5 },
  ]));
  assert.deepEqual(parsed.map((item) => item.id), ["ok"]);
});
