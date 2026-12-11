// npm run indexnow — pings IndexNow (Bing, Yandex and partners) with every URL in the built sitemaps.
// Run AFTER a deploy. The key is the 32-character file in public/ ({key}.txt, served at the site's root);
// INDEXNOW_KEY in the environment overrides it. IndexNow keys are public by design (D98).
import fs from 'node:fs';
import path from 'node:path';
import { dist, requireDist } from './lib.mjs';
import { origin } from '../src/data/clinic.ts';

requireDist();
const keyFile = fs.readdirSync(dist).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
const key = process.env.INDEXNOW_KEY || keyFile?.replace(/\.txt$/, '');
if (!key) {
  console.error('No IndexNow key: add public/{32 hex characters}.txt containing those characters, or set INDEXNOW_KEY.');
  process.exit(1);
}
if (origin.endsWith('.example')) {
  console.error('The site is not built for a real domain. Check domain in src/data/clinic.ts and rebuild first.');
  process.exit(1);
}
const urls = fs
  .readdirSync(dist)
  .filter((f) => /^sitemap-(?!index).*\.xml$/.test(f))
  .flatMap((f) => [...fs.readFileSync(path.join(dist, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))
  .filter((u) => !u.includes('/og/'));
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(origin).host, key, keyLocation: `${origin}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URLs → HTTP ${res.status}`);
process.exit(res.ok ? 0 : 1);
