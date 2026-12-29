#!/usr/bin/env node
'use strict';
/*
 * Maakt de map overdracht/ voor het webbureau van het LKHA (WordPress), uit de gebouwde site (dist/):
 *   overdracht/LEESMIJ.md                    korte instructie
 *   overdracht/paginas/<taal>/<naam>.html    schone HTML per pagina, te plakken in WordPress-blokken
 *   overdracht/paginas/overzicht.md          welke pagina in welk bestand staat
 *   overdracht/vragenwijzer/                 de vragenwijzer als losse widget (één JS- en één CSS-bestand)
 *   overdracht/wordpress/                    de WordPress-plugin (zip) met dezelfde inhoud: de makkelijkste weg
 *
 * Gebruik: npm run build && npm run overdracht
 * Alleen ingebouwde Node-modules.
 */
const fs = require('fs');
const path = require('path');
const config = require('../config/site.config');
const paginas = require('../src/paginas');
const { maakZip } = require('./lib/zip');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const uit = path.join(root, 'overdracht');
const lees = (p) => fs.readFileSync(p, 'utf8');

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('Eerst bouwen: npm run build');
  process.exit(1);
}

const talen = Object.keys(config.talen).filter((t) => config.talen[t].actief);
const testPad = (paginas.find((p) => p.alleenTestMode) || {}).pad;
const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const datum = (() => {
  const [j, m, d] = config.datum.split('-').map(Number);
  return `${d} ${MAANDEN[m - 1]} ${j}`;
})();

fs.rmSync(uit, { recursive: true, force: true });
fs.mkdirSync(uit, { recursive: true });
function schrijf(rel, inhoud) {
  const p = path.join(uit, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, inhoud);
}

// ---------- Kleine HTML-hulpmiddelen (alleen voor de HTML die build.js zelf maakt) ----------

/** Zoekt het element dat begint op positie `start` en geeft de positie direct na de sluittag. */
function eindVanElement(html, start) {
  const naam = /^<([a-z][a-z0-9-]*)/i.exec(html.slice(start))[1].toLowerCase();
  if (/^(input|br|hr|img|meta|link|source|wbr)$/.test(naam)) return html.indexOf('>', start) + 1;
  const re = new RegExp(`<(/?)${naam}(?=[\\s>/])[^>]*>`, 'gi');
  re.lastIndex = start;
  let diepte = 0;
  let m;
  while ((m = re.exec(html))) {
    if (m[1]) diepte--;
    else if (!m[0].endsWith('/>')) diepte++;
    if (diepte === 0) return m.index + m[0].length;
  }
  throw new Error(`Geen sluittag voor <${naam}> op positie ${start}`);
}

/** Vervangt elk element waarvan de openingstag aan `test` voldoet door `vervang(element)`. */
function vervangElementen(html, test, vervang) {
  const re = /<([a-z][a-z0-9-]*)(\s[^>]*)?>/gi;
  let uitvoer = '';
  let pos = 0;
  let m;
  while ((m = re.exec(html))) {
    if (!test(m[1].toLowerCase(), m[2] || '')) continue;
    const eind = eindVanElement(html, m.index);
    uitvoer += html.slice(pos, m.index) + vervang(html.slice(m.index, eind));
    pos = eind;
    re.lastIndex = eind;
  }
  return uitvoer + html.slice(pos);
}

const heeftKlasse = (attrs, k) => new RegExp(`\\sclass="(?:[^"]*\\s)?${k}(?:\\s[^"]*)?"`).test(attrs);
const attr = (attrs, naam) => {
  const m = new RegExp(`\\s${naam}=(?:"([^"]*)"|'([^']*)')`).exec(attrs);
  return m ? (m[1] !== undefined ? m[1] : m[2]) : null;
};

