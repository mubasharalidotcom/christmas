// Year-aware title/description metadata for the year-rolling pages.
// Consumed by lib/seo-meta.js (pageMeta -> dynamicMeta).
//
// NOTE: This file previously also contained HTML generators (buildFridaysPage,
// buildDatesPage, buildFridayChangesPage, buildThanksgivingPlanPage) behind a
// DYNAMIC_PAGES registry. On 2026-09-15 they were removed as verified dead
// code: nothing in the app imported DYNAMIC_PAGES (page HTML comes from the
// lib/pages registry + the token engine in lib/dynamic.js).

import { christmasWeekdayName, thanksgiving } from "./christmas-year.js";

const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function thanksgivingGap(year) {
  const tg = thanksgiving(year);
  const start = Date.UTC(year, tg.monthIndex, tg.day);
  const end = Date.UTC(year, 11, 25);
  return Math.round((end - start) / 86400000);
}

export function dynamicMeta(base, year) {
  const y = year;
  const wd = christmasWeekdayName(y);
  const tg = thanksgiving(y);
  const gap = thanksgivingGap(y);
  const tgLabel = `${SHORT[tg.monthIndex]} ${tg.day}`;
  switch (base) {
    case "how-many-fridays-until-christmas":
      return {
        title: `How Many Fridays Until Christmas ${y}? Full Date List`,
        description: `See the live number of Fridays until Christmas ${y}, plus every Friday calendar date between now and December 25.`,
      };
    case "dates":
      return {
        title: `Christmas Dates ${y}: Advent, Christmas Eve and More`,
        description: `Every key date in the ${y} Christmas season, from Advent to Christmas Eve and Christmas Day on ${wd}, December 25.`,
      };
    case "christmas-friday-what-changes":
      return {
        title: `Christmas ${y} Falls on a ${wd}. Here Is What That Changes`,
        description: `Christmas ${y} is ${wd}, December 25. See how that placement shapes the holiday stretch, leave, and travel.`,
      };
    case "thanksgiving-to-christmas-plan":
      return {
        title: `Thanksgiving to Christmas Is ${gap} Days in ${y}: The Sprint Plan`,
        description: `In ${y} Thanksgiving is ${tgLabel} and Christmas is December 25 — a ${gap}-day stretch. A calm plan for the finish.`,
      };
    default:
      return null;
  }
}
