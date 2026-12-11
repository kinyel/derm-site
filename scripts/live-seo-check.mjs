// node scripts/live-seo-check.mjs [origin]  (default: the site's own origin from src/data/clinic.ts)
//
// Checks the LIVE site the way a search engine meets it (D98). Run after every deploy.
//   robots.txt   loads, allows crawling and names the sitemap on this origin
//   sitemaps     the index and every sitemap it lists load and are XML
//   every page   in the sitemaps: answers 200 with no redirect, is not marked noindex (header or meta),
//                names itself as canonical, has a title and one h1
//   addresses    http:// goes to https://; a folder without its slash goes to the slash form; a missing
//                page answers 404; www and the Cloudflare Pages address either redirect here (301/308)
//                or are marked noindex
// Prints each problem and exits 1 if there are any.
import { origin as siteOrigin } from '../src/data/clinic.ts';

const origin = (process.argv[2] || siteOrigin).replace(/\/$/, '');
const host = new URL(origin).host;
const problems = [];
const bad = (what) => problems.push(what);
const get = (url, opts = {}) => fetch(url, { redirect: 'manual', headers: { 'user-agent': 'site-launch-check (+robots.txt)' }, ...opts });

// robots.txt
const robots = await get(`${origin}/robots.txt`);
const robotsText = robots.status === 200 ? await robots.text() : '';
if (robots.status !== 200) bad(`robots.txt answers ${robots.status}`);
if (!robotsText.includes(`Sitemap: ${origin}/sitemap-index.xml`)) bad(`robots.txt does not name ${origin}/sitemap-index.xml`);
if (/^\s*Disallow:\s*\/\s*$/m.test(robotsText)) bad('robots.txt blocks the whole site');

// sitemaps
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const index = await get(`${origin}/sitemap-index.xml`);
const indexXml = index.status === 200 ? await index.text() : '';
if (index.status !== 200 || !indexXml.includes('<sitemapindex')) bad(`sitemap-index.xml answers ${index.status} or is not a sitemap index`);
const urls = [];
for (const sm of locs(indexXml)) {
  if (!sm.startsWith(origin)) {
    bad(`sitemap index lists another address: ${sm}`);
    continue;
  }
  const r = await get(sm);
  const xml = r.status === 200 ? await r.text() : '';
  if (r.status !== 200 || !xml.includes('<urlset')) bad(`${sm} answers ${r.status} or is not a sitemap`);
  for (const u of locs(xml)) urls.push(u);
}
if (!urls.length) bad('the sitemaps list no pages');

// every page
let checked = 0;
const queue = [...urls];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const url = queue.shift();
      if (!url.startsWith(origin)) {
        bad(`sitemap lists another address: ${url}`);
        continue;
      }
      try {
        const r = await get(url);
        if (r.status !== 200) {
          bad(`${url} answers ${r.status}${r.headers.get('location') ? ` → ${r.headers.get('location')}` : ''}`);
          continue;
        }
        const xr = r.headers.get('x-robots-tag') || '';
        if (/noindex/i.test(xr)) bad(`${url} is sent with X-Robots-Tag: ${xr}`);
        const html = await r.text();
        const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
        if (canonical !== url) bad(`${url} names ${canonical ?? 'no'} canonical`);
        if (/<meta name="robots" content="[^"]*noindex/i.test(html)) bad(`${url} has a noindex meta tag`);
        if (!/<title>[^<]{10,}<\/title>/.test(html)) bad(`${url} has no proper title`);
        if ((html.match(/<h1[\s>]/g) || []).length !== 1) bad(`${url} does not have exactly one h1`);
        checked++;
      } catch (e) {
        bad(`${url} failed to load: ${e.message}`);
      }
    }
  }),
);

// addresses
const first = urls.find((u) => /\/[a-z0-9-]+\/$/.test(u) && u !== `${origin}/`) || `${origin}/about/`;
const http = await get(origin.replace('https://', 'http://') + '/');
if (![301, 308].includes(http.status) || !(http.headers.get('location') || '').startsWith(origin)) bad(`http:// answers ${http.status}, not a permanent redirect to ${origin}`);
const noSlash = await get(first.replace(/\/$/, ''));
if (![301, 308].includes(noSlash.status)) bad(`${first.replace(/\/$/, '')} answers ${noSlash.status}, not a permanent redirect to the slash form`);
const missing = await get(`${origin}/this-page-does-not-exist-${Date.now()}/`);
if (missing.status !== 404) bad(`a missing page answers ${missing.status}, not 404`);
const copies = [`https://www.${host}/`, process.env.PAGES_DEV ? `https://${process.env.PAGES_DEV}/` : 'https://derm-site.pages.dev/'];
for (const copy of copies) {
  try {
    const r = await get(copy);
    const to = r.headers.get('location') || '';
    const redirects = [301, 308].includes(r.status) && to.startsWith(origin);
    const hidden = /noindex/i.test(r.headers.get('x-robots-tag') || '');
    if (!redirects && !hidden) bad(`${copy} answers ${r.status} with neither a redirect to ${origin} nor noindex: a duplicate of the site`);
    console.log(`  ${copy} → ${redirects ? `redirects (${r.status})` : hidden ? 'noindex (add the dashboard redirect for a 301)' : `${r.status}`}`);
  } catch (e) {
    console.log(`  ${copy} → does not answer (${e.message.split('\n')[0]})`);
  }
}

console.log(`\n${origin}: ${checked}/${urls.length} pages from the sitemaps checked.`);
if (problems.length) {
  console.log(`${problems.length} problem(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('No problems: every page is reachable, indexable and canonical on this address.');
