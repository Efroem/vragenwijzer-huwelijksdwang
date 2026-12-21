// @ts-check
const { test, expect } = require('@playwright/test');
const casussen = require('../casussen');
const { bewaak, axeFouten } = require('./hulp');

test('Kennisbank: zoeken filtert de onderwerpen, meldt het aantal en slaat niets op', async ({ page, baseURL }) => {
  const w = bewaak(page, String(baseURL));
  await page.goto('nl/kennisbank/index.html');
  const items = page.locator('[data-kb-item]');
  const totaal = await items.count();
  expect(totaal).toBe(13);
  const veld = page.getByLabel('Zoek in de kennisbank');
  await expect(veld).toBeVisible();
  const status = page.locator('[data-kb-zoekstatus]');

  // Eén woord uit laag 3 (niet in de titel): ook dat telt mee
  await veld.fill('paspoort');
  const zichtbaar = await page.locator('[data-kb-item]:visible').count();
  expect(zichtbaar).toBeGreaterThan(0);
  expect(zichtbaar).toBeLessThan(totaal);
  await expect(status).toHaveText(zichtbaar === 1 ? '1 onderwerp gevonden.' : `${zichtbaar} onderwerpen gevonden.`);

  // Zonder accenten en hoofdletters, meerdere woorden: alle woorden moeten voorkomen
  await veld.fill('Achterlating BUITENLAND');
  await expect(page.locator('[data-kb-item]:visible').first()).toBeVisible();
  await veld.fill('artikel 285c');
  await expect(page.locator('[data-kb-item]:visible').first()).toBeVisible();

  await veld.fill('qwxzy');
  await expect(page.locator('[data-kb-item]:visible')).toHaveCount(0);
  await expect(status).toHaveText('Geen onderwerpen gevonden. Probeer een ander woord.');
  expect(await axeFouten(page)).toEqual([]);

  await veld.fill('');
  await expect(page.locator('[data-kb-item]:visible')).toHaveCount(totaal);
  await expect(status).toHaveText('');

  expect(w.extern).toEqual([]);
  expect(w.fouten).toEqual([]);
  const opslag = await page.evaluate(() => ({ cookie: document.cookie, local: localStorage.length, session: sessionStorage.length }));
  expect(opslag).toEqual({ cookie: '', local: 0, session: 0 });
});

test('Kennisbank zonder JavaScript: geen zoekveld, wel alle onderwerpen', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('nl/kennisbank/index.html');
  await expect(page.locator('[data-kb-zoek]')).toBeHidden();
  await expect(page.locator('[data-kb-item]:visible')).toHaveCount(13);
  await context.close();
});

test('Kennisbankonderwerp: laag 1 en 2 zichtbaar, laag 3 ingeklapt', async ({ page }) => {
  await page.goto('nl/kennisbank/wanneer-mensenhandel/index.html');
  await expect(page.locator('h1')).toHaveText('Wanneer is een gedwongen huwelijk mensenhandel?');
  await expect(page.locator('.kb-kort')).toBeVisible();
  const lang = page.locator('details.kb-lang');
  await expect(lang).not.toHaveAttribute('open', /.*/);
  await lang.locator('summary').click();
  await expect(lang).toHaveAttribute('open', /.*/);
  await expect(lang.locator('a[href*="bronnen/index.html#"]').first()).toBeVisible();
});

test('Oefencasussen: vijf casussen, twee testcasussen, uitwerking ingeklapt', async ({ page }) => {
  await page.goto('nl/professional/oefencasussen/index.html');
  const lijst = page.locator('.casuslijst > li');
  await expect(lijst).toHaveCount(casussen.length);
  await expect(page.locator('.casuslijst .label--test')).toHaveCount(casussen.filter((c) => c.test).length);
  for (const c of casussen) {
    await page.goto(`nl/professional/oefencasussen/casus-${c.id}/index.html`);
    const uitwerking = page.locator('details.uitklap', { hasText: 'Bekijk de uitwerking' });
    await expect(uitwerking).toHaveCount(1);
    await expect(uitwerking).not.toHaveAttribute('open', /.*/);
    await expect(page.locator('main a[href*="vragenwijzer/index.html"]').first()).toBeVisible();
  }
});
