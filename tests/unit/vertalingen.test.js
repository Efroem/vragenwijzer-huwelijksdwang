'use strict';
/*
 * Unit-tests voor de vertalingen: de controle op links, bronnen en getallen, verouderde vertalingen,
 * en of elke taal alle vaste teksten heeft.
 *   npm test
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const v = require('../../scripts/lib/vertalingen');

const SRC = path.join(__dirname, '..', '..', 'src');

test('Paden in de data zijn uniek en leesbaar', () => {
  for (const naam of ['vragenwijzer', 'organisaties', 'hulpwijzer']) {
    const data = require(`../../src/data/${naam}`);
    const t = v.teksten(data);
    assert.ok(t.size > 10, naam);
  }
  const vw = v.teksten(require('../../src/data/vragenwijzer'));
  assert.ok(vw.has('vragen.A1.vraag'));
  const org = v.teksten(require('../../src/data/organisaties'));
  assert.ok(org.has('[veilig-thuis].wat'));
});

test('Kenmerken: bronverwijzing, link, getal en markering moeten gelijk blijven', () => {
  const nl = 'Bel [Veilig Thuis](tel:08002000) op 0800-2000 ([Hoge Raad, 2009](bron:hr-2009)). [AANVULLEN: datum]';
  const goed = 'Call [Veilig Thuis](tel:08002000) on 0800-2000 ([Hoge Raad, 2009](bron:hr-2009)). [AANVULLEN: datum]';
  assert.equal(v.verschil(v.kenmerken(nl), v.kenmerken(goed)), '');
  const andereBronTekst = goed.replace('[Hoge Raad, 2009]', '[Supreme Court, 2009]');
  assert.match(v.verschil(v.kenmerken(nl), v.kenmerken(andereBronTekst)), /ontbreekt: \[Hoge Raad, 2009\]/);
  const anderNummer = goed.replace('0800-2000', '0800-2001');
  assert.match(v.verschil(v.kenmerken(nl), v.kenmerken(anderNummer)), /getal 2000/);
  const zonderMarkering = goed.replace(' [AANVULLEN: datum]', '');
  assert.match(v.verschil(v.kenmerken(nl), v.kenmerken(zonderMarkering)), /AANVULLEN/);
  // Arabisch-Indische cijfers tellen niet als hetzelfde getal
  assert.notEqual(v.verschil(v.kenmerken('Bel 112'), v.kenmerken('اتصل بـ ١١٢')), '');
});

test('Een verouderde vertaling wordt niet gebruikt; een actuele wel', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vw-vertaling-'));
  try {
    const data = { a: { nl: 'Hallo' }, b: { nl: 'Nieuw Nederlands' }, c: { nl: 'Zonder vertaling' } };
    fs.mkdirSync(path.join(tmp, 'vertalingen'));
    fs.writeFileSync(path.join(tmp, 'vertalingen', 'en.json'), JSON.stringify({
      test: { a: { nl: 'Hallo', vertaling: 'Hello' }, b: { nl: 'Oud Nederlands', vertaling: 'Old English' }, x: { nl: 'Weg', vertaling: 'Gone' } }
    }));
    const r = v.pasDataToe(tmp, { test: data }, 'en');
    assert.equal(data.a.en, 'Hello');
    assert.equal(data.b.en, undefined);
    assert.deepEqual(r.verouderd, ['test: b']);
    assert.deepEqual(r.ontbreekt, ['test: c']);
    assert.deepEqual(r.onbekend, ['test: x']);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Een lijst (zoals de maanden) wordt als lijst vertaald', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vw-vertaling-'));
  try {
    const data = { maanden: { nl: ['januari', 'februari'] }, fout: { nl: ['a', 'b'] } };
    fs.mkdirSync(path.join(tmp, 'vertalingen'));
    fs.writeFileSync(path.join(tmp, 'vertalingen', 'en.json'), JSON.stringify({
      test: { maanden: { nl: ['januari', 'februari'], vertaling: ['January', 'February'] }, fout: { nl: ['a', 'b'], vertaling: ['A'] } }
    }));
    const r = v.pasDataToe(tmp, { test: data }, 'en');
    assert.deepEqual(data.maanden.en, ['January', 'February']);
    assert.equal(data.fout.en, undefined);
    assert.equal(r.afwijkend.length, 1);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('Vingerafdruk: gelijk bij andere regeleinden, anders bij andere tekst', () => {
  const a = '---\ntitel: A\n---\nTekst\n';
  assert.equal(v.vingerafdruk(a), v.vingerafdruk(a.replace(/\n/g, '\r\n')));
  assert.notEqual(v.vingerafdruk(a), v.vingerafdruk(a + 'meer'));
  assert.equal(v.vingerafdruk(a, true), v.vingerafdruk(a + 'meer', true));
});

test('Elke vertaalde taal heeft alle vaste teksten (src/i18n)', () => {
  const ui = require('../../src/i18n/ui');
  for (const taal of Object.keys(ui).filter((t) => t !== 'nl')) {
    assert.deepEqual(v.ontbrekendeSleutels(ui.nl, ui[taal]), [], `ontbrekende vaste teksten in ${taal}`);
    for (const [k, w] of Object.entries(ui.nl)) {
      if (typeof w !== 'string') continue;
      for (const m of w.matchAll(/\{\w+\}/g)) assert.ok(String(ui[taal][k]).includes(m[0]), `${taal}.${k} mist ${m[0]}`);
    }
  }
});

test('Vertaalbestanden zijn geldige JSON met "nl" en "vertaling" per tekst', () => {
  const map = path.join(SRC, 'vertalingen');
  if (!fs.existsSync(map)) return;
  for (const f of fs.readdirSync(map).filter((x) => x.endsWith('.json'))) {
    const j = JSON.parse(fs.readFileSync(path.join(map, f), 'utf8'));
    for (const [naam, set] of Object.entries(j)) {
      if (naam.startsWith('_')) continue;
      for (const [pad, e] of Object.entries(set)) {
        assert.ok(typeof e.nl === 'string' || Array.isArray(e.nl), `${f}: ${naam} ${pad}`);
        assert.equal(Array.isArray(e.vertaling), Array.isArray(e.nl), `${f}: ${naam} ${pad}: vertaling en nl van hetzelfde soort`);
      }
    }
  }
});
