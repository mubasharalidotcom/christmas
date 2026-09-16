// High-Precision Christmas Countdown Engine with Country & Time Zone Auto-Detection
export const DAY_MS = 86400000;
export const HOUR_MS = 3600000;
export const MINUTE_MS = 60000;

export const DEFAULT_ZONE = "America/New_York";

/**
 * Auto-detect user's device/browser IANA time zone.
 * Falls back to America/New_York for SSR or unsupported environments.
 */
export function getUserTimeZone() {
  if (typeof Intl !== "undefined" && Intl.DateTimeFormat) {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) return tz;
    } catch (e) {}
  }
  return DEFAULT_ZONE;
}

/**
 * Friendly country and timezone label mapping
 */
const ZONE_COUNTRY_MAP = {
  "Asia/Karachi": { country: "Pakistan", code: "PKT", flag: "🇵🇰" },
  "Asia/Kolkata": { country: "India", code: "IST", flag: "🇮🇳" },
  "Asia/Dhaka": { country: "Bangladesh", code: "BST", flag: "🇧🇩" },
  "Europe/London": { country: "United Kingdom", code: "GMT", flag: "🇬🇧" },
  "America/New_York": { country: "United States (Eastern)", code: "EST", flag: "🇺🇸" },
  "America/Chicago": { country: "United States (Central)", code: "CST", flag: "🇺🇸" },
  "America/Denver": { country: "United States (Mountain)", code: "MST", flag: "🇺🇸" },
  "America/Los_Angeles": { country: "United States (Pacific)", code: "PST", flag: "🇺🇸" },
  "America/Toronto": { country: "Canada (Eastern)", code: "EST", flag: "🇨🇦" },
  "America/Vancouver": { country: "Canada (Pacific)", code: "PST", flag: "🇨🇦" },
  "Australia/Sydney": { country: "Australia (Sydney)", code: "AEDT", flag: "🇦🇺" },
  "Australia/Melbourne": { country: "Australia (Melbourne)", code: "AEDT", flag: "🇦🇺" },
  "Australia/Brisbane": { country: "Australia (Brisbane)", code: "AEST", flag: "🇦🇺" },
  "Australia/Perth": { country: "Australia (Perth)", code: "AWST", flag: "🇦🇺" },
  "Pacific/Auckland": { country: "New Zealand", code: "NZDT", flag: "🇳🇿" },
  "Asia/Dubai": { country: "United Arab Emirates", code: "GST", flag: "🇦🇪" },
  "Asia/Riyadh": { country: "Saudi Arabia", code: "AST", flag: "🇸🇦" },
  "Europe/Berlin": { country: "Germany", code: "CET", flag: "🇩🇪" },
  "Europe/Paris": { country: "France", code: "CET", flag: "🇫🇷" },
  "Europe/Rome": { country: "Italy", code: "CET", flag: "🇮🇹" },
  "Europe/Madrid": { country: "Spain", code: "CET", flag: "🇪🇸" },
  "Europe/Amsterdam": { country: "Netherlands", code: "CET", flag: "🇳🇱" },
  "Europe/Dublin": { country: "Ireland", code: "GMT", flag: "🇮🇪" },
  "Asia/Singapore": { country: "Singapore", code: "SGT", flag: "🇸🇬" },
  "Asia/Tokyo": { country: "Japan", code: "JST", flag: "🇯🇵" },
  "Asia/Hong_Kong": { country: "Hong Kong", code: "HKT", flag: "🇭🇰" },
  "Africa/Johannesburg": { country: "South Africa", code: "SAST", flag: "🇿🇦" },
  "America/Sao_Paulo": { country: "Brazil", code: "BRT", flag: "🇧🇷" },
  "America/Mexico_City": { country: "Mexico", code: "CST", flag: "🇲🇽" },
};

export function getTimeZoneInfo(tz) {
  const targetTz = tz || getUserTimeZone();
  if (ZONE_COUNTRY_MAP[targetTz]) {
    return {
      tz: targetTz,
      ...ZONE_COUNTRY_MAP[targetTz],
    };
  }

  // Fallback heuristic: format city name from IANA string (e.g. "Europe/Lisbon" -> "Lisbon")
  const parts = targetTz.split("/");
  const city = (parts[parts.length - 1] || targetTz).replace(/_/g, " ");
  
  // Format short timezone offset
  let code = "Local";
  try {
    const dStr = new Intl.DateTimeFormat("en-US", { timeZone: targetTz, timeZoneName: "short" }).format(new Date());
    const match = dStr.split(" ").pop();
    if (match) code = match;
  } catch (e) {}

  return {
    tz: targetTz,
    country: city,
    code,
    flag: "🌍",
  };
}

