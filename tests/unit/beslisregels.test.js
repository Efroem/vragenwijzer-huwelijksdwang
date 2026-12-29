'use strict';
/*
 * Unit-tests voor de beslisregels en de route (concept). De casussen zijn dezelfde als de oefencasussen.
 *   npm test
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const data = require('../../src/data/vragenwijzer');
const casussen = require('../casussen');
const { beoordeel, beoordeelAlles, route, vraagGesteld } = require('../../src/assets/js/beslisregels');

const JA_NEE = data.stappen.flatMap((s) => s.vragen || []).filter((id) => !data.vragen[id].opties);

/** Volwassene, geen gevaar, alles "nee"; daarna de afwijkende antwoorden. */
function antwoorden(afwijkend) {
  const a = { P1: 'nee', P2: 'zorg', P3: 'volwassen', A0: 'officieel' };
  for (const id of JA_NEE) a[id] = 'nee';
  return Object.assign(a, afwijkend);
}
const isJa = (...ids) => Object.fromEntries(ids.map((id) => [id, 'ja']));
const isOnbekend = (...ids) => Object.fromEntries(ids.map((id) => [id, 'onbekend']));
const gesteld = (a) => route(a, data).vragen;

// ---------- Casussen ----------

// Aantal vragen dat de vragenwijzer stelt (in de oude versie: 29 vragen op zeven schermen)
const AANTAL_VRAGEN = { 1: 11, 2: 14, 3: 17, 4: 11, 5: 14 };

for (const c of casussen) {
  test(`Casus ${c.id}: deel A ${c.verwacht.deelA}, deel B ${c.verwacht.deelB}, ${AANTAL_VRAGEN[c.id]} vragen`, () => {
    const u = beoordeel(c.antwoorden, data);
    assert.equal(u.deelA.uitkomst, c.verwacht.deelA);
    assert.equal(u.deelB.uitkomst, c.verwacht.deelB);
    assert.equal(u.minderjarig, !!c.verwacht.minderjarig);
    assert.equal(u.gevaar, !!c.verwacht.gevaar);
    assert.equal(u.meldingen.zonderGedwongenHuwelijk, !!c.verwacht.zonderGedwongenHuwelijk);
    // Dezelfde uitkomst als bij alle vragen
    const alles = beoordeelAlles(c.antwoorden, data);
    assert.equal(alles.deelA.uitkomst, u.deelA.uitkomst);
    assert.equal(alles.deelB.uitkomst, u.deelB.uitkomst);
    assert.deepEqual(alles.meldingen, u.meldingen);
    assert.equal(gesteld(c.antwoorden).length, AANTAL_VRAGEN[c.id]);
  });
}

test('Waarschuwing bij geen aanwijzingen: alleen als deel A en deel B allebei "geen" zijn', () => {
  for (const [naam, afwijkend, verwacht] of [
    ['alles nee', {}, true],
    ['deel A enkele', isJa('A1'), false],
    ['deel A sterk', isJa('A1', 'A2'), false],
    ['deel B mogelijk', isJa('W0', 'W6'), false]
  ]) {
    const u = beoordeel(antwoorden(afwijkend), data);
    assert.equal(u.meldingen.geenAanwijzingen, verwacht, naam);
    assert.equal(beoordeelAlles(antwoorden(afwijkend), data).meldingen.geenAanwijzingen, verwacht, naam);
  }
  for (const c of casussen) assert.equal(beoordeel(c.antwoorden, data).meldingen.geenAanwijzingen, false, `casus ${c.id}`);
});

test('Casus 1: controle doet niet mee zonder werk of voordeel (B3–B5 vallen weg)', () => {
  const u = beoordeel(casussen[0].antwoorden, data);
  assert.equal(u.onderdelen.werk.status, 'geen');
  assert.equal(u.onderdelen.controle.overgeslagen, true);
  assert.equal(u.meldingen.art284, true);
  assert.deepEqual(gesteld(casussen[0].antwoorden), ['P1', 'P2', 'P3', 'A0', 'A1', 'A3', 'A2', 'A5', 'W0', 'V2', 'V3']);
});

test('Casus 2 (testcasus): sterk en sterk; voordeel en weggaan zijn niet nodig', () => {
  const u = beoordeel(casussen[1].antwoorden, data);
  assert.deepEqual(u.deelB.redenen, ['sterk']);
  assert.equal(u.onderdelen.voordeel.overgeslagen, true);
  assert.equal(u.onderdelen.weggaan.overgeslagen, true);
});

