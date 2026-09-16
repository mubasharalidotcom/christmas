// Central dynamic engine for all 52 static pages.
// At render time this computes the current target year, the live countdown,
// and year-correct weekday/date labels, then rewrites each page's static HTML
// tokens (2026 -> yearNow, Christmas weekday, key dates, day counts, etc.)
// so the whole site rolls to the next Christmas automatically after Dec 25.

import { computeCountdown } from "./countdown.js";
import {
  christmasWeekdayName,
  christmasEveWeekdayName,
  adventLabel,
  thanksgivingLabel,
  thanksgiving,
  advent,
} from "./christmas-year.js";

// ---------------- context ----------------

export function targetYearFrom(date = new Date()) {
  const nowParts = {
    year: date.getFullYear(),
    month: date.getMonth() + 1, // 1-based
    day: date.getDate(),
  };
  // After Dec 25 roll to the next year (Option A - same URL).
  return nowParts.year + (nowParts.month === 12 && nowParts.day > 25 ? 1 : 0);
}

export function buildContext(date = new Date()) {
  const year = targetYearFrom(date);
  const cd = computeCountdown(); // live values (America/New_York)
  const christmas = christmasWeekdayName(year);
  const eve = christmasEveWeekdayName(year);
  return {
    year,
    christmas,
    eve,
    advent: adventLabel(year),
    thanksgiving: thanksgivingLabel(year),
    days: cd.days,
    weeks: cd.weeks,
    weeksR: cd.weeksR,
    months: cd.months,
    monthsR: cd.monthsR,
    sleeps: cd.sleeps,
    hoursAlt: cd.hoursAlt,
    minutesAlt: cd.minutesAlt,
    secondsAlt: cd.secondsAlt,
    totalHours: cd.totalHours,
    totalMinutes: cd.totalMinutes,
    totalSeconds: cd.totalSeconds,
    weekday: cd.weekday,
  };
}

// ---------------- small helpers ----------------

// Replace only the top-level year token, never a range like "2026-2027".
const yearRe = (y) => new RegExp(`(?<![0-9])${y}(?![0-9])`, "g");

// ---------------- token transform ----------------

