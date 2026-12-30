import assert from "node:assert/strict";
import test from "node:test";
import {
  eventLocation,
  formatEventDate,
  formatEventRange,
  helsinkiToday,
  isEventPast,
  mergeEvents,
  selectThisWeek,
  sortEventsForListing,
} from "@/lib/event-dates";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";

test("helsinkiToday follows the Europe/Helsinki calendar day, not UTC", () => {
  // Winter (EET, UTC+2): 21:59 UTC is still 30 Dec in Helsinki, 22:00 UTC is 31 Dec.
  assert.equal(helsinkiToday(new Date("2026-12-30T21:59:00Z")), "2026-12-30");
  assert.equal(helsinkiToday(new Date("2026-12-30T22:00:00Z")), "2026-12-31");
  // Summer (EEST, UTC+3).
  assert.equal(helsinkiToday(new Date("2026-06-30T20:59:00Z")), "2026-06-30");
  assert.equal(helsinkiToday(new Date("2026-06-30T21:00:00Z")), "2026-07-01");
});

test("formatEventDate localizes numeric dates for fi/en/es/de", () => {
  assert.equal(formatEventDate("2026-12-31", "fi"), "31.12.2026");
  assert.equal(formatEventDate("2026-12-31", "de"), "31.12.2026");
  assert.equal(formatEventDate("2026-12-31", "en"), "31/12/2026");
  assert.equal(formatEventDate("2026-12-31", "es"), "31/12/2026");
  assert.equal(formatEventRange("2026-12-31", "2026-12-31", "fi"), "31.12.2026");
  assert.equal(formatEventRange("2026-12-31", "2027-01-03", "fi"), "31.12.2026 – 3.1.2027");
  assert.equal(formatEventRange("2026-12-31", undefined, "fi"), "31.12.2026");
});

test("this week on 30.12.2026 shows events starting 31.12.2026 first", () => {
  const selection = selectThisWeek(varsinaissuomiEvents, "2026-12-30", 6);
  assert.equal(selection.length, 6);
  assert.ok(selection.some((event) => event.start === "2026-12-31"), selection.map((e) => e.id).join(","));
  // Every selected event is either starting within 7 days or ongoing, none past.
  for (const event of selection) assert.equal(isEventPast(event, "2026-12-30"), false, event.id);
  // Starting events come before ongoing ones, in start order.
  const starts = selection.filter((event) => event.start >= "2026-12-30").map((event) => event.start);
  assert.deepEqual(starts, [...starts].sort());
  const firstOngoing = selection.findIndex((event) => event.start < "2026-12-30");
  if (firstOngoing >= 0) {
    assert.ok(selection.slice(firstOngoing).every((event) => event.start < "2026-12-30"));
  }
});

test("selectThisWeek orders starters before ongoing, ongoing by end day", () => {
  const events = [
    { id: "ongoing-late", start: "2026-12-01", end: "2027-01-20" },
    { id: "past", start: "2026-12-01", end: "2026-12-29" },
    { id: "starts-tomorrow", start: "2026-12-31", end: "2026-12-31" },
    { id: "ongoing-soon", start: "2026-12-20", end: "2027-01-02" },
    { id: "starts-in-8-days", start: "2027-01-07", end: "2027-01-07" },
    { id: "starts-in-7-days", start: "2027-01-06", end: "2027-01-06" },
  ];
  assert.deepEqual(
    selectThisWeek(events, "2026-12-30", 6).map((event) => event.id),
    ["starts-tomorrow", "starts-in-7-days", "ongoing-soon", "ongoing-late"],
  );
});

test("sortEventsForListing drops past events and puts ongoing after upcoming", () => {
  const events = [
    { id: "ongoing", start: "2026-10-03", end: "2027-01-03" },
    { id: "past", start: "2026-12-01", end: "2026-12-29" },
    { id: "future", start: "2027-03-01", end: "2027-03-01" },
    { id: "today", start: "2026-12-30", end: "2026-12-30" },
  ];
  assert.deepEqual(sortEventsForListing(events, "2026-12-30").map((e) => e.id), ["today", "future", "ongoing"]);
  assert.equal(isEventPast({ start: "2026-12-29" }, "2026-12-30"), true);
  assert.equal(isEventPast({ start: "2026-12-01", end: "2026-12-30" }, "2026-12-30"), false);
});

test("mergeEvents dedupes by id with the curated entry winning", () => {
  const merged = mergeEvents(
    [{ id: "a", title: "curated" }, { id: "b", title: "curated" }],
    [{ id: "a", title: "cms" }, { id: "c", title: "cms" }],
  );
  assert.deepEqual(merged.map((e) => `${e.id}:${e.title}`), ["a:curated", "b:curated", "c:cms"]);
});

test("eventLocation uses locationByLocale with English then raw fallback", () => {
  const lieto = varsinaissuomiEvents.find((event) => event.id === "liedon-jouluikkunat");
  assert.ok(lieto);
  assert.equal(eventLocation(lieto, "fi"), "Eri puolilla Lietoa");
  assert.equal(eventLocation(lieto, "en"), "Various locations in Lieto");
  assert.equal(eventLocation(lieto, "de"), "Verschiedene Orte in Lieto");
  assert.equal(eventLocation({ location: "Salohalli, Salo" }, "es"), "Salohalli, Salo");
  assert.equal(
    eventLocation({ location: "X", locationByLocale: { en: "English X" } }, "de"),
    "English X",
  );
});
