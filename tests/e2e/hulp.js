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

/**
 * Doorloopt de vragenwijzer (één vraag per scherm) met de gegeven antwoorden.
 * Geeft de bezochte schermen terug: vraagcodes en "nood", "kortpad", "uitkomst".
 */
async function vulIn(page, antwoorden) {
  const scherm = page.locator('.vw-scherm');
  const bezocht = [];
  await scherm.locator('[data-actie="begin"]').click();
  for (let i = 0; i < 40; i++) {
    const stap = await scherm.getAttribute('data-stap');
    if (stap === 'vraag') {
      const id = await scherm.getAttribute('data-vw-vraag');
      bezocht.push(id);
      if (antwoorden[id] === undefined) throw new Error(`Geen antwoord voor ${id} (${bezocht.join(' > ')})`);
      await scherm.locator(`[data-antwoord="${antwoorden[id]}"]`).click();
      continue;
    }
    bezocht.push(stap);
    if (stap === 'uitkomst') return bezocht;
    await scherm.locator('[data-actie="verder"]').click();
  }
  throw new Error('Uitkomst niet bereikt: ' + bezocht.join(' > '));
}

// Aantal pixels dat de pagina breder is dan het scherm. Tabellen mogen binnen hun eigen scrollvak breder zijn.
async function overloop(page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

module.exports = { DIST, htmlBestanden, bewaak, axeFouten, vulIn, overloop };