// Applies safe, content-aware replacements to a page's raw HTML.
// `html` is the raw JS-module source OR the already-unwrapped HTML string;
// we operate on the unwrapped string for correctness.
export function applyDynamic(html, ctx, slug = "") {
  let out = html;

  const y = ctx.year;
  const tg = thanksgiving(y);
  const adv = advent(y);

  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const fmtLong = (d) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;

  const bfDate = new Date(Date.UTC(y, tg.monthIndex, tg.day + 1));
  const sbsDate = new Date(Date.UTC(y, tg.monthIndex, tg.day + 2));
  const cmDate = new Date(Date.UTC(y, tg.monthIndex, tg.day + 4));
  const givingTuesdayDate = new Date(Date.UTC(y, tg.monthIndex, tg.day + 5));

  // Last given weekday (getUTCDay numbering) before Christmas Day of year y.
  const lastWeekdayBeforeChristmas = (dow) => {
    const d = new Date(Date.UTC(y, 11, 24));
    while (d.getUTCDay() !== dow) d.setUTCDate(d.getUTCDate() - 1);
    return d;
  };

  const adv1Minus1 = new Date(Date.UTC(y, adv.monthIndex, adv.day - 1));
  const adv1Plus6 = new Date(Date.UTC(y, adv.monthIndex, adv.day + 6));
  const adv2 = new Date(Date.UTC(y, adv.monthIndex, adv.day + 7));
  const adv2Plus6 = new Date(Date.UTC(y, adv.monthIndex, adv.day + 13));
  const adv3 = new Date(Date.UTC(y, adv.monthIndex, adv.day + 14));
  const adv3Plus6 = new Date(Date.UTC(y, adv.monthIndex, adv.day + 20));
  const adv4 = new Date(Date.UTC(y, adv.monthIndex, adv.day + 21));

  // 0) Direct mustache tokens
  const weekendsCount = ctx.weekday?.weekends ?? Math.floor(ctx.days / 7);
  const saturdaysCount = ctx.weekday?.saturdays ?? Math.floor(ctx.days / 7);
  const sundaysCount = ctx.weekday?.sundays ?? Math.floor(ctx.days / 7);
  const mondaysCount = ctx.weekday?.mondays ?? Math.floor(ctx.days / 7);
  const tuesdaysCount = ctx.weekday?.tuesdays ?? Math.floor(ctx.days / 7);
  const wednesdaysCount = ctx.weekday?.wednesdays ?? Math.floor(ctx.days / 7);
  const thursdaysCount = ctx.weekday?.thursdays ?? Math.floor(ctx.days / 7);
  const fridaysCount = ctx.weekday?.fridays ?? Math.floor(ctx.days / 7);
  const weekdaysCount = Math.max(0, ctx.days - (weekendsCount * 2));

  const now = new Date();
  const currentMonth = now.getMonth();
  const monthsToJuly = currentMonth <= 6 ? 6 - currentMonth : (18 - currentMonth);
  const monthsLeft = Math.max(1, Math.round(ctx.days / 30.4));
  const monthlySaving = Math.round(1000 / monthsLeft);

  // ---- New Year family (rolls Jan 1; independent of the Christmas target year) ----
  // Anchored to America/New_York — the SAME reference date the Christmas
  // countdown engine uses — so cross-page numbers always agree.
  const DAYNAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const anchorParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const utcY = Number(anchorParts.find((p) => p.type === "year").value);
  const utcM = Number(anchorParts.find((p) => p.type === "month").value) - 1;
  const utcD = Number(anchorParts.find((p) => p.type === "day").value);
  const isNewYearsDay = utcM === 0 && utcD === 1;
  const nyYear = isNewYearsDay ? utcY : utcY + 1;
  const nyDate = new Date(Date.UTC(nyYear, 0, 1));
  const nyDays = isNewYearsDay ? 0 : Math.round((Date.UTC(nyYear, 0, 1) - Date.UTC(utcY, utcM, utcD)) / 86400000);
  const nyEveYear = nyYear - 1;
  const nyEveDate = new Date(Date.UTC(nyEveYear, 11, 31));
  const nyWeekday = DAYNAMES[nyDate.getUTCDay()];
  const nyEveWeekday = DAYNAMES[nyEveDate.getUTCDay()];

  // ---- Calendar-year family (ISO weeks, day-of-year, business days) ----
  const isLeap = (yy) => (yy % 4 === 0 && yy % 100 !== 0) || yy % 400 === 0;
  const isoWeeksInYear = (yy) => {
    const dow = new Date(Date.UTC(yy, 0, 1)).getUTCDay();
    return dow === 4 || (isLeap(yy) && dow === 3) ? 53 : 52;
  };
  const isoWeekOf = (dt) => {
    const d = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return {
      week: Math.ceil(((d - yearStart) / 86400000 + 1) / 7),
      isoYear: d.getUTCFullYear(),
    };
  };
  const businessDaysInYear = (yy) => {
    let n = 0;
    const d = new Date(Date.UTC(yy, 0, 1));
    while (d.getUTCFullYear() === yy) {
      const dow = d.getUTCDay();
      if (dow !== 0 && dow !== 6) n += 1;
      d.setUTCDate(d.getUTCDate() + 1);
    }
    return n;
  };
  const calYear = utcY;
  const calDays = isLeap(calYear) ? 366 : 365;
  const dayOfYear = Math.floor((Date.UTC(utcY, utcM, utcD) - Date.UTC(utcY, 0, 1)) / 86400000) + 1;
  const weekInfo = isoWeekOf(new Date(Date.UTC(utcY, utcM, utcD)));
  const weekNumber = weekInfo.week;
  const totalIsoWeeks = isoWeeksInYear(calYear);
  // Late-December edge: ISO week 1 can belong to the NEXT ISO year, in which
  // case there are no full weeks left in the calendar year.
  const weeksLeftInYear = weekInfo.isoYear !== calYear ? 0 : totalIsoWeeks - weekNumber;
  const calBusinessDays = businessDaysInYear(calYear);

  out = out.replace(/\{\{DAYS\}\}/g, String(ctx.days));
  out = out.replace(/\{\{DAYS_MINUS_1\}\}/g, String(Math.max(0, ctx.days - 1)));
  out = out.replace(/\{\{DAYS_MINUS_10\}\}/g, String(Math.max(0, ctx.days - 10)));
  out = out.replace(/\{\{YEAR\}\}/g, String(ctx.year));
  out = out.replace(/\{\{YEAR_PLUS_1\}\}/g, String(ctx.year + 1));
  out = out.replace(/\{\{CHRISTMAS_WEEKDAY\}\}/g, String(ctx.christmas));
  out = out.replace(/\{\{EVE_WEEKDAY\}\}/g, String(ctx.eve));
  out = out.replace(/\{\{ADVENT_DATE\}\}/g, String(ctx.advent));
  out = out.replace(/\{\{THANKSGIVING_DATE\}\}/g, String(ctx.thanksgiving));
  out = out.replace(/\{\{WEEKS\}\}/g, String(ctx.weeksR || Math.ceil(ctx.days / 7)));
  out = out.replace(/\{\{WEEKS_PRECISE\}\}/g, `${Math.floor(ctx.days / 7)} weeks and ${ctx.days % 7} days`);
  out = out.replace(/\{\{MONTHS\}\}/g, String(ctx.monthsR || (ctx.days / 30.4).toFixed(1)));
  out = out.replace(/\{\{HOURS\}\}/g, String(ctx.hoursAlt || (ctx.days * 24).toLocaleString()));
  out = out.replace(/\{\{MINUTES\}\}/g, String(ctx.minutesAlt || (ctx.days * 1440).toLocaleString()));
  out = out.replace(/\{\{MINUTES_MINUS_1440\}\}/g, Math.max(0, (ctx.totalMinutes ?? ctx.days * 1440) - 1440).toLocaleString());
  out = out.replace(/\{\{SECONDS\}\}/g, String(ctx.secondsAlt || (ctx.days * 86400).toLocaleString()));
  // Raw integer totals (no locale commas) — used where valid JSON/number
  // output is required, e.g. the /christmas-countdown-api/ response examples.
  out = out.replace(/\{\{TOTAL_HOURS\}\}/g, String(ctx.totalHours ?? ctx.days * 24));
  out = out.replace(/\{\{TOTAL_MINUTES\}\}/g, String(ctx.totalMinutes ?? ctx.days * 1440));
  out = out.replace(/\{\{TOTAL_SECONDS\}\}/g, String(ctx.totalSeconds ?? ctx.days * 86400));
  out = out.replace(/\{\{WEEKENDS\}\}/g, String(weekendsCount));
  out = out.replace(/\{\{WEEKENDS_DAYS\}\}/g, String(weekendsCount * 2));
  out = out.replace(/\{\{SATURDAYS\}\}/g, String(saturdaysCount));
  out = out.replace(/\{\{SUNDAYS\}\}/g, String(sundaysCount));
  out = out.replace(/\{\{SATURDAYS_PLUS_SUNDAYS\}\}/g, String(saturdaysCount + sundaysCount));
  out = out.replace(/\{\{MONDAYS\}\}/g, String(mondaysCount));
  out = out.replace(/\{\{FRIDAYS\}\}/g, String(fridaysCount));
  out = out.replace(/\{\{FRIDAYS_MINUS_1\}\}/g, String(Math.max(0, fridaysCount - 1)));
  out = out.replace(/\{\{WEEKDAYS\}\}/g, String(weekdaysCount));
  out = out.replace(/\{\{BLACK_FRIDAY_DATE\}\}/g, fmtLong(bfDate));
  out = out.replace(/\{\{BLACK_FRIDAY_DATE_PLUS_1\}\}/g, fmtLong(sbsDate));
  out = out.replace(/\{\{CYBER_MONDAY_DATE\}\}/g, fmtLong(cmDate));
  out = out.replace(/\{\{MONTHS_TO_JULY\}\}/g, String(monthsToJuly));
  out = out.replace(/\{\{MONTHLY_SAVING\}\}/g, '$' + String(monthlySaving));
  out = out.replace(/\{\{ADVENT_2ND\}\}/g, fmtLong(adv2));
  out = out.replace(/\{\{ADVENT_3RD\}\}/g, fmtLong(adv3));
  out = out.replace(/\{\{ADVENT_4TH\}\}/g, fmtLong(adv4));
  out = out.replace(/\{\{ADVENT_DATE_MINUS_1\}\}/g, fmtLong(adv1Minus1));
  out = out.replace(/\{\{ADVENT_DATE_PLUS_6\}\}/g, fmtLong(adv1Plus6));
  out = out.replace(/\{\{ADVENT_2ND_PLUS_6\}\}/g, fmtLong(adv2Plus6));
  out = out.replace(/\{\{ADVENT_3RD_PLUS_6\}\}/g, fmtLong(adv3Plus6));
  out = out.replace(/\{\{TUESDAYS\}\}/g, String(tuesdaysCount));
  out = out.replace(/\{\{WEDNESDAYS\}\}/g, String(wednesdaysCount));
  out = out.replace(/\{\{THURSDAYS\}\}/g, String(thursdaysCount));
  out = out.replace(/\{\{GIVING_TUESDAY_DATE\}\}/g, fmtLong(givingTuesdayDate));
  out = out.replace(/\{\{LAST_TUESDAY_DATE\}\}/g, fmtLong(lastWeekdayBeforeChristmas(2)));
  out = out.replace(/\{\{LAST_WEDNESDAY_DATE\}\}/g, fmtLong(lastWeekdayBeforeChristmas(3)));
  out = out.replace(/\{\{LAST_THURSDAY_DATE\}\}/g, fmtLong(lastWeekdayBeforeChristmas(4)));
  out = out.replace(/\{\{NY_DAYS\}\}/g, String(nyDays));
  out = out.replace(/\{\{NY_WEEKS\}\}/g, String(Math.floor(nyDays / 7)));
  out = out.replace(/\{\{NY_HOURS\}\}/g, (nyDays * 24).toLocaleString("en-US"));
  out = out.replace(/\{\{NY_YEAR\}\}/g, String(nyYear));
  out = out.replace(/\{\{NY_EVE_YEAR\}\}/g, String(nyEveYear));
  out = out.replace(/\{\{NY_WEEKDAY\}\}/g, nyWeekday);
  out = out.replace(/\{\{NY_EVE_WEEKDAY\}\}/g, nyEveWeekday);
  out = out.replace(/\{\{NY_DATE\}\}/g, fmtLong(nyDate));
  out = out.replace(/\{\{NY_EVE_DATE\}\}/g, fmtLong(nyEveDate));
  out = out.replace(/\{\{CAL_YEAR\}\}/g, String(calYear));
  out = out.replace(/\{\{CAL_YEAR_PLUS_1\}\}/g, String(calYear + 1));
  out = out.replace(/\{\{WEEK_NUMBER\}\}/g, String(weekNumber));
  out = out.replace(/\{\{TOTAL_ISO_WEEKS\}\}/g, String(totalIsoWeeks));
  out = out.replace(/\{\{WEEKS_LEFT\}\}/g, String(weeksLeftInYear));
  out = out.replace(/\{\{DAY_OF_YEAR\}\}/g, String(dayOfYear));
  out = out.replace(/\{\{DAYS_LEFT_IN_YEAR\}\}/g, String(calDays - dayOfYear));
  out = out.replace(/\{\{CAL_DAYS\}\}/g, String(calDays));
  out = out.replace(/\{\{CAL_BUSINESS_DAYS\}\}/g, String(calBusinessDays));
  out = out.replace(/\{\{CAL_WEEKEND_DAYS\}\}/g, String(calDays - calBusinessDays));
  const wdCounts = [mondaysCount, tuesdaysCount, wednesdaysCount, thursdaysCount, fridaysCount];
  out = out.replace(/\{\{WEEKDAY_COUNT_MIN\}\}/g, String(Math.min(...wdCounts)));
  out = out.replace(/\{\{WEEKDAY_COUNT_MAX\}\}/g, String(Math.max(...wdCounts)));


  // 1) Christmas Day weekday: "Friday, December 25" and "Friday, Dec. 25"
  out = out.replace(/Thursday, December 25/g, `${ctx.christmas}, December 25`);
  out = out.replace(/Friday, December 25/g, `${ctx.christmas}, December 25`);
  out = out.replace(/Saturday, December 25/g, `${ctx.christmas}, December 25`);
  out = out.replace(/Sunday, December 25/g, `${ctx.christmas}, December 25`);
  out = out.replace(/Monday, December 25/g, `${ctx.christmas}, December 25`);
  out = out.replace(/Tuesday, December 25/g, `${ctx.christmas}, December 25`);
  out = out.replace(/Wednesday, December 25/g, `${ctx.christmas}, December 25`);
  out = out.replace(/Thursday, Dec. 25/g, `${ctx.christmas}, Dec. 25`);
  out = out.replace(/Friday, Dec. 25/g, `${ctx.christmas}, Dec. 25`);
  out = out.replace(/Saturday, Dec. 25/g, `${ctx.christmas}, Dec. 25`);
  out = out.replace(/Sunday, Dec. 25/g, `${ctx.christmas}, Dec. 25`);
  out = out.replace(/Monday, Dec. 25/g, `${ctx.christmas}, Dec. 25`);
  out = out.replace(/Tuesday, Dec. 25/g, `${ctx.christmas}, Dec. 25`);
  out = out.replace(/Wednesday, Dec. 25/g, `${ctx.christmas}, Dec. 25`);

  // 2) Christmas Eve weekday: "Thursday, December 24"
  const eveAll = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  for (const w of eveAll) {
    out = out.replace(new RegExp(`${w}, December 24`, "g"), `${ctx.eve}, December 24`);
    out = out.replace(new RegExp(`${w}, Dec. 24`, "g"), `${ctx.eve}, Dec. 24`);
  }

  // 3) Christmas weekday references as plain day names near "Christmas"
  //    e.g. "Christmas Day falls on Friday" / "Christmas 2026 on a Friday"
  out = out.replace(/\bChristmas (?:Day )?falls on (?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)/g,
    `Christmas Day falls on ${ctx.christmas}`);
  out = out.replace(/\bChristmas (\d{4}) (?:falls|lands|comes) on a (?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)/g,
    `Christmas ${ctx.year} falls on a ${ctx.christmas}`);
  out = out.replace(/\bon a (?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), December 25/g,
    `on a ${ctx.christmas}, December 25`);

  // 4) top-level year token -> current year
  out = out.replace(yearRe(2026), String(ctx.year));

  // 5) Advent + Thanksgiving day labels -> year-correct dates.
  //    Year-independent: replace the trailing month/day wherever the phrase
  //    "Advent ... Nov/Dec NN" or "Thanksgiving ... Nov NN" appears.
  out = out.replace(
    /(Advent[^<]*?(?:Nov(?:ember)?|Dec(?:ember)?) \d{1,2})/g,
    (m) => m.replace(/(?:Nov(?:ember)?|Dec(?:ember)?) \d{1,2}$/, ctx.advent)
  );
  out = out.replace(
    /(Thanksgiving[^<]*?Nov(?:ember)? \d{1,2})/g,
    (m) => m.replace(/Nov(?:ember)? \d{1,2}$/, ctx.thanksgiving)
  );

  out = applyCountPatches(out, ctx, slug);

  return out;
}

