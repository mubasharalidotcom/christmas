// Registry: maps each slug to its page content module in lib/pages/
// Each module exports { title, html }.
// CONTENT STATUS is marked per-file: some still copied-from-original,
// quick-win pages are being rewritten as original content.
import * as mondays from "./how-many-mondays-until-christmas-2026.js";
import * as tuesdays from "./how-many-tuesdays-until-christmas-2026.js";
import * as wednesdays from "./how-many-wednesdays-until-christmas-2026.js";
import * as thursdays from "./how-many-thursdays-until-christmas-2026.js";
import * as newyears from "./how-many-days-until-new-years.js";
import * as weeksinyear from "./how-many-weeks-in-a-year.js";
import * as sleeps from "./how-many-sleeps-until-christmas-2026.js";
import * as seconds from "./how-many-seconds-until-christmas-2026.js";
import * as about from "./about-us.js";
import * as methodology from "./countdown-methodology.js";
import * as fridays from "./how-many-fridays-until-christmas-2026.js";
import * as weekends from "./how-many-weekends-until-christmas-2026.js";
import * as weeks from "./how-many-weeks-until-christmas-2026.js";
import * as eve from "./how-many-days-until-christmas-eve-2026.js";
import * as months from "./how-many-months-until-christmas-2026.js";
import * as hours from "./how-many-hours-until-christmas-2026.js";
import * as minutes from "./how-many-minutes-until-christmas-2026.js";
import * as howlong from "./how-long-until-christmas.js";
import * as saturdays from "./how-many-saturdays-until-christmas-2026.js";
import * as sundays from "./how-many-sundays-until-christmas-2026.js";
import * as dates from "./dates.js";
import * as planning from "./planning.js";
import * as worldwide from "./worldwide-christmas-countdown.js";
import * as tools from "./christmas-tools.js";
import * as calendar from "./christmas-countdown-calendar-2026.js";
import * as kids from "./christmas-countdown-for-kids.js";
import * as shopping from "./shopping-days-until-christmas.js";
import * as api from "./christmas-countdown-api.js";
import * as weekdays from "./weekdays-until-christmas-2026.js";
import * as schoolbreak from "./how-many-days-until-christmas-break-for-school.js";
import * as decorstart from "./when-should-you-start-decorating-for-christmas.js";
import * as decontakedown from "./when-to-take-down-christmas-decorations-the-traditional-practical-dates.js";
import * as july from "./christmas-in-july-2026.js";
import * as whydec25 from "./why-is-christmas-on-december-25.js";
import * as advent from "./when-does-advent-start-2026.js";
import * as savings from "./christmas-savings-plan-2026.js";
import * as cardtimeline from "./christmas-card-timeline-2026.js";
import * as fridaychanges from "./christmas-2026-friday-what-changes.js";
import * as decoup from "./when-do-christmas-decorations-go-up.js";
import * as hundreddays from "./100-days-until-christmas-2026.js";
import * as worldcount from "./how-the-world-counts-down-to-christmas.js";
import * as twelvedays from "./twelve-days-of-christmas-explained.js";
import * as evetraditions from "./christmas-eve-traditions-worth-starting.js";
import * as paydays from "./how-many-paydays-until-christmas-2026.js";
import * as homemadeadvent from "./homemade-advent-calendar-ideas.js";
import * as thanksgiving from "./thanksgiving-to-christmas-2026-plan.js";
import * as seasonstart from "./when-does-christmas-season-start.js";
import * as shoppingtimeline from "./christmas-shopping-timeline-2026.js";
import * as worldcountries from "./christmas-around-the-world-20-countries.js";
import * as ordergifts from "./last-day-to-order-christmas-gifts-2026.js";
import * as giftbybudget from "./christmas-gift-ideas-by-budget-2026.js";
import * as bucketlist from "./christmas-bucket-list-50-things.js";
import * as traditions from "./traditions.js";
import * as contact from "./contact.js";
import * as privacy from "./privacy-policy.js";
import * as disclaimer from "./disclaimer.js";
import * as terms from "./terms-and-conditions.js";
import * as giftplanning from "./christmas-gift-planning-ideas.js";
import * as recipes from "./christmas-recipes-to-try.js";

const mods = {
  "christmas-gift-planning-ideas": giftplanning,
  "christmas-recipes-to-try": recipes,
  "how-many-mondays-until-christmas-2026": mondays,
  "how-many-tuesdays-until-christmas-2026": tuesdays,
  "how-many-wednesdays-until-christmas-2026": wednesdays,
  "how-many-thursdays-until-christmas-2026": thursdays,
  "how-many-days-until-new-years": newyears,
  "how-many-weeks-in-a-year": weeksinyear,
  "how-many-sleeps-until-christmas-2026": sleeps,
  "how-many-seconds-until-christmas-2026": seconds,
  "about-us": about,
  "countdown-methodology": methodology,
  "how-many-fridays-until-christmas-2026": fridays,
  "how-many-weekends-until-christmas-2026": weekends,
  "how-many-weeks-until-christmas-2026": weeks,
  "how-many-days-until-christmas-eve-2026": eve,
  "how-many-months-until-christmas-2026": months,
  "how-many-hours-until-christmas-2026": hours,
  "how-many-minutes-until-christmas-2026": minutes,
  "how-long-until-christmas": howlong,
  "how-many-saturdays-until-christmas-2026": saturdays,
  "how-many-sundays-until-christmas-2026": sundays,
  "dates": dates,
  "planning": planning,
  "worldwide-christmas-countdown": worldwide,
  "christmas-tools": tools,
  "christmas-countdown-calendar-2026": calendar,
  "christmas-countdown-for-kids": kids,
  "shopping-days-until-christmas": shopping,
  "christmas-countdown-api": api,
  "weekdays-until-christmas-2026": weekdays,
  "how-many-days-until-christmas-break-for-school": schoolbreak,
  "when-should-you-start-decorating-for-christmas": decorstart,
  "when-to-take-down-christmas-decorations-the-traditional-practical-dates": decontakedown,
  "christmas-in-july-2026": july,
  "why-is-christmas-on-december-25": whydec25,
  "when-does-advent-start-2026": advent,
  "christmas-savings-plan-2026": savings,
  "christmas-card-timeline-2026": cardtimeline,
  "christmas-friday-what-changes-2026": fridaychanges,
  "when-do-christmas-decorations-go-up": decoup,
  "100-days-until-christmas-2026": hundreddays,
  "how-the-world-counts-down-to-christmas": worldcount,
  "twelve-days-of-christmas-explained": twelvedays,
  "christmas-eve-traditions-worth-starting": evetraditions,
  "how-many-paydays-until-christmas-2026": paydays,
  "homemade-advent-calendar-ideas": homemadeadvent,
  "thanksgiving-to-christmas-plan-2026": thanksgiving,
  "when-does-christmas-season-start": seasonstart,
  "christmas-shopping-timeline-2026": shoppingtimeline,
  "christmas-around-the-world-20-countries": worldcountries,
  "last-day-to-order-christmas-gifts-2026": ordergifts,
  "christmas-gift-ideas-by-budget-2026": giftbybudget,
  "christmas-bucket-list-50-things": bucketlist,
  "traditions": traditions,
  "contact": contact,
  "privacy-policy": privacy,
  "disclaimer": disclaimer,
  "terms-and-conditions": terms,
};

export const pages = Object.fromEntries(
  Object.entries(mods).map(([slug, m]) => [slug, { title: m.title, html: m.html }])
);
