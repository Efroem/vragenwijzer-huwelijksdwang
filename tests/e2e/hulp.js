'use strict';
/* Hulpfuncties voor de e2e-tests. */
const fs = require('fs');
const path = require('path');
const AxeBuilder = require('@axe-core/playwright').default;

const DIST = path.join(__dirname, '..', '..', 'dist');

/** Alle HTML-pagina's in dist (relatieve paden met /). */
function htmlBestanden(map = DIST) {
  const uit = [];
  for (const naam of fs.readdirSync(map)) {
    const vol = path.join(map, naam);
    if (fs.statSync(vol).isDirectory()) uit.push(...htmlBestanden(vol));
    else if (naam.endsWith('.html')) uit.push(path.relative(DIST, vol).replace(/\\/g, '/'));
  }
  return uit.sort();
}

/** Houdt externe verzoeken en fouten in de console bij. */
function bewaak(page, basis) {
  const extern = [];
  const fouten = [];
  page.on('request', (r) => {
    const u = r.url();
    if (!u.startsWith(basis) && !/^(data|about|blob):/.test(u)) extern.push(u);
  });
  page.on('console', (m) => { if (m.type() === 'error') fouten.push(m.text()); });
  page.on('pageerror', (e) => fouten.push(String(e)));
  return { extern, fouten };
}

/** axe-core met WCAG 2.2 AA; geeft een leesbare lijst van fouten terug. */
async function axeFouten(page) {
  // Bovenaan meten: anders ligt de vaste kop over knoppen en meldt axe "target-size" voor een bedekte knop.
  // Eerst de lettertypen laten laden: verspringt de opmaak tijdens de meting, dan meldt axe soms ten onrechte
  // "target-size" voor de tabs in de kop (gezien in Firefox).
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo(0, 0);
    await new Promise((klaar) => requestAnimationFrame(() => requestAnimationFrame(klaar)));
  });
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  return r.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 5).map((n) => n.target.join(' ')).join(' | ')}`);
}

/** Vult de vragenwijzer in met de gegeven antwoorden; geeft de bezochte stappen terug. */
async function vulIn(page, antwoorden) {
  const scherm = page.locator('.vw-scherm');
  const bezocht = [];
  await scherm.locator('[data-actie="volgende"]').click();
  for (let i = 0; i < 25; i++) {
    const stap = await scherm.getAttribute('data-stap');
    bezocht.push(stap);
    if (stap === 'uitkomst') return bezocht;
    const blokken = scherm.locator('[data-vw-vraag]');
    const n = await blokken.count();
    for (let k = 0; k < n; k++) {
      const blok = blokken.nth(k);
      if (await blok.isHidden()) continue;
      const id = await blok.getAttribute('data-vw-vraag');
      if (antwoorden[id] === undefined) continue;
      await blok.locator(`input[value="${antwoorden[id]}"]`).check();
    }
    await scherm.locator('.vw-nav [data-actie="volgende"]').click();
  }
  throw new Error('Uitkomst niet bereikt: ' + bezocht.join(' > '));
}

// Aantal pixels dat de pagina breder is dan het scherm. Tabellen mogen binnen hun eigen scrollvak breder zijn.
async function overloop(page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

module.exports = { DIST, htmlBestanden, bewaak, axeFouten, vulIn, overloop };
