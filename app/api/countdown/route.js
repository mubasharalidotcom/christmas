// Public JSON API — implements exactly the contract documented on
// /christmas-countdown-api/ (schema table, query params and cache/CORS
// headers). Reuses the site's own countdown engine so the API and the
// website can never disagree.
//
// GET /api/countdown
//   ?timezone=Europe/London   optional IANA zone (default America/New_York)
//   ?year=2027                optional target year (default: next Dec 25)

import { NextResponse } from "next/server";
import { zoneParts, zoneMidnight, DEFAULT_ZONE, DAY_MS, HOUR_MS, MINUTE_MS } from "@/lib/countdown";
import { christmasWeekdayName } from "@/lib/christmas-year";

// Documented on the API page ("Current deployment semantic version").
const API_VERSION = "1.2.0";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
};

// Headers documented on the API page.
const CACHE_HEADERS = {
  "Cache-Control": "public, max-age=60, s-maxage=300",
  ...CORS_HEADERS,
};

function isValidTimeZone(tz) {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch (e) {
    return false;
  }
}

function jsonError(status, message) {
  return NextResponse.json({ error: message }, { status, headers: CORS_HEADERS });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  // --- timezone param ---
  const tz = searchParams.get("timezone") || DEFAULT_ZONE;
  if (!isValidTimeZone(tz)) {
    return jsonError(400, `Invalid IANA timezone "${String(tz).slice(0, 64)}". Example: ?timezone=Europe/London`);
  }

  // --- optional year param ---
  const yearParam = searchParams.get("year");
  let requestedYear = null;
  if (yearParam !== null) {
    if (!/^\d{4}$/.test(yearParam)) {
      return jsonError(400, `Invalid year "${yearParam}". Use a 4-digit year, e.g. ?year=2027`);
    }
    requestedYear = Number(yearParam);
    if (requestedYear < 2024 || requestedYear > 2100) {
      return jsonError(400, "Year out of supported range (2024-2100).");
    }
  }

  const now = new Date();
  const parts = zoneParts(now, tz);
  const pad = (n) => String(n).padStart(2, "0");
  const currentDate = `${parts.year}-${pad(parts.month)}-${pad(parts.day)}`;

  // Same rollover rule as the website: after local Dec 25, target next year.
  const autoYear = parts.year + (parts.month === 12 && parts.day > 25 ? 1 : 0);
  const targetYearValue = requestedYear ?? autoYear;
  const targetDate = `${targetYearValue}-12-25`;

  // Exact remaining time to local midnight of Dec 25 in the requested zone
  // (DST-safe; identical math to computeCountdown in lib/countdown.js).
  const targetMidnightMs = zoneMidnight(targetYearValue, 11, 25, tz);
  const remainingMs = Math.max(0, targetMidnightMs - now.getTime());

  // Whole calendar days between the local today and Dec 25 of the target year.
  const calendarToday = Date.UTC(parts.year, parts.month - 1, parts.day);
  const calendarTarget = Date.UTC(targetYearValue, 11, 25);
  const daysRemaining = Math.max(0, Math.round((calendarTarget - calendarToday) / DAY_MS));

  const payload = {
    apiVersion: API_VERSION,
    timezone: tz,
    currentDate,
    targetDate,
    targetWeekday: christmasWeekdayName(targetYearValue),
    daysRemaining,
    hoursRemaining: Math.floor(remainingMs / HOUR_MS),
    minutesRemaining: Math.floor(remainingMs / MINUTE_MS),
    secondsRemaining: Math.floor(remainingMs / 1000),
    isChristmasDay: currentDate === targetDate,
  };

  return NextResponse.json(payload, { headers: CACHE_HEADERS });
}

// CORS preflight so browser-based developers can call the API cross-origin,
// as documented on the API page.
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Accept, Content-Type",
    },
  });
}
