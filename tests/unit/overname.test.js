'use strict';
/* De overname door het LKHA: de WordPress-plugin, de handleiding en de testformulieren. Eerst: npm run build en npm run overdracht. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const config = require('../../config/site.config');

const ROOT = path.join(__dirname, '..', '..');
const PLUGIN = path.join(ROOT, 'overdracht', 'wordpress', 'vragenwijzer-huwelijksdwang.zip');
const MAP = 'vragenwijzer-huwelijksdwang/';

/** Leest een zip via de inhoudsopgave achteraan; controleert ook de crc. */
function leesZip(bestand) {
  const b = fs.readFileSync(bestand);
  const eind = b.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  const uit = {};
  let p = b.readUInt32LE(eind + 16);
  for (let i = 0; i < b.readUInt16LE(eind + 10); i++) {
    const [crc, lengte, naamLengte] = [b.readUInt32LE(p + 16), b.readUInt32LE(p + 20), b.readUInt16LE(p + 28)];
    const naam = b.toString('utf8', p + 46, p + 46 + naamLengte);
    const lokaal = b.readUInt32LE(p + 42);
    const begin = lokaal + 30 + b.readUInt16LE(lokaal + 26) + b.readUInt16LE(lokaal + 28);
    const data = zlib.inflateRawSync(b.subarray(begin, begin + lengte));
    assert.equal(zlib.crc32(data), crc, naam);
    uit[naam] = data.toString('utf8');
    p += 46 + naamLengte + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32);
  }
  return uit;
}

test('Plugin: één map, met de juiste versie en alle onderdelen', () => {
  const zip = leesZip(PLUGIN);
  for (const naam of Object.keys(zip)) assert.ok(naam.startsWith(MAP), naam);
  const php = zip[MAP + 'vragenwijzer-huwelijksdwang.php'];
  assert.match(php, new RegExp(`Version:\\s+${config.versie.replace(/\./g, '\\.')}`), 'Draai npm run overdracht');
  for (const f of ['uninstall.php', 'paginas.css', 'vragenwijzer.js', 'vragenwijzer.css', 'inhoud/paginas.json', 'inhoud/vragenwijzer-nl.html']) {
    assert.ok(zip[MAP + f], f);
  }
  for (const [naam, tekst] of Object.entries(zip)) assert.ok(!tekst.includes('{{VERSIE}}'), naam);
});

test('Plugin: elke pagina heeft inhoud en elke link gaat naar een pagina die bestaat', () => {
  const zip = leesZip(PLUGIN);
  const lijst = JSON.parse(zip[MAP + 'inhoud/paginas.json']);
  const ids = new Set(lijst.map((p) => p.id));
  assert.equal(ids.size, lijst.length, 'dubbele id');
  for (const p of lijst) {
    assert.ok(p.titel && p.slug, p.id);
    if (p.ouder) assert.ok(ids.has(p.ouder), `${p.id}: ouder ${p.ouder}`);
    assert.ok(zip[`${MAP}inhoud/${p.id.replace(/\//g, '--')}.html`], `${p.id}: geen inhoud`);
  }
  // Pagina's die bewust niet in de plugin zitten; de plugin haalt de link daarheen weg.
  const buiten = new Set(['home', 'professional', 'over', 'testen']);
  for (const [naam, tekst] of Object.entries(zip).filter(([n]) => n.endsWith('.html'))) {
    for (const m of tekst.matchAll(/\{\{link:([^}]+)\}\}/g)) assert.ok(ids.has(m[1]) || buiten.has(m[1]), `${naam}: ${m[1]}`);
    assert.doesNotMatch(tekst, /href="(\/|\.\.\/|[a-z-]+\/)[^"]*"/, `${naam}: link van de studentensite`);
    assert.doesNotMatch(tekst, /src="https?:/, `${naam}: laadt iets van een andere server`);
  }
});

