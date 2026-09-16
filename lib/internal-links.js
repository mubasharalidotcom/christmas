// Centralized internal-linking module (from the site's own CHUNK 02/04
// topical-authority blueprint). Every page gets a curated "Related" block with:
//   - pillar <-> cluster up/down links
//   - sibling semantic bridges
//   - money-page bridges (shopping, paydays, gifts, savings)
// This replaces the clone-style generic cross-linking and eliminates orphans.
//
// Targets are stored as BASE slugs. Year-rolling pages resolve to
// `/base-<yearNow>/`; static pages to `/base/`; home is `/`.

// Base slugs that carry a `-YYYY` suffix (these roll to the current year).
const YEAR_ROLLING = new Set([
  "100-days-until-christmas",
  "christmas-card-timeline",
  "christmas-countdown-calendar",
  "christmas-friday-what-changes",
  "christmas-gift-ideas-by-budget",
  "christmas-in-july",
  "christmas-savings-plan",
  "christmas-shopping-timeline",
  "how-many-days-until-christmas-eve",
  "how-many-fridays-until-christmas",
  "how-many-hours-until-christmas",
  "how-many-minutes-until-christmas",
  "how-many-mondays-until-christmas",
  "how-many-months-until-christmas",
  "how-many-paydays-until-christmas",
  "how-many-saturdays-until-christmas",
  "how-many-seconds-until-christmas",
  "how-many-sleeps-until-christmas",
  "how-many-sundays-until-christmas",
  "how-many-thursdays-until-christmas",
  "how-many-tuesdays-until-christmas",
  "how-many-wednesdays-until-christmas",
  "how-many-weekends-until-christmas",
  "how-many-weeks-until-christmas",
  "last-day-to-order-christmas-gifts",
  "thanksgiving-to-christmas-plan",
  "weekdays-until-christmas",
  "when-does-advent-start",
]);

// Home slug token.
const HOME = "";

