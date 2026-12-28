'use strict';
/*
 * Controle van de databestanden: verwijzingen tussen vragen, regels, organisaties en bronnen.
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vw = require('../../src/data/vragenwijzer');
const bronnen = require('../../src/data/bronnen');
const organisaties = require('../../src/data/organisaties');
const config = require('../../config/site.config');
const { gesorteerd } = require('../../scripts/lib/bronnen');

const vraagIds = Object.keys(vw.vragen);
const inStappen = vw.stappen.flatMap((s) => s.vragen || []);

const signalen = Object.values(vw.vragen).flatMap((v) => v.signalen || []);

test('Elke vraag staat in precies één stap of is een signaal bij precies één overkoepelende vraag', () => {
  for (const id of inStappen) assert.ok(vw.vragen[id], `stap verwijst naar onbekende vraag ${id}`);
  for (const id of signalen) assert.ok(vw.vragen[id], `signaal verwijst naar onbekende vraag ${id}`);
  for (const id of vraagIds) {
    const n = inStappen.filter((x) => x === id).length + signalen.filter((x) => x === id).length;
    assert.equal(n, 1, `vraag ${id}`);
  }
  // Een signaal is zelf geen overkoepelende vraag en heeft geen voorwaarde
  for (const id of signalen) assert.ok(!vw.vragen[id].signalen && !vw.vragen[id].alleenAls, id);
  // De eerste vraag zegt bij welke signalen je direct handelt (gevraagd door een tester).
  assert.ok(vw.vragen.P1.denkAan.length >= 4);
  for (const x of vw.vragen.P1.denkAan) assert.ok(x.nl && !/bron:/.test(x.nl));
});

test('Route: een voorwaarde verwijst naar een vraag die eerder op de route staat', () => {
  for (const [id, v] of Object.entries(vw.vragen)) {
    if (!v.alleenAls) continue;
    for (const q of v.alleenAls.vragen) assert.ok(inStappen.indexOf(q) < inStappen.indexOf(id), `${id} na ${q}`);
  }
  const deelA = vw.stappen.find((s) => s.stopBijSterk);
  assert.ok(deelA && deelA.vragen.includes(vw.regels.buitenland), 'stap met stopBijSterk');
  assert.equal(vw.vragen[vw.regels.buitenland].nietOverslaan, true, 'de vraag over het buitenland valt nooit weg');
  // De rekensom van de route gaat uit van ja/nee-vragen in deel B
  for (const s of vw.stappen.filter((x) => x.onderdeel)) for (const id of s.vragen) assert.ok(!vw.vragen[id].opties, id);
});

test('Antwoordopties en voorwaarden verwijzen naar bestaande opties en vragen', () => {
  for (const [id, v] of Object.entries(vw.vragen)) {
    for (const o of v.opties || []) assert.ok(vw.opties[o], `${id}: onbekende optie ${o}`);
    if (v.alleenAls) {
      for (const q of v.alleenAls.vragen) assert.ok(vw.vragen[q], `${id}: alleenAls verwijst naar ${q}`);
      assert.ok(v.alleenAlsTekst, `${id}: alleenAlsTekst ontbreekt`);
    }
  }
});

test('De regels verwijzen naar bestaande vragen en onderdelen', () => {
  const r = vw.regels;
  const ids = [r.gevaar, r.werkveld, r.leeftijd, r.buitenland, r.mogelijk.geldBijHuwelijk, ...r.deelA.vragen, ...r.deelA.zwaar];
  for (const def of Object.values(r.onderdelen)) ids.push(...(def.vragen || []), ...(def.vormen || []), ...[def.ernst, def.weigeren].filter(Boolean));
  for (const id of ids) assert.ok(vw.vragen[id], `regels verwijzen naar onbekende vraag ${id}`);
  const namen = Object.keys(r.onderdelen);
  for (const n of [...r.sterk.uit, ...r.mogelijk.onbekendWaaronder, ...r.mogelijk.naastOnbekendWerk]) assert.ok(namen.includes(n), `onbekend onderdeel ${n}`);
  for (const o of r.minderjarigBij) assert.ok(vw.vragen[r.leeftijd].opties.includes(o));
  // Elke stap van deel B hoort bij een onderdeel uit de regels
  for (const s of vw.stappen.filter((s) => s.onderdeel)) assert.ok(r.onderdelen[s.onderdeel], s.id);
});

test('Elke ja/nee-vraag heeft een gespreksvraag en elke vraag een "waarom" met bron', () => {
  for (const [id, v] of Object.entries(vw.vragen)) {
    assert.ok(v.vraag && v.vraag.nl, `${id}: vraag`);
    assert.ok(v.kort && v.kort.nl, `${id}: kort`);
    assert.ok(v.waarom && /\(bron:[\w-]+\)/.test(v.waarom.nl), `${id}: waarom met bron`);
    if (!v.opties) assert.ok(v.gespreksvraag && v.gespreksvraag.nl, `${id}: gespreksvraag`);
  }
});

test('Voorbeelden: kort, zonder bron of getal, en in deel A en deel B', () => {
  const met = Object.entries(vw.vragen).filter(([, v]) => v.voorbeeld);
  assert.ok(met.some(([id]) => id.startsWith('A')) && met.some(([id]) => id.startsWith('W')) && met.some(([id]) => id.startsWith('V')));
  for (const [id, v] of met) {
    assert.ok(inStappen.includes(id), `${id}: een voorbeeld hoort bij een vraag die gesteld wordt`);
    assert.ok(v.voorbeeld.nl.length <= 120, `${id}: te lang (${v.voorbeeld.nl.length})`);
    assert.doesNotMatch(v.voorbeeld.nl, /bron:|\d/, id);
  }
});

test('Een voorbeeld verklapt niets over de testcasussen: geen vier woorden op rij uit casus 2 of 3', () => {
  const woorden = (s) => s.toLowerCase().replace(/[^\p{L}\s-]/gu, ' ').split(/\s+/).filter(Boolean);
  const casussen = ['casus-2', 'casus-3'].map((c) => {
    const tekst = fs.readFileSync(path.join(__dirname, '../../src/content/nl/oefencasussen', `${c}.md`), 'utf8');
    return ' ' + woorden(tekst).join(' ') + ' ';
  });
  for (const [id, v] of Object.entries(vw.vragen).filter(([, x]) => x.voorbeeld)) {
    const w = woorden(v.voorbeeld.nl);
    for (let i = 0; i + 4 <= w.length; i++) {
      const vier = w.slice(i, i + 4).join(' ');
      for (const c of casussen) assert.ok(!c.includes(` ${vier} `), `${id}: "${vier}" staat ook in een testcasus`);
    }
  }
});

test('Elk werkveld heeft vervolgstappen', () => {
  for (const o of vw.vragen[vw.regels.werkveld].opties) assert.ok(vw.werkvelden[o] && vw.werkvelden[o].tekst.nl, o);
  for (const [id, w] of Object.entries(vw.werkvelden)) {
    assert.equal(typeof w.meldcode, 'boolean', id);
    if (w.punten) assert.ok(w.punten.length && w.punten.every((x) => x.nl), `${id}: punten`);
  }
  assert.equal(vw.werkvelden.politie.meldcode, false, 'de wet over de meldcode geldt niet voor de politie');
});

test('Alle bronverwijzingen in de vragenwijzer bestaan in bronnen.js', () => {
  const ids = new Set(bronnen.map((b) => b.id));
  const gebruikt = [...JSON.stringify(vw).matchAll(/\(bron:([\w-]+)\)/g)].map((m) => m[1]);
  assert.ok(gebruikt.length > 0);
  for (const id of gebruikt) assert.ok(ids.has(id), `onbekende bron ${id}`);
});

test('Alle organisaties in de vragenwijzer bestaan, met een controledatum', () => {
  const ids = new Set(organisaties.map((o) => o.id));
  const c = vw.vervolg.contacten;
  const gebruikt = [...vw.nood.contacten, ...vw.kortpad.contacten, ...vw.uitkomst.buitenland.contacten, ...c.altijd, ...c.uitbuiting, ...c.buitenland, ...c.minderjarig];
  for (const id of gebruikt) {
    assert.ok(ids.has(id), `onbekende organisatie ${id}`);
    assert.ok(config.controleDatums[id], `geen controledatum voor ${id}`);
  }
});

test('Elke tekst heeft een Nederlandse versie', () => {
  (function loop(x, pad) {
    if (Array.isArray(x)) return x.forEach((y, i) => loop(y, `${pad}[${i}]`));
    if (x && typeof x === 'object') {
      const sleutels = Object.keys(x);
      if (sleutels.some((k) => k !== 'nl' && k in config.talen)) assert.ok('nl' in x, `${pad}: geen nl`);
      for (const k of sleutels) loop(x[k], `${pad}.${k}`);
    }
  })(vw, 'vw');
});

test('Bronnen: unieke id\'s, "Geraadpleegd op" met URL, en de volgorde van de HR-verwijswijzer', () => {
  const ids = bronnen.map((b) => b.id);
  assert.equal(new Set(ids).size, ids.length);
  // Een artikel met een doi heeft geen "Geraadpleegd op" (APA 7)
  for (const b of bronnen) assert.match(b.apa, /(Geraadpleegd op \d{1,2} \w+ \d{4}, van https?:\/\/\S+|https:\/\/doi\.org\/\S+)$/, b.id);
  const volgorde = gesorteerd(bronnen).map((b) => b.id);
  const voor = (x, y) => assert.ok(volgorde.indexOf(x) < volgorde.indexOf(y), `${x} vóór ${y}`);
  voor('bakker-2020', 'bakker-storms-2020');
  voor('comensha-zd-a', 'comensha-zd-b');
  voor('comensha-zd-b', 'comensha-zd-c');
  voor('comensha-zd-c', 'comensha-2025');
  voor('ind-2025', 'ind-2026a');
  voor('ind-2026b', 'ind-2026c');
  voor('lkha-zd-b', 'lkha-2022');
  voor('rijksoverheid-huwelijksdwang', 'rijksoverheid-meldcode');
  voor('kst-36835-4', 'kst-36835-31');
  voor('stb-2026-429', 'van-breevoort-2026');
  voor('van-breevoort-2026', 'wvsr');
});
