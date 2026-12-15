'use strict';
/*
 * Unit-tests voor de beslisregels (concept). De casussen zijn dezelfde als de oefencasussen.
 *   npm test
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const data = require('../../src/data/vragenwijzer');
const { beoordeel, vraagGesteld } = require('../../src/assets/js/beslisregels');

const GROEPEN = {
  A: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6'],
  W: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
  C: ['C1', 'C2', 'C3', 'C4', 'C5'],
  D: ['D1', 'D2', 'D3', 'D4'],
  V: ['V1', 'V2', 'V3'],
  G: ['G1', 'G2']
};

/** Volwassene, geen gevaar, alles "nee"; daarna de afwijkende antwoorden. */
function antwoorden(afwijkend) {
  const a = { P1: 'nee', P2: 'zorg', P3: 'volwassen', A0: 'officieel' };
  for (const ids of Object.values(GROEPEN)) for (const id of ids) a[id] = 'nee';
  return Object.assign(a, afwijkend);
}
const isJa = (...ids) => Object.fromEntries(ids.map((id) => [id, 'ja']));
const isOnbekend = (...ids) => Object.fromEntries(ids.map((id) => [id, 'onbekend']));

// ---------- Casussen ----------

test('Casus 1: sterke aanwijzingen huwelijksdwang, geen duidelijke aanwijzingen uitbuiting', () => {
  const u = beoordeel(antwoorden({ ...isJa('A1', 'A2', 'C3', 'C4') }), data);
  assert.equal(u.deelA.uitkomst, 'sterk');
  assert.equal(u.deelB.uitkomst, 'geen');
  assert.equal(u.onderdelen.controle.status, 'aanwijzing');
  assert.equal(u.onderdelen.werk.status, 'geen');
  assert.equal(u.meldingen.art284, true);
  assert.equal(u.meldingen.zonderGedwongenHuwelijk, false);
  assert.equal(u.gevaar, false);
  assert.equal(u.minderjarig, false);
});

test('Casus 2 (testcasus): sterk en sterk', () => {
  const u = beoordeel(antwoorden({ ...isJa('A1', 'A4', 'W1', 'W2', 'W5', 'W6', 'C4', 'D1', 'D2', 'D4', 'G1', 'V1') }), data);
  assert.equal(u.deelA.uitkomst, 'sterk');
  assert.equal(u.deelB.uitkomst, 'sterk');
  assert.deepEqual(u.deelB.redenen, ['sterk']);
});

const casus3 = { ...isJa('A1', 'A2', 'W1', 'C1', 'C2'), ...isOnbekend('W5', 'W6', 'D1', 'D2', 'D3', 'D4', 'V1', 'V3', 'G1', 'G2') };

test('Casus 3 (testcasus): sterk en mogelijk', () => {
  const u = beoordeel(antwoorden(casus3), data);
  assert.equal(u.deelA.uitkomst, 'sterk');
  assert.equal(u.deelB.uitkomst, 'mogelijk');
  assert.equal(u.onderdelen.werk.status, 'onbekend');
  assert.ok(u.deelB.redenen.includes('b'));
  assert.ok(u.deelB.redenen.includes('d'));
  assert.ok(u.onbekend.includes('W6'));
});

test('Casus 3 blijft "mogelijk" als een tester "kan niet weigeren" op ja zet', () => {
  const u = beoordeel(antwoorden({ ...casus3, ...isJa('W6') }), data);
  assert.equal(u.onderdelen.werk.status, 'aanwijzing');
  assert.equal(u.deelB.uitkomst, 'mogelijk');
  assert.ok(u.deelB.redenen.includes('a'));
  // Ook met ernst en voordeel: maar één van controle, afhankelijkheid en weggaan is een aanwijzing
  const u2 = beoordeel(antwoorden({ ...casus3, ...isJa('W6', 'W5', 'V1') }), data);
  assert.equal(u2.deelB.uitkomst, 'mogelijk');
});

test('Casus 4: minderjarig, sterk huwelijksdwang, geen duidelijke aanwijzingen uitbuiting', () => {
  const u = beoordeel(antwoorden({ P1: 'onbekend', P2: 'onderwijs', P3: 'minderjarig', A0: 'nietGetrouwd', ...isJa('A1', 'A2', 'A5', 'A6', 'C3', 'G1'), ...isOnbekend('D2') }), data);
  assert.equal(u.minderjarig, true);
  assert.equal(u.leeftijdOnbekend, false);
  assert.equal(u.gevaar, true);
  assert.equal(u.deelA.uitkomst, 'sterk');
  assert.equal(u.deelB.uitkomst, 'geen');
  assert.equal(u.meldingen.buitenland, true);
  assert.equal(u.meldingen.art284, true);
});

