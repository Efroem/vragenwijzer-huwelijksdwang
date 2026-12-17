'use strict';
/*
 * Hulpmiddel voor vertalingen (uitleg: docs/BEHEER.md, "Vertalingen").
 *
 *   node scripts/vertalingen.js controle [taal …]   wat ontbreekt, wat is verouderd, wat wijkt af
 *   node scripts/vertalingen.js data <taal …>        maak of werk src/vertalingen/<taal>.json bij
 *   node scripts/vertalingen.js stempel <taal> [bestand …]
 *        zet "vertaaldVan" in vertaalde inhoudsbestanden (alleen direct na het vertalen!)
 *
 * Zonder taal: alle talen behalve Nederlands.
 */
const fs = require('fs');
const path = require('path');
const { leesFrontmatter } = require('./lib/frontmatter');
const v = require('./lib/vertalingen');
const config = require('../config/site.config');
const paginas = require('../src/paginas');

const root = path.join(__dirname, '..');
const src = path.join(root, 'src');
const content = path.join(src, 'content');

const [opdracht, ...rest] = process.argv.slice(2);
const talen = rest.length && opdracht !== 'stempel' ? rest : Object.keys(config.talen).filter((t) => t !== 'nl');

/** De datasets die een taal nodig heeft: volledige talen alles, de andere alleen wat de kernpagina's gebruiken. */
function datasetsVoor(taal) {
  const d = { organisaties: vers('organisaties'), hulpwijzer: vers('hulpwijzer') };
  if (config.talen[taal].volledig) d.vragenwijzer = vers('vragenwijzer');
  return d;
}
function vers(naam) {
  const p = require.resolve(`../src/data/${naam}`);
  delete require.cache[p];
  return require(p);
}

/** Alle Nederlandse inhoudsbestanden (relatief, met /) en of ze kern zijn. */
function nlBestanden() {
  const uit = [];
  for (const p of paginas) {
    const f = path.join(content, 'nl', p.id + '.md');
    if (fs.existsSync(f)) uit.push({ rel: p.id + '.md', kern: !!p.kern, collectie: false });
    if (p.collectie) {
      const map = path.join(content, 'nl', p.collectie);
      if (fs.existsSync(map)) for (const c of fs.readdirSync(map).filter((x) => x.endsWith('.md')).sort()) uit.push({ rel: `${p.collectie}/${c}`, kern: !!p.kern, collectie: true });
    }
  }
  return uit;
}

function lees(p) {
  return fs.readFileSync(p, 'utf8');
}

function controle() {
  let totaal = 0;
  const uiAlle = require('../src/i18n/ui');
  for (const taal of talen) {
    const info = config.talen[taal];
    const regels = [];
    // Inhoud
    for (const b of nlBestanden()) {
      const nodig = info.volledig || b.kern;
      const tPad = path.join(content, taal, b.rel);
      if (!fs.existsSync(tPad)) {
        if (nodig) regels.push(`ontbreekt: content/${taal}/${b.rel}`);
        continue;
      }
      for (const m of v.controleerBestand(content, taal, b.rel)) regels.push(`content/${taal}/${b.rel}: ${m}`);
    }
    // Data
    const r = v.pasDataToe(src, datasetsVoor(taal), taal);
    if (r.ontbreekt.length) regels.push(`data: ${r.ontbreekt.length} teksten zonder vertaling (bijvoorbeeld ${r.ontbreekt.slice(0, 3).join(', ')})`);
    for (const x of r.verouderd) regels.push(`data verouderd: ${x}`);
    for (const x of r.onbekend) regels.push(`data onbekend pad: ${x}`);
    for (const x of r.afwijkend) regels.push(`data wijkt af: ${x}`);
    // Vaste teksten
    const ontbrekend = v.ontbrekendeSleutels(uiAlle.nl, uiAlle[taal] || {});
    if (ontbrekend.length) regels.push(`ui: ${ontbrekend.length} vaste teksten ontbreken (${ontbrekend.slice(0, 5).join(', ')}${ontbrekend.length > 5 ? ', …' : ''})`);
    console.log(`\n${taal} (${info.naam}${info.volledig ? '' : ', alleen kernpagina\'s'}): ${regels.length ? regels.length + ' meldingen' : 'in orde'}`);
    for (const x of regels) console.log('  - ' + x);
    totaal += regels.length;
  }
  console.log(`\n${totaal} meldingen.`);
}

function data() {
  for (const taal of talen) {
    const r = v.werkVertaalbestandBij(src, datasetsVoor(taal), taal);
    console.log(`${path.relative(root, r.pad)}: ${r.gelijk} gelijk, ${r.nieuw} nieuw, ${r.verouderd} verouderd`);
  }
}

function stempel() {
  const [taal, ...bestanden] = rest;
  if (!taal || !config.talen[taal] || taal === 'nl') throw new Error('Gebruik: node scripts/vertalingen.js stempel <taal> [bestand …]');
  const lijst = bestanden.length ? bestanden : nlBestanden().map((b) => b.rel).filter((rel) => fs.existsSync(path.join(content, taal, rel)));
  for (const rel of lijst) {
    const tPad = path.join(content, taal, rel);
    const nlPad = path.join(content, 'nl', rel);
    if (!fs.existsSync(tPad) || !fs.existsSync(nlPad)) {
      console.log(`overgeslagen (bestaat niet): ${rel}`);
      continue;
    }
    const tekst = lees(tPad).replace(/\r\n?/g, '\n');
    const { meta, body } = leesFrontmatter(tekst);
    if (meta.vertaaldVan && !bestanden.length) continue; // al gestempeld: alleen opnieuw als je het bestand noemt
    const afdruk = v.vingerafdruk(lees(nlPad), !body.trim());
    const bestaand = /^(---\n(?:[^\n]*\n)*?)vertaaldVan:[^\n]*\n/;
    const nieuw = bestaand.test(tekst) ? tekst.replace(bestaand, `$1vertaaldVan: ${afdruk}\n`) : tekst.replace(/^---\n/, `---\nvertaaldVan: ${afdruk}\n`);
    fs.writeFileSync(tPad, nieuw);
    console.log(`${taal}/${rel}: vertaaldVan ${afdruk}`);
  }
}

if (opdracht === 'controle') controle();
else if (opdracht === 'data') data();
else if (opdracht === 'stempel') stempel();
else {
  console.log('Gebruik: node scripts/vertalingen.js controle|data|stempel …  (zie de uitleg bovenaan dit bestand)');
  process.exitCode = 1;
}

