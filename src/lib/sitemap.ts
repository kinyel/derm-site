/** Sitemap data, split by type, with lastmod from updatedOn and image entries (§13.1). */
import { getCollection } from 'astro:content';
import { abs, leadPath } from '../data/clinic.ts';
import { legalPages } from '../data/taxonomy.ts';
import { pageUpdated } from '../data/page-dates.ts';
import { loadAll, paths, isoDate, homeUpdatedOn } from './content.ts';
import { PER_PAGE } from './paging.ts';
import { fixedImages, articleHeader } from '../data/images.ts';

export interface Entry {
  loc: string;
  lastmod?: string;
  images?: string[];
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const og = (path: string) => abs(`/og/${path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '--')}.png`);

export async function sitemapGroups(): Promise<Record<string, Entry[]>> {
  const all = await loadAll();
  /* Every lastmod is a real date (D98): the page's own "Updated" date, or for a list page the newest
     entry in it. A page with no date of its own (about, contact, booking, FAQ) has no lastmod; the build
     date used to stand in, which moved on every build and teaches search engines to ignore the field. */
  const newest = (dates: Date[]) => (dates.length ? isoDate(new Date(Math.max(...dates.map((d) => d.getTime())))) : undefined);
  const legal = await getCollection('legal');
  const [lead] = await getCollection('team');
  const articlesUpdated = newest(all.articles.map((a) => a.data.updatedOn));
  const dated: Record<string, string | undefined> = {
    '/': isoDate(homeUpdatedOn(all)),
    [leadPath]: lead ? isoDate(lead.data.updatedOn) : undefined,
    '/your-visit/': isoDate(pageUpdated.yourVisit),
    '/services/': newest([...all.services, ...all.procedures].map((e) => e.data.updatedOn)),
    '/conditions/': newest(all.conditions.map((c) => c.data.updatedOn)),
    '/blog/': articlesUpdated,
    '/dermatologist-victoria-island-lekki/': isoDate(pageUpdated.location),
    ...Object.fromEntries(legal.map((l) => [`/${l.id}/`, isoDate(l.data.updatedOn)])),
  };
  const pages: Entry[] = ['/', '/about/', leadPath, '/your-visit/', '/services/', '/conditions/', '/blog/', '/faq/', '/dermatologist-victoria-island-lekki/', '/book-appointment/', '/contact/', ...legalPages.map((l) => l.href)].map((p) => ({
    loc: p,
    lastmod: dated[p],
    images: [og(p)],
  }));
  const blogPages = Math.ceil(all.articles.length / PER_PAGE);
  for (let n = 2; n <= blogPages; n++) pages.push({ loc: `/blog/page/${n}/`, lastmod: articlesUpdated });
  return {
    pages,
    services: [
      ...all.services.map((s) => ({ loc: paths.service(s.id), lastmod: isoDate(s.data.updatedOn), images: [og(paths.service(s.id))] })),
      ...all.procedures.map((p) => ({ loc: paths.procedure(p), lastmod: isoDate(p.data.updatedOn), images: [og(paths.procedure(p))] })),
    ],
    conditions: all.conditions.map((c) => ({ loc: paths.condition(c.id), lastmod: isoDate(c.data.updatedOn), images: [og(paths.condition(c.id))] })),
    articles: all.articles.map((a) => ({ loc: paths.article(a.id), lastmod: isoDate(a.data.updatedOn), images: [og(paths.article(a.id))] })),
  };
}

export function urlset(entries: Entry[]): string {
  const rows = entries
    .map(
      (e) =>
        `<url><loc>${esc(abs(e.loc))}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}${(e.images ?? []).map((i) => `<image:image><image:loc>${esc(i)}</image:loc></image:image>`).join('')}</url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${rows}\n</urlset>\n`;
}

/** Each sitemap's lastmod is the newest lastmod inside it (D98), so it changes only when a page in it does. */
export function sitemapIndex(names: string[], groups: Record<string, Entry[]>): string {
  const newest = (n: string) => (groups[n] ?? []).map((e) => e.lastmod).filter(Boolean).sort().at(-1);
  const rows = names.map((n) => `<sitemap><loc>${esc(abs(`/sitemap-${n}.xml`))}</loc>${newest(n) ? `<lastmod>${newest(n)}</lastmod>` : ''}</sitemap>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</sitemapindex>\n`;
}

void fixedImages;
void articleHeader;