test('Casus 3 (testcasus): mogelijk, met de redenen (b) en (d)', () => {
  const u = beoordeel(casussen[2].antwoorden, data);
  assert.equal(u.onderdelen.werk.status, 'onbekend');
  assert.ok(u.deelB.redenen.includes('b'));
  assert.ok(u.deelB.redenen.includes('d'));
  assert.ok(u.onbekend.includes('W6'));
});

test('Casus 3 blijft "mogelijk" als een tester "kan niet weigeren" op ja zet', () => {
  const u = beoordeel({ ...casussen[2].antwoorden, W6: 'ja' }, data);
  assert.equal(u.onderdelen.werk.status, 'aanwijzing');
  assert.equal(u.deelB.uitkomst, 'mogelijk');
  assert.ok(u.deelB.redenen.includes('a'));
  // Ook met ernst en voordeel: maar één van controle, afhankelijkheid en weggaan is een aanwijzing
  const u2 = beoordeel({ ...casussen[2].antwoorden, ...isJa('W6', 'W5', 'V1') }, data);
  assert.equal(u2.deelB.uitkomst, 'mogelijk');
});

test('Casus 4: minderjarig, buitenland, kort pad en noodscherm', () => {
  const a = casussen[3].antwoorden;
  const u = beoordeel(a, data);
  assert.equal(u.leeftijdOnbekend, false);
  assert.equal(u.meldingen.buitenland, true);
  assert.equal(u.meldingen.art284, true);
  const schermen = route(a, data).schermen.map((s) => s.id || s.soort);
  assert.deepEqual(schermen.slice(0, 5), ['P1', 'nood', 'P2', 'P3', 'kortpad']);
});

test('Casus 5: kiest een tester "mag niet scheiden", dan enkele aanwijzingen en de melding blijft', () => {
  const u = beoordeel({ ...casussen[4].antwoorden, A4: 'ja' }, data);
  assert.equal(u.deelA.uitkomst, 'enkele');
  assert.equal(u.deelB.uitkomst, 'sterk');
  assert.equal(u.meldingen.zonderGedwongenHuwelijk, true);
});

// ---------- Deel A ----------

test('Deel A: één keer ja is "enkele", A3 is al "sterk", twee keer ja is "sterk"', () => {
  assert.equal(beoordeel(antwoorden(isJa('A1')), data).deelA.uitkomst, 'enkele');
  assert.equal(beoordeel(antwoorden(isJa('A1', 'A3')), data).deelA.uitkomst, 'sterk');
  assert.equal(beoordeel(antwoorden(isJa('A5', 'A6')), data).deelA.uitkomst, 'sterk');
  assert.equal(beoordeel(antwoorden({}), data).deelA.uitkomst, 'geen');
});

test('Route deel A: A3 alleen na ja of "weet ik niet" bij A1; na "sterk" alleen nog A5', () => {
  assert.ok(!gesteld(antwoorden({})).includes('A3'));
  assert.ok(gesteld(antwoorden(isOnbekend('A1'))).includes('A3'));
  const r = gesteld(antwoorden(isJa('A1', 'A3')));
  assert.deepEqual(r.filter((id) => id.startsWith('A')), ['A0', 'A1', 'A3', 'A5']);
  assert.equal(route(antwoorden(isJa('A1', 'A3')), data).reden.A2, 'sterk');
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
  // P1, A1, A2, A4, A5, A6, W0, V2, V3, C0, D0, G0 (A3, W5, W6 en V1 hangen af van een eerder antwoord)
  assert.equal(u.nietBeantwoord, 12);
  assert.equal(u.onbekend.length, 12);
  assert.equal(u.route.huidig, 'P1');
});

test('"Weet ik niet" bij een onderdeel geeft "onbekend", niet "geen"', () => {
  const u = beoordeel(antwoorden({ ...isJa('W0', 'W6', 'W5'), ...isOnbekend('C0') }), data);
  assert.equal(u.onderdelen.controle.status, 'onbekend');
  assert.deepEqual(u.onbekend, ['C0']);
  assert.equal(u.nietBeantwoord, 0);
});

test('Een vraag zonder antwoord telt als "weet ik niet"', () => {
  const a = antwoorden(isJa('W0', 'W6', 'W5', 'C0'));
  delete a.G0;
  const u = beoordeel(a, data);
  assert.equal(u.onderdelen.weggaan.status, 'onbekend');
  assert.equal(u.nietBeantwoord, 1);
  assert.equal(u.route.huidig, 'G0');
});

