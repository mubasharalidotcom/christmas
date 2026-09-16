import { pages } from "@/lib/pages";
import { baseSlug, hasYearSuffix, yearSlug, targetYear } from "@/lib/slug-utils";
import { SITE_CONFIG } from "@/lib/site-config";

const BASE_URL = SITE_CONFIG.domain;

// Keep the sitemap's lastmod values fresh (regenerated at most hourly).
export const revalidate = 3600;

export default function sitemap() {
  const currentYear = targetYear();
  const now = new Date();

  // 1. Static root routes
  const staticRoutes = [
    {
      url: `${BASE_URL}/how-many-days-until-christmas/`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/christmas-budget-planner/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/christmas-countdown-image-maker/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  // 2. All [slug] dynamic routes
  const slugRoutes = Object.keys(pages).map((key) => {
    const slug = hasYearSuffix(key) ? yearSlug(baseSlug(key), currentYear) : key;
    const isCoreCountdown = slug.includes("how-many-") || slug.includes("weekdays-") || slug.includes("shopping-");
    
    return {
      url: `${BASE_URL}/${slug}/`,
      lastModified: now,
      changeFrequency: isCoreCountdown ? "daily" : "weekly",
      priority: isCoreCountdown ? 0.9 : 0.8,
    };
  });

  return [...staticRoutes, ...slugRoutes];
}
