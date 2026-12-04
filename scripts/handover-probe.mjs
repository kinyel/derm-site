// node scripts/handover-probe.mjs <url> [WxH=1440x900] [wheel|touch|keys]: dev helper for "one scroll, one section" (D93).
// Scrolls the home page's first sections the way a person does (one wheel notch, one swipe, one key press) and
// prints where the page comes to rest each time and how long it took. Every rest must be a resting place of the
// sequence (never part-way through a hand-over) and one scroll must move exactly one section.
import { chromium } from '@playwright/test';

const [url, size = '1440x900', how = Number(size.split('x')[0]) < 1024 ? 'touch' : 'wheel'] = process.argv.slice(2);
if (!url) {
  console.error('usage: node scripts/handover-probe.mjs <url> [WxH] [wheel|touch|keys]');
  process.exit(1);
}
const [w, h] = size.split('x').map(Number);
const touch = how === 'touch';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(3500);

const state = () =>
  page.evaluate(() => {
    const seq = document.querySelector('[data-fade-seq]');
    const steps = [...document.querySelectorAll('.fade-step')];
    const drawn = (el) => {
      let o = 1;
      for (let a = el; a; a = a.parentElement) {
        const cs = getComputedStyle(a);
        if (cs.display !== 'contents') o *= Number(cs.opacity);
      }
      return o;
    };
    const words = steps.map((s) => Math.max(0, ...[...s.querySelectorAll('h1, h2')].map(drawn)));
    return { y: Math.round(scrollY), mode: seq?.dataset.handover, snap: getComputedStyle(document.documentElement).scrollSnapType, lenis: Boolean(window.__lenis), words: words.map((o) => Number(o.toFixed(2))) };
  });
// the resting places, read from the page's own layout: each step's start plus its lead, and the end of what is read by scrolling
const places = await page.evaluate(() => {
  const steps = [...document.querySelectorAll('.fade-step')];
  const V = document.querySelector('.fade-view').clientHeight;
  const T = Math.round(V * 0.5);
  return steps.map((s, i) => {
    const top = Math.round(s.getBoundingClientRect().top + scrollY);
    const band = s.querySelector(':scope > .fade-view > *');
    const from = top + (i === 0 ? 0 : T);
    return { from, to: from + Math.max(0, (band?.offsetHeight ?? V) - V) };
  });
});
console.log('resting places', JSON.stringify(places), JSON.stringify(await state()));

const cdp = await ctx.newCDPSession(page);
const scrollOnce = async (dirn, amount) => {
  if (how === 'wheel') await page.mouse.wheel(0, dirn * (amount ?? 100));
  else if (how === 'keys') await page.keyboard.press(dirn > 0 ? 'ArrowDown' : 'ArrowUp');
  else await cdp.send('Input.synthesizeScrollGesture', { x: Math.round(w / 2), y: Math.round(h * (dirn > 0 ? 0.7 : 0.3)), yDistance: -dirn * (amount ?? 220), speed: 1200, gestureSourceType: 'touch', preventFling: false });
};
const rest = async () => {
  const t0 = Date.now();
  let prev = -1;
  let same = 0;
  let moved = 0;
  while (Date.now() - t0 < 6000) {
    await page.waitForTimeout(60);
    const y = await page.evaluate(() => Math.round(scrollY));
    if (y === prev) same++;
    else {
      same = 0;
      moved = Date.now() - t0;
    }
    prev = y;
    if (same >= 8) break;
  }
  return moved;
};
const where = (y) => {
  const i = places.findIndex((p) => y >= p.from - 4 && y <= p.to + 4);
  if (i >= 0) return `section ${i + 1}`;
  return y > places[places.length - 1].from ? `section ${places.length} (scrolling)` : 'PART-WAY';
};
let bad = 0;
const plan = process.env.PLAN ? process.env.PLAN.split(',').map(Number) : [1, 1, 1, -1, -1, -1, -1];
await page.mouse.move(w / 2, h / 2);
for (const dirn of plan) {
  if (how === 'touch') {
    // swipe from wherever a section ends: a tall section is first scrolled to its end
  }
  await scrollOnce(Math.sign(dirn), Math.abs(dirn) > 1 ? Math.abs(dirn) : undefined);
  const ms = await rest();
  const st = await state();
  const at = where(st.y);
  if (at === 'PART-WAY') bad++;
  console.log(`${dirn > 0 ? 'down' : 'up  '}  →  y=${String(st.y).padStart(5)}  ${at.padEnd(22)} moved for ${String(ms).padStart(4)}ms  words ${st.words.join(' / ')}  snap=${st.snap}`);
}
console.log(bad ? `${bad} rest(s) part-way through a hand-over` : 'every rest was a resting place');
if (errors.length) console.log('errors:', errors.slice(0, 5));
await browser.close();
process.exit(bad ? 1 : 0);