/** Relatieve interne link (vanaf de pagina `vanPad`, bijv. "nl/kennisbank/") → adres vanaf de hoofdmap: "/nl/kennisbank/signalen/". */
function interneLink(href, vanPad) {
  if (/^(https?:|tel:|mailto:|#|data:)/.test(href)) return href;
  const [deel, hash] = href.split('#');
  let doel = path.posix.normalize(path.posix.join('/', vanPad, deel));
  doel = doel.replace(/index\.html$/, '');
  return doel + (hash !== undefined ? '#' + hash : '');
}

/** Alle href's in een stuk HTML omzetten naar adressen vanaf de hoofdmap. */
function linksVanafHoofdmap(html, vanPad) {
  return html.replace(/\shref="([^"]*)"/g, (m, href) => ` href="${interneLink(href, vanPad)}"`);
}

// ---------- 1. Schone HTML per pagina ----------

const BEHOUD_ATTR = /^(id|href|hreflang|lang|dir|rel|target|title|aria-label|aria-current|aria-labelledby|aria-describedby|translate|open|colspan|rowspan|scope|start|reversed|type|datetime)$/;

function schoon(mainHtml, vanPad) {
  let h = mainHtml;
  // Weg: kruimelpad, de rij met talen, voorleesknop, interactieve delen die zonder de site niet werken, iconen
  h = vervangElementen(h, (n, a) => n === 'nav' && (heeftKlasse(a, 'kruimelpad') || heeftKlasse(a, 'taalrij')), () => '');
  h = vervangElementen(h, (n, a) => n === 'button' && /\sdata-voorlees/.test(a), () => '');
  h = vervangElementen(h, (n, a) => n === 'form' && heeftKlasse(a, 'hw__vragen'), () =>
    '\n<!-- HULPWIJZER: op de studentensite staan hier vier vragen die de hulp hieronder in de best passende volgorde zetten. Die werken alleen met de code van de site. Zonder die vragen: laat de zin "Beantwoord de vragen als je wilt…" hierboven weg. -->\n');
  h = vervangElementen(h, (n, a) => n === 'p' && heeftKlasse(a, 'hw__melding'), () => '');
  h = vervangElementen(h, (n, a) => n === 'div' && /\sdata-kb-zoek/.test(a), () => '');
  h = vervangElementen(h, (n, a) => n === 'div' && attr(a, 'id') === 'vw-app', () =>
    '\n<!-- VRAGENWIJZER: plaats hier een blok "Aangepaste HTML" met de inhoud van overdracht/vragenwijzer/blok-<taal>.html -->\n');
  h = vervangElementen(h, (n) => n === 'template' || n === 'svg' || n === 'script', () => '');
  // Kaders behouden als <div class="kader">; andere div's en span's uitpakken
  h = h.replace(/<div(\s[^>]*)?>/g, (m, a = '') => (heeftKlasse(a, 'blok') ? '<div class="kader">' : '<div>'));
  // Uitpakken van buiten naar binnen; herhalen tot er geen gewone div meer is
  while (/<div>/.test(h)) h = vervangElementen(h, (n, a) => n === 'div' && !a, (el) => el.replace(/^<div>/, '').replace(/<\/div>$/, ''));
  // Toelichting bij een contact en de controledatum op een nieuwe regel, zoals op de site
  h = h.replace(/<span class="(contact__toelichting|org__datum)">/g, '<br><span>');
  h = h.replace(/<span(\s[^>]*)?>/g, (m, a = '') => (heeftKlasse(a, 'sr-only') ? '<span class="screen-reader-text">' : '<span>'));
  while (/<span>/.test(h)) h = vervangElementen(h, (n, a) => n === 'span' && !a, (el) => el.replace(/^<span>/, '').replace(/<\/span>$/, ''));
  // Attributen opschonen
  h = h.replace(/<([a-z][a-z0-9]*)(\s[^>]*?)?(\/?)>/gi, (m, naam, attrs = '', zelf) => {
    const behouden = [];
    const re = /\s([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:=("[^"]*"|'[^']*'|[^\s>]+))?/g;
    let a;
    while ((a = re.exec(attrs))) {
      const n = a[1].toLowerCase();
      if (n === 'class') {
        const k = /kader|screen-reader-text/.exec(a[2] || '');
        if (k) behouden.push(` class="${k[0]}"`);
        continue;
      }
      if (BEHOUD_ATTR.test(n)) behouden.push(a[0]);
    }
    return `<${naam}${behouden.join('')}${zelf}>`;
  });
  h = linksVanafHoofdmap(h, vanPad);
  // Lege regels en lege kaders opruimen
  h = h.replace(/<div class="kader">\s*<\/div>/g, '').replace(/\n\s*\n+/g, '\n').trim();
  return h;
}

function metaUit(html, naam) {
  const m = new RegExp(`<meta name="${naam}" content="([^"]*)"`).exec(html);
  return m ? m[1] : '';
}

function alleIndexBestanden(map, rel = '') {
  const lijst = [];
  for (const e of fs.readdirSync(path.join(map, rel), { withFileTypes: true })) {
    const r = path.posix.join(rel, e.name);
    if (e.isDirectory()) lijst.push(...alleIndexBestanden(map, r));
    else if (e.name === 'index.html') lijst.push(r);
  }
  return lijst;
}

const overzicht = [];
for (const taal of talen) {
  const info = config.talen[taal];
  const nietVertaald = new Set(
    info.volledig ? [] : paginas.filter((p) => !p.kern && !p.alleenTestMode).map((p) => p.pad)
  );
  for (const rel of alleIndexBestanden(path.join(dist, taal)).sort()) {
    const pad = rel.replace(/index\.html$/, ''); // bijv. "kennisbank/signalen/"
    if (testPad && pad === testPad) continue; // de testpagina hoort niet bij de overdracht
    if ([...nietVertaald].some((p) => pad.startsWith(p))) continue; // alleen een melding "niet vertaald"
    const html = lees(path.join(dist, taal, rel));
    const main = /<main[^>]*>([\s\S]*)<\/main>/.exec(html);
    if (!main) throw new Error(`Geen <main> in ${taal}/${rel}`);
    const titel = (/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(main[1]) || [])[1] || '';
    const titelTekst = titel.replace(/<[^>]+>/g, '').trim();
    const naam = pad ? pad.replace(/\/$/, '').replace(/\//g, '--') : 'home';
    const inhoud = schoon(main[1], `${taal}/${pad}`);
    const kop = [
      '<!--',
      `  Pagina: ${titelTekst}`,
      `  Taal: ${info.naam} (${taal}, ${info.dir === 'rtl' ? 'van rechts naar links' : 'van links naar rechts'})`,
      `  Adres op de studentensite: /${taal}/${pad}`,
      `  Beschrijving (voor zoekmachines): ${metaUit(html, 'description')}`,
      info.status === 'automatisch' ? '  Let op: automatisch vertaald, nog niet nagekeken door een moedertaalspreker.' : null,
      `  Gemaakt door scripts/overdracht.js uit versie ${config.versie} van ${datum}.`,
      '-->',
    ].filter((x) => x !== null).join('\n');
    const lichaam = taal === 'nl' ? inhoud : `<div lang="${taal}" dir="${info.dir}">\n${inhoud}\n</div>`;
    schrijf(`paginas/${taal}/${naam}.html`, `${kop}\n${lichaam}\n`);
    overzicht.push({ taal, titel: titelTekst, bestand: `paginas/${taal}/${naam}.html`, adres: `/${taal}/${pad}` });
  }
}

schrijf('paginas/overzicht.md', [
  '# Overzicht van de pagina\'s',
  '',
  `Versie ${config.versie} van ${datum}. Per pagina: het bestand in deze map en het adres op de studentensite. Interne links in de bestanden gebruiken dat adres; vervang ze door het adres van de pagina in WordPress.`,
  '',
  '| Taal | Pagina | Bestand | Adres op de studentensite |',
  '|---|---|---|---|',
  ...overzicht.map((o) => `| ${o.taal} | ${o.titel.replace(/\|/g, '\\|')} | \`${o.bestand}\` | \`${o.adres}\` |`),
  '',
].join('\n'));

// ---------- 2. De vragenwijzer als losse widget ----------

// JS: data (met vertalingen), beslisregels en de widget in één bestand
const js = [
  `/*! Vragenwijzer huwelijksdwang en uitbuiting, versie ${config.versie} (${datum}). Losse widget: data, beslisregels en code. */`,
  '/* Gemaakt door scripts/overdracht.js. Pas de bron aan in de repository, niet dit bestand. */',
  lees(path.join(dist, 'assets', 'js', 'vragenwijzer-data.js')),
  lees(path.join(dist, 'assets', 'js', 'beslisregels.js')),
  lees(path.join(dist, 'assets', 'js', 'vragenwijzer.js')),
].join('\n');
schrijf('vragenwijzer/vragenwijzer.js', js);

// CSS: alleen stijlen binnen .vw (geen globale stijlen). Neemt uit site.css de regels over die de widget gebruikt.
function cssRegels(css) {
  // Splitst CSS op het hoogste niveau in { kop, inhoud } (regels en @-blokken)
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const regels = [];
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open === -1) break;
    let diepte = 1;
    let j = open + 1;
    while (diepte && j < css.length) {
      if (css[j] === '{') diepte++;
      else if (css[j] === '}') diepte--;
      j++;
    }
    regels.push({ kop: css.slice(i, open).trim(), inhoud: css.slice(open + 1, j - 1).trim() });
    i = j;
  }
  return regels;
}
const WIDGET_KLASSEN = /\.(knop|open-punt|orgs|org|org__[\w-]+|contact|contact--[\w-]+|contact__[\w-]+|icoon|icoon--[\w-]+|extern|sr-only|tabel-wrapper|uitklap|uitklap__inhoud)(?![\w-])/;
const ANDERE = /\.(stappenkaart|hw__|hw\b|doelgroepknop|snelweg|menuknop|kop\b|voet|subnav|tab\b|tab--|paginakop|nood|blok--paars|kb-)/;
const ELEMENTEN = /^(table|caption|th|td|thead th|mark\.open-punt|:focus-visible)$/;
function scoop(sel) {
  sel = sel.trim();
  if (/^\[dir="rtl"\]/.test(sel)) return sel.replace(/^(\[dir="rtl"\])\s*/, '$1 .vw ');
  return '.vw ' + sel;
}
function kiesRegels(regels) {
  const uitvoer = [];
  for (const r of regels) {
    if (r.kop.startsWith('@media')) {
      const binnen = kiesRegels(cssRegels(r.inhoud));
      if (binnen.length) uitvoer.push(`${r.kop} {\n  ${binnen.join('\n  ')}\n}`);
      continue;
    }
    if (r.kop.startsWith('@')) continue;
    const selectors = r.kop.split(',').map((s) => s.trim()).filter((s) => (WIDGET_KLASSEN.test(s) && !ANDERE.test(s)) || ELEMENTEN.test(s));
    if (selectors.length) uitvoer.push(`${selectors.map(scoop).join(', ')} { ${r.inhoud.replace(/\s+/g, ' ')} }`);
  }
  return uitvoer;
}
const siteCss = lees(path.join(root, 'src', 'assets', 'css', 'site.css'));
const variabelen = (/:root\s*\{([\s\S]*?)\}/.exec(siteCss) || [])[1]
  .split(';').map((s) => s.trim()).filter((s) => s.startsWith('--kleur-') || s.startsWith('--ruimte-'));
// vragenwijzer.css: selectors die niet met .vw beginnen (zoals .knop--rood) komen binnen .vw
function binnenVw(regels) {
  return regels.map((r) => {
    if (r.kop.startsWith('@media')) return `${r.kop} {\n  ${binnenVw(cssRegels(r.inhoud)).join('\n  ')}\n}`;
    if (r.kop.startsWith('@')) throw new Error(`vragenwijzer.css: onverwachte @-regel ${r.kop}`);
    const sels = r.kop.split(',').map((x) => x.trim()).map((x) => (/^((\[dir="rtl"\]|\.translated-(ltr|rtl))\s*)?\.vw(?![\w-])|^((\[dir="rtl"\]|\.translated-(ltr|rtl))\s*)?\.vw-/.test(x) ? x : scoop(x)));
    return `${sels.join(', ')} { ${r.inhoud.replace(/\s+/g, ' ')} }`;
  });
}
const vwCss = lees(path.join(root, 'src', 'assets', 'css', 'vragenwijzer.css'));
const css = [
  `/*! Vragenwijzer huwelijksdwang en uitbuiting, versie ${config.versie} (${datum}). Alle stijlen staan binnen .vw. */`,
  '/* Gemaakt door scripts/overdracht.js uit src/assets/css/vragenwijzer.css en een deel van site.css. Letters: die van de eigen site. */',
  `.vw {\n  ${variabelen.join(';\n  ')};\n}`,
  '.vw, .vw *, .vw *::before, .vw *::after { box-sizing: border-box; }',
  ...kiesRegels(cssRegels(siteCss)),
  ...binnenVw(cssRegels(vwCss)),
  '',
].join('\n');
schrijf('vragenwijzer/vragenwijzer.css', css);

// Het blok "Aangepaste HTML" per taal: het element #vw-app uit de gebouwde pagina, met links vanaf de hoofdmap
const vwPad = paginas.find((p) => p.id === 'vragenwijzer').pad;
const blokken = [];
for (const taal of talen.filter((t) => config.talen[t].volledig)) {
  const html = lees(path.join(dist, taal, vwPad, 'index.html'));
  let app = null;
  vervangElementen(html, (n, a) => n === 'div' && attr(a, 'id') === 'vw-app', (el) => (app = el));
  if (!app) throw new Error(`Geen #vw-app in ${taal}/${vwPad}`);
  app = linksVanafHoofdmap(app, `${taal}/${vwPad}`);
  // data-vw-links: ook die adressen vanaf de hoofdmap
  app = app.replace(/data-vw-links='([^']*)'/, (m, j) => {
    const links = JSON.parse(j.replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
    for (const k of Object.keys(links)) links[k] = interneLink(links[k], `${taal}/${vwPad}`);
    return `data-vw-links='${JSON.stringify(links).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}'`;
  });
  const blok = [
    `<!-- Vragenwijzer (${config.talen[taal].naam}), versie ${config.versie}. Zie overdracht/LEESMIJ.md.`,
    '     Pas de twee adressen hieronder (vragenwijzer.css en vragenwijzer.js) en de adressen in data-vw-links aan. -->',
    '<link rel="stylesheet" href="/wp-content/uploads/vragenwijzer/vragenwijzer.css">',
    taal === 'nl' ? app : `<div lang="${taal}" dir="${config.talen[taal].dir}">\n${app}\n</div>`,
    '<script src="/wp-content/uploads/vragenwijzer/vragenwijzer.js"></script>',
    '',
  ].join('\n');
  schrijf(`vragenwijzer/blok-${taal}.html`, blok);
  blokken.push(taal);

  // Voorbeeldpagina: de widget los, zonder site.css, met de eigen bestanden ernaast (werkt ook via file://)
  if (taal === 'nl') {
    const live = 'https://efroem.github.io/vragenwijzer-huwelijksdwang';
    const voorbeeldApp = app.replace(/data-vw-links='([^']*)'/, (m, j) => {
      const links = JSON.parse(j.replace(/&quot;/g, '"'));
      for (const k of Object.keys(links)) links[k] = live + links[k];
      return `data-vw-links='${JSON.stringify(links).replace(/"/g, '&quot;')}'`;
    }).replace(/\shref="\/(?!\/)/g, ` href="${live}/`);
    schrijf('vragenwijzer/voorbeeld.html', [
      '<!DOCTYPE html>',
      '<html lang="nl">',
      '<head>',
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      '<meta name="robots" content="noindex">',
      '<title>Voorbeeld: vragenwijzer als losse widget</title>',
      '<link rel="stylesheet" href="vragenwijzer.css">',
      '<style>body { font-family: Arial, sans-serif; line-height: 1.6; margin: 0 auto; max-width: 60rem; padding: 1rem; color: #222; }</style>',
      '</head>',
      '<body>',
      '<main>',
      '<h1>Voorbeeld: de vragenwijzer in een andere site</h1>',
      '<p>Deze pagina gebruikt alleen vragenwijzer.css en vragenwijzer.js, zoals in een blok "Aangepaste HTML" in WordPress. De letters en de basisopmaak komen van de pagina zelf.</p>',
      voorbeeldApp,
      '</main>',
      '<script src="vragenwijzer.js"></script>',
      '</body>',
      '</html>',
      '',
    ].join('\n'));
  }
}

// ---------- 3. De WordPress-plugin ----------
// src/wordpress/ (de code) + inhoud/ (de Nederlandse pagina's en de vragenwijzer per taal) + de losse widget.
// Links tussen de pagina's staan als {{link:<id>}}; de plugin maakt er het adres in WordPress van.

const PLUGIN = 'vragenwijzer-huwelijksdwang';
const GROEP = {
  pro: 'Voor professionals',
  uitleg: 'Uitleg en bronnen',
  hulp: 'Hulp',
  dubbel: 'Alleen als je website deze pagina\'s nog niet heeft'
};
const IN_PLUGIN = [
  { id: 'vragenwijzer', groep: GROEP.pro, menu: true },
  { id: 'zo-werkt-het', groep: GROEP.pro, ouder: 'vragenwijzer' },
  { id: 'gesprek', groep: GROEP.pro, menu: true },
  { id: 'route', groep: GROEP.pro, menu: true },
  { id: 'oefencasussen', groep: GROEP.pro },
  { id: 'kennisbank', groep: GROEP.uitleg, titel: 'Kennisbank huwelijksdwang en uitbuiting', slug: 'kennisbank-uitbuiting' },
  { id: 'bronnen', groep: GROEP.uitleg },
  { id: 'hulp', groep: GROEP.hulp },
  { id: 'zelf', groep: GROEP.dubbel, standaard: false },
  { id: 'zorgen', groep: GROEP.dubbel, standaard: false },
  { id: 'veilig', groep: GROEP.dubbel, standaard: false }
];

/** Adres vanaf de hoofdmap ("/nl/kennisbank/signalen/#x") → {{link:kennisbank/signalen}}#x */
function linkNaarId(href) {
  const m = /^\/[a-z]{2}\/([^#]*)(#.*)?$/.exec(href);
  if (!m) return href;
  const p = paginas.find((x) => x.pad === m[1]) ||
    paginas.filter((x) => x.collectie && m[1].startsWith(x.pad)).sort((a, b) => b.pad.length - a.pad.length)[0];
  if (!p) throw new Error(`Plugin: geen pagina voor de link ${href}`);
  const slug = m[1].slice(p.pad.length).replace(/\/$/, '');
  return `{{link:${p.id}${slug ? '/' + slug : ''}}}${m[2] || ''}`;
}

function voorPlugin(html) {
  return schoonVoorPlugin(html).replace(/\shref="(\/[^"]*)"/g, (m, href) => ` href="${linkNaarId(href)}"`);
}
function schoonVoorPlugin(html) {
  return html
    .replace(/<h1[^>]*>[\s\S]*?<\/h1>/, '')                  // de titel zet het thema er zelf boven
    .replace(/<!-- VRAGENWIJZER:[\s\S]*?-->/, '<p>[vragenwijzer]</p>')
    .replace(/<p>[^<]*<\/p>\s*<!-- HULPWIJZER:[\s\S]*?-->/, '')  // de zin over de vier vragen die hier niet staan
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<h2[^>]*>[^<]*<\/h2>\s*(?=<h2)/g, '')          // de kop boven die vragen
    .replace(/class="kader"/g, 'class="vwh-kader"')
    .replace(/<table>/g, '<figure class="wp-block-table"><table>').replace(/<\/table>/g, '</table></figure>')
    .replace(/\n\s*\n+/g, '\n').trim() + '\n';
}

const pluginBestanden = [];
const voegToe = (naam, tekst) => pluginBestanden.push({ naam: `${PLUGIN}/${naam}`, data: Buffer.from(tekst, 'utf8') });
const pluginLijst = [];
for (const item of IN_PLUGIN) {
  const p = paginas.find((x) => x.id === item.id);
  const slugs = p.collectie
    ? alleIndexBestanden(path.join(dist, 'nl', p.pad)).filter((r) => r !== 'index.html').map((r) => r.replace(/\/index\.html$/, ''))
    : [];
  const volgorde = p.collectie ? require('./lib/frontmatter').leesFrontmatter : null;
  const nr = (s) => Number(volgorde(lees(path.join(root, 'src', 'content', 'nl', p.collectie, `${s}.md`))).meta.volgorde) || 999;
  slugs.sort((a, b) => nr(a) - nr(b) || a.localeCompare(b));
  for (const slug of ['', ...slugs]) {
    const id = item.id + (slug ? '/' + slug : '');
    const pad = `${p.pad}${slug ? slug + '/' : ''}`;
    const html = lees(path.join(dist, 'nl', pad, 'index.html'));
    const main = /<main[^>]*>([\s\S]*)<\/main>/.exec(html)[1];
    const titel = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(main)[1].replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
    pluginLijst.push({
      id,
      titel: (!slug && item.titel) || titel,
      slug: slug || item.slug || pad.replace(/\/$/, '').split('/').pop(),
      ouder: slug ? item.id : item.ouder || '',
      groep: item.groep,
      standaard: item.standaard !== false,
      menu: !slug && !!item.menu,
      volgorde: pluginLijst.length + 1,
      beschrijving: metaUit(html, 'description').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
    });
    voegToe(`inhoud/${id.replace(/\//g, '--')}.html`, voorPlugin(schoon(main, `nl/${pad}`)));
  }
}
voegToe('inhoud/paginas.json', JSON.stringify(pluginLijst, null, 1) + '\n');
for (const taal of blokken) {
  const app = lees(path.join(uit, 'vragenwijzer', `blok-${taal}.html`))
    .replace(/<!--[\s\S]*?-->\s*/, '').replace(/<link [^>]*>\s*/, '').replace(/<script [^>]*><\/script>\s*$/, '')
    .replace(/\shref="(\/[^"]*)"/g, (m, href) => ` href="${linkNaarId(href)}"`)
    .replace(/&quot;(\/[a-z]{2}\/[^&]*)&quot;/g, (m, href) => `&quot;${linkNaarId(href)}&quot;`);
  voegToe(`inhoud/vragenwijzer-${taal}.html`, app);
}
for (const f of ['vragenwijzer.js', 'vragenwijzer.css']) voegToe(f, lees(path.join(uit, 'vragenwijzer', f)));
for (const f of fs.readdirSync(path.join(root, 'src', 'wordpress'))) {
  voegToe(f, lees(path.join(root, 'src', 'wordpress', f)).replace(/\{\{VERSIE\}\}/g, config.versie));
}
schrijf(`wordpress/${PLUGIN}.zip`, maakZip(pluginBestanden, config.datum));