test('Plugin: elke beheeractie controleert de rechten en de nonce', () => {
  const php = leesZip(PLUGIN)[MAP + 'vragenwijzer-huwelijksdwang.php'];
  const acties = [...php.matchAll(/add_action\(\s*'admin_post_(vwh_\w+)',\s*'(\w+)'/g)];
  assert.equal(acties.length, 3);
  for (const [, actie, functie] of acties) {
    assert.match(php, new RegExp(`function ${functie}\\(\\) \\{\\s*vwh_controle\\( '${actie}' \\);`), actie);
  }
  assert.match(php, /function vwh_controle\([\s\S]{0,300}current_user_can\( 'manage_options' \)[\s\S]{0,300}check_admin_referer/);
  assert.doesNotMatch(php, /wp_remote_|setcookie|curl_/);
});

test('Overnamehandleiding: afbeeldingen, knoppen en bestanden bestaan', () => {
  const md = fs.readFileSync(path.join(ROOT, 'docs', 'OVERNEMEN.md'), 'utf8');
  const php = fs.readFileSync(path.join(ROOT, 'src', 'wordpress', 'vragenwijzer-huwelijksdwang.php'), 'utf8').replace(/\\'/g, "'");
  const beelden = [...md.matchAll(/!\[([^\]]+)\]\(([^)]+)\)/g)];
  assert.ok(beelden.length >= 4);
  for (const [, , pad] of beelden) assert.ok(fs.existsSync(path.join(ROOT, 'docs', pad)), pad);
  for (const knop of ["Maak de pagina's aan als concept", 'De inhoud is nagekeken', "Zet de aangevinkte pagina's online", 'Zet in het submenu', 'Maak aan en werk bij', 'Nog in te vullen']) {
    assert.ok(md.includes(knop), `handleiding: ${knop}`);
    assert.ok(php.includes(knop), `plugin: ${knop}`);
  }
  for (const f of ['docs/BEHEER.md', 'overdracht/LEESMIJ.md', 'docs/testformulieren/testformulieren.gs']) {
    assert.ok(md.includes(f) && fs.existsSync(path.join(ROOT, f)), f);
  }
});

/** Voert het Apps Script uit met een nagebootste FormApp en geeft de gemaakte formulieren terug. */
function maakFormulieren(functie) {
  const formulieren = [];
  const log = [];
  const ketting = (doel) => new Proxy(doel, {
    get: (t, naam) => {
      if (naam in t) return t[naam];
      return (...args) => { t.gezet[String(naam)] = args; return t.zelf; };
    }
  });
  const maak = (extra) => { const t = { gezet: {}, ...extra }; t.zelf = ketting(t); return t.zelf; };
  const FormApp = {
    create(titel) {
      const items = [];
      const nieuw = (soort) => () => { const item = maak({ soort }); items.push(item); return item; };
      const form = maak({
        titel, items,
        addPageBreakItem: nieuw('pagina'), addMultipleChoiceItem: nieuw('keuze'), addCheckboxItem: nieuw('vinkjes'), addScaleItem: nieuw('schaal'),
        addGridItem: nieuw('raster'), addParagraphTextItem: nieuw('lang'), addTextItem: nieuw('kort'),
        getPublishedUrl: () => `https://voorbeeld.test/${formulieren.length}/viewform`, getEditUrl: () => `https://voorbeeld.test/${formulieren.length}/edit`
      });
      formulieren.push(form);
      return form;
    },
    createTextValidation: () => maak({ build: () => 'validatie' })
  };
  const code = fs.readFileSync(path.join(ROOT, 'docs', 'testformulieren', 'testformulieren.gs'), 'utf8');
  vm.runInNewContext(code + `\n${functie}();`, { FormApp, Logger: { log: (t) => log.push(t) } });
  return { formulieren, log: log.join('\n') };
}

for (const { functie, sleutels, vragen } of [
  { functie: 'maakFormulieren', sleutels: ['feedbackUrl', 'feedbackUrlTechniek'], vragen: [8, 12] }
]) {
  test(`Testformulieren, ${functie}: twee formulieren, zonder e-mailadres, met links voor de config`, () => {
    const { formulieren, log } = maakFormulieren(functie);
    assert.equal(formulieren.length, 2);
    for (const f of formulieren) {
      assert.deepEqual([...f.gezet.setCollectEmail], [false]);
      assert.deepEqual([...f.gezet.setPublished], [true]);
      const echte = f.items.filter((i) => i.soort !== 'pagina');
      assert.ok(echte.length >= vragen[0] && echte.length <= vragen[1], `${f.titel}: ${echte.length} vragen`);
      for (const item of echte) assert.ok(item.gezet.setRequired, String(item.gezet.setTitle));
    }
    for (const sleutel of sleutels) {
      assert.ok(sleutel in config, sleutel);
      assert.ok(log.includes(`${sleutel}: '`), sleutel);
    }
    // Het meetcriterium van deelvraag 5 vraagt twee casussen: het formulier voor professionals vraagt naar casus 2 én 3.
    const titels = formulieren[0].items.map((i) => String(i.gezet.setTitle));
    for (const nr of [2, 3]) for (const deel of ['deel A', 'deel B', 'als eerste doen']) assert.ok(titels.some((x) => x.startsWith(`Casus ${nr}:`) && x.includes(deel)), `casus ${nr}: ${deel}`);
  });
}

test('Testpagina: elke test heeft een eigen knop, of "volgt nog" als de link ontbreekt', () => {
  for (const [taal, ui] of [['nl', require('../../src/i18n/ui').nl], ['en', require('../../src/i18n/en')], ['ar', require('../../src/i18n/ar')]]) {
    const html = fs.readFileSync(path.join(ROOT, 'dist', taal, 'testen', 'index.html'), 'utf8');
    const urls = [config.feedbackUrl, config.feedbackUrlTechniek];
    const knoppen = [...html.matchAll(/<a class="knop knop--goud extern" href="([^"]+)" target="_blank" rel="noopener noreferrer">/g)].map((m) => m[1]);
    assert.deepEqual(knoppen, urls.filter(Boolean), taal);
    assert.equal(html.split(ui.feedbackVolgt).length - 1, urls.filter((u) => !u).length, taal);
  }
});

test('Externe links openen in een nieuw tabblad, en een schermlezer hoort dat; "Website sluiten" blijft in hetzelfde tabblad', () => {
  const html = (map) => fs.readdirSync(map, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? html(path.join(map, e.name)) : e.name.endsWith('.html') ? [path.join(map, e.name)] : []));
  const uiVan = { nl: require('../../src/i18n/ui').nl, en: require('../../src/i18n/en'), ar: require('../../src/i18n/ar'), tr: require('../../src/i18n/tr'), fa: require('../../src/i18n/fa') };
  const fouten = [];
  let extern = 0;
  let sluiten = 0;
  for (const bestand of [...html(path.join(ROOT, 'dist')), ...html(path.join(ROOT, 'overdracht', 'paginas'))]) {
    const pad = path.relative(ROOT, bestand).replace(/\\/g, '/');
    const taal = (/^(?:dist|overdracht\/paginas)\/([a-z]{2})\//.exec(pad) || [])[1] || 'nl';
    for (const [link, attributen, inhoud] of fs.readFileSync(bestand, 'utf8').matchAll(/<a\s([^>]*)>([\s\S]*?)<\/a>/g)) {
      if (!/href="https?:/.test(attributen)) continue;
      if (/data-snelweg/.test(attributen)) {
        sluiten++;
        if (/target=/.test(attributen)) fouten.push(`${pad}: "Website sluiten" mag geen nieuw tabblad openen`);
        continue;
      }
      extern++;
      if (!/target="_blank"/.test(attributen)) fouten.push(`${pad}: geen nieuw tabblad: ${link.slice(0, 120)}`);
      if (!inhoud.includes(uiVan[taal].extern)) fouten.push(`${pad}: geen melding voor schermlezers: ${link.slice(0, 120)}`);
    }
  }
  assert.deepEqual(fouten.slice(0, 5), [], `${fouten.length} fouten`);
  assert.ok(extern > 700 && sluiten > 100, `${extern} externe links, ${sluiten} knoppen "Website sluiten"`);
  const tab = { nl: 'nieuw tabblad', en: 'new tab', ar: 'تبويب جديد', tr: 'yeni sekmede', fa: 'تب جدید' };
  for (const taal of Object.keys(tab)) assert.ok(uiVan[taal].extern.includes(tab[taal]), taal);
});

test('Testbalk: uit op alle pagina\'s, maar de testpagina blijft bereikbaar zolang testMode aan staat', () => {
  const html = (map) => fs.readdirSync(map, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? html(path.join(map, e.name)) : e.name.endsWith('.html') ? [path.join(map, e.name)] : []));
  const metBalk = html(path.join(ROOT, 'dist')).filter((f) => fs.readFileSync(f, 'utf8').includes('class="testbalk"'));
  assert.equal(metBalk.length > 0, Boolean(config.testMode && config.testbalk), metBalk.slice(0, 3).join(', '));
  assert.equal(config.testbalk, false);
  assert.equal(fs.existsSync(path.join(ROOT, 'dist', 'nl', 'testen', 'index.html')), config.testMode);
});

test('Testformulieren: de antwoorden zijn gelijk aan de uitkomsten van de vragenwijzer en de werkvelden', () => {
  const code = fs.readFileSync(path.join(ROOT, 'docs', 'testformulieren', 'testformulieren.gs'), 'utf8').replace(/\\'/g, "'");
  const data = JSON.stringify(require('../../src/data/vragenwijzer'));
  for (const uitkomst of ['Sterke aanwijzingen voor uitbuiting en mogelijk mensenhandel', 'Mogelijk uitbuiting', 'Geen duidelijke aanwijzingen voor uitbuiting']) {
    assert.ok(code.includes(uitkomst), `formulier: ${uitkomst}`);
    assert.ok(data.includes(uitkomst), `vragenwijzer: ${uitkomst}`);
  }
  for (const pagina of ['nl/testen/index.html']) assert.ok(code.includes(pagina));
  const testen = fs.readFileSync(path.join(ROOT, 'src', 'content', 'nl', 'testen.md'), 'utf8');
  for (const anker of ['techniek', 'professionals']) assert.ok(code.includes(`'#${anker}`) && testen.includes(`{#${anker}}`), anker);
  // Er is geen korte of lange versie meer.
  for (const oud of ['-kort', '-lang', 'Kort', 'Lang']) assert.ok(!code.includes(oud) && !testen.includes(oud), oud);
});
