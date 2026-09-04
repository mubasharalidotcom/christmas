import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import Script from "next/script";

function targetYear() {
  const now = new Date();
  const y = now.getFullYear();
  // After Dec 25, roll over to the next year (Option A - same URL).
  if (now.getMonth() === 11 && now.getDate() > 25) return y + 1;
  return y;
}

export const viewport = {
  themeColor: "#061812",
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
  const webSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.domain}/`,
    description: SITE_CONFIG.description,
  };
  return (
    <html lang="en-US">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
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
      </head>
      <body className="ccp-sitewide-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSchema) }}
        />
        {children}
      </body>
    </html>
  );
}

