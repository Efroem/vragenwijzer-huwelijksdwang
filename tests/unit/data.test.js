'use strict';
/*
 * Controle van de databestanden: verwijzingen tussen vragen, regels, organisaties en bronnen.
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vw = require('../../src/data/vragenwijzer');
const bronnen = require('../../src/data/bronnen');
const organisaties = require('../../src/data/organisaties');
const config = require('../../config/site.config');
const { gesorteerd } = require('../../scripts/lib/bronnen');

const vraagIds = Object.keys(vw.vragen);
const inStappen = vw.stappen.flatMap((s) => s.vragen || []);

test('Elke vraag staat in precies één stap, en elke stap verwijst naar bestaande vragen', () => {
  for (const id of inStappen) assert.ok(vw.vragen[id], `stap verwijst naar onbekende vraag ${id}`);
  for (const id of vraagIds) assert.equal(inStappen.filter((x) => x === id).length, 1, `vraag ${id}`);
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

test('Elk werkveld heeft vervolgstappen', () => {
  for (const o of vw.vragen[vw.regels.werkveld].opties) assert.ok(vw.werkvelden[o] && vw.werkvelden[o].tekst.nl, o);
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
      if (sleutels.some((k) => ['en', 'ar', 'tr', 'fa'].includes(k))) assert.ok('nl' in x, `${pad}: geen nl`);
      for (const k of sleutels) loop(x[k], `${pad}.${k}`);
    }
  })(vw, 'vw');
});

test('Bronnen: unieke id\'s, "Geraadpleegd op" met URL, en de volgorde van de HR-verwijswijzer', () => {
  const ids = bronnen.map((b) => b.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const b of bronnen) assert.match(b.apa, /Geraadpleegd op \d{1,2} \w+ \d{4}, van https?:\/\/\S+$/, b.id);
  const volgorde = gesorteerd(bronnen).map((b) => b.id);
  const voor = (x, y) => assert.ok(volgorde.indexOf(x) < volgorde.indexOf(y), `${x} vóór ${y}`);
  voor('bakker-2020', 'bakker-storms-2020');
  voor('comensha-zd-a', 'comensha-zd-b');
  voor('comensha-zd-b', 'comensha-2025');
  voor('lkha-zd-b', 'lkha-2022');
  voor('rijksoverheid-huwelijksdwang', 'rijksoverheid-meldcode');
  voor('kst-36835-4', 'kst-36835-31');
  voor('stb-2026-429', 'van-breevoort-2026');
  voor('van-breevoort-2026', 'wvsr');
});
