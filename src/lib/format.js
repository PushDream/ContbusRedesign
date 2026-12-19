// Locale-aware formatting shared by the search, results and booking pages.
import { fares } from "../data/content.js";

// The standard Polish route notes (from the shared fare data, plus the
// "bezpośrednio" default the data layer applies) mapped to their copy keys.
const STANDARD_NOTE_KEYS = new Map([
  ...fares.map((fare) => [fare.note, fare.id]),
  ["bezpośrednio", "direct"],
]);

/**
 * Shows a route note in the visitor's language. Only an exact standard note is
 * translated; any other note (a custom one from live data, an operator remark)
 * is returned unchanged rather than replaced with the route's usual label.
 */
export function localizeRouteNote(note, fareNotes) {
  if (!note) return note;
  const key = STANDARD_NOTE_KEYS.get(note);
  return (key && fareNotes?.[key]) || note;
}

/**
 * Picks the grammatical form for a count, e.g. Polish "1 wolne miejsce",
 * "3 wolne miejsca", "13 wolnych miejsc". `forms` is keyed by the
 * Intl.PluralRules categories the language uses (one, few, many, other).
 */
export function pluralize(count, locale, forms) {
  const category = new Intl.PluralRules(locale).select(count);
  return forms[category] ?? forms.other ?? forms.many ?? "";
}

const DATE_STYLES = {
  long: { weekday: "long", day: "numeric", month: "long", year: "numeric" },
  short: { weekday: "short", day: "numeric", month: "short", year: "numeric" },
};

/** Formats a YYYY-MM-DD travel date for display; returns the input if it cannot be parsed. */
export function formatTravelDate(isoDate, locale, style = "long") {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate || "")) return isoDate;
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString(locale, DATE_STYLES[style] || DATE_STYLES.long);
}
