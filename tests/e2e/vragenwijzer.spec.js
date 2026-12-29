// @ts-check
const { test, expect } = require('@playwright/test');
const casussen = require('../casussen');
const vw = require('../../src/data/vragenwijzer');
const { bewaak, axeFouten, vulIn, overloop } = require('./hulp');

const PAD = 'nl/professional/vragenwijzer/index.html';
const scherm = (page) => page.locator('.vw-scherm');
const antwoord = (page, a) => scherm(page).locator(`[data-antwoord="${a}"]`).click();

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
    expect(bezocht.includes('nood')).toBe(!!c.verwacht.gevaar);
    await expect(page.locator('.vw-scherm .vw-nood')).toHaveCount(c.verwacht.gevaar ? 1 : 0);
    // Alle vragen beantwoord: geen melding dat je gestopt bent
    await expect(page.locator('.vw-gestopt')).toHaveCount(0);
    expect(await axeFouten(page)).toEqual([]);
    expect(await overloop(page)).toBeLessThanOrEqual(0);
    expect(w.extern).toEqual([]);
    expect(w.fouten).toEqual([]);
    const opslag = await page.evaluate(() => ({ cookie: document.cookie, local: localStorage.length, session: sessionStorage.length }));
    expect(opslag).toEqual({ cookie: '', local: 0, session: 0 });
  });
}

test('Vooraf: noodscherm bij gevaar, kort pad bij een minderjarige, axe zonder fouten', async ({ page }) => {
  await page.goto(PAD);
  expect(await axeFouten(page)).toEqual([]);
  await scherm(page).locator('[data-actie="begin"]').click();
  await expect(scherm(page)).toHaveAttribute('data-vw-vraag', 'P1');
  await expect(page.locator('#vw-denkaan li')).toHaveCount(5); // voorbeelden van acuut gevaar
  await expect(page.locator('.vw-antwoordknoppen')).toHaveAttribute('aria-describedby', /vw-denkaan/);
  await expect(page.locator('.vw-vraagtitel')).toBeFocused();
  expect(await axeFouten(page)).toEqual([]);
  await antwoord(page, 'onbekend');
  await expect(scherm(page)).toHaveAttribute('data-stap', 'nood');
  expect(await axeFouten(page)).toEqual([]);
  // Terug en nee kiezen: geen noodscherm
  await scherm(page).locator('[data-actie="vorige"]').click();
  await expect(scherm(page).locator('[data-antwoord="onbekend"]')).toHaveAttribute('aria-pressed', 'true');
  await antwoord(page, 'nee');
  await expect(scherm(page)).toHaveAttribute('data-vw-vraag', 'P2');
  await antwoord(page, 'zorg');
  await antwoord(page, 'minderjarig');
  await expect(scherm(page)).toHaveAttribute('data-stap', 'kortpad');
  expect(await axeFouten(page)).toEqual([]);
  await scherm(page).locator('[data-actie="verder"]').click();
  await expect(scherm(page)).toHaveAttribute('data-vw-vraag', 'A0');
});

test('Geen aanwijzingen bij deel A en deel B: waarschuwing om niet te stoppen, ook in het Engels en Arabisch', async ({ page }) => {
  const alles = Object.fromEntries(vw.stappen.flatMap((s) => s.vragen || []).filter((id) => !vw.vragen[id].opties).map((id) => [id, 'nee']));
  const antwoorden = Object.assign(alles, { P1: 'nee', P2: 'onderwijs', P3: 'volwassen', A0: 'officieel' });
  for (const taal of ['nl', 'en', 'ar']) {
    await page.goto(PAD.replace(/^nl/, taal));
    await vulIn(page, antwoorden);
    const res = page.locator('.vw-scherm .vw-resultaat');
    await expect(res.nth(0)).toHaveClass(/vw-resultaat--geen/);
    await expect(res.nth(1)).toHaveClass(/vw-resultaat--geen/);
    const melding = page.locator('.vw-scherm .vw-melding--let');
    await expect(melding).toHaveCount(1);
    if (taal === 'nl') await expect(melding).toContainText(vw.uitkomst.geenAanwijzingen.titel.nl);
    else await expect(melding).not.toContainText(vw.uitkomst.geenAanwijzingen.titel.nl);
    expect(await axeFouten(page)).toEqual([]);
    expect(await overloop(page)).toBeLessThanOrEqual(0);
  }
});

test('Voorbeeld: staat onder de vraag en hoort bij de antwoorden, en is weg bij een vraag zonder voorbeeld', async ({ page }) => {
  await page.goto(PAD);
  await scherm(page).locator('[data-actie="begin"]').click();
  await antwoord(page, 'nee'); // P1
  await antwoord(page, 'zorg'); // P2
  await antwoord(page, 'volwassen'); // P3
  await expect(scherm(page)).toHaveAttribute('data-vw-vraag', 'A0');
  await expect(page.locator('.vw-voorbeeld')).toHaveCount(0);
  await scherm(page).locator('[data-antwoord]').first().click();
  await expect(scherm(page)).toHaveAttribute('data-vw-vraag', 'A1');
  const voorbeeld = page.locator('.vw-voorbeeld');
  await expect(voorbeeld).toBeVisible();
  await expect(voorbeeld).toHaveText(`Voorbeeld: ${vw.vragen.A1.voorbeeld.nl}`);
  // Een schermlezer leest het voorbeeld voor bij de groep met antwoorden
  await expect(scherm(page).locator('[role="group"]')).toHaveAttribute('aria-describedby', /(^| )vw-voorbeeld( |$)/);
  expect(await axeFouten(page)).toEqual([]);
  expect(await overloop(page)).toBeLessThanOrEqual(0);
});