test('Casus 5: geen gedwongen huwelijk, wel sterke aanwijzingen uitbuiting, met melding', () => {
  const casus5 = isJa('W2', 'W5', 'W6', 'C2', 'D1', 'D2', 'G1', 'V1');
  const u = beoordeel(antwoorden(casus5), data);
  assert.equal(u.deelA.uitkomst, 'geen');
  assert.equal(u.deelB.uitkomst, 'sterk');
  assert.equal(u.meldingen.zonderGedwongenHuwelijk, true);
  // Kiest een tester "mag niet scheiden": enkele aanwijzingen, melding blijft
  const u2 = beoordeel(antwoorden({ ...casus5, A4: 'ja' }), data);
  assert.equal(u2.deelA.uitkomst, 'enkele');
  assert.equal(u2.deelB.uitkomst, 'sterk');
  assert.equal(u2.meldingen.zonderGedwongenHuwelijk, true);
});

// ---------- Deel A ----------

test('Deel A: één keer ja is "enkele", A3 alleen is al "sterk", twee keer ja is "sterk"', () => {
  assert.equal(beoordeel(antwoorden(isJa('A1')), data).deelA.uitkomst, 'enkele');
  assert.equal(beoordeel(antwoorden(isJa('A3')), data).deelA.uitkomst, 'sterk');
  assert.equal(beoordeel(antwoorden(isJa('A5', 'A6')), data).deelA.uitkomst, 'sterk');
  assert.equal(beoordeel(antwoorden({}), data).deelA.uitkomst, 'geen');
});

test('A0 (soort huwelijk) telt niet mee', () => {
  const u1 = beoordeel(antwoorden({ A0: 'religieus' }), data);
  const u2 = beoordeel(antwoorden({ A0: 'officieel' }), data);
  assert.deepEqual(u1.deelA, u2.deelA);
  assert.deepEqual(u1.deelB, u2.deelB);
});

// ---------- "Weet ik niet" is nooit "nee" ----------

test('Alles leeg: leeftijd onbekend (regels minderjarigen), noodblok, mogelijk via regel (b)', () => {
  const u = beoordeel({}, data);
  assert.equal(u.minderjarig, true);
  assert.equal(u.leeftijdOnbekend, true);
  assert.equal(u.gevaar, true);
  assert.equal(u.deelA.uitkomst, 'geen');
  for (const o of Object.values(u.onderdelen)) assert.equal(o.status, 'onbekend');
  assert.equal(u.deelB.uitkomst, 'mogelijk');
  assert.deepEqual(u.deelB.redenen, ['b']);
  // P1, A1–A6, W1–W4, C1–C5, D1–D4, V1–V3, G1–G2 (W5 en W6 zijn niet gesteld)
  assert.equal(u.nietBeantwoord, 25);
  assert.equal(u.onbekend.length, 25);
  assert.ok(!u.onbekend.includes('W5'));
});

test('"Weet ik niet" bij een onderdeel geeft "onbekend", niet "geen"', () => {
  const u = beoordeel(antwoorden(isOnbekend('C5')), data);
  assert.equal(u.onderdelen.controle.status, 'onbekend');
  assert.deepEqual(u.onbekend, ['C5']);
  assert.equal(u.nietBeantwoord, 0);
});

test('Een vraag zonder antwoord telt als "weet ik niet"', () => {
  const a = antwoorden({});
  delete a.G2;
  const u = beoordeel(a, data);
  assert.equal(u.onderdelen.weggaan.status, 'onbekend');
  assert.equal(u.nietBeantwoord, 1);
});

test('Leeftijd "weet ik niet" gebruikt de regels voor minderjarigen', () => {
  const u = beoordeel(antwoorden({ P3: 'leeftijdOnbekend' }), data);
  assert.equal(u.minderjarig, true);
  assert.equal(u.leeftijdOnbekend, true);
});

test('Acuut gevaar: ja en weet ik niet geven het noodblok, nee niet', () => {
  assert.equal(beoordeel(antwoorden({ P1: 'ja' }), data).gevaar, true);
  assert.equal(beoordeel(antwoorden({ P1: 'onbekend' }), data).gevaar, true);
  assert.equal(beoordeel(antwoorden({ P1: 'nee' }), data).gevaar, false);
});

// ---------- Werk en diensten ----------

test('W5 en W6 worden alleen gesteld bij ja of weet ik niet bij W1–W4', () => {
  assert.equal(vraagGesteld('W6', antwoorden({}), data), false);
  assert.equal(vraagGesteld('W6', antwoorden(isJa('W3')), data), true);
  assert.equal(vraagGesteld('W5', antwoorden(isOnbekend('W2')), data), true);
  assert.equal(vraagGesteld('A1', {}, data), true);
});

