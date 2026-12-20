'use strict';
/*
 * De kortere route verandert de uitkomst nooit.
 * Voor elke combinatie van antwoorden in deel B (W0, W6, W5, V2, V3, V1, C0, D0, G0: ja, nee of weet ik niet),
 * bij vier situaties in deel A en drie leeftijden, is de uitkomst met de route gelijk aan de uitkomst
 * als alle vragen beantwoord zouden zijn. Ook als je alleen de vragen op de route beantwoordt.
 *   npm test
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const data = require('../../src/data/vragenwijzer');
const { beoordeel, beoordeelAlles, route } = require('../../src/assets/js/beslisregels');

const B = data.stappen.filter((s) => s.onderdeel).flatMap((s) => s.vragen);
const WAARDEN = ['ja', 'nee', 'onbekend'];
const DEEL_A = {
  sterk: { A1: 'ja', A3: 'nee', A2: 'ja', A4: 'nee', A5: 'nee', A6: 'nee' },
  enkele: { A1: 'ja', A3: 'nee', A2: 'nee', A4: 'nee', A5: 'ja', A6: 'nee' },
  onzeker: { A1: 'ja', A3: 'onbekend', A2: 'nee', A4: 'nee', A5: 'nee', A6: 'nee' },
  geen: { A1: 'nee', A2: 'nee', A4: 'nee', A5: 'nee', A6: 'nee' }
};
const LEEFTIJD = ['volwassen', 'minderjarig', 'leeftijdOnbekend'];

function* werelden() {
  const n = Math.pow(3, B.length);
  for (let i = 0; i < n; i++) {
    const w = {};
    let rest = i;
    for (const id of B) {
      w[id] = WAARDEN[rest % 3];
      rest = Math.floor(rest / 3);
    }
    // Zonder werk of diensten verdient niemand aan het werk (V1) en zijn W5 en W6 niet gesteld
    if (w.W0 === 'nee' && (w.V1 !== 'nee' || w.W5 !== 'nee' || w.W6 !== 'nee')) continue;
    yield w;
  }
}

for (const [naamA, deelA] of Object.entries(DEEL_A)) {
  test(`Route geeft dezelfde uitkomst als alle vragen (deel A ${naamA})`, () => {
    let aantal = 0;
    let vragen = 0;
    for (const P3 of LEEFTIJD) {
      for (const w of werelden()) {
        const alles = { P1: 'nee', P2: 'zorg', P3, A0: 'officieel', ...deelA, ...w };
        const volledig = beoordeelAlles(alles, data);
        const metRoute = beoordeel(alles, data);
        const sleutel = `${P3} ${JSON.stringify(w)}`;
        assert.equal(metRoute.deelA.uitkomst, volledig.deelA.uitkomst, sleutel);
        assert.equal(metRoute.deelB.uitkomst, volledig.deelB.uitkomst, sleutel);
        assert.deepEqual(metRoute.meldingen, volledig.meldingen, sleutel);
        // Alleen de vragen op de route beantwoord: dezelfde route en dezelfde uitkomst
        if (aantal % 7 === 0) {
          const r = route(alles, data);
          const alleenRoute = Object.fromEntries(r.vragen.map((id) => [id, alles[id]]));
          const kort = beoordeel(alleenRoute, data);
          assert.deepEqual(kort.route.vragen, r.vragen, sleutel);
          assert.equal(kort.deelB.uitkomst, volledig.deelB.uitkomst, sleutel);
          assert.equal(kort.nietBeantwoord, 0, sleutel);
        }
        vragen += metRoute.route.vragen.length;
        aantal++;
      }
    }
    assert.ok(aantal > 30000);
    // Gemiddeld minder vragen dan de 29 van de oude versie
    assert.ok(vragen / aantal < 20, `gemiddeld ${vragen / aantal}`);
  });
}