export function zoneParts(date, tz) {
  const timeZone = tz || getUserTimeZone();
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const parts = formatter.formatToParts(date);
  const values = {};
  for (const part of parts) {
    if (part.type !== "literal") values[part.type] = Number(part.value);
  }
  if (values.hour === 24) values.hour = 0;
  return values;
}

function zoneOffsetAt(utcMilliseconds, tz) {
  const values = zoneParts(new Date(utcMilliseconds), tz);
  const displayedAsUtc = Date.UTC(
    values.year, values.month - 1, values.day,
    values.hour, values.minute, values.second
  );
  const roundedUtc = utcMilliseconds - (utcMilliseconds % 1000);
  return displayedAsUtc - roundedUtc;
}

// Exported for the public /api/countdown route so it can compute the exact
// local midnight of any target year with the same DST-safe math.
export function zoneMidnight(year, monthIndex, day, tz) {
  const guess = Date.UTC(year, monthIndex, day, 0, 0, 0);
  return guess - zoneOffsetAt(guess, tz);
}

export function twoDigits(value) {
  return String(value).padStart(2, "0");
}

export function weekdayCounts(nowParts, targetYear) {
  let cursor = Date.UTC(nowParts.year, nowParts.month - 1, nowParts.day) + DAY_MS;
  const target = Date.UTC(targetYear, 11, 25);
  const counts = {
    sundays: 0, mondays: 0, tuesdays: 0, wednesdays: 0,
    thursdays: 0, fridays: 0, saturdays: 0, weekends: 0,
  };
  const keys = ["sundays", "mondays", "tuesdays", "wednesdays", "thursdays", "fridays", "saturdays"];
  while (cursor <= target) {
    const weekday = new Date(cursor).getUTCDay();
    counts[keys[weekday]] += 1;
    if (weekday === 6) counts.weekends += 1;
    cursor += DAY_MS;
  }
  return counts;
}

export function computeCountdown(tz) {
  const userTz = tz || getUserTimeZone();
  const now = new Date();
  const nowParts = zoneParts(now, userTz);
  const targetYear = nowParts.year + (nowParts.month === 12 && nowParts.day > 25 ? 1 : 0);
  const calendarToday = Date.UTC(nowParts.year, nowParts.month - 1, nowParts.day);
  const calendarTarget = Date.UTC(targetYear, 11, 25);
  const calendarDays = Math.max(0, Math.round((calendarTarget - calendarToday) / DAY_MS));
  
  // High-precision local midnight for the user's country / time zone
  const targetMidnightMs = zoneMidnight(targetYear, 11, 25, userTz);
  const remaining = Math.max(0, targetMidnightMs - now.getTime());
  
  const hours = Math.floor((remaining % DAY_MS) / HOUR_MS);
  const minutes = Math.floor((remaining % HOUR_MS) / MINUTE_MS);
  const seconds = Math.floor((remaining % MINUTE_MS) / 1000);
  const totalSeconds = Math.floor(remaining / 1000);
  const totalMinutes = totalSeconds / 60;
  const totalHours = totalMinutes / 60;

  const tzInfo = getTimeZoneInfo(userTz);

  return {
    year: targetYear,
    days: calendarDays,
    hours,
    minutes,
    seconds,
    weeks: (calendarDays / 7).toFixed(2),
    months: (calendarDays / 30.44).toFixed(2),
    fortnights: (calendarDays / 14).toFixed(2),
    weeksR: (calendarDays / 7).toFixed(1),
    monthsR: (calendarDays / 30.44).toFixed(1),
    fortnightsR: (calendarDays / 14).toFixed(1),
    sleeps: calendarDays,
    hoursAlt: Math.floor(totalHours).toLocaleString(),
    minutesAlt: Math.floor(totalMinutes).toLocaleString(),
    secondsAlt: totalSeconds.toLocaleString(),
    // Raw integer totals (additive; used by the public JSON API so the
    // documented Integer fields never contain locale formatting).
    totalHours: Math.floor(totalHours),
    totalMinutes: Math.floor(totalMinutes),
    totalSeconds: totalSeconds,
    weekday: weekdayCounts(nowParts, targetYear),
    timeZone: userTz,
    tzInfo,
  };
}