test('Stroomschema: W6 en W5 alleen na ja bij W0; zonder werk vallen B3–B5 weg', async ({ page }) => {
  await page.goto(PAD);
  await vulIn(page, { ...casussen[0].antwoorden });
  // Casus 1: geen werk en geen voordeel, dus controle, afhankelijkheid en weggaan zijn niet nodig
  await expect(page.locator('.vw-status--overgeslagen')).toHaveCount(3);
  await expect(page.locator('.vw-stappen .vw-stap--overgeslagen')).toHaveCount(3);
  // Wijzig W0 naar ja: dan volgt W6
  await page.locator('[data-wijzig="W0"]').click();
  await expect(scherm(page)).toHaveAttribute('data-vw-vraag', 'W0');
  await antwoord(page, 'ja');
  await expect(scherm(page)).toHaveAttribute('data-vw-vraag', 'W6');
  await expect(page.locator('.vw-pad summary')).toContainText('(9)');
});

test('Stoppen: het advies met de open vragen, en verder waar je was', async ({ page }) => {
  await page.goto(PAD);
  await scherm(page).locator('[data-actie="begin"]').click();
  await antwoord(page, 'nee');
  await antwoord(page, 'zorg');
  await antwoord(page, 'volwassen');
  await scherm(page).locator('[data-actie="advies"]').click();
  await expect(scherm(page)).toHaveAttribute('data-stap', 'uitkomst');
  await expect(page.locator('.vw-gestopt')).toBeVisible();
  await expect(page.locator('.vw-scherm .vw-resultaat').nth(1)).toHaveClass(/vw-resultaat--mogelijk/);
  expect(await axeFouten(page)).toEqual([]);
  await page.locator('[data-actie="verder-vragen"]').click();
  await expect(scherm(page)).toHaveAttribute('data-vw-vraag', 'A0');
});

test('Niets ingevuld: alles is onbekend, geen "nee"', async ({ page }) => {
  await page.goto(PAD);
  await scherm(page).locator('[data-actie="begin"]').click();
  await scherm(page).locator('[data-actie="advies"]').click();
  await expect(page.locator('.vw-scherm .vw-resultaat').nth(1)).toHaveClass(/vw-resultaat--mogelijk/);
  await expect(page.locator('.vw-scherm .vw-nood').first()).toBeVisible();
});

test('Toetsenbord: antwoorden met Tab en Enter', async ({ page }) => {
  await page.goto(PAD);
  await scherm(page).locator('[data-actie="begin"]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.vw-vraagtitel')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(scherm(page).locator('[data-antwoord="ja"]')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(scherm(page)).toHaveAttribute('data-vw-vraag', 'P2');
});

test('Opnieuw beginnen wist alle antwoorden', async ({ page }) => {
  await page.goto(PAD);
  await vulIn(page, casussen[1].antwoorden);
  await page.locator('[data-actie="opnieuw"]').click();
  await expect(page.locator('#vw-bevestig')).toBeVisible();
  await page.locator('[data-actie="wis"]').click();
  await expect(scherm(page)).toHaveAttribute('data-stap', 'start');
  await scherm(page).locator('[data-actie="begin"]').click();
  await expect(scherm(page).locator('[aria-pressed="true"]')).toHaveCount(0);
  await expect(page.locator('.vw-pad')).toHaveCount(0);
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
  await expect(page.locator('.vw-wijzig').first()).toBeHidden();
  await expect(page.locator('.snelweg__knop')).toBeHidden();
});

test('Smal scherm (320 px, WCAG 1.4.10): vragen en uitkomst schuiven niet horizontaal', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Eén keer is genoeg');
  await page.setViewportSize({ width: 320, height: 800 });
  for (const c of casussen) {
    await page.goto(PAD);
    await scherm(page).locator('[data-actie="begin"]').click();
    expect(await overloop(page), `casus ${c.id}, eerste vraag`).toBeLessThanOrEqual(0);
    await page.goto(PAD);
    await vulIn(page, c.antwoorden);
    expect(await overloop(page), `casus ${c.id}`).toBeLessThanOrEqual(0);
  }
});

test('Smal scherm: "Waarom deze uitkomst?" staat als blokken, zonder zijwaarts schuiven in de tabel', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Eén keer is genoeg');
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(PAD);
  await vulIn(page, casussen.find((c) => c.id === 2).antwoorden);
  const tabel = scherm(page).locator('.vw-tabel--stapel');
  await expect(tabel).toBeVisible();
  const maat = await tabel.evaluate((t) => {
    const vak = t.closest('.tabel-wrapper');
    const cel = t.querySelector('td[data-kop]');
    return { schuif: vak.scrollWidth - vak.clientWidth, rij: getComputedStyle(t.querySelector('tbody tr')).display, label: getComputedStyle(cel, '::before').content };
  });
  expect(maat.schuif).toBeLessThanOrEqual(0);
  expect(maat.rij).toBe('block');
  expect(maat.label).not.toBe('none');
  // Op een breed scherm blijft het een gewone tabel.
  await page.setViewportSize({ width: 1280, height: 800 });
  expect(await tabel.evaluate((t) => getComputedStyle(t.querySelector('tbody tr')).display)).toBe('table-row');
});
