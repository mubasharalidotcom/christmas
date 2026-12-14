import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import Script from "next/script";
import ConsentBanner from "@/components/ConsentBanner";
import LiveCountdownStrip from "@/components/LiveCountdownStrip";
import { computeCountdown } from "@/lib/countdown";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";

// Self-hosted fonts (next/font) replace the old render-blocking Google Fonts
// @import chain in base.css: no third-party requests, no font CSS waterfall
// and automatic fallback metrics (less layout shift). The CSS variables are
// consumed by the --font-heading / --font-body tokens in base.css.
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

function targetYear() {
  const now = new Date();
  const y = now.getFullYear();
  // After Dec 25, roll over to the next year (Option A - same URL).
  if (now.getMonth() === 11 && now.getDate() > 25) return y + 1;
  return y;
}

export const viewport = {
  themeColor: "#05130E",
};

export const metadata = {
  title: `Christmas Countdown: Days, Hours & Sleeps Until Dec 25`,
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.domain),
  applicationName: SITE_CONFIG.name,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: `Christmas Countdown: Days, Hours & Sleeps Until Dec 25`,
    description: SITE_CONFIG.description,
    url: `${SITE_CONFIG.domain}/`,
    locale: "en_US",
    images: [{ url: `${SITE_CONFIG.domain}/og-cover.jpg`, width: 1200, height: 630, alt: "Christmas Countdown to December 25" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Christmas Countdown: Days, Hours & Sleeps Until Dec 25`,
    description: SITE_CONFIG.description,
    images: [`${SITE_CONFIG.domain}/og-cover.jpg`],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "icon", url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { rel: "icon", url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  const year = targetYear();
  // Server-accurate initial values for the fixed live countdown strip
  // (client re-syncs to the visitor's timezone on mount).
  const stripInitial = computeCountdown();
  const webSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    description: SITE_CONFIG.description,
  };
  return (
    <html lang="en-US" className={`${outfit.variable} ${jakarta.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        {/* Google Consent Mode v2 defaults — MUST run before gtag.js loads.
            Analytics storage stays denied until the visitor accepts in the
            ConsentBanner (choice persisted in localStorage). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              (function () {
                var consent = "denied";
                try {
                  if (localStorage.getItem("ccp_cookie_consent") === "granted") consent = "granted";
                } catch (e) {}
                gtag("consent", "default", {
                  analytics_storage: consent,
                  ad_storage: consent,
                  ad_user_data: consent,
                  ad_personalization: consent,
                  wait_for_update: 500
                });
              })();
            `,
          }}
        />
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-0C44K2BZTY"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0C44K2BZTY');
          `}
        </Script>
        {/* Google AdSense — auto ads (all pages). Plain server-rendered tag
            (not next/script): AdSense site verification reads the static
            HTML head and needs the actual script tag there. */}
        <meta name="google-adsense-account" content="ca-pub-4409614983835254" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4409614983835254"
          crossOrigin="anonymous"
        />
      </head>
      <body className="ccp-sitewide-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSchema).replace(/</g, "\\u003c") }}
        />
        <LiveCountdownStrip initial={stripInitial} />
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}

