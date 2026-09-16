import { notFound, redirect } from "next/navigation";
import { pages } from "@/lib/pages";
import Header from "@/components/Header";
import SchoolBreakInit from "@/components/SchoolBreakInit";
import WorldwideInit from "@/components/WorldwideInit";
import CountdownClientSync from "@/components/CountdownClientSync";
import { buildContext, applyDynamic } from "@/lib/dynamic";
import { pageMeta } from "@/lib/seo-meta";
import { relatedBlock } from "@/lib/internal-links";
import { faqPageSchema } from "@/lib/faq-schema";
import { baseSlug, hasYearSuffix, yearSlug, slugYear, targetYear } from "@/lib/slug-utils";
import { SITE_CONFIG } from "@/lib/site-config";

// ISR: regenerate each page at most once per hour so build-time values
// (day counts, dates, year) never drift more than an hour behind reality.
export const revalidate = 3600;

const SITE_URL = SITE_CONFIG.domain;


// Registry keys use the base year (e.g. how-many-fridays-until-christmas-2026).
// Resolve ANY year-specific slug to the underlying content module so the page
// content is served under the current-year URL.
function resolvePage(slug) {
  // Direct hit (non-year pages like about-us).
  if (pages[slug]) return { page: pages[slug], slug };
  // Year-specific: strip the year and find the base key in the registry.
  if (hasYearSuffix(slug)) {
    const base = baseSlug(slug);
    const key = Object.keys(pages).find((k) => baseSlug(k) === base);
    if (key) return { page: pages[key], slug };
  }
  return null;
}

const decodeHtmlEntities = (str = "") =>
  str
    .replace(/&#8211;/g, "–")
    .replace(/&#8217;/g, "’")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#038;/g, "&")
    .replace(/&amp;/g, "&")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&#8211;/g, "–")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘");

// Generate static params for the CURRENT target year.
// Year-suffixed pages are served under <base>-<currentYear>; non-year pages
// keep their plain slug.
export function generateStaticParams() {
  const yearNow = targetYear();
  return Object.keys(pages).map((key) => {
    if (hasYearSuffix(key)) {
      return { slug: yearSlug(baseSlug(key), yearNow) };
    }
    return { slug: key };
  });
}

// Redirect an old-year URL to the current-year URL before rendering.
// Returns the destination path (e.g. /how-many-fridays-until-christmas-2027)
// or null when the slug is already the current year.
function maybeRedirect(slug) {
  if (hasYearSuffix(slug)) {
    const yearNow = targetYear();
    const sy = slugYear(slug);
    const base = baseSlug(slug);
    const wanted = yearSlug(base, yearNow);
    if (sy !== yearNow && wanted !== slug) {
      // Trailing slash included (trailingSlash: true) so this is a single
      // redirect hop instead of 307 -> 308 -> 200.
      return `/${wanted}/`;
    }
  }
  return null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const yearNow = targetYear();
  const resolved = resolvePage(slug);
  if (!resolved) return { title: "Not found" };
  const page = resolved.page;
  const meta = pageMeta(baseSlug(slug), yearNow);
  const title = meta
    ? meta.title
    : decodeHtmlEntities(page.title).replace(/\b2026\b/g, String(yearNow));
  const description = meta?.description || undefined;
  const canonical = `${SITE_URL}/${resolved.slug}/`;
  const ogImage = { url: `${SITE_URL}/og-cover.jpg`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      title,
      description,
      url: canonical,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og-cover.jpg`],
    },
  };
}

function buildSchemas(slug) {
  const yearNow = targetYear();
  const resolved = resolvePage(slug);
  const meta = pageMeta(baseSlug(slug), yearNow);
  const title = meta
    ? meta.title
    : decodeHtmlEntities(resolved?.page?.title || slug).replace(/\b2026\b/g, String(yearNow));
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: title },
    ],
  };
  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: `${SITE_URL}/${slug}/`,
    dateModified: new Date().toISOString(),
  };
  return { breadcrumb, webpage };
}

export default async function DynamicPage({ params }) {
  const { slug } = await params;
  const yearNow = targetYear();
  const redir = maybeRedirect(slug);
  if (redir) redirect(redir);
  const resolved = resolvePage(slug);
  if (!resolved) notFound();
  const { page } = resolved;
  const schemas = buildSchemas(slug);
  const ctx = buildContext();
  // All pages use the central dynamic token engine with year-aware calculation
  // so every page serves its bespoke content, full FAQs, and exact H1 query.
  const html = applyDynamic(page.html, ctx, slug);

  // If the page does not already contain our bespoke ccp-interlinks section, append related block.
  const hasInterlinks = html.includes("ccp-interlinks");
  const relatedHtml = !hasInterlinks ? relatedBlock(baseSlug(slug), yearNow) : "";
  const fullHtml = relatedHtml
    ? html.replace(/(<\/article>\s*)$/, relatedHtml + "\n$1")
    : html;

  // FAQPage schema from the page's own FAQ content (year-resolved).
  const faqSchema = faqPageSchema(html);

  return (
    <div id="page" className="site">
      <a className="skip-link screen-reader-text" href="#main">Skip to content</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.webpage).replace(/</g, "\\u003c") }} />
      {faqSchema ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      ) : null}
      <Header year={yearNow} />
      <div id="content" className="site-content">
        <main id="main" className="site-main">
          <div dangerouslySetInnerHTML={{ __html: fullHtml }} />
        </main>
      </div>
      <Footer year={yearNow} />
      <CountdownClientSync />
      {slug === "how-many-days-until-christmas-break-for-school" ? (
        <SchoolBreakInit />
      ) : null}
      {slug === "worldwide-christmas-countdown" ? <WorldwideInit /> : null}
    </div>
  );
}

function Footer({ year }) {
  return (
    <footer id="colophon" className="site-footer">
      <div className="footer-links">
        <a href="/about-us/">About Us</a>
        <span className="footer-sep">·</span>
        <a href="/privacy-policy/">Privacy Policy</a>
        <span className="footer-sep">·</span>
        <a href="/disclaimer/">Disclaimer</a>
        <span className="footer-sep">·</span>
        <a href="/terms-and-conditions/">Terms &amp; Conditions</a>
      </div>
      <div className="footer-copy">© {year} How many days until christmas. All rights reserved.</div>
    </footer>
  );
}
