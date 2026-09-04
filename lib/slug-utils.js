// Shared year-slug helpers.
// Pages whose content repeats each year carry a "-YYYY" suffix in their URL
// (e.g. how-many-fridays-until-christmas-2026). After Dec 25 the site rolls to
// the next Christmas, so the URL should become how-many-fridays-until-christmas-2027.
// These helpers map base names <-> year-specific slugs and compute the current
// target year.

export function targetYear(date = new Date()) {
  const y = date.getFullYear();
  // After Dec 25, roll to the next year (Option A / year-in-URL).
  if (date.getMonth() === 11 && date.getDate() > 25) return y + 1;
  return y;
}

const YEAR_SUFFIX = /-(\d{4})$/;

export function hasYearSuffix(slug) {
  return YEAR_SUFFIX.test(slug);
}

// Strip the trailing "-YYYY" from a slug -> base name.
export function baseSlug(slug) {
  return slug.replace(YEAR_SUFFIX, "");
}

// Build the year-specific slug for a base name.
export function yearSlug(base, year) {
  return `${base}-${year}`;
}

// Whether a given 4-digit slug belongs to a specific year.
export function slugYear(slug) {
  const m = slug.match(YEAR_SUFFIX);
  return m ? Number(m[1]) : null;
}
