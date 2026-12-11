/**
 * "Updated" dates of the pages that are not content entries (D98). Each page shows its date and the
 * sitemap gives the same date as lastmod, so the two always agree. Change a date when that page's own
 * content changes; search engines learn to ignore a lastmod that moves without a real change.
 */
export const pageUpdated = {
  location: new Date('2026-11-22'),
  yourVisit: new Date('2026-11-22'),
};