test('Route: "weet ik niet" laat vragen niet wegvallen die "nee" wel laat wegvallen', () => {
  // Volwassene met werk dat de persoon niet kan weigeren, zonder voordeel: zonder ernst kan het niet "sterk" worden
  const metNee = gesteld(antwoorden(isJa('W0', 'W6')));
  assert.ok(!metNee.includes('C0'));
  // Is de ernst (W5) onbekend, dan kunnen controle en afhankelijkheid nog uitmaken. Weggaan niet meer:
  // met nee bij C0 en D0 kan het niet meer "sterk" worden.
  const metOnbekend = gesteld(antwoorden({ ...isJa('W0', 'W6'), ...isOnbekend('W5') }));
  assert.ok(metOnbekend.includes('C0') && metOnbekend.includes('D0') && !metOnbekend.includes('G0'));
  assert.ok(gesteld(antwoorden({ ...isJa('W0', 'W6', 'C0'), ...isOnbekend('W5') })).includes('G0'));
});

test('Leeftijd "weet ik niet" gebruikt de regels voor minderjarigen', () => {
  const u = beoordeel(antwoorden({ P3: 'leeftijdOnbekend' }), data);
  assert.equal(u.minderjarig, true);
  assert.equal(u.leeftijdOnbekend, true);
  assert.ok(route(antwoorden({ P3: 'leeftijdOnbekend' }), data).schermen.some((s) => s.soort === 'kortpad'));
});

test('Acuut gevaar: ja en weet ik niet geven het noodblok en het noodscherm, nee niet', () => {
  for (const [a, nood] of [['ja', true], ['onbekend', true], ['nee', false]]) {
    assert.equal(beoordeel(antwoorden({ P1: a }), data).gevaar, nood);
    assert.equal(route(antwoorden({ P1: a }), data).schermen[1].soort === 'nood', nood);
  }
});

// ---------- Werk en diensten ----------

test('W5, W6 en V1 worden alleen gesteld bij ja of weet ik niet bij W0', () => {
  assert.equal(vraagGesteld('W6', antwoorden({}), data), false);
  assert.equal(vraagGesteld('W6', antwoorden(isJa('W0')), data), true);
  assert.equal(vraagGesteld('W5', antwoorden(isOnbekend('W0')), data), true);
  assert.equal(vraagGesteld('A1', {}, data), true);
  assert.ok(!gesteld(antwoorden({})).includes('V1'));
});

test('Antwoorden op W5 en W6 tellen niet als ze niet gesteld zijn', () => {
  const u = beoordeel(antwoorden(isJa('W5', 'W6', 'C0', 'D0', 'G0', 'V1')), data);
  assert.equal(u.onderdelen.werk.status, 'geen');
  assert.deepEqual(u.onderdelen.werk.ja, []);
  assert.equal(u.deelB.uitkomst, 'geen');
});

test('Werk dat de persoon kan weigeren is geen aanwijzing; bij een volwassene valt W5 dan weg', () => {
  const a = antwoorden(isJa('W0', 'W5'));
  const u = beoordeel(a, data);
  assert.equal(u.onderdelen.werk.status, 'geen');
  assert.equal(u.onderdelen.werk.kanWeigeren, true);
  assert.equal(u.deelB.uitkomst, 'geen');
  assert.equal(route(a, data).reden.W5, 'nietNodig');
});

test('Werk met onbekend weigeren is "onbekend"', () => {
  const u = beoordeel(antwoorden({ ...isJa('W0'), ...isOnbekend('W6') }), data);
  assert.equal(u.onderdelen.werk.status, 'onbekend');
});

// ---------- Deel B (18+) ----------

test('Sterk vraagt minstens twee van controle, afhankelijkheid en weggaan', () => {
  const een = beoordeel(antwoorden(isJa('W0', 'W5', 'W6', 'C0')), data);
  assert.equal(een.deelB.uitkomst, 'mogelijk');
  assert.deepEqual(een.deelB.redenen, ['a']);
  const twee = beoordeel(antwoorden(isJa('W0', 'W5', 'W6', 'C0', 'G0')), data);
  assert.equal(twee.deelB.uitkomst, 'sterk');
});

test('Route: na twee middelen is "sterk" bereikt en valt de rest weg', () => {
  const r = route(antwoorden(isJa('W0', 'W5', 'W6', 'C0', 'D0')), data);
  assert.equal(r.reden.G0, 'nietNodig');
  assert.equal(beoordeel(antwoorden(isJa('W0', 'W5', 'W6', 'C0', 'D0')), data).deelB.uitkomst, 'sterk');
});

test('Sterk vraagt voordeel of ernst', () => {
  const zonder = beoordeel(antwoorden(isJa('W0', 'W6', 'C0', 'G0')), data);
  assert.equal(zonder.deelB.uitkomst, 'mogelijk');
  const metVoordeel = beoordeel(antwoorden(isJa('W0', 'W6', 'C0', 'G0', 'V3')), data);
  assert.equal(metVoordeel.deelB.uitkomst, 'sterk');
});

