// Year-aware Christmas helpers.
// Given a target year (e.g. 2026 or 2027), returns the correct weekday names
// and dates so the homepage stays factually accurate across the auto-rollover.

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SHORT_WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];
const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Weekday (0-6) for Dec 25 of the given year. 0=Sunday.
export function christmasWeekdayIndex(year) {
  return new Date(Date.UTC(year, 11, 25)).getUTCDay();
}
export function christmasWeekdayName(year) {
  return WEEKDAYS[christmasWeekdayIndex(year)];
}
export function christmasEveWeekdayName(year) {
  return WEEKDAYS[new Date(Date.UTC(year, 11, 24)).getUTCDay()];
}
export function christmasShortWeekday(year) {
  return SHORT_WEEKDAYS[christmasWeekdayIndex(year)];
}

// 4th Thursday of November (US Thanksgiving) for the given year.
export function thanksgiving(year) {
  // Nov 1 weekday
  const first = new Date(Date.UTC(year, 10, 1)).getUTCDay();
  // days until first Thursday (0-6), then +21 for the 4th Thursday
  const daysToThu = (4 - first + 7) % 7;
  return { monthIndex: 10, day: 1 + daysToThu + 21 };
}
export function thanksgivingLabel(year) {
  const t = thanksgiving(year);
  return `${SHORT_MONTHS[t.monthIndex]} ${t.day}`;
}
export function thanksgivingWeekday(year) {
  return "Thursday"; // always the 4th Thursday
}

// First Sunday of Advent: the Sunday between Nov 27 and Dec 3.
export function advent(year) {
  const nov27 = new Date(Date.UTC(year, 10, 27));
  const wd = nov27.getUTCDay(); // 0=Sun
  const daysToSun = (7 - wd) % 7; // 0 if Nov 27 is a Sunday
  const abs = Date.UTC(year, 10, 27 + daysToSun); // rolls into Dec when needed
  return { monthIndex: new Date(abs).getUTCMonth(), day: new Date(abs).getUTCDate() };
}
export function adventLabel(year) {
  const a = advent(year);
  return `${SHORT_MONTHS[a.monthIndex]} ${a.day}`;
}

// Milestone dates: N days before Christmas.
function beforeChristmas(year, daysBefore) {
  const d = new Date(Date.UTC(year, 11, 25 - daysBefore));
  return {
    monthIndex: d.getUTCMonth(),
    day: d.getUTCDate(),
    weekday: d.getUTCDay(),
  };
}
export function milestones(year) {
  const marks = [100, 90, 75, 50, 30];
  return marks.map((n) => {
    const m = beforeChristmas(year, n);
    return {
      days: n,
      label: `${SHORT_MONTHS[m.monthIndex]} ${m.day}`,
      short: `${SHORT_WEEKDAYS[m.weekday]}, ${SHORT_MONTHS[m.monthIndex]} ${m.day}`,
    };
  });
}

// Full key-dates table for the season.
export function keyDates(year) {
  const rows = [];
  const thx = thanksgiving(year);
  rows.push({ date: `${SHORT_MONTHS[thx.monthIndex]} ${thx.day}`, day: "Thursday", event: "Thanksgiving (US)" });
  const adv = advent(year);
  rows.push({ date: `${SHORT_MONTHS[adv.monthIndex]} ${adv.day}`, day: "Sunday", event: "First Sunday of Advent" });
  const santaEve = new Date(Date.UTC(year, 11, 5));
  rows.push({ date: `Dec 5`, day: WEEKDAYS[santaEve.getUTCDay()], event: "Saint Nicholas Eve" });
  const santa = new Date(Date.UTC(year, 11, 6));
  rows.push({ date: `Dec 6`, day: WEEKDAYS[santa.getUTCDay()], event: "Saint Nicholas Day" });
  const cocoa = new Date(Date.UTC(year, 11, 13));
  rows.push({ date: `Dec 13`, day: WEEKDAYS[cocoa.getUTCDay()], event: "National Cocoa Day" });
  const solstice = new Date(Date.UTC(year, 11, 21));
  rows.push({ date: `Dec 21`, day: WEEKDAYS[solstice.getUTCDay()], event: "Winter Solstice (shortest day)" });
  const eve = new Date(Date.UTC(year, 11, 24));
  rows.push({ date: `Dec 24`, day: WEEKDAYS[eve.getUTCDay()], event: "Christmas Eve" });
  rows.push({ date: `Dec 25`, day: WEEKDAYS[christmasWeekdayIndex(year)], event: "Christmas Day" });
  const boxing = new Date(Date.UTC(year, 11, 26));
  rows.push({ date: `Dec 26`, day: WEEKDAYS[boxing.getUTCDay()], event: "Boxing Day (UK/Canada)" });
  const nyEve = new Date(Date.UTC(year, 11, 31));
  rows.push({ date: `Dec 31`, day: WEEKDAYS[nyEve.getUTCDay()], event: "New Year's Eve" });
  const nyDay = new Date(Date.UTC(year + 1, 0, 1));
  rows.push({ date: `Jan 1`, day: WEEKDAYS[nyDay.getUTCDay()], event: "New Year's Day" });
  const epi = new Date(Date.UTC(year + 1, 0, 6));
  rows.push({ date: `Jan 6`, day: WEEKDAYS[epi.getUTCDay()], event: "Epiphany / Three Kings Day" });
  return rows;
}

// Day-of-week history table 2024-2030 with highlighted year.
export function weekdayHistory(currentYear) {
  const years = [2024, 2025, 2026, 2027, 2028, 2029, 2030];
  return years.map((y) => ({
    year: y,
    day: WEEKDAYS[christmasWeekdayIndex(y)],
    current: y === currentYear,
  }));
}

// Last and next occurrence of the same Christmas weekday (for "rare" notes).
export function weekdayHistoryRange(year) {
  const wd = christmasWeekdayIndex(year);
  let last = year - 1;
  while (christmasWeekdayIndex(last) !== wd) last -= 1;
  let next = year + 1;
  while (christmasWeekdayIndex(next) !== wd) next += 1;
  return { last, next };
}
