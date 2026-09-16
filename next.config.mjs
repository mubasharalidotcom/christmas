/** @type {import('next').NextConfig} */

// Year-suffixed page bases. When the site rolls to the next Christmas year,
// old-year URLs (how-many-fridays-until-christmas-2026) must 301-redirect to
// the current-year URL (how-many-fridays-until-christmas-2027).
const YEAR_BASES = [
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
  "how-many-mondays-until-christmas",
  "how-many-months-until-christmas",
  "how-many-paydays-until-christmas",
  "how-many-seconds-until-christmas",
  "how-many-sleeps-until-christmas",
  "how-many-weekends-until-christmas",
  "how-many-weeks-until-christmas",
  "last-day-to-order-christmas-gifts",
  "thanksgiving-to-christmas-plan",
  "weekdays-until-christmas",
  "when-does-advent-start",
  "how-many-minutes-until-christmas",
  "how-many-saturdays-until-christmas",
  "how-many-sundays-until-christmas",
  "how-many-thursdays-until-christmas",
  "how-many-tuesdays-until-christmas",
  "how-many-wednesdays-until-christmas",
];

// Legacy URLs that had the year embedded mid-slug rather than as a trailing
// suffix (e.g. /christmas-2026-friday-what-changes). These redirect to the
// re-slugged current-year path so old backlinks keep working.
const LEGACY_YEAR_URLS = [
  { legacy: "christmas-2026-friday-what-changes", base: "christmas-friday-what-changes" },
  { legacy: "thanksgiving-to-christmas-2026-plan", base: "thanksgiving-to-christmas-plan" },
];

function targetYear() {
  const now = new Date();
  const y = now.getFullYear();
  // After Dec 25, roll to the next year.
  if (now.getMonth() === 11 && now.getDate() > 25) return y + 1;
  return y;
}

function buildRedirects() {
  const current = targetYear();
  const redirects = [];
  // Legacy mid-slug year URLs -> re-slugged current-year path.
  for (const { legacy, base } of LEGACY_YEAR_URLS) {
    redirects.push({
      source: `/${legacy}`,
      destination: `/${base}-${current}/`,
      permanent: true,
    });
  }
  for (const base of YEAR_BASES) {
    // Redirect from every other year to the current year.
    for (let y = current - 4; y <= current + 1; y++) {
      if (y === current) continue;
      redirects.push({
        source: `/${base}-${y}`,
        destination: `/${base}-${current}/`,
        permanent: true,
      });
    }
  }
  return redirects;
}

const nextConfig = {
  reactStrictMode: true,
  // Canonical, sitemap and every internal link use trailing slashes (/dates/),
  // so serve pages on the trailing-slash URL and 308 the no-slash variant.
  trailingSlash: true,
  async redirects() {
    return buildRedirects();
  },
  // Baseline hardening headers for every response. CSP is intentionally not
  // set (the site relies on inline JSON-LD, inline scripts and GA) — adding a
  // strict CSP would break existing functionality.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