test('Route voordeel: stopt na het eerste ja, en valt weg bij werk met ernst', () => {
  const r = route(antwoorden(isJa('W0', 'W6', 'V2')), data);
  assert.equal(r.reden.V3, 'nietNodig');
  assert.equal(r.reden.V1, 'nietNodig');
  const r2 = route(antwoorden(isJa('W0', 'W6', 'W5')), data);
  for (const id of ['V2', 'V3', 'V1']) assert.equal(r2.reden[id], 'nietNodig');
  assert.equal(r2.stappen.voordeel, 'overgeslagen');
});

test('Regel (b) vraagt onbekend bij werk of voordeel', () => {
  const zonder = beoordeel(antwoorden(isOnbekend('C0', 'D0', 'G0')), data);
  assert.equal(zonder.deelB.uitkomst, 'geen');
  assert.equal(beoordeelAlles(antwoorden(isOnbekend('C0', 'D0', 'G0')), data).deelB.uitkomst, 'geen');
  const met = beoordeel(antwoorden(isOnbekend('C0', 'V3')), data);
  assert.deepEqual(met.deelB.redenen, ['b']);
});

test('Route: zonder werk en zonder onbekend voordeel vallen controle, afhankelijkheid en weggaan weg', () => {
  const r = route(antwoorden({}), data);
  for (const s of ['controle', 'afhankelijkheid', 'weggaan']) assert.equal(r.stappen[s], 'overgeslagen');
  const r2 = route(antwoorden(isOnbekend('V3')), data);
  assert.ok(r2.vragen.includes('C0'));
});

test('Regel (c): sterk bij deel A en geld bij het huwelijk', () => {
  const u = beoordeel(antwoorden(isJa('A1', 'A2', 'V2')), data);
  assert.equal(u.deelB.uitkomst, 'mogelijk');
  assert.deepEqual(u.deelB.redenen, ['c']);
  assert.equal(u.meldingen.zonderGedwongenHuwelijk, false);
  // Zonder sterke aanwijzingen bij deel A is geld bij het huwelijk alleen niet genoeg
  assert.equal(beoordeel(antwoorden(isJa('A1', 'V2')), data).deelB.uitkomst, 'geen');
});

test('Regel (d): werk onbekend terwijl er werk is, plus een andere aanwijzing', () => {
  const u = beoordeel(antwoorden({ ...isJa('W0', 'C0'), ...isOnbekend('W6') }), data);
  assert.deepEqual(u.deelB.redenen, ['d']);
  // Zonder andere aanwijzing: geen
  assert.equal(beoordeel(antwoorden({ ...isJa('W0'), ...isOnbekend('W6') }), data).deelB.uitkomst, 'geen');
});

test('Een oud antwoord op een vraag die wegvalt, telt niet mee', () => {
  // Eerst controle en afhankelijkheid op ja, daarna W0 op nee: dan vallen C0 en D0 weg
  const u = beoordeel(antwoorden(isJa('C0', 'D0')), data);
  assert.equal(u.onderdelen.controle.overgeslagen, true);
  assert.deepEqual(u.onderdelen.controle.ja, []);
  assert.equal(u.deelB.uitkomst, 'geen');
});

// ---------- Minderjarigen ----------

const minder = (afwijkend) => antwoorden({ P3: 'minderjarig', ...afwijkend });

test('Minderjarig: geen middel nodig voor sterk, en dus geen vragen over middelen', () => {
  const u = beoordeel(minder(isJa('W0', 'W6', 'V1')), data);
  assert.equal(u.deelB.uitkomst, 'sterk');
  assert.deepEqual(u.deelB.redenen, ['sterkMinderjarig']);
  assert.ok(!u.route.vragen.includes('C0'));
  // Dezelfde antwoorden bij een volwassene: alleen "mogelijk"
  assert.equal(beoordeel(antwoorden(isJa('W0', 'W6', 'V1')), data).deelB.uitkomst, 'mogelijk');
});

test('Minderjarig: W5 telt ook voor werk en diensten', () => {
  const u = beoordeel(minder(isJa('W0', 'W5')), data);
  assert.equal(u.onderdelen.werk.status, 'aanwijzing');
  assert.equal(u.deelB.uitkomst, 'sterk');
  const zonderErnst = beoordeel(minder(isJa('W0', 'W6')), data);
  assert.equal(zonderErnst.deelB.uitkomst, 'mogelijk');
  const onbekend = beoordeel(minder({ ...isJa('W0'), ...isOnbekend('W5') }), data);
  assert.equal(onbekend.onderdelen.werk.status, 'onbekend');
});
