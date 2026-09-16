// Centralized, hand-tuned SEO titles + meta descriptions for every content page.
// Each title is kept <= ~60 chars (so it is not truncated in Google SERPs) and
// written to read as a question/answer for high CTR. Descriptions target ~150 chars.
// Keys are BASE slugs (the registry key minus any "-YYYY" year suffix).
// Pages handled by dynamic-pages.js (dynamicMeta) keep their own bespoke meta.
import { dynamicMeta } from "./dynamic-pages";

// {YEAR} placeholders are replaced with the live target year at call time.
const MAP = {
  "100-days-until-christmas": {
    title: "100 Days Until Christmas {YEAR}: When & What to Do",
    description:
      "There are 100 days until Christmas {YEAR}. See the exact 100-day checkpoint date and a calm checklist for gifts, travel and planning.",
  },
  "about-us": {
    title: "About Us: How Our Christmas Countdown Is Built",
    description:
      "Meet the team behind this Christmas countdown. Our mission, editorial standards, and how every day, hour and sleep is calculated accurately.",
  },
  "christmas-around-the-world-20-countries": {
    title: "Christmas Around the World: 20 Country Traditions",
    description:
      "How Christmas is celebrated in 20 countries — dates, feasts and customs from Germany and Mexico to Japan, Australia and beyond.",
  },
  "christmas-bucket-list-50-things": {
    title: "Christmas Bucket List {YEAR}: 50 Fun Things to Do",
    description:
      "50 magical Christmas activities to enjoy before December 25 — from baking and decorating to acts of kindness, sorted by time and budget.",
  },
  "christmas-card-timeline": {
    title: "Christmas Card Timeline {YEAR}: When to Mail",
    description:
      "When to shoot, order, write and mail your Christmas cards in {YEAR} so they arrive on time — with a month-by-month sending schedule.",
  },
  "christmas-countdown-api": {
    title: "Christmas Countdown API: Free REST JSON Endpoint",
    description:
      "A free, public REST API returning days, hours, minutes and sleeps until Christmas in JSON. Docs, endpoints and example code for developers.",
  },
  "christmas-countdown-calendar": {
    title: "Christmas Countdown Calendar {YEAR}: Every Day",
    description:
      "A day-by-day Christmas countdown for {YEAR} — key dates, milestones and what to do from today through December 25.",
  },
  "christmas-countdown-for-kids": {
    title: "Christmas Countdown for Kids {YEAR}: Printables",
    description:
      "Free printable paper chains and activity trackers that help kids count down to Christmas {YEAR} — simple, screen-free and fun.",
  },
  "christmas-eve-traditions-worth-starting": {
    title: "Christmas Eve Traditions Worth Starting: 15 Ideas",
    description:
      "15 meaningful Christmas Eve traditions to start this year — from cozy rituals and food to games and giving that bring families together.",
  },
  "christmas-gift-ideas-by-budget": {
    title: "Christmas Gift Ideas by Budget {YEAR}: $10–$100+",
    description:
      "Curated Christmas gift ideas at $10, $25, $50 and $100-plus in {YEAR}. Great picks by person and budget tier — no fluff, just ideas.",
  },
  "christmas-gift-planning-ideas": {
    title: "Christmas Gift Planning: Ideas & a Stress-Free System",
    description:
      "A recipient-first framework for planning Christmas gifts without stress — the 5-question brief, 4-gift rule and 7 winning gift archetypes.",
  },
  "christmas-in-july": {
    title: "Christmas in July {YEAR}: Origins & What to Do",
    description:
      "What Christmas in July is, why it happens in July and the best mid-year planning ideas for {YEAR} — gifts, sales and festive fun.",
  },
  "christmas-recipes-to-try": {
    title: "24 Christmas Recipes to Try {YEAR}: Make-Ahead Menu",
    description:
      "24 make-ahead Christmas recipes for {YEAR}, from bakes and sides to desserts. Tried-and-true dishes with simple steps for the big day.",
  },
  "christmas-savings-plan": {
    title: "Christmas Savings Plan {YEAR}: Save Each Week",
    description:
      "How much to save each week for Christmas {YEAR} — a zero-debt weekly plan for $300 to $2,000 budgets plus the 60/20/10/10 rule.",
  },
  "christmas-shopping-timeline": {
    title: "Christmas Shopping Timeline {YEAR}: When to Buy What",
    description:
      "A month-by-month Christmas shopping timeline for {YEAR} — exactly when to buy custom gifts, toys, electronics and last-minute items.",
  },
  "christmas-tools": {
    title: "Christmas Countdown Tools: 6 Free Calculators",
    description:
      "6 free interactive Christmas tools — budget planner, countdown image maker, gift list and more to plan a stress-free festive season.",
  },
  contact: {
    title: "Contact Us: Questions, Feedback & Support",
    description:
      "Get in touch with the Christmas countdown team for questions, corrections, feedback or partnership ideas. We reply promptly.",
  },
  "countdown-methodology": {
    title: "Countdown Methodology: How We Calculate",
    description:
      "Exactly how this Christmas countdown is calculated — timezones, dates and rounding rules behind every day, sleep, week and second.",
  },
  dates: {
    title: "Christmas Dates {YEAR}: Full Season Calendar",
    description:
      "Every key date in the {YEAR} Christmas season, from Advent and Christmas Eve to Christmas Day — see the full calendar at a glance.",
  },
  disclaimer: {
    title: "Disclaimer: Accuracy & Third-Party Information",
    description:
      "Important legal disclaimer for this Christmas countdown site — accuracy limits, third-party links and financial information notice.",
  },
  "homemade-advent-calendar-ideas": {
    title: "Homemade Advent Calendars: 8 DIY Builds + Fillers",
    description:
      "8 easy DIY advent calendar builds and 24 zero-clutter filler ideas — craft a handmade countdown your family will love this year.",
  },
  "how-long-until-christmas": {
    title: "How Long Until Christmas {YEAR}? Live Countdown",
    description:
      "Exactly how long until Christmas {YEAR} in days, weeks, months, hours and seconds — with a live countdown that updates in your timezone.",
  },
  "how-many-days-until-christmas-break-for-school": {
    title: "Days Until Christmas Break? School Countdown {YEAR}",
    description:
      "How many days until Christmas break for school in {YEAR} — a district countdown and calculator to count down to winter vacation.",
  },
  "how-many-days-until-christmas-eve": {
    title: "Days Until Christmas Eve {YEAR}? Live Countdown",
    description:
      "How many days until Christmas Eve {YEAR}? A live countdown plus a night-before guide with traditions, food and last-minute ideas.",
  },
  "how-many-hours-until-christmas": {
    title: "How Many Hours Until Christmas {YEAR}? Live Clock",
    description:
      "A live countdown of hours until Christmas {YEAR} — updated every second in your local timezone, with hours, minutes and seconds left.",
  },
  "how-many-minutes-until-christmas": {
    title: "How Many Minutes Until Christmas {YEAR}? Live",
    description:
      "A live, ticking counter of minutes until Christmas {YEAR} in your timezone — plus how the total is calculated and key milestones.",
  },
  "how-many-days-until-new-years": {
    title: "How Many Days Until New Years? Live Countdown",
    description:
      "Live count of days, weeks and hours until New Year's Day — plus New Year's Eve weekday, the 7-day bridge from Christmas and who celebrates midnight first.",
  },
  "how-many-weeks-in-a-year": {
    title: "How Many Weeks in a Year? 52, 53 & Exact Math",
    description:
      "A year has 52 weeks plus 1 day — or 53 ISO weeks some years. Exact math for business days, hours, minutes, school years and the ISO 53-week rule.",
  },
  "how-many-mondays-until-christmas": {
    title: "Mondays Until Christmas {YEAR}: Count & Dates",
    description:
      "How many Mondays are left until Christmas {YEAR}? See every Monday date plus a simple weekly task plan to stay on track.",
  },
  "how-many-thursdays-until-christmas": {
    title: "Thursdays Until Christmas {YEAR}: Count & Dates",
    description:
      "How many Thursdays are left until Christmas {YEAR}? Thanksgiving to the final Thursday — every date plus a season-hinge planning guide.",
  },
  "how-many-tuesdays-until-christmas": {
    title: "Tuesdays Until Christmas {YEAR}: Count & Dates",
    description:
      "How many Tuesdays are left until Christmas {YEAR}? Giving Tuesday date, every remaining Tuesday and a momentum-day prep system.",
  },
  "how-many-wednesdays-until-christmas": {
    title: "Wednesdays Until Christmas {YEAR}: Count & Dates",
    description:
      "How many Wednesdays are left until Christmas {YEAR}? The final midweek date plus a five-minute Wednesday audit to keep holiday prep on track.",
  },
  "how-many-months-until-christmas": {
    title: "How Many Months Until Christmas {YEAR}?",
    description:
      "How many months until Christmas {YEAR}? A clear monthly planning guide with the exact figure and what to do each month before Dec 25.",
  },
  "how-many-paydays-until-christmas": {
    title: "Paydays Until Christmas {YEAR}: Budget by Paycheck",
    description:
      "How many paydays are left until Christmas {YEAR}? Count them and see how much to save per paycheck to fund your holiday budget.",
  },
  "how-many-saturdays-until-christmas": {
    title: "Saturdays Until Christmas {YEAR}: Count & Plan",
    description:
      "How many Saturdays are left until Christmas {YEAR}? Turn each one into a productive shopping or errand day with this blueprint.",
  },
  "how-many-seconds-until-christmas": {
    title: "How Many Seconds Until Christmas {YEAR}? Live Clock",
    description:
      "A live second-by-second countdown until Christmas {YEAR}. See seconds, minutes, hours and days left in your local timezone.",
  },
  "how-many-sleeps-until-christmas": {
    title: "Sleeps Until Christmas {YEAR}: Kids' Countdown",
    description:
      "How many sleeps until Christmas {YEAR}? A bedtime countdown kids understand, with free printable charts and fun night-time rituals.",
  },
  "how-many-sundays-until-christmas": {
    title: "Sundays Until Christmas {YEAR}: Count & Meaning",
    description:
      "How many Sundays are left until Christmas {YEAR}? See the count, the Advent Sundays, and how families use the day for rest and prep.",
  },
  "how-many-weekends-until-christmas": {
    title: "Weekends Until Christmas {YEAR}: Count & Planner",
    description:
      "How many weekends are left until Christmas {YEAR}? A weekend-by-weekend shopping and planning calendar to make the most of every one.",
  },
  "how-many-weeks-until-christmas": {
    title: "How Many Weeks Until Christmas {YEAR}? Weeks & Days",
    description:
      "How many weeks until Christmas {YEAR}? See the precise weeks-and-days figure plus a weekly milestone list and simple planning guide.",
  },
  "how-the-world-counts-down-to-christmas": {
    title: "How the World Counts Down to Christmas",
    description:
      "From sleeps to advent calendars, discover the different ways cultures count down to Christmas — plus the best global countdown tools.",
  },
  "last-day-to-order-christmas-gifts": {
    title: "Last Day to Order Christmas Gifts {YEAR}: Deadlines",
    description:
      "The last day to order Christmas gifts online in {YEAR} by carrier — USPS, UPS, FedEx and Amazon deadlines for guaranteed delivery.",
  },
  planning: {
    title: "Christmas Planning Guide {YEAR}: A Calm 5-Phase Plan",
    description:
      "A master 5-phase Christmas planning guide for {YEAR} — budgeting, gifts, cards, food and travel, spread calmly across the season.",
  },
  "privacy-policy": {
    title: "Privacy Policy: Data Protection & Cookies",
    description:
      "How this Christmas countdown site handles your data — the information collected, cookie usage, and your privacy rights explained.",
  },
  "shopping-days-until-christmas": {
    title: "Shopping Days Until Christmas {YEAR}: Calculator",
    description:
      "How many shopping days until Christmas {YEAR}? Use the interactive calculator to count your real available shopping days.",
  },
  "terms-and-conditions": {
    title: "Terms and Conditions of Use",
    description:
      "The terms and conditions governing use of this Christmas countdown website — acceptable use, disclaimers and legal terms.",
  },
  traditions: {
    title: "Christmas Traditions: History, Origins & Culture",
    description:
      "Explore the history and origins of beloved Christmas traditions and cultural customs from around the world in this heritage hub.",
  },
  "twelve-days-of-christmas-explained": {
    title: "12 Days of Christmas Explained: History & Meaning",
    description:
      "What the 12 days of Christmas really are — dates, the history behind the gifts, and the true meaning of the festive season.",
  },
  "weekdays-until-christmas": {
    title: "Weekdays Until Christmas {YEAR}: Working Days Count",
    description:
      "How many weekdays are left until Christmas {YEAR}? Count Monday–Friday working days and compare every weekday before Dec 25.",
  },
  "when-do-christmas-decorations-go-up": {
    title: "When Do Christmas Decorations Go Up? Norms + Advice",
    description:
      "When most people put up Christmas decorations in the UK, US and Australia — plus expert timing advice and festive tradition.",
  },
  "when-does-advent-start": {
    title: "When Does Advent Start {YEAR}? Dates & Calendar",
    description:
      "The exact date Advent starts in {YEAR}, every Advent Sunday, and how the season is counted across Western and Eastern traditions.",
  },
  "when-does-christmas-season-start": {
    title: "When Does the Christmas Season Start? Every Definition",
    description:
      "Every definition of when the Christmas season starts — retail, Advent, liturgical and cultural — clearly explained side by side.",
  },
  "when-should-you-start-decorating-for-christmas": {
    title: "When Should You Start Decorating for Christmas?",
    description:
      "The definitive answer on when to put up Christmas decorations — tradition, the science of early decorating, and practical advice.",
  },
  "when-to-take-down-christmas-decorations-the-traditional-practical-dates": {
    title: "When to Take Down Christmas Decorations {YEAR}",
    description:
      "When to take down the Christmas tree and decorations in {YEAR} — Twelfth Night, Jan 1 and every practical option, explained.",
  },
  "why-is-christmas-on-december-25": {
    title: "Why Is Christmas on December 25? The Real History",
    description:
      "The true history of why Christmas is celebrated on December 25 — from Roman festivals to how the date was chosen over centuries.",
  },
  "worldwide-christmas-countdown": {
    title: "Worldwide Christmas Countdown {YEAR}: Live Clocks",
    description:
      "See Christmas countdowns live across the world's timezones in {YEAR} — when December 25 arrives in New York, London, Sydney and more.",
  },
};

// Returns { title, description } using YEAR interpolation, or dynamicMeta if the
// page already has bespoke meta in dynamic-pages.js. Returns null if unknown.
export function pageMeta(base, year) {
  const dyn = dynamicMeta(base, year);
  if (dyn) return dyn;
  const entry = MAP[base];
  if (!entry) return null;
  const fill = (s) => s.replace(/\{YEAR\}/g, String(year));
  return { title: fill(entry.title), description: fill(entry.description) };
}

export default pageMeta;
