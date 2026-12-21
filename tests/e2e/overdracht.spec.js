// @ts-check
// De map overdracht/ (npm run overdracht): de vragenwijzer werkt als losse widget, zonder de stijl en code van de site.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const casussen = require('../casussen');
const { bewaak, axeFouten, vulIn } = require('./hulp');

const MAP = path.join(__dirname, '..', '..', 'overdracht');
const VOORBEELD = path.join(MAP, 'vragenwijzer', 'voorbeeld.html');

test('Overdracht: de CSS van de widget heeft alleen stijlen binnen .vw', () => {
  expect(fs.existsSync(VOORBEELD), 'Maak eerst de map: npm run overdracht').toBe(true);
  const css = fs.readFileSync(path.join(MAP, 'vragenwijzer', 'vragenwijzer.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const kale = [];
  for (const m of css.matchAll(/(^|[{}])\s*([^{}@]+?)\s*\{/g)) {
    for (const sel of m[2].split(',').map((s) => s.trim())) {
      if (!/^((\[dir="rtl"\]|\.translated-(ltr|rtl)) )?\.vw(?![\w])|^((\[dir="rtl"\]|\.translated-(ltr|rtl)) )?\.vw-/.test(sel)) kale.push(sel);
    }
  }
  expect(kale).toEqual([]);
});

for (const c of casussen.filter((x) => x.test)) {
  test(`Overdracht: losse widget via file://, testcasus ${c.id}`, async ({ page }) => {
    const w = bewaak(page, 'file://');
    await page.goto(pathToFileURL(VOORBEELD).href);
    await vulIn(page, c.antwoorden);
    const res = page.locator('.vw-scherm .vw-resultaat');
    await expect(res.nth(0)).toHaveClass(new RegExp(`vw-resultaat--${c.verwacht.deelA}(\\s|$)`));
    await expect(res.nth(1)).toHaveClass(new RegExp(`vw-resultaat--${c.verwacht.deelB}(\\s|$)`));
    expect(w.extern).toEqual([]);
    expect(w.fouten).toEqual([]);
    // axe als laatste: axe leest de CSS zelf in, wat via file:// een foutmelding in de console geeft
    expect(await axeFouten(page)).toEqual([]);
  });
}