test('Antwoorden op W5 en W6 tellen niet als ze niet gesteld zijn', () => {
  const u = beoordeel(antwoorden(isJa('W5', 'W6', 'C1', 'D1', 'G1', 'V1')), data);
  assert.equal(u.onderdelen.werk.status, 'geen');
  assert.deepEqual(u.onderdelen.werk.ja, []);
  assert.equal(u.deelB.uitkomst, 'geen');
});

test('Huishoudelijk werk dat de persoon kan weigeren is geen aanwijzing', () => {
  const u = beoordeel(antwoorden(isJa('W1', 'W5')), data);
  assert.equal(u.onderdelen.werk.status, 'geen');
  assert.equal(u.onderdelen.werk.kanWeigeren, true);
  assert.equal(u.deelB.uitkomst, 'geen');
});

test('Werk met onbekend weigeren is "onbekend"', () => {
  const u = beoordeel(antwoorden({ ...isJa('W1'), ...isOnbekend('W6') }), data);
  assert.equal(u.onderdelen.werk.status, 'onbekend');
});

// ---------- Deel B (18+) ----------

test('Sterk vraagt minstens twee van controle, afhankelijkheid en weggaan', () => {
  const een = beoordeel(antwoorden(isJa('W1', 'W5', 'W6', 'C1')), data);
  assert.equal(een.deelB.uitkomst, 'mogelijk');
  assert.deepEqual(een.deelB.redenen, ['a']);
  const twee = beoordeel(antwoorden(isJa('W1', 'W5', 'W6', 'C1', 'G2')), data);
  assert.equal(twee.deelB.uitkomst, 'sterk');
});

test('Sterk vraagt voordeel of ernst', () => {
  const zonder = beoordeel(antwoorden(isJa('W1', 'W6', 'C1', 'G2')), data);
  assert.equal(zonder.deelB.uitkomst, 'mogelijk');
  const metVoordeel = beoordeel(antwoorden(isJa('W1', 'W6', 'C1', 'G2', 'V3')), data);
  assert.equal(metVoordeel.deelB.uitkomst, 'sterk');
});

test('Regel (b) vraagt onbekend bij werk of voordeel', () => {
  const zonder = beoordeel(antwoorden(isOnbekend('C1', 'D1', 'G1')), data);
  assert.equal(zonder.deelB.uitkomst, 'geen');
  const met = beoordeel(antwoorden(isOnbekend('C1', 'V3')), data);
  assert.deepEqual(met.deelB.redenen, ['b']);
});

test('Regel (c): sterk bij deel A en geld bij het huwelijk', () => {
  const u = beoordeel(antwoorden(isJa('A1', 'A2', 'V2')), data);
  assert.equal(u.deelB.uitkomst, 'mogelijk');
  assert.deepEqual(u.deelB.redenen, ['c']);
  assert.equal(u.meldingen.zonderGedwongenHuwelijk, false);
  // Zonder sterke aanwijzingen bij deel A is geld bij het huwelijk alleen niet genoeg
  assert.equal(beoordeel(antwoorden(isJa('A1', 'V2')), data).deelB.uitkomst, 'geen');
});

test('Regel (d): werk onbekend terwijl er een vorm is, plus een andere aanwijzing', () => {
  const u = beoordeel(antwoorden({ ...isJa('W1', 'C1'), ...isOnbekend('W6') }), data);
  assert.deepEqual(u.deelB.redenen, ['d']);
  // Zonder andere aanwijzing: geen
  assert.equal(beoordeel(antwoorden({ ...isJa('W1'), ...isOnbekend('W6') }), data).deelB.uitkomst, 'geen');
});

// ---------- Minderjarigen ----------

const minder = (afwijkend) => antwoorden({ P3: 'minderjarig', ...afwijkend });

test('Minderjarig: geen middel nodig voor sterk', () => {
  const u = beoordeel(minder(isJa('W2', 'W6', 'V1')), data);
  assert.equal(u.deelB.uitkomst, 'sterk');
  assert.deepEqual(u.deelB.redenen, ['sterkMinderjarig']);
  // Dezelfde antwoorden bij een volwassene: alleen "mogelijk"
  assert.equal(beoordeel(antwoorden(isJa('W2', 'W6', 'V1')), data).deelB.uitkomst, 'mogelijk');
});

test('Minderjarig: W5 telt ook voor werk en diensten', () => {
  const u = beoordeel(minder(isJa('W1', 'W5')), data);
  assert.equal(u.onderdelen.werk.status, 'aanwijzing');
  assert.equal(u.deelB.uitkomst, 'sterk');
  const zonderErnst = beoordeel(minder(isJa('W1', 'W6')), data);
  assert.equal(zonderErnst.deelB.uitkomst, 'mogelijk');
  const onbekend = beoordeel(minder({ ...isJa('W1'), ...isOnbekend('W5') }), data);
  assert.equal(onbekend.onderdelen.werk.status, 'onbekend');
});
