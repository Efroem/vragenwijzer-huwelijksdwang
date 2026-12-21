// @ts-check
// Submenu's onder de drie knoppen in de kop, en "Meer talen" (Google Vertalen, pas na een klik).
const { test, expect } = require('@playwright/test');
const config = require('../../config/site.config');
const menu = require('../../src/menu');
const meertalen = require('../../src/data/meertalen');
const { bewaak, axeFouten, overloop } = require('./hulp');

const breed = (page) => page.setViewportSize({ width: 1280, height: 800 });
const submenu = (page, id) => page.locator(`#submenu-${id}`);

for (const taal of Object.keys(config.talen).filter((t) => config.talen[t].actief)) {
  test(`Submenu met de muis (${taal}): elke knop opent zijn eigen submenu, binnen het scherm`, async ({ page, isMobile }) => {
    test.skip(isMobile, 'Alleen op een computer');
    await breed(page);
    await page.goto(`${taal}/index.html`);
    for (const id of Object.keys(menu)) {
      await page.locator(`.tabblok--${id} .tab`).hover();
      await expect(submenu(page, id)).toBeVisible();
      expect(await submenu(page, id).locator('a').count()).toBeGreaterThan(0);
      for (const ander of Object.keys(menu).filter((x) => x !== id)) await expect(submenu(page, ander)).toBeHidden();
      expect(await overloop(page)).toBeLessThanOrEqual(0);
    }
    await page.mouse.move(600, 700);
    for (const id of Object.keys(menu)) await expect(submenu(page, id)).toBeHidden();
  });
}

test('Submenu: een link opent de pagina', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Alleen op een computer');
  await breed(page);
  await page.goto('nl/index.html');
  await page.locator('.tabblok--professional .tab').hover();
  await submenu(page, 'professional').getByRole('link', { name: 'Vragenwijzer' }).click();
  await expect(page).toHaveURL(/\/nl\/professional\/vragenwijzer\/index\.html$/);
});

test('Submenu met het toetsenbord: pijltje opent, één keer Esc sluit en de site blijft open', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Alleen op een computer');
  await breed(page);
  await page.goto('nl/index.html');
  const pijl = page.locator('.tabblok--zorgen .tabblok__meer');
  await pijl.focus();
  await expect(pijl).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  await expect(pijl).toHaveAttribute('aria-expanded', 'true');
  await expect(submenu(page, 'zorgen')).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(submenu(page, 'zorgen').locator('a').first()).toBeFocused();
  expect(await axeFouten(page)).toEqual([]);
  await submenu(page, 'zorgen').locator('a').first().focus();
  await page.keyboard.press('Escape');
  await expect(submenu(page, 'zorgen')).toBeHidden();
  await expect(pijl).toBeFocused();
  await expect(page).toHaveURL(/\/nl\/index\.html$/);
});

test('Submenu op een smal scherm: het pijltje opent en sluit, zonder zijwaarts schuiven', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await page.goto('nl/index.html');
  const menuknop = page.locator('.menuknop');
  if (await menuknop.isVisible()) await menuknop.click();
  const pijl = page.locator('.tabblok--zelf .tabblok__meer');
  await pijl.click();
  await expect(submenu(page, 'zelf')).toBeVisible();
  expect(await overloop(page)).toBeLessThanOrEqual(0);
  expect(await axeFouten(page)).toEqual([]);
  await pijl.click();
  await expect(submenu(page, 'zelf')).toBeHidden();
});

test('Zonder JavaScript werken de drie knoppen als gewone link', async ({ browser, baseURL }) => {
  const c = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
  const page = await c.newPage();
  await page.goto(`${baseURL}nl/index.html`);
  await page.locator('.tabblok--professional .tab').click();
  await expect(page).toHaveURL(/\/nl\/professional\/index\.html$/);
  await expect(page.locator('[data-meertalen]')).toBeHidden();
  await c.close();
});

test('Meer talen: niets naar Google voor de klik, daarna dezelfde pagina in de gekozen taal', async ({ page, baseURL }) => {
  const w = bewaak(page, String(baseURL));
  const naarGoogle = [];
  await page.route(/translate\.goog/, (route) => { naarGoogle.push(route.request().url()); return route.fulfill({ status: 200, contentType: 'text/html', body: '<p>ok</p>' }); });
  await page.goto('nl/hulp-en-contact/index.html');
  await page.locator('.taalkeuze__menu summary').click();
  const blok = page.locator('[data-meertalen]');
  await expect(blok).toBeVisible();
  const eigen = Object.keys(config.talen).filter((t) => config.talen[t].actief);
  const verwacht = meertalen.filter(([code]) => !eigen.includes(code)).length;
  await expect(blok.locator('option')).toHaveCount(verwacht + 1);
  // Zonder keuze gebeurt er niets
  await blok.locator('button').click();
  await blok.locator('select').selectOption('so');
  expect(naarGoogle).toEqual([]);
  expect(w.extern).toEqual([]);
  expect(await axeFouten(page)).toEqual([]);
  await blok.locator('button').click();
  await expect.poll(() => naarGoogle.length).toBeGreaterThan(0);
  const adres = new URL(naarGoogle[0]);
  expect(adres.hostname).toBe(new URL(config.basisUrl).hostname.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog');
  expect(adres.pathname).toBe(new URL('nl/hulp-en-contact/index.html', config.basisUrl).pathname);
  expect(adres.searchParams.get('_x_tr_sl')).toBe('nl');
  expect(adres.searchParams.get('_x_tr_tl')).toBe('so');
});
