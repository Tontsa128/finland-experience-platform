import test from "node:test";
import assert from "node:assert/strict";
import { buildConciergePlan } from "../../lib/concierge-plan";

const catalog = {
  destinations: [
    {
      slug: "mathildedal",
      name: { fi: "Mathildedal", en: "Mathildedal", es: "Mathildedal", de: "Mathildedal" },
      description: {
        fi: "Ruukkikylä meren rannalla, ravintoloita ja luontoa",
        en: "Ironworks village by the sea with restaurants and nature",
        es: "Pueblo industrial junto al mar con restaurantes y naturaleza",
        de: "Hüttendorf am Meer mit Restaurants und Natur",
      },
      tags: ["saaristo", "meri"],
      image: "/images/mathildedal.jpg",
      href: "/fi/destinations/mathildedal",
    },
  ],
  accommodations: [
    {
      slug: "mokki",
      name: { fi: "Rauhallinen mökki", en: "Quiet cottage", es: "Cabaña tranquila", de: "Ruhiges Ferienhaus" },
      description: {
        fi: "Mökki saunalla meren rannalla kahdelle",
        en: "Cottage with sauna by the sea for two",
        es: "Cabaña con sauna junto al mar para dos",
        de: "Ferienhaus mit Sauna am Meer für zwei",
      },
      location: "Teijo",
      features: ["sauna"],
      price: 180,
      image: "/images/mokki.jpg",
      href: "/fi/accommodations/mokki",
      externalUrl: "https://example.com/book",
    },
  ],
  experiences: [
    {
      slug: "ravintola",
      name: { fi: "Rantaravintola", en: "Seaside restaurant", es: "Restaurante junto al mar", de: "Restaurant am Meer" },
      description: {
        fi: "Lähiruokaa ja kalaa satamassa",
        en: "Local food and fish in the harbour",
        es: "Comida local y pescado en el puerto",
        de: "Lokales Essen und Fisch im Hafen",
      },
      region: "Mathildedal",
      tags: ["food", "restaurant"],
      href: "/fi/experiences/ravintola",
    },
    {
      slug: "saunaelamys",
      name: { fi: "Savusauna", en: "Smoke sauna", es: "Sauna de humo", de: "Rauchsauna" },
      description: {
        fi: "Perinteinen savusauna ja uinti",
        en: "Traditional smoke sauna and swimming",
        es: "Sauna de humo tradicional y baño",
        de: "Traditionelle Rauchsauna und Schwimmen",
      },
      region: "Teijo",
      tags: ["sauna", "wellness"],
      href: "/fi/experiences/saunaelamys",
    },
  ],
  events: [
    {
      slug: "event-1",
      name: { fi: "Kesätapahtuma", en: "Summer event", es: "Evento de verano", de: "Sommerveranstaltung" },
      description: {
        fi: "Tapahtuma satamassa",
        en: "Event in the harbour",
        es: "Evento en el puerto",
        de: "Veranstaltung im Hafen",
      },
      location: "Mathildedal",
      href: "/fi/events",
      externalUrl: "https://example.com/event",
    },
  ],
};

test("concierge builds a proposal without an AI key in Finnish", () => {
  const plan = buildConciergePlan(catalog, {
    question: "Rauhallinen mökkiviikonloppu",
    interests: ["nature", "sauna", "sea", "food", "romance"],
    days: 5,
    people: 2,
    budget: 250,
    language: "fi",
  });
  assert.ok(plan.days.length > 0);
  assert.ok(plan.days.length <= 5);
  assert.match(plan.summary, new RegExp(`${plan.days.length} päivän`));
  if (plan.days.length < 5) assert.match(plan.summary, /Pyysit 5 päivää/);
  const slugs = plan.days.flatMap((day) => day.items.map((item) => item.slug));
  assert.ok(slugs.includes("mokki"), "stay included");
  assert.equal(new Set(slugs).size, slugs.length, "no duplicate cards");
  const stay = plan.days.flatMap((day) => day.items).find((item) => item.slug === "mokki");
  assert.equal(stay?.externalUrl, "https://example.com/book");
  assert.ok(stay?.image);
  assert.match(stay?.reason ?? "", /Sopii kiinnostuksiisi/);
});

test("concierge proposal works in Spanish and German", () => {
  const es = buildConciergePlan(catalog, {
    question: "Fin de semana tranquilo en una cabaña con sauna",
    interests: ["sauna", "sea", "food"],
    days: 3,
    people: 2,
    budget: 0,
    language: "es",
  });
  assert.match(es.summary, /propuesta de 3 días/);
  assert.ok(es.days[0].items.length > 0);
  assert.equal(es.days[0].title, "Día 1");

  const de = buildConciergePlan(catalog, {
    question: "Ruhiges Wochenende im Ferienhaus mit Sauna",
    interests: ["sauna", "nature"],
    days: 2,
    people: 2,
    budget: 0,
    language: "de",
  });
  assert.match(de.summary, /Vorschlag für 2 Tage/);
  assert.equal(de.days[0].title, "Tag 1");
});

test("concierge summary matches the days actually populated by the catalogue", () => {
  const plan = buildConciergePlan(catalog, {
    question: "Rauhallinen mökki saunalla",
    interests: ["sauna", "sea", "food"],
    days: 10,
    people: 2,
    budget: 0,
    language: "fi",
  });
  assert.ok(plan.days.length > 0 && plan.days.length < 10);
  assert.match(plan.summary, new RegExp(`${plan.days.length} päivän`));
  assert.match(plan.summary, /Pyysit 10 päivää/);
});

test("concierge handles invalid day counts without producing NaN", () => {
  const plan = buildConciergePlan(catalog, {
    question: "sauna",
    interests: ["sauna"],
    days: Number.NaN,
    people: 1,
    budget: 0,
    language: "en",
  });
  assert.doesNotMatch(plan.summary, /NaN/);
});

test("concierge reports an empty result in the user's language, not a technical error", () => {
  const plan = buildConciergePlan(catalog, {
    question: "avaruusraketti kuuhun",
    interests: [],
    days: 2,
    people: 1,
    budget: 0,
    language: "fi",
  });
  assert.equal(plan.days.length, 0);
  assert.match(plan.summary, /ei löytynyt/);
  assert.doesNotMatch(plan.summary, /not configured/i);
});
