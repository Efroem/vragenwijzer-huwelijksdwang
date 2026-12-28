// @ts-check
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { DIST, htmlBestanden, bewaak, axeFouten, overloop } = require('./hulp');

const PAGINAS = htmlBestanden().filter((p) => p !== '404.html');
const BASIS = new URL(require('../../config/site.config').basisUrl).pathname;

for (const p of PAGINAS) {
  test(`Pagina ${p}: geen fouten, geen externe verzoeken, geen opslag, geen axe-fouten`, async ({ page, baseURL }) => {
    const w = bewaak(page, String(baseURL));
    await page.goto(p);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('[data-snelweg]')).toBeVisible();
    expect(await axeFouten(page)).toEqual([]);
    expect(await overloop(page)).toBeLessThanOrEqual(0);
    expect(w.extern).toEqual([]);
    expect(w.fouten).toEqual([]);
    const opslag = await page.evaluate(() => ({ cookie: document.cookie, local: localStorage.length, session: sessionStorage.length }));
    expect(opslag).toEqual({ cookie: '', local: 0, session: 0 });
  });
}

test('Smal scherm (320 px, WCAG 1.4.10): geen pagina schuift horizontaal', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Eén keer is genoeg');
  await page.setViewportSize({ width: 320, height: 800 });
  const fouten = [];
  for (const p of PAGINAS) {
    await page.goto(p);
    const px = await overloop(page);
    if (px > 0) fouten.push(`${p}: ${px} px te breed`);
  }
  expect(fouten).toEqual([]);
});

test.describe('Snel weg', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('https://www.google.com/**', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Google</title><p>Google</p>' }));
  });

  test('met de knop: de pagina wordt vervangen, niet toegevoegd aan de geschiedenis', async ({ page }) => {
    await page.goto('nl/ik-heb-hulp-nodig/index.html');
    const voor = await page.evaluate(() => history.length);
    await page.locator('[data-snelweg]').click();
    await page.waitForURL('https://www.google.com/');
    expect(await page.evaluate(() => history.length)).toBe(voor);
  });

  test('een externe link opent een nieuw tabblad en deze pagina blijft staan; "Website sluiten" opent geen nieuw tabblad', async ({ page, context }) => {
    await context.route(/^https:\/\/(?!www\.google\.com\/)/, (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Extern</title><p>Extern</p>' }));
    for (const pad of ['nl/hulp-en-contact/index.html', 'nl/testen/index.html', 'nl/bronnen/index.html', 'ar/hulp-en-contact/index.html']) {
      await page.goto(pad);
      const hier = page.url();
      const link = page.locator('main a[href^="https:"]:visible').first();
      const [tab] = await Promise.all([context.waitForEvent('page'), link.click()]);
      await tab.waitForLoadState();
      expect(await tab.title()).toBe('Extern');
      expect(await tab.evaluate(() => window.opener)).toBe(null);
      expect(page.url()).toBe(hier);
      await tab.close();
    }
    await page.locator('[data-snelweg]').click();
    await page.waitForURL('https://www.google.com/');
    expect(context.pages().length).toBe(1);
  });

  test('met twee keer Esc', async ({ page }) => {
    await page.goto('nl/ik-maak-me-zorgen-om-iemand/index.html');
    const voor = await page.evaluate(() => history.length);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await page.waitForURL('https://www.google.com/');
    expect(await page.evaluate(() => history.length)).toBe(voor);
  });

  test('één keer Esc doet niets', async ({ page }) => {
    await page.goto('nl/index.html');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(1200);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    expect(page.url()).not.toMatch(/google/);
  });
});

test('Werkt offline via file:// (homepage → vragenwijzer)', async ({ page }) => {
  const w = bewaak(page, 'file://');
  await page.goto(pathToFileURL(path.join(DIST, 'index.html')).href);
  await expect(page.locator('h1')).toBeVisible();
  await page.locator('.kaarten a', { hasText: 'Vragenwijzer' }).first().click();
  await expect(page).toHaveURL(/professional\/vragenwijzer\/index\.html$/);
  await page.locator('.vw-scherm [data-actie="begin"]').click();
  await expect(page.locator('.vw-scherm')).toHaveAttribute('data-vw-vraag', 'P1');
  await page.locator('.vw-scherm [data-antwoord="ja"]').click();
  await expect(page.locator('.vw-scherm')).toHaveAttribute('data-stap', 'nood');
  expect(w.extern).toEqual([]);
  expect(w.fouten).toEqual([]);
});

test('Interne links: bestaan, eindigen op index.html of een bestand, en ankers bestaan', async ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Eén keer is genoeg');
  const fouten = [];
  const cache = {};
  const lees = (f) => (cache[f] = cache[f] || fs.readFileSync(f, 'utf8'));
  for (const p of htmlBestanden()) {
    const bestand = path.join(DIST, p);
    const html = lees(bestand);
    for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
      const url = m[1].replace(/&amp;/g, '&');
      if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url)) continue;
      const [deel, anker] = url.split('#');
      // 404.html gebruikt absolute paden met de basis van de live site (die pagina kan op elk pad verschijnen).
      const doel = !deel ? bestand : deel.startsWith(BASIS) ? path.join(DIST, deel.slice(BASIS.length)) : path.resolve(path.dirname(bestand), deel);
      if (deel && /\/$/.test(deel)) { fouten.push(`${p}: ${url} eindigt niet op index.html`); continue; }
      if (!fs.existsSync(doel)) { fouten.push(`${p}: ${url} bestaat niet`); continue; }
      if (anker && doel.endsWith('.html') && !lees(doel).includes(`id="${anker}"`)) fouten.push(`${p}: anker #${anker} ontbreekt in ${path.relative(DIST, doel)}`);
    }
    for (const m of html.matchAll(/<a\s[^>]*href="https?:[^"]*"[^>]*>/g)) {
      if (!/rel="[^"]*noopener[^"]*noreferrer|rel="[^"]*noreferrer[^"]*noopener/.test(m[0])) fouten.push(`${p}: externe link zonder rel="noopener noreferrer": ${m[0].slice(0, 120)}`);
    }
  }
  expect(fouten).toEqual([]);
});
