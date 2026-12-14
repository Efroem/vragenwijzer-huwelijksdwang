// @ts-check
const { test, expect } = require('@playwright/test');
const casussen = require('../casussen');
const { bewaak, axeFouten, vulIn, overloop } = require('./hulp');

const PAD = 'nl/professional/vragenwijzer/index.html';

for (const c of casussen) {
  test(`Casus ${c.id}${c.test ? ' (testcasus)' : ''}: deel A ${c.verwacht.deelA}, deel B ${c.verwacht.deelB}`, async ({ page, baseURL }) => {
    const w = bewaak(page, String(baseURL));
    await page.goto(PAD);
    const bezocht = await vulIn(page, c.antwoorden);
    const res = page.locator('.vw-scherm .vw-resultaat');
    await expect(res.nth(0)).toHaveClass(new RegExp(`vw-resultaat--${c.verwacht.deelA}(\\s|$)`));
    await expect(res.nth(1)).toHaveClass(new RegExp(`vw-resultaat--${c.verwacht.deelB}(\\s|$)`));
    if (c.verwacht.minderjarig) expect(bezocht).toContain('kortpad');
    else expect(bezocht).not.toContain('kortpad');
    await expect(page.locator('.vw-scherm .vw-nood')).toHaveCount(c.verwacht.gevaar ? 1 : 0);
    expect(await axeFouten(page)).toEqual([]);
    expect(await overloop(page)).toBeLessThanOrEqual(0);
    expect(w.extern).toEqual([]);
    expect(w.fouten).toEqual([]);
    const opslag = await page.evaluate(() => ({ cookie: document.cookie, local: localStorage.length, session: sessionStorage.length }));
    expect(opslag).toEqual({ cookie: '', local: 0, session: 0 });
  });
}

test('Vooraf: noodblok bij gevaar, kort pad bij een minderjarige, axe zonder fouten', async ({ page }) => {
  await page.goto(PAD);
  expect(await axeFouten(page)).toEqual([]);
  await page.locator('.vw-scherm [data-actie="volgende"]').click();
  await expect(page.locator('[data-vw-nood] .vw-nood')).toHaveCount(0);
  await page.locator('input[name="vw-P1"][value="onbekend"]').check();
  await expect(page.locator('[data-vw-nood] .vw-nood')).toBeVisible();
  await page.locator('input[name="vw-P1"][value="nee"]').check();
  await expect(page.locator('[data-vw-nood] .vw-nood')).toHaveCount(0);
  await page.locator('input[name="vw-P3"][value="minderjarig"]').check();
  expect(await axeFouten(page)).toEqual([]);
  await page.locator('.vw-nav [data-actie="volgende"]').click();
  await expect(page.locator('.vw-scherm')).toHaveAttribute('data-stap', 'kortpad');
  expect(await axeFouten(page)).toEqual([]);
});

test('W5 en W6 verschijnen pas bij ja of "weet ik niet" bij W1–W4', async ({ page }) => {
  await page.goto(PAD);
  await page.locator('.vw-scherm [data-actie="volgende"]').click();
  await page.locator('.vw-stappen-nav [data-naar="werk"]').click();
  await expect(page.locator('[data-vw-vraag="W6"]')).toBeHidden();
  await page.locator('input[name="vw-W2"][value="onbekend"]').check();
  await expect(page.locator('[data-vw-vraag="W6"]')).toBeVisible();
  await page.locator('input[name="vw-W2"][value="nee"]').check();
  await expect(page.locator('[data-vw-vraag="W6"]')).toBeHidden();
});

test('Niets ingevuld: alles is onbekend, geen "nee"', async ({ page }) => {
  await page.goto(PAD);
  await vulIn(page, {});
  await expect(page.locator('.vw-scherm .vw-resultaat').nth(1)).toHaveClass(/vw-resultaat--mogelijk/);
  await expect(page.locator('.vw-scherm .vw-nood').first()).toBeVisible();
});

test('Opnieuw beginnen wist alle antwoorden', async ({ page }) => {
  await page.goto(PAD);
  await vulIn(page, casussen[1].antwoorden);
  await page.locator('[data-actie="opnieuw"]').click();
  await expect(page.locator('#vw-bevestig')).toBeVisible();
  await page.locator('[data-actie="wis"]').click();
  await expect(page.locator('.vw-scherm')).toHaveAttribute('data-stap', 'start');
  await page.locator('.vw-scherm [data-actie="volgende"]').click();
  await expect(page.locator('input[name="vw-P1"]:checked')).toHaveCount(0);
  await expect(page.locator('input[name="vw-P2"]:checked')).toHaveCount(0);
});

test('Printweergave van de uitkomst', async ({ page }) => {
  await page.goto(PAD);
  await vulIn(page, casussen[2].antwoorden);
  await page.evaluate(() => { window.print = () => {}; });
  await page.locator('[data-actie="print"]').click();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.vw-printkop')).toBeVisible();
  await expect(page.locator('.vw-stappen-nav')).toBeHidden();
  await expect(page.locator('.vw-acties').first()).toBeHidden();
  await expect(page.locator('.snelweg__knop')).toBeHidden();
});

test('Smal scherm (320 px, WCAG 1.4.10): vragen en uitkomst schuiven niet horizontaal', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Eén keer is genoeg');
  await page.setViewportSize({ width: 320, height: 800 });
  for (const c of casussen) {
    await page.goto(PAD);
    await vulIn(page, c.antwoorden);
    expect(await overloop(page), `casus ${c.id}`).toBeLessThanOrEqual(0);
  }
});