// ============ EXPERIMENTAL per-slug count rewrites ============
// Many pages bake in count values (117/118 days, 17 Fridays, etc). We expose
// a slug-keyed hook so pages can be kept accurate without editing every file.
// Returns the updated html. Intentionally conservative.

// Per-slug "answer of record" replacements so the headline count (which changes
// every day) stays live.
export function applyCountPatches(html, ctx, slug) {
  const d = ctx.days;          // days until Christmas
  const eve = Math.max(0, d - 1);
  const w = ctx.weekday;
  const baseSlug = slug.replace(/-\d{4}$/, "");

  const table = {
    "how-many-days-until-christmas-eve": [
      ["117 days until Christmas Eve", `${eve} days until Christmas Eve`],
      ["117 sleeps until Christmas Eve", `${eve} sleeps until Christmas Eve`],
      ["117 days", `${eve} days`],
      ["118 days", `${d} days`],
    ],
    "how-many-fridays-until-christmas": [
      ["17 Fridays", `${w.fridays} Fridays`],
      ["16 Fridays", `${w.fridays} Fridays`],
    ],
    "how-many-mondays-until-christmas": [
      ["17 Mondays", `${w.mondays} Mondays`],
      ["16 Mondays", `${w.mondays} Mondays`],
    ],
    "how-many-saturdays-until-christmas": [
      ["17 Saturdays", `${w.saturdays} Saturdays`],
      ["16 Saturdays", `${w.saturdays} Saturdays`],
    ],
    "how-many-sundays-until-christmas": [
      ["17 Sundays", `${w.sundays} Sundays`],
      ["16 Sundays", `${w.sundays} Sundays`],
    ],
    "how-many-weekends-until-christmas": [
      ["17 weekends", `${w.weekends} weekends`],
      ["16 weekends", `${w.weekends} weekends`],
      ["17 Saturdays", `${w.saturdays} Saturdays`],
    ],
    "how-many-months-until-christmas": [
      ["3.9 months", `${ctx.monthsR} months`],
      ["3.88 months", `${ctx.months} months`],
      ["4 months", `${ctx.monthsR} months`],
    ],
    "how-many-weeks-until-christmas": [
      ["16.9 weeks", `${ctx.weeksR} weeks`],
      ["16.86 weeks", `${ctx.weeks} weeks`],
      ["17 weeks", `${Math.ceil(d / 7)} weeks`],
    ],
    "how-many-sleeps-until-christmas": [
      ["118 sleeps", `${d} sleeps`],
      ["117 sleeps", `${d} sleeps`],
      ["118 days", `${d} days`],
    ],
    "how-many-hours-until-christmas": [
      ["2,820 hours", `${ctx.hoursAlt} hours`],
      ["2,832 hours", `${ctx.hoursAlt} hours`],
    ],
    "how-many-minutes-until-christmas": [
      ["169,920 minutes", `${ctx.minutesAlt} minutes`],
      ["169,000 minutes", `${ctx.minutesAlt} minutes`],
    ],
    "how-many-seconds-until-christmas": [
      ["10.2 million seconds", `${ctx.secondsAlt} seconds`],
      ["10.1 million seconds", `${ctx.secondsAlt} seconds`],
      ["10,195,200 seconds", `${ctx.secondsAlt} seconds`],
    ],
    "weekdays-until-christmas": [
      ["84 weekdays", `${w.mondays + w.tuesdays + w.wednesdays + w.thursdays + w.fridays} weekdays`],
    ],
    "100-days-until-christmas": [
      ["118 days", `${d} days`],
    ],
  };

  const rules = table[baseSlug] || table[slug];
  if (!rules) return html;
  let out = html;
  for (const [search, rep] of rules) {
    out = out.split(search).join(rep);
  }
  return out;
}
