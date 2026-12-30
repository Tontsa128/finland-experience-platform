// Shared event date/location helpers. All event day calculations use the
// Europe/Helsinki calendar day, never UTC: around midnight UTC would hide or
// show Finnish events on the wrong day. Curated events store date-only
// strings (YYYY-MM-DD); CMS events may store full ISO timestamps, which are
// converted to their Helsinki calendar day before comparing.

export type EventLocale = "fi" | "en" | "es" | "de";

export type DatedEvent = { start: string; end?: string };

const intlLocale: Record<EventLocale, string> = {
  fi: "fi-FI",
  en: "en-GB",
  es: "es-ES",
  de: "de-DE",
};

/** Today's calendar day in Europe/Helsinki as YYYY-MM-DD. */
export function helsinkiToday(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Helsinki",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** Helsinki calendar day (YYYY-MM-DD) of a date-only string or ISO timestamp. */
export function eventDay(value: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value.slice(0, 10) : helsinkiToday(date);
}

export function addDays(day: string, days: number): string {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** True once the event's last day is before `today` (Helsinki day). */
export function isEventPast(event: DatedEvent, today: string = helsinkiToday()): boolean {
  return eventDay(event.end || event.start) < today;
}

export type EventStatus = "draft" | "verified" | "published" | "cancelled" | "ended";

/** Effective status: an explicit cancelled/draft wins, otherwise the
 *  Helsinki calendar decides published vs ended. */
export function eventStatus(
  event: DatedEvent & { status?: EventStatus },
  today: string = helsinkiToday(),
): EventStatus {
  if (event.status === "cancelled" || event.status === "draft") return event.status;
  return isEventPast(event, today) ? "ended" : "published";
}

export function isEventOngoing(event: DatedEvent, today: string = helsinkiToday()): boolean {
  return eventDay(event.start) < today && !isEventPast(event, today);
}

/**
 * "This week" membership: starts within the next 7 days (today..today+7) or
 * is already ongoing. Past events never qualify.
 */
export function isThisWeek(event: DatedEvent & { status?: EventStatus }, today: string = helsinkiToday()): boolean {
  if (event.status === "cancelled" || event.status === "draft") return false;
  if (isEventPast(event, today)) return false;
  const start = eventDay(event.start);
  return start < today || start <= addDays(today, 7);
}

/**
 * Listing order: events starting from today onwards first, by start day
 * (then end day); already-ongoing events after them, soonest-ending first.
 * Past events are excluded.
 */
export function sortEventsForListing<T extends DatedEvent & { status?: EventStatus }>(events: T[], today: string = helsinkiToday()): T[] {
  const visible = events.filter((event) => event.status !== "cancelled" && event.status !== "draft");
  const starting = visible
    .filter((event) => eventDay(event.start) >= today)
    .sort((a, b) => eventDay(a.start).localeCompare(eventDay(b.start)) || eventDay(a.end || a.start).localeCompare(eventDay(b.end || b.start)));
  const ongoing = visible
    .filter((event) => isEventOngoing(event, today))
    .sort((a, b) => eventDay(a.end || a.start).localeCompare(eventDay(b.end || b.start)) || eventDay(a.start).localeCompare(eventDay(b.start)));
  return [...starting, ...ongoing];
}

/**
 * "This week" selection: events starting in the next 7 days first (by start
 * day), then ongoing events (soonest-ending first), capped at `limit`.
 */
export function selectThisWeek<T extends DatedEvent & { status?: EventStatus }>(events: T[], today: string = helsinkiToday(), limit = 6): T[] {
  return sortEventsForListing(events.filter((event) => isThisWeek(event, today)), today).slice(0, limit);
}

/** Merge curated + CMS events, deduped by id; the curated entry wins. */
export function mergeEvents<A extends { id: string }, B extends { id: string }>(curated: A[], managed: B[]): (A | B)[] {
  const curatedIds = new Set(curated.map((event) => event.id));
  return [...curated, ...managed.filter((event) => !curatedIds.has(event.id))];
}

/** Localized event location; falls back to English, then the raw location. */
export function eventLocation(
  event: { location: string; locationByLocale?: Partial<Record<EventLocale, string>> },
  locale: EventLocale,
): string {
  return event.locationByLocale?.[locale]?.trim() || event.locationByLocale?.en?.trim() || event.location;
}

/** Localized numeric date, e.g. fi/de "31.12.2026", en/es "31/12/2026". */
export function formatEventDate(value: string, locale: EventLocale): string {
  const day = eventDay(value);
  return new Intl.DateTimeFormat(intlLocale[locale], {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${day}T12:00:00Z`));
}

/** Localized date or date range; a single day is shown once. */
export function formatEventRange(start: string, end: string | undefined, locale: EventLocale): string {
  const first = formatEventDate(start, locale);
  if (!end || eventDay(end) === eventDay(start)) return first;
  return `${first} – ${formatEventDate(end, locale)}`;
}
