// Head-term ranking page: "how many days until christmas".
// Carries the full live countdown experience + deep content + FAQ schema
// (moved here from the homepage during the brand-hub redesign).
// Article-like paragraph density makes it eligible for Mediavine in-content ads.
import HomeClient from "@/components/HomeClient";
import { SITE_CONFIG } from "@/lib/site-config";
import { computeCountdown } from "@/lib/countdown";
import { christmasWeekdayName } from "@/lib/christmas-year";

const SITE_URL = SITE_CONFIG.domain;

// ISR: numbers and metadata stay at most an hour behind reality.
export const revalidate = 3600;

export async function generateMetadata() {
  const c = computeCountdown();
  const wd = christmasWeekdayName(c.year);
  const title = `How Many Days Until Christmas ${c.year}? Live Countdown, Hours & Sleeps`;
  const description =
    `${c.days} days until Christmas ${c.year} — ${wd}, December 25. ` +
    `A live countdown of days, hours, minutes, seconds and sleeps, updated every second in your timezone.`;
  const canonical = `${SITE_URL}/how-many-days-until-christmas/`;
  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      title,
      description,
      url: canonical,
      locale: "en_US",
      images: [{ url: `${SITE_URL}/og-cover.jpg`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og-cover.jpg`],
    },
  };
}

export default function DaysCountdownPage() {
  // Server-computed first paint (hydration-safe), client ticks live after mount.
  const initial = computeCountdown();
  return <HomeClient initial={initial} />;
}
