#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, creates a PIN if the app asks for one, checks the footer
   version, and walks through the app the way it's used. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.css': 'text/css',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      deviceScaleFactor: 1,
    });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    const hasPin = await pg.evaluate(
      () => !!document.getElementById('keypad') && !document.getElementById('lockScreen')?.hidden
    );
    if (hasPin) await shot('0-pin');
    if (hasPin)
      await step('create a PIN', async () => {
        for (let k = 0; k < 2; k++) {
          for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
          await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
        }
        await pg.waitForTimeout(300);
        if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
      });
    await step('footer version', async () => {
      const v = await pg.evaluate(
        () => (document.getElementById('appVersion') || document.querySelector('footer') || document.body).textContent
      );
      if (!v.includes(want)) throw new Error(`the footer doesn't show ${want} (the version in sw.js)`);
    });
    await pg.waitForTimeout(hasPin ? 1800 : 300); // let any 'PIN saved' message fade
    await shot('1-home', true);

    /* ---- the app's own walk-through: step through the game, open a better line, reach the mate, read the summary */
    const coach = () => pg.evaluate(() => document.getElementById('coach').textContent);
    const squaresEqual = () =>
      pg.evaluate(() => {
        const hs = [...document.querySelectorAll('#board .sq')].map(e =>
          Math.round(e.getBoundingClientRect().height * 10)
        );
        return hs.length === 64 && new Set(hs).size === 1;
      });
    await step('board has 64 equal squares', async () => {
      if (!(await squaresEqual())) throw new Error('the board squares are not all the same size');
    });
    await step('step to 12...axb5', async () => {
      for (let k = 0; k < 24; k++) await tap('#bNext');
      if (!(await coach()).includes('axb5')) throw new Error('the coaching panel does not show move 12...axb5');
      if (!(await squaresEqual())) throw new Error('the squares changed size after stepping');
    });
    await shot('2-move-12');
    await step('open the better line', async () => {
      await tap('#showAlt');
      if (!(await pg.evaluate(() => document.getElementById('varbar').classList.contains('on'))))
        throw new Error('the better-line bar did not open');
      await tap('#vNext');
      const chip = await pg.evaluate(() => document.querySelector('#varChips .chip.cur').textContent);
      if (!chip.includes('Qc2')) throw new Error(`expected the line to reach 13. Qc2, got ${chip}`);
    });
    await shot('3-better-line');
    await step('back to the game, then the final mate', async () => {
      await tap('#vExit');
      await tap('#bEnd');
      if (!(await coach()).includes('Bg2#')) throw new Error('the last move should be 29...Bg2#');
      if (!(await pg.evaluate(() => !!document.querySelector('#board .sq.chk'))))
        throw new Error('the mated king is not marked');
    });
    await shot('4-mate');
    await step('flip the board', async () => {
      await tap('#bFlip');
      const top = await pg.evaluate(() => document.getElementById('topPlayer').textContent);
      if (!top.includes('jdparden')) throw new Error('after flipping, Black should be at the top');
      await tap('#bFlip');
    });
    await step('game summary tab', async () => {
      await tap('#tSummary');
      if (await pg.evaluate(() => document.getElementById('paneSummary').classList.contains('hidden')))
        throw new Error('the summary did not open');
    });
    await shot('5-summary', true);
    if (width === 884 && scheme === 'light')
      await step('landscape phone', async () => {
        await pg.setViewportSize({ width: 915, height: 412 });
        await tap('#tMoves');
        await tap('#bStart');
        for (let k = 0; k < 24; k++) await tap('#bNext');
        await tap('#showAlt');
        await pg.evaluate(() => scrollTo(0, 400)); // the board column is sticky once the page scrolls
        await pg.waitForTimeout(100);
        const b = await pg.evaluate(() => document.getElementById('slider').getBoundingClientRect().bottom);
        if (b > 412) throw new Error('in landscape the controls run off the screen');
        if (!(await squaresEqual())) throw new Error('landscape squares are not equal');
        await shot('6-landscape');
      });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
