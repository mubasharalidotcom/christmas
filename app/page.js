// Home route (server component) — BRAND HUB since the 2026-09-15 redesign.
// The head-term ("how many days until christmas") ranking page is now
// /how-many-days-until-christmas/; the homepage targets the brand instead.
import HomeHub from "@/components/HomeHub";
import { SITE_CONFIG } from "@/lib/site-config";
import { computeCountdown } from "@/lib/countdown";

const SITE_URL = SITE_CONFIG.domain;

// ISR: keep the hub's live-at-build numbers at most an hour behind reality.
export const revalidate = 3600;

export const metadata = {
  title: `${SITE_CONFIG.name} — Live Christmas Countdown Clock & Holiday Tools`,
  description:
    "Live Christmas countdown clock: days, hours, minutes and seconds until December 25, timezone-accurate. Plus countdown calendars, sleeps counter, budget planner and holiday tools.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    url: `${SITE_URL}/`,
    locale: "en_US",
    title: `${SITE_CONFIG.name} — Live Christmas Countdown Clock & Holiday Tools`,
    description:
      "Live Christmas countdown clock: days, hours, minutes and seconds until December 25, timezone-accurate.",
    images: [{ url: `${SITE_URL}/og-cover.jpg`, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Live Christmas Countdown Clock & Holiday Tools`,
    description:
      "Live Christmas countdown clock: days, hours, minutes and seconds until December 25, timezone-accurate.",
    images: [`${SITE_URL}/og-cover.jpg`],
  },
};

export default function HomePage() {
  // Server-computed first paint for the compact counter (hydration-safe).
  const initial = computeCountdown();
  return <HomeHub initial={initial} />;
}
