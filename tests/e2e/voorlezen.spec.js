// @ts-check
// Voorlezen met een nagebootste spraakmotor. Zoals Chrome en Edge: cancel() stuurt een
// "end" naar de zin die bezig is. Zo kun je testen dat "Stop met voorlezen" echt stopt.
const { test, expect } = require('@playwright/test');

function nepSpraak() {
  const log = [];
  let huidig = null;
  let rij = [];
  const volgende = () => {
    huidig = rij.shift() || null;
  };
  const synth = {
    get speaking() { return !!huidig; },
    get pending() { return rij.length > 0; },
    get paused() { return false; },
    getVoices: () => [{ name: 'Test', lang: document.documentElement.lang + '-XX', localService: true, default: true }],
    speak(u) {
      log.push(u.text);
      rij.push(u);
      if (!huidig) volgende();
    },
    cancel() {
      rij = [];
      const h = huidig;
      huidig = null;
      if (h && h.onend) setTimeout(() => h.onend({ type: 'end' }), 0);
    },
    pause() {},
    resume() {},
    addEventListener() {},
  };
  // De zin die bezig is, afmaken (zoals de spraakmotor dat doet).
  window.__zinKlaar = () => {
    const h = huidig;
    volgende();
    if (h && h.onend) h.onend({ type: 'end' });
  };
  window.__gesproken = log;
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(nepSpraak);
});

test('Voorlezen: "Stop met voorlezen" stopt echt, ook als de browser daarna "end" stuurt', async ({ page }) => {
  await page.goto('nl/ik-heb-hulp-nodig/index.html');
  const knop = page.locator('[data-voorlees]').first();
  await expect(knop).toBeVisible();
  await knop.click();
  await expect(knop).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => window.__gesproken.length)).toBe(1);

  await knop.click();
  await expect(knop).toHaveAttribute('aria-pressed', 'false');
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => window.__gesproken.length)).toBe(1);
  await expect(knop).toHaveAttribute('aria-pressed', 'false');
  await expect(knop.locator('span')).toHaveText(String(await knop.getAttribute('data-tekst-start')));
});

test('Voorlezen: leest alle stukken achter elkaar en zet de knop daarna terug', async ({ page }) => {
  await page.goto('nl/ik-heb-hulp-nodig/index.html');
  const knop = page.locator('[data-voorlees]').first();
  await knop.click();
  for (let i = 0; i < 3; i++) await page.evaluate(() => window.__zinKlaar());
  expect(await page.evaluate(() => window.__gesproken.length)).toBe(4);
  await expect(knop).toHaveAttribute('aria-pressed', 'true');
  // Tussen twee stukken (geen zin bezig) stopt een klik ook.
  await knop.click();
  await expect(knop).toHaveAttribute('aria-pressed', 'false');
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => window.__gesproken.length)).toBe(4);
});