// ---------- 4. Instructie ----------
schrijf('LEESMIJ.md', `# Overdracht: inhoud en vragenwijzer voor WordPress

Versie ${config.versie} van ${datum}. Deze map is gemaakt met \`npm run overdracht\` (na \`npm run build\`) en is bedoeld voor wie de inhoud in de WordPress-site van het LKHA plaatst.

## Makkelijkste manier: de plugin

Upload \`wordpress/${PLUGIN}.zip\` in WordPress (Plugins → Plugin toevoegen → Plugin uploaden) en volg de drie stappen in het scherm **Vragenwijzer**: pagina's maken, nakijken en online zetten, in het submenu zetten. De handleiding met schermafbeeldingen is \`docs/OVERNEMEN.md\` in de repository (ook als Word-bestand: "Overnemen op de website").

De rest van dit bestand heb je alleen nodig als je de pagina's of de vragenwijzer **zonder plugin** wilt plaatsen, of de vormgeving wilt aanpassen.

## Stand van de toets

De site is op kleine schaal getest: door vier professionals (sociaal domein, onderwijs of jeugdhulp) en één tester met een technische achtergrond. Het doel was vijf professionals; dat is niet gehaald. Een juridisch expert heeft de inhoud nog niet beoordeeld. Wat er nog moet gebeuren, staat in \`docs/OVERNEMEN.md\` ("Wat is getest, en wat nog niet?").

## Wat staat waar

| Map of bestand | Inhoud |
|---|---|
| \`wordpress/${PLUGIN}.zip\` | De WordPress-plugin met de Nederlandse pagina's en de vragenwijzer (${blokken.join(', ')}). |
| \`paginas/<taal>/<naam>.html\` | Per pagina de inhoud als schone HTML: koppen, alinea's, lijsten, tabellen, uitklapblokken (\`<details>\`) en links. Zonder kop, menu, voettekst, iconen en stijlen van de studentensite. |
| \`paginas/overzicht.md\` | Welke pagina in welk bestand staat, met het adres op de studentensite. |
| \`vragenwijzer/vragenwijzer.js\` | De vragenwijzer: vragen, beslisregels, teksten in ${blokken.length === 1 ? 'het Nederlands' : 'alle talen van de vragenwijzer (' + blokken.join(', ') + ')'} en de code, in één bestand. Gewoon JavaScript, zonder externe verzoeken, cookies of opslag. |
| \`vragenwijzer/vragenwijzer.css\` | De stijlen van de vragenwijzer. Alle regels staan binnen de class \`.vw\`; er zijn geen globale stijlen. Letters en basisopmaak komen van de eigen site. |
| \`vragenwijzer/blok-<taal>.html\` | De inhoud voor een blok "Aangepaste HTML", per taal. |
| \`vragenwijzer/voorbeeld.html\` | Open dit bestand in een browser om de widget los te zien, zonder de stijl van de studentensite. |

## Zonder plugin: pagina's plaatsen

1. Maak in WordPress per pagina een pagina aan (de titel staat in de kop van het bestand) en plak de HTML in de code-editor van de blokeditor, of in een blok "Aangepaste HTML". WordPress zet koppen, alinea's en lijsten dan om in blokken.
2. **Links.** Interne links staan als adres vanaf de hoofdmap van de studentensite, bijvoorbeeld \`/nl/kennisbank/signalen/\`. Vervang ze door het adres van die pagina in WordPress (zie \`paginas/overzicht.md\`). Bronverwijzingen linken naar de bronnenpagina met een anker, bijvoorbeeld \`/nl/bronnen/#bron-hr-2009\`; laat de \`id\`'s op de bronnenpagina staan.
3. **Kaders.** \`<div class="kader">\` is een opvallend blok (bijvoorbeeld "Ben je nu in gevaar? Bel 112."). Maak er een blok "Groep" met een achtergrondkleur van.
4. **Tekst voor schermlezers.** \`<span class="screen-reader-text">\` is tekst die alleen een schermlezer voorleest. De meeste WordPress-thema's verbergen die class al.
5. **Wat niet in de bestanden staat:** de knop "Website sluiten", de voorleesknop, het zoekveld van de kennisbank, de vragen van de hulpwijzer (die zetten de hulp in de beste volgorde) en de iconen. Die werken met de code van de studentensite. De lijst met hulp staat er wel in. Gebruik voor "Website sluiten" bij voorkeur de knop die de LKHA-site al heeft.
6. **Talen.** Elke taal heeft een eigen map. Bij Arabisch en Dari/Farsi staat de inhoud in \`<div lang="…" dir="rtl">\`. Turks en Dari/Farsi hebben alleen de kernpagina's; van de kennisbank alleen de korte uitleg (laag 1 en 2). Vertalingen met de melding "automatisch vertaald" moeten eerst door een moedertaalspreker worden nagekeken.
7. **Contactgegevens** zijn gecontroleerd op de eigen site van elke organisatie, op de datum die bij de organisatie staat. Controleer ze opnieuw voor publicatie.

## Zonder plugin: de vragenwijzer plaatsen

1. Zet \`vragenwijzer.js\` en \`vragenwijzer.css\` op de server, bijvoorbeeld in \`/wp-content/uploads/vragenwijzer/\`. Of laad ze met \`wp_enqueue_script\` en \`wp_enqueue_style\` op de pagina's met de vragenwijzer.
2. Maak op de pagina "Vragenwijzer" een blok "Aangepaste HTML" en plak de inhoud van \`blok-<taal>.html\` erin.
3. Pas in dat blok de adressen aan: het adres van de CSS en de JS (als die ergens anders staan) en de adressen in \`data-vw-links\` (de pagina's "Zo werkt de vragenwijzer", "Gesprek voeren", "Route en vervolgstappen", "Hulp en contact", "Kennisbank" en "Bronnen").
4. Eén vragenwijzer per pagina: de widget zoekt het element met \`id="vw-app"\`.
5. Zonder JavaScript toont het blok een korte uitleg met een link naar "Zo werkt de vragenwijzer"; daar staan alle vragen en regels als tekst.

### Gedrag en vormgeving van de widget

**Kleuren en afstanden** staan als CSS-variabelen bovenaan \`vragenwijzer.css\`, binnen \`.vw\` (bijvoorbeeld \`--kleur-goud\`, \`--kleur-focus\`, \`--ruimte-2\`). Pas kleuren daar aan, niet in de losse regels. Controleer na een wijziging het contrast: tekst minstens 4,5:1, randen en focus minstens 3:1 (zie \`docs/toegankelijkheid.md\` in de repository).

**Schermen.** Start → één vraag per scherm → advies. Daartussen kan het noodblok staan (bij acuut gevaar) en het korte pad voor minderjarigen. Bovenaan staan de stappen (Vooraf, A. Huwelijk, B1–B5, Advies); stappen die niet meer nodig zijn, zijn doorgestreept.

**Antwoordknoppen** (\`.vw-antwoord\`):

| Stand | Hoe het eruitziet | Code |
|---|---|---|
| Standaard | witte knop, grijze rand | |
| Aanwijzen met de muis | blauwe rand, lichtblauw vlak | \`:hover\` |
| Focus met het toetsenbord | rand van 3 px in navy, 2 px buiten de knop | \`:focus-visible\` |
| Gekozen (bij terugkijken) | gouden rand, crème vlak, vinkje | \`aria-pressed="true"\` |

**Smal scherm** (onder 40em, ongeveer 640 px): de antwoordknoppen staan onder elkaar, over de hele breedte. De tabel "Waarom deze uitkomst?" staat dan als blokken onder elkaar, met de kolomnaam boven elke waarde.

**Laat deze dingen intact bij het inpassen** (ze zijn nodig voor de toegankelijkheid):
- na een antwoord gaat de focus naar de kop van de volgende vraag (\`#vw-vraagtitel\`, met \`tabindex="-1"\`);
- de live-regio (\`[data-vw-live]\`) meldt welke onderdelen wegvallen;
- de antwoordknoppen staan in een \`role="group"\` met de vraag als label;
- de stijlen voor hoog contrast (\`forced-colors\`) en voor afdrukken (\`@media print\`) onderaan het CSS-bestand.

**Testen na het plaatsen.** Vul de vragenwijzer één keer in met alleen het toetsenbord (Tab, Enter), één keer op een telefoon of bij 320 px breed, en controleer de pagina met een toegankelijkheidscontrole (bijvoorbeeld axe DevTools). Vergelijk de uitkomst van oefencasus 2 en 3 met de uitwerking op de site.

**Privacy.** De vragenwijzer slaat niets op en verstuurt niets. De antwoorden staan alleen in het geheugen van de pagina. Laat geen statistieken of formulieren meelezen op deze pagina.

**Inhoud wijzigen.** Wijzig de vragen, regels en teksten in de repository (\`src/data/vragenwijzer.js\`, \`src/vertalingen/\`), bouw opnieuw en maak deze map opnieuw met \`npm run overdracht\`. De beslisregels zijn een concept en moeten eerst worden getoetst door een juridisch expert.

**Afzender.** Zolang de site als studentenprototype draait (\`brand: "student"\` in de config), staat er "Prototype van studenten…" in de voettekst. Plaats de inhoud alleen onder de naam van het LKHA na schriftelijk akkoord van het LKHA.
`);

console.log(`Overdracht klaar: ${overzicht.length} pagina's in ${talen.length} ${talen.length === 1 ? 'taal' : 'talen'}, vragenwijzer in ${blokken.join(', ')}, WordPress-plugin met ${pluginLijst.length} pagina's. Map: overdracht/`);
