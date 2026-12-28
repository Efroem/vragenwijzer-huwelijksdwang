'use strict';
/*
 * De vijf oefencasussen als antwoorden voor de vragenwijzer, met de verwachte uitkomst.
 * Gebruikt door de e2e-tests. De antwoorden komen overeen met de uitwerking op de pagina's
 * src/content/nl/oefencasussen/casus-1.md … casus-5.md: pas ze altijd samen aan.
 * Niet genoemde ja/nee-vragen zijn "nee". De casussen noemen de signalen (W1–W4, C1–C7, D1–D5, G1–G2);
 * de overkoepelende vragen (W0, C0, D0, G0) volgen daaruit: ja als een signaal ja is,
 * anders "weet ik niet" als een signaal onbekend is, anders nee.
 */
const data = require('../src/data/vragenwijzer');

const NEE = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'D1', 'D2', 'D3', 'D4', 'D5', 'V1', 'V2', 'V3', 'G1', 'G2'];

function antwoorden(basis, ja = [], onbekend = []) {
  const a = Object.assign({ P1: 'nee', P2: 'zorg', P3: 'volwassen', A0: 'officieel' }, basis);
  for (const id of NEE) a[id] = 'nee';
  for (const id of ja) a[id] = 'ja';
  for (const id of onbekend) a[id] = 'onbekend';
  for (const [id, v] of Object.entries(data.vragen)) {
    if (!v.signalen || a[id] !== undefined) continue;
    const s = v.signalen.map((x) => a[x]);
    a[id] = s.includes('ja') ? 'ja' : s.includes('onbekend') ? 'onbekend' : 'nee';
  }
  return a;
}

module.exports = [
  { id: 1, antwoorden: antwoorden({}, ['A1', 'A2', 'C3', 'C4']), verwacht: { deelA: 'sterk', deelB: 'geen' } },
  { id: 2, test: true, antwoorden: antwoorden({}, ['A1', 'A4', 'W1', 'W2', 'W5', 'W6', 'C4', 'D1', 'D2', 'D4', 'G1', 'V1']), verwacht: { deelA: 'sterk', deelB: 'sterk' } },
  { id: 3, test: true, antwoorden: antwoorden({}, ['A1', 'A2', 'W1', 'C1', 'C2'], ['W5', 'W6', 'D1', 'D2', 'D3', 'D4', 'V1', 'V3', 'G1', 'G2']), verwacht: { deelA: 'sterk', deelB: 'mogelijk' } },
  { id: 4, antwoorden: antwoorden({ P1: 'onbekend', P2: 'onderwijs', P3: 'minderjarig', A0: 'nietGetrouwd' }, ['A1', 'A2', 'A5', 'A6', 'C3', 'G1'], ['D2']), verwacht: { deelA: 'sterk', deelB: 'geen', minderjarig: true, gevaar: true } },
  { id: 5, antwoorden: antwoorden({}, ['W2', 'W5', 'W6', 'C2', 'D1', 'D2', 'G1', 'V1']), verwacht: { deelA: 'geen', deelB: 'sterk', zonderGedwongenHuwelijk: true } }
];
