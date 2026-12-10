const YEAR = 2026;
const FIRST_DAY = 9;
const LAST_DAY = 25;
const TIME_ZONE = "America/New_York";
const DECEMBER_UTC_OFFSET = "-05:00";
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function dateOf(day) {
   return `${YEAR}-12-${String(day).padStart(2, "0")}`;
}

function isPreview(preview) {
   return /^\d{4}-\d{2}-\d{2}$/.test(preview ?? "");
}

function todayOf(preview) {
   if (isPreview(preview)) {
      return preview;
   }
   return new Date().toLocaleDateString("en-CA", { timeZone: TIME_ZONE });
}

function previewQueryOf(preview) {
   return isPreview(preview) ? `?date=${preview}` : "";
}

function isLocked(day, today) {
   return dateOf(day) > today;
}

function daysUntil(day, today) {
   return (Date.parse(dateOf(day)) - Date.parse(today)) / MS_PER_DAY;
}

function secondsUntil(day, preview) {
   const opensAt = Date.parse(`${dateOf(day)}T00:00:00${DECEMBER_UTC_OFFSET}`);
   const now = isPreview(preview) ? Date.parse(`${preview}T00:00:00${DECEMBER_UTC_OFFSET}`) : Date.now();
   return Math.max(0, Math.round((opensAt - now) / 1000));
}

function weekdayOf(day) {
   return new Date(YEAR, 11, day).toLocaleDateString("en-US", { weekday: "long" });
}

function photoOf(day) {
   return `/images/dec-${String(day).padStart(2, "0")}.jpg`;
}

module.exports = { FIRST_DAY, LAST_DAY, dateOf, todayOf, previewQueryOf, isLocked, daysUntil, secondsUntil, weekdayOf, photoOf };
