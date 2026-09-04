// Home route (server component).
// Exports page metadata so the homepage gets a self-referential canonical and
// an accurate og:url. The actual interactive countdown UI lives in the client
// component below (a client component cannot export Next metadata).
import HomeClient from "@/components/HomeClient";
import { SITE_CONFIG } from "@/lib/site-config";

const SITE_URL = SITE_CONFIG.domain;

export const metadata = {
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    url: `${SITE_URL}/`,
    locale: "en_US",
    title: `Christmas Countdown: Days, Hours & Sleeps Until Dec 25`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Christmas Countdown: Days, Hours & Sleeps Until Dec 25`,
    description: SITE_CONFIG.description,
  },
};

export default function HomePage() {
  return <HomeClient />;
}