// Per-page related links: { base, label }[]. base "" === home.
const RELATED = {
  // ---- P1 Core countdown ----
  "how-many-days-until-christmas-eve": [
    { base: HOME, label: "live Christmas countdown" },
    { base: "dates", label: "key Christmas-season dates" },
    { base: "when-does-advent-start", label: "when Advent starts" },
    { base: "how-many-days-until-christmas-break-for-school", label: "school break countdown" },
  ],

  // ---- P2 Units of time ----
  "how-many-weeks-until-christmas": [
    { base: HOME, label: "days until Christmas" },
    { base: "how-many-months-until-christmas", label: "months until Christmas" },
    { base: "how-many-hours-until-christmas", label: "hours, minutes and seconds" },
    { base: "how-many-weekends-until-christmas", label: "weekends until Christmas" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
  ],
  "how-many-months-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
    { base: "how-many-hours-until-christmas", label: "hours and minutes" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
  ],
  "how-many-hours-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "how-many-minutes-until-christmas", label: "minutes until Christmas" },
    { base: "how-many-seconds-until-christmas", label: "seconds until Christmas" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
  ],
  "how-many-minutes-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "how-many-hours-until-christmas", label: "hours until Christmas" },
    { base: "how-many-seconds-until-christmas", label: "seconds until Christmas" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
  ],
  "how-many-seconds-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "how-many-minutes-until-christmas", label: "minutes until Christmas" },
    { base: "how-many-hours-until-christmas", label: "hours until Christmas" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
  ],
  "how-many-sleeps-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "christmas-countdown-for-kids", label: "countdown for kids" },
    { base: "how-many-days-until-christmas-eve", label: "days until Christmas Eve" },
    { base: "how-many-days-until-christmas-break-for-school", label: "school break countdown" },
  ],
  "100-days-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
    { base: "christmas-shopping-timeline", label: "shopping timeline" },
  ],
  "how-long-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
    { base: "how-many-hours-until-christmas", label: "hours and minutes" },
    { base: "dates", label: "key Christmas dates" },
  ],

  // ---- P3 Weekday countdowns ----
  "weekdays-until-christmas": [
    { base: "how-many-fridays-until-christmas", label: "Fridays until Christmas" },
    { base: "how-many-mondays-until-christmas", label: "Mondays until Christmas" },
    { base: "how-many-saturdays-until-christmas", label: "Saturdays until Christmas" },
    { base: "how-many-sundays-until-christmas", label: "Sundays until Christmas" },
    { base: "how-many-weekends-until-christmas", label: "weekends until Christmas" },
    { base: HOME, label: "daily countdown" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
  ],
  "how-many-fridays-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "weekdays-until-christmas", label: "every weekday countdown" },
    { base: "how-many-weekends-until-christmas", label: "weekends until Christmas" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
    { base: "christmas-savings-plan", label: "Christmas savings plan" },
  ],
  "how-many-mondays-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "weekdays-until-christmas", label: "every weekday countdown" },
    { base: "how-many-weekends-until-christmas", label: "weekends until Christmas" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
  ],
  "how-many-tuesdays-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "how-many-mondays-until-christmas", label: "Mondays until Christmas" },
    { base: "how-many-wednesdays-until-christmas", label: "Wednesdays until Christmas" },
    { base: "weekdays-until-christmas", label: "every weekday countdown" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
  ],
  "how-many-wednesdays-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "how-many-tuesdays-until-christmas", label: "Tuesdays until Christmas" },
    { base: "how-many-thursdays-until-christmas", label: "Thursdays until Christmas" },
    { base: "weekdays-until-christmas", label: "every weekday countdown" },
    { base: "when-does-advent-start", label: "when Advent starts" },
  ],
  "how-many-thursdays-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "thanksgiving-to-christmas-plan", label: "Thanksgiving-to-Christmas plan" },
    { base: "how-many-wednesdays-until-christmas", label: "Wednesdays until Christmas" },
    { base: "weekdays-until-christmas", label: "every weekday countdown" },
    { base: "how-many-days-until-christmas-eve", label: "days until Christmas Eve" },
  ],
  "how-many-days-until-new-years": [
    { base: HOME, label: "live Christmas countdown" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
    { base: "how-many-seconds-until-christmas", label: "seconds until Christmas" },
    { base: "how-many-weeks-in-a-year", label: "how many weeks in a year" },
    { base: "dates", label: "key Christmas-season dates" },
  ],
  "how-many-weeks-in-a-year": [
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
    { base: "how-many-days-until-new-years", label: "days until New Years" },
    { base: "how-many-months-until-christmas", label: "months until Christmas" },
    { base: "how-many-hours-until-christmas", label: "hours until Christmas" },
    { base: HOME, label: "live Christmas countdown" },
  ],
  "how-many-saturdays-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "weekdays-until-christmas", label: "every weekday countdown" },
    { base: "how-many-weekends-until-christmas", label: "weekends until Christmas" },
  ],
  "how-many-sundays-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "weekdays-until-christmas", label: "every weekday countdown" },
    { base: "how-many-weekends-until-christmas", label: "weekends until Christmas" },
  ],
  "how-many-weekends-until-christmas": [
    { base: HOME, label: "daily countdown" },
    { base: "weekdays-until-christmas", label: "every weekday countdown" },
    { base: "how-many-fridays-until-christmas", label: "Fridays until Christmas" },
    { base: "how-many-weeks-until-christmas", label: "weeks until Christmas" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
  ],

  // ---- P4 Shopping days & paydays (MONEY) ----
  "shopping-days-until-christmas": [
    { base: "how-many-paydays-until-christmas", label: "paydays until Christmas" },
    { base: "last-day-to-order-christmas-gifts", label: "last day to order gifts" },
    { base: "christmas-gift-ideas-by-budget", label: "gift ideas by budget" },
    { base: "christmas-shopping-timeline", label: "Christmas shopping timeline" },
    { base: HOME, label: "daily countdown" },
  ],
  "how-many-paydays-until-christmas": [
    { base: "shopping-days-until-christmas", label: "shopping days left" },
    { base: "christmas-savings-plan", label: "Christmas savings plan" },
    { base: "last-day-to-order-christmas-gifts", label: "last day to order gifts" },
    { base: HOME, label: "daily countdown" },
  ],
  "last-day-to-order-christmas-gifts": [
    { base: "shopping-days-until-christmas", label: "shopping days left" },
    { base: "christmas-shopping-timeline", label: "shopping timeline" },
    { base: "christmas-gift-ideas-by-budget", label: "gift ideas by budget" },
    { base: HOME, label: "daily countdown" },
  ],

  // ---- P5 Dates & calendar ----
  "dates": [
    { base: "when-does-advent-start", label: "when Advent starts" },
    { base: "when-does-christmas-season-start", label: "when the Christmas season starts" },
    { base: "why-is-christmas-on-december-25", label: "why Christmas is on December 25" },
    { base: "twelve-days-of-christmas-explained", label: "the twelve days of Christmas" },
    { base: "christmas-friday-what-changes", label: "Christmas on a weekend" },
    { base: "how-many-days-until-christmas-eve", label: "days until Christmas Eve" },
  ],
  "when-does-advent-start": [
    { base: "dates", label: "key Christmas-season dates" },
    { base: "when-does-christmas-season-start", label: "when the Christmas season starts" },
    { base: "why-is-christmas-on-december-25", label: "why Christmas is on December 25" },
    { base: "homemade-advent-calendar-ideas", label: "homemade advent calendar ideas" },
  ],
  "when-does-christmas-season-start": [
    { base: "dates", label: "key Christmas-season dates" },
    { base: "when-does-advent-start", label: "when Advent starts" },
    { base: "christmas-friday-what-changes", label: "Christmas on a weekend" },
  ],
  "why-is-christmas-on-december-25": [
    { base: "dates", label: "key Christmas-season dates" },
    { base: "twelve-days-of-christmas-explained", label: "the twelve days of Christmas" },
    { base: "traditions", label: "Christmas traditions and history" },
  ],
  "twelve-days-of-christmas-explained": [
    { base: "dates", label: "key Christmas-season dates" },
    { base: "traditions", label: "Christmas traditions and history" },
    { base: "christmas-around-the-world-20-countries", label: "Christmas around the world" },
  ],
  "christmas-friday-what-changes": [
    { base: "dates", label: "key Christmas-season dates" },
    { base: "when-does-advent-start", label: "when Advent starts" },
    { base: "how-many-days-until-christmas-eve", label: "days until Christmas Eve" },
    { base: "traditions", label: "Christmas traditions and history" },
  ],

  // ---- P6 Kids & school ----
  "christmas-countdown-for-kids": [
    { base: "how-many-days-until-christmas-break-for-school", label: "school break countdown" },
    { base: "how-many-sleeps-until-christmas", label: "sleeps until Christmas" },
    { base: HOME, label: "daily countdown" },
    { base: "christmas-bucket-list-50-things", label: "Christmas bucket list" },
  ],
  "how-many-days-until-christmas-break-for-school": [
    { base: "christmas-countdown-for-kids", label: "countdown for kids" },
    { base: "how-many-sleeps-until-christmas", label: "sleeps until Christmas" },
    { base: HOME, label: "daily countdown" },
  ],

  // ---- P7 Gifts & buying (MONEY, top equity) ----
  "christmas-gift-planning-ideas": [
    { base: "christmas-gift-ideas-by-budget", label: "gift ideas by budget" },
    { base: "christmas-shopping-timeline", label: "Christmas shopping timeline" },
    { base: "christmas-recipes-to-try", label: "Christmas recipe ideas" },
    { base: "planning", label: "planning guide" },
  ],
  "christmas-recipes-to-try": [
    { base: "christmas-gift-planning-ideas", label: "gift planning ideas" },
    { base: "planning", label: "planning guide" },
    { base: "christmas-savings-plan", label: "Christmas savings plan" },
    { base: HOME, label: "daily countdown" },
  ],
  "christmas-gift-ideas-by-budget": [
    { base: "christmas-shopping-timeline", label: "Christmas shopping timeline" },
    { base: "last-day-to-order-christmas-gifts", label: "last day to order gifts" },
    { base: "christmas-savings-plan", label: "Christmas savings plan" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
  ],
  "christmas-shopping-timeline": [
    { base: "christmas-gift-ideas-by-budget", label: "gift ideas by budget" },
    { base: "last-day-to-order-christmas-gifts", label: "last day to order gifts" },
    { base: "christmas-savings-plan", label: "Christmas savings plan" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
  ],

  // ---- P8 Budget & tools ----
  "christmas-savings-plan": [
    { base: "christmas-gift-ideas-by-budget", label: "gift ideas by budget" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
    { base: "how-many-paydays-until-christmas", label: "paydays until Christmas" },
    { base: "christmas-countdown-calendar", label: "Christmas countdown calendar" },
  ],
  "christmas-countdown-calendar": [
    { base: "christmas-savings-plan", label: "Christmas savings plan" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
    { base: "planning", label: "planning hub" },
    { base: HOME, label: "daily countdown" },
    { base: "christmas-tools", label: "all Christmas tools" },
  ],
  "christmas-tools": [
    { base: HOME, label: "daily countdown" },
    { base: "christmas-countdown-calendar", label: "countdown calendar" },
    { base: "worldwide-christmas-countdown", label: "worldwide countdown" },
    { base: "christmas-countdown-api", label: "countdown API" },
    { base: "planning", label: "planning hub" },
  ],
  "worldwide-christmas-countdown": [
    { base: "traditions", label: "Christmas traditions and history" },
    { base: "how-the-world-counts-down-to-christmas", label: "how the world counts down" },
    { base: "christmas-around-the-world-20-countries", label: "Christmas around the world" },
    { base: HOME, label: "daily countdown" },
    { base: "christmas-tools", label: "all Christmas tools" },
  ],
  "christmas-countdown-api": [
    { base: HOME, label: "daily countdown" },
    { base: "christmas-tools", label: "all Christmas tools" },
    { base: "worldwide-christmas-countdown", label: "worldwide countdown" },
  ],

  // ---- P9 Traditions, history & culture ----
  "traditions": [
    { base: "christmas-around-the-world-20-countries", label: "Christmas around the world" },
    { base: "christmas-eve-traditions-worth-starting", label: "Christmas Eve traditions" },
    { base: "how-the-world-counts-down-to-christmas", label: "how the world counts down" },
    { base: "christmas-bucket-list-50-things", label: "Christmas bucket list" },
    { base: "homemade-advent-calendar-ideas", label: "homemade advent calendar ideas" },
    { base: "twelve-days-of-christmas-explained", label: "the twelve days of Christmas" },
  ],
  "christmas-around-the-world-20-countries": [
    { base: "traditions", label: "Christmas traditions and history" },
    { base: "how-the-world-counts-down-to-christmas", label: "how the world counts down" },
    { base: "twelve-days-of-christmas-explained", label: "the twelve days of Christmas" },
  ],
  "christmas-eve-traditions-worth-starting": [
    { base: "traditions", label: "Christmas traditions and history" },
    { base: "dates", label: "key Christmas-season dates" },
    { base: "homemade-advent-calendar-ideas", label: "homemade advent calendar ideas" },
  ],
  "how-the-world-counts-down-to-christmas": [
    { base: "traditions", label: "Christmas traditions and history" },
    { base: "christmas-around-the-world-20-countries", label: "Christmas around the world" },
    { base: "worldwide-christmas-countdown", label: "worldwide countdown tool" },
  ],
  "christmas-bucket-list-50-things": [
    { base: "traditions", label: "Christmas traditions and history" },
    { base: "christmas-gift-ideas-by-budget", label: "gift ideas by budget" },
    { base: "christmas-savings-plan", label: "Christmas savings plan" },
  ],
  "homemade-advent-calendar-ideas": [
    { base: "when-does-advent-start", label: "when Advent starts" },
    { base: "traditions", label: "Christmas traditions and history" },
    { base: "christmas-countdown-for-kids", label: "countdown for kids" },
  ],

  // ---- P10 Decorating & planning timeline ----
  "when-do-christmas-decorations-go-up": [
    { base: "when-should-you-start-decorating-for-christmas", label: "when to start decorating" },
    { base: "when-to-take-down-christmas-decorations-the-traditional-practical-dates", label: "when to take decorations down" },
    { base: "christmas-card-timeline", label: "Christmas card timeline" },
    { base: "christmas-in-july", label: "Christmas in July" },
    { base: "thanksgiving-to-christmas-plan", label: "Thanksgiving to Christmas plan" },
  ],
  "when-should-you-start-decorating-for-christmas": [
    { base: "when-do-christmas-decorations-go-up", label: "when decorations go up" },
    { base: "when-to-take-down-christmas-decorations-the-traditional-practical-dates", label: "when to take decorations down" },
    { base: "christmas-card-timeline", label: "Christmas card timeline" },
    { base: "christmas-in-july", label: "Christmas in July" },
  ],
  "when-to-take-down-christmas-decorations-the-traditional-practical-dates": [
    { base: "when-do-christmas-decorations-go-up", label: "when decorations go up" },
    { base: "when-should-you-start-decorating-for-christmas", label: "when to start decorating" },
    { base: "christmas-card-timeline", label: "Christmas card timeline" },
  ],
  "christmas-card-timeline": [
    { base: "when-do-christmas-decorations-go-up", label: "when decorations go up" },
    { base: "last-day-to-order-christmas-gifts", label: "last day to order gifts" },
    { base: "when-to-take-down-christmas-decorations-the-traditional-practical-dates", label: "when to take decorations down" },
  ],
  "christmas-in-july": [
    { base: "when-do-christmas-decorations-go-up", label: "when decorations go up" },
    { base: "when-should-you-start-decorating-for-christmas", label: "when to start decorating" },
    { base: HOME, label: "daily countdown" },
  ],
  "thanksgiving-to-christmas-plan": [
    { base: "christmas-shopping-timeline", label: "Christmas shopping timeline" },
    { base: "when-do-christmas-decorations-go-up", label: "when decorations go up" },
    { base: "dates", label: "key Christmas-season dates" },
    { base: "christmas-savings-plan", label: "Christmas savings plan" },
  ],

  // ---- Hub / utility ----
  "planning": [
    { base: HOME, label: "daily countdown" },
    { base: "dates", label: "key Christmas-season dates" },
    { base: "traditions", label: "Christmas traditions" },
    { base: "christmas-gift-ideas-by-budget", label: "gift ideas" },
    { base: "christmas-savings-plan", label: "Christmas savings plan" },
    { base: "shopping-days-until-christmas", label: "shopping days left" },
  ],
  "countdown-methodology": [
    { base: HOME, label: "daily countdown" },
    { base: "planning", label: "planning hub" },
    { base: "christmas-tools", label: "all Christmas tools" },
  ],
  "about-us": [
    { base: HOME, label: "home" },
    { base: "planning", label: "planning hub" },
    { base: "contact", label: "contact" },
  ],
};

// Pages that should NOT get a "Related" module (utility/legal/footer).
const NO_MODULE = new Set([
  "contact",
  "privacy-policy",
  "terms-and-conditions",
  "disclaimer",
]);

function resolveUrl(base, yearNow) {
  // Since the brand-hub redesign (2026-09-15) the HOME token in RELATED maps
  // to the head-term countdown page, not the hub homepage: content pages'
  // "daily countdown" links should pass equity to the ranking page.
  if (base === HOME) return "/how-many-days-until-christmas/";
  return YEAR_ROLLING.has(base) ? `/${base}-${yearNow}/` : `/${base}/`;
}

// Build the "Related" HTML block for a page.
export function relatedBlock(baseSlug, yearNow) {
  if (NO_MODULE.has(baseSlug)) return "";
  const links = RELATED[baseSlug];
  if (!links || links.length === 0) return "";
  const items = links
    .map(
      (l) =>
        `          <li><a href="${resolveUrl(l.base, yearNow)}">${l.label}</a></li>`
    )
    .join("\n");
  const heading =
    baseSlug === "christmas-tools" || baseSlug === "planning"
      ? "Explore more"
      : "Related countdowns and guides";
  return `
<section class="hdc-opt-related" aria-labelledby="hdc-related-heading-${baseSlug}">
  <h2 id="hdc-related-heading-${baseSlug}">${heading}</h2>
  <ul class="hdc-related-list">
${items}
  </ul>
</section>`;
}

export { YEAR_ROLLING, RELATED };
