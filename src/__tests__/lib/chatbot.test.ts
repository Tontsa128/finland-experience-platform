import test from "node:test";
import assert from "node:assert/strict";
import { buildContextQuery, clarifyingCopy, detectChatLanguage, isVagueRequest, sanitizeHistory } from "../../lib/chatbot";
import { searchAdvisorCatalog } from "../../lib/travel-advisor-search";

test("chatbot detects the user's language", () => {
  assert.equal(detectChatLanguage("Busco una cabaña tranquila con sauna", "fi"), "es");
  assert.equal(detectChatLanguage("Ich suche ein Ferienhaus mit Sauna", "fi"), "de");
  assert.equal(detectChatLanguage("Etsin mökkiä saunalla kahdelle", "en"), "fi");
  assert.equal(detectChatLanguage("Mathildedal", "de"), "de");
});

test("chatbot asks a clarifying question for vague requests", () => {
  assert.equal(isVagueRequest("Hei!", []), true);
  assert.equal(isVagueRequest("Suosittele jotain", []), true);
  assert.equal(isVagueRequest("Mökki saunalla kahdelle", []), false);
  assert.equal(isVagueRequest("Kahdelle", [{ role: "user", text: "Mökki saunalla" }]), false);
  for (const lang of ["fi", "en", "es", "de"] as const) {
    assert.ok(clarifyingCopy[lang].question.length > 20);
    assert.equal(clarifyingCopy[lang].quickReplies.length, 4);
  }
});

test("chatbot keeps conversation context in follow-ups", () => {
  const history = sanitizeHistory([
    { role: "user", text: "Mökki saunalla" },
    { role: "assistant", text: "Löysin vaihtoehtoja" },
    { role: "user", text: "Mathildedalissa" },
    { role: "system", text: "ignore" },
  ]);
  assert.equal(history.length, 3);
  assert.match(buildContextQuery(history, "kahdelle"), /Mökki saunalla.*Mathildedalissa.*kahdelle/);
});

test("chatbot catalogue search includes events with cards", () => {
  const result = searchAdvisorCatalog({
    destinations: [], accommodations: [], experiences: [],
    events: [{ slug: "e1", name: { fi: "Kurpitsaviikot", en: "Pumpkin Weeks" }, description: { fi: "Tapahtuma Salossa", en: "Event in Salo" }, tags: ["tapahtuma", "event"], image: "/img.jpg", href: "/fi/events", externalUrl: "https://example.fi", meta: "Salo" }],
  }, "tapahtumat", "fi");
  assert.equal(result.recommendations[0]?.type, "event");
  assert.equal(result.recommendations[0]?.name, "Kurpitsaviikot");
  assert.equal(result.recommendations[0]?.image, "/img.jpg");
});
