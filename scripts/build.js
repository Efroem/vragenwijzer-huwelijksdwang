'use strict';
/*
 * Bouwt de site: src/ → dist/. Gebruikt alleen ingebouwde Node-modules.
 *   node scripts/build.js
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');

const md = require('./lib/markdown');
const { leesFrontmatter } = require('./lib/frontmatter');
const config = require('../config/site.config');
const paginas = require('../src/paginas');
const uiAlle = require('../src/i18n/ui');
const data = {
  organisaties: require('../src/data/organisaties'),
  hulpwijzer: require('../src/data/hulpwijzer'),
  vragenwijzer: require('../src/data/vragenwijzer'),
  bronnen: require('../src/data/bronnen')
};
const { componenten } = require('../src/templates/componenten');
const layout = require('../src/templates/layout');
const { relatief, kiesTaal, escapeHtml } = require('../src/templates/helpers');
const { bronnenAlsHtml } = require('./lib/bronnen');
const vertalingen = require('./lib/vertalingen');


const fouten = [];
const waarschuwingen = [];
const gebruikteBronnen = new Set();

function lees(p) {
  return fs.readFileSync(p, 'utf8');
}
function schrijf(rel, inhoud) {
  const p = path.join(dist, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, inhoud);
}
function kopieerMap(van, naar) {
  if (!fs.existsSync(van)) return;
  fs.mkdirSync(naar, { recursive: true });
  for (const e of fs.readdirSync(van, { withFileTypes: true })) {
    const a = path.join(van, e.name);
    const b = path.join(naar, e.name);
    if (e.isDirectory()) kopieerMap(a, b);
    else fs.copyFileSync(a, b);
  }
}

// ---------- 1. Inventaris: welke pagina's bestaan in welke taal ----------
const actieveTalen = Object.keys(config.talen).filter((t) => config.talen[t].actief);
// Talen met alle pagina's: daarnaar verwijst een pagina die in een andere taal niet vertaald is.
const volledigeTalen = actieveTalen.filter((t) => config.talen[t].volledig);
const registry = paginas.filter((p) => !p.alleenTestMode || config.testMode);

// Vertalingen van de data (src/vertalingen/<taal>.json). Een verouderde vertaling wordt niet gebruikt:
// dan staat er Nederlands. Talen met alleen kernpagina's hebben de vragenwijzer niet nodig.
for (const taal of actieveTalen.filter((t) => t !== 'nl')) {
  const sets = { organisaties: data.organisaties, hulpwijzer: data.hulpwijzer };
  if (config.talen[taal].volledig) sets.vragenwijzer = data.vragenwijzer;
  const r = vertalingen.pasDataToe(src, sets, taal);
  if (r.ontbreekt.length) waarschuwingen.push(`${taal}: ${r.ontbreekt.length} teksten in de data zonder vertaling; daar staat Nederlands (zie: node scripts/vertalingen.js controle ${taal})`);
  for (const x of r.verouderd) waarschuwingen.push(`${taal}: vertaling verouderd, het Nederlands is veranderd: ${x}`);
  for (const x of r.onbekend) waarschuwingen.push(`${taal}: vertaling voor een tekst die niet (meer) bestaat: ${x}`);
  for (const x of r.afwijkend) waarschuwingen.push(`${taal}: vertaling wijkt af: ${x}`);
}

/** inventaris[taal][id] = { bestand, meta, collectie: { slug: {bestand, meta} } } */
const inventaris = {};
for (const taal of actieveTalen) {
  inventaris[taal] = {};
  for (const p of registry) {
    const bestand = path.join(src, 'content', taal, p.id + '.md');
    let item = null;
    if (fs.existsSync(bestand)) {
      const { meta, body } = leesFrontmatter(lees(bestand));
      if (!config.talen[taal].volledig && !p.kern && !body.trim()) {
        // Taal met alleen kernpagina's: dit bestand geeft alleen de titel (voor het menu); de pagina toont een melding
        item = { bestand, meta, body: null, vertaald: false };
      } else {
        item = { bestand, meta, body, vertaald: true };
        controleerVertaling(taal, p.id + '.md');
      }
    } else if (!config.talen[taal].volledig && !p.kern) {
      // Taal met alleen kernpagina's: korte melding met links naar NL, EN en AR
      item = { bestand: null, meta: { titel: titelUitNl(p.id) }, body: null, vertaald: false };
    }
    if (item && p.collectie) {
      item.collectie = {};
      const map = path.join(src, 'content', taal, p.collectie);
      if (fs.existsSync(map)) {
        for (const f of fs.readdirSync(map).filter((f) => f.endsWith('.md')).sort()) {
          const { meta, body } = leesFrontmatter(lees(path.join(map, f)));
          item.collectie[f.replace(/\.md$/, '')] = { bestand: path.join(map, f), meta, body };
          controleerVertaling(taal, `${p.collectie}/${f}`);
        }
      }
    }
    if (item) inventaris[taal][p.id] = item;
  }
}

/** Waarschuwingen bij een vertaald inhoudsbestand: verouderd, of links, bronnen of getallen wijken af. */
function controleerVertaling(taal, rel) {
  if (taal === 'nl') return;
  if (!fs.existsSync(path.join(src, 'content', 'nl', rel))) {
    fouten.push(`${taal}/${rel}: er is geen Nederlands bestand met deze naam`);
    return;
  }
  for (const m of vertalingen.controleerBestand(path.join(src, 'content'), taal, rel)) waarschuwingen.push(`${taal}/${rel}: ${m}`);
}

function titelUitNl(id) {
  const f = path.join(src, 'content', 'nl', id + '.md');
  if (!fs.existsSync(f)) return id;
  return leesFrontmatter(lees(f)).meta.titel || id;
}

function padVan(id, taal, slug) {
  const p = registry.find((x) => x.id === id);
  if (!p) throw new Error('Onbekende pagina-id: ' + id);
  return `${taal}/${p.pad}${slug ? slug + '/' : ''}index.html`;
}

// ---------- 2. Context per pagina ----------
function maakCtx(taal, pagina, uitMap, slug, meta) {
  const ui = Object.assign({}, uiAlle.nl, uiAlle[taal] || {});
  const titels = {};
  for (const id of Object.keys(inventaris[taal])) {
    const m = inventaris[taal][id].meta;
    titels[id] = m.kort || m.titel;
  }
  const voorouders = [];
  let o = pagina.ouder;
  if (slug) o = pagina.id; // onderdeel van een collectie: de collectiepagina is de ouder
  const startOuder = slug ? pagina.id : pagina.ouder;
  o = startOuder;
  while (o) {
    voorouders.push(o);
    const op = registry.find((x) => x.id === o);
    o = op ? op.ouder : null;
  }
  const ctx = {
    config,
    taal,
    ui,
    data,
    pagina,
    meta,
    titels,
    voorouders,
    collectieSlug: slug || null,
    actieveTalen,
    lettertype: config.talen[taal].lettertype || 'latin',
    rel: (doel) => relatief(uitMap, doel),
    bestaat: (id, tl = taal, s) => {
      const item = inventaris[tl] && inventaris[tl][id];
      if (!item) return false;
      if (s) return !!(item.collectie && item.collectie[s]);
      return true;
    },
    paginaUrl: (id, tl = taal, s) => relatief(uitMap, padVan(id, tl, s)),
    /** Onderdelen van een collectie (kennisbank, oefencasussen), gesorteerd op "volgorde". */
    collectie: (id = pagina.id, tl = taal) => {
      const item = inventaris[tl] && inventaris[tl][id];
      if (!item || !item.collectie) return [];
      return Object.entries(item.collectie)
        .map(([s, sub]) => ({ slug: s, meta: sub.meta, body: sub.body, url: relatief(uitMap, padVan(id, tl, s)) }))
        .sort((a, b) => (Number(a.meta.volgorde) || 999) - (Number(b.meta.volgorde) || 999) || a.slug.localeCompare(b.slug));
    },
    /** Voor "Meer talen": het adres van de Nederlandse pagina, en de talen waarin deze pagina zelf al vertaald is. */
    bronPad: inventaris.nl[pagina.id] ? padVan(pagina.id, 'nl', slug) : null,
    eigenTalen: actieveTalen.filter((tl) => {
      const item = inventaris[tl][pagina.id];
      return item && item.vertaald !== false && item.body != null && (!slug || (item.collectie && item.collectie[slug]));
    }),
    taalWisselUrl: (tl) => {
      if (ctx.bestaat(pagina.id, tl, slug)) return relatief(uitMap, padVan(pagina.id, tl, slug));
      if (ctx.bestaat(pagina.id, tl)) return relatief(uitMap, padVan(pagina.id, tl));
      return relatief(uitMap, padVan('home', tl));
    },
    t: (x) => kiesTaal(x, taal),
    bronnenHtml: () => bronnenAlsHtml(data.bronnen, taal, ui),
    inline: (s) => md.inline(s, mdCtx)
  };
  const mdCtx = {
    ids: new Set(),
    headings: [],
    uiExtern: ui.extern,
    link: (url) => {
      const m = url.match(/^pagina:([\w-]+)(?:\/([\w-]+))?(#.*)?$/);
      if (m) {
        const [, id, s, anker] = m;
        if (!ctx.bestaat(id, taal, s)) {
          fouten.push(`${taal}/${pagina.id}${slug ? '/' + slug : ''}: link naar pagina die (nog) niet bestaat: ${url}`);
          return { href: '#', extern: false };
        }
        return { href: ctx.paginaUrl(id, taal, s) + (anker || ''), extern: false };
      }
      if (/^bron:/.test(url)) {
        const id = url.slice(5);
        gebruikteBronnen.add(id);
        if (!data.bronnen.find((b) => b.id === id)) fouten.push(`${taal}/${pagina.id}: onbekende bron ${id}`);
        return { href: (ctx.bestaat('bronnen') ? ctx.paginaUrl('bronnen') : '#') + '#bron-' + id, extern: false };
      }
      return { href: url, extern: /^https?:/.test(url) };
    },
    component: (naam, args) => {
      const c = componenten[naam];
      if (!c) {
        fouten.push(`${taal}/${pagina.id}: onbekend component [[${naam}]]`);
        return '';
      }
      return c(args, ctx);
    }
  };
  ctx.md = mdCtx;
  return ctx;
}

/**
 * Kennisbank volgens de 3/30/300-regel:
 *   laag 1: de kop (een vraag) en de kernzin (vet), in de paginakop;
 *   laag 2: 3 tot 5 korte punten ("laag2" in de kopgegevens);
 *   laag 3: de volledige tekst (de rest van het bestand), standaard ingeklapt.
 */
function kennisbankOnderwerp(ctx, item, slug) {
  const { ui, meta } = ctx;
  const plek = `${ctx.taal}/kennisbank/${slug}`;
  const punten = Array.isArray(meta.laag2) ? meta.laag2 : [];
  if (!meta.kernzin) fouten.push(`${plek}: kernzin ontbreekt`);
  if (punten.length < 3 || punten.length > 5) fouten.push(`${plek}: laag2 moet 3 tot 5 punten hebben (nu ${punten.length})`);
  if (meta.kernzin) meta.intro = `**${meta.kernzin}**`;
  const delen = [];
  delen.push(`<section class="kb-kort" aria-labelledby="kb-kort-kop">\n<h2 id="kb-kort-kop">${escapeHtml(ui.inHetKort)}</h2>\n<ul>${punten.map((z) => `<li>${ctx.inline(z)}</li>`).join('')}</ul>\n</section>`);
  if (item.body && item.body.trim()) {
    delen.push(`<details class="uitklap kb-lang">\n<summary>${escapeHtml(ui.leesVolledig)}</summary>\n<div class="uitklap__inhoud">\n${md.render(item.body, ctx.md)}\n</div>\n</details>`);
  } else if (!config.talen[ctx.taal].volledig) {
    // Alleen laag 1 en 2 vertaald: verwijs naar de volledige uitleg in een andere taal
    const links = volledigeTalen
      .filter((tl) => tl !== ctx.taal && ctx.bestaat('kennisbank', tl, slug))
      .map((tl) => `<li><a href="${ctx.paginaUrl('kennisbank', tl, slug)}" lang="${tl}" hreflang="${tl}">${escapeHtml(config.talen[tl].naam)}</a></li>`)
      .join('');
    delen.push(`<section class="kb-elders blok blok--let">\n<p>${escapeHtml(ui.kbVolledigElders)}</p>\n<ul>${links}</ul>\n</section>`);
  } else {
    fouten.push(`${plek}: de volledige uitleg (laag 3) ontbreekt`);
  }
  const alle = ctx.collectie('kennisbank');
  const i = alle.findIndex((o) => o.slug === slug);
  const vorige = alle[i - 1];
  const volgende = alle[i + 1];
  const nav = [];
  if (vorige) nav.push(`<li class="kb-nav__vorige"><a href="${vorige.url}"><span class="kb-nav__label">${escapeHtml(ui.vorigOnderwerp)}</span> ${escapeHtml(vorige.meta.titel)}</a></li>`);
  if (volgende) nav.push(`<li class="kb-nav__volgende"><a href="${volgende.url}"><span class="kb-nav__label">${escapeHtml(ui.volgendOnderwerp)}</span> ${escapeHtml(volgende.meta.titel)}</a></li>`);
  nav.push(`<li class="kb-nav__alle"><a href="${ctx.paginaUrl('kennisbank')}">${escapeHtml(ui.alleOnderwerpen)}</a></li>`);
  delen.push(`<nav class="kb-nav" aria-label="${escapeHtml(ui.kennisbank)}"><ul>${nav.join('')}</ul></nav>`);
  return delen.join('\n');
}

function renderPagina(taal, pagina, item, uitPad, slug) {
  const uitMap = uitPad.replace(/index\.html$/, '');
  const meta = Object.assign({}, item.meta);
  const ctx = maakCtx(taal, pagina, uitMap, slug, meta);
  let inhoud;
  if (item.body == null) {
    // Niet vertaald: korte melding met links naar de volledig vertaalde talen
    const ui = ctx.ui;
    const links = volledigeTalen
      .filter((tl) => ctx.bestaat(pagina.id, tl))
      .map((tl) => `<li><a href="${ctx.paginaUrl(pagina.id, tl)}" lang="${tl}" hreflang="${tl}">${config.talen[tl].naam}</a></li>`)
      .join('');
    inhoud = `<p>${ui.nietVertaald}</p><p>${ui.nietVertaaldKies}</p><ul>${links}</ul>`;
  } else if (slug && pagina.collectie === 'kennisbank') {
    inhoud = kennisbankOnderwerp(ctx, item, slug);
  } else {
    inhoud = md.render(item.body, ctx.md);
  }
  const html = layout.pagina(ctx, inhoud);
  schrijf(uitPad, html);
  return html;
}

// ---------- 3. Bouwen ----------
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

let aantal = 0;
for (const taal of actieveTalen) {
  for (const p of registry) {
    const item = inventaris[taal][p.id];
    if (!item) continue;
    renderPagina(taal, p, item, padVan(p.id, taal));
    aantal++;
    if (item.collectie) {
      for (const [slug, sub] of Object.entries(item.collectie)) {
        renderPagina(taal, p, sub, padVan(p.id, taal, slug), slug);
        aantal++;
      }
    }
  }
}

// Hoofdmap: de Nederlandse homepage
const home = registry.find((p) => p.id === 'home');
renderPagina('nl', home, inventaris.nl.home, 'index.html');

// 404-pagina (GitHub Pages)
{
  const ui = uiAlle.nl;
  const item = { meta: { titel: ui.paginaNietGevonden, intro: ui.paginaNietGevondenTekst }, body: '[[noodhulp]]' };
  const p = { id: '404', pad: '', ouder: 'home' };
  const uitMap = '';
  const ctx = maakCtx('nl', p, uitMap, null, item.meta);
  // Op GitHub Pages kan 404.html op elke diepte getoond worden: gebruik absolute paden vanaf de site-root.
  const basis = new URL(config.basisUrl).pathname;
  ctx.rel = (doel) => basis + doel;
  ctx.paginaUrl = (id, tl = 'nl', s) => basis + padVan(id, tl, s);
  ctx.taalWisselUrl = (tl) => basis + padVan('home', tl);
  const inhoud = md.render(item.body, ctx.md);
  schrijf('404.html', layout.pagina(ctx, inhoud));
}

// ---------- 4. Bestanden ----------
kopieerMap(path.join(src, 'assets', 'css'), path.join(dist, 'assets', 'css'));
kopieerMap(path.join(src, 'assets', 'js'), path.join(dist, 'assets', 'js'));
kopieerMap(path.join(src, 'assets', 'img'), path.join(dist, 'assets', 'img'));
// De data voor de browser, met de vertalingen erin (zie scripts/lib/vertalingen.js)
function dataBestand(bron, globaal, waarde) {
  return `/* Gemaakt door scripts/build.js uit src/data/${bron} en src/vertalingen/. Wijzig die bestanden, niet dit bestand. */\n(function (root) {\n  var data = ${JSON.stringify(waarde)};\n  if (typeof module === 'object' && module.exports) module.exports = data;\n  else root.${globaal} = data;\n})(typeof self !== 'undefined' ? self : this);\n`;
}
schrijf('assets/js/organisaties.js', dataBestand('organisaties.js', 'VW_ORGANISATIES', data.organisaties));
schrijf('assets/js/vragenwijzer-data.js', dataBestand('vragenwijzer.js', 'VW_DATA', data.vragenwijzer));

// Instellingen die de browser nodig heeft
const browserConfig = {
  quickExitUrl: config.quickExitUrl,
  testMode: config.testMode,
  feedbackUrl: config.feedbackUrl,
  versie: config.versie,
  basisUrl: config.basisUrl,
  meerTalen: config.meerTalen ? require('../src/data/meertalen') : []
};
schrijf('assets/js/config.js', `window.VW_CONFIG = ${JSON.stringify(browserConfig, null, 2)};\n`);

// Lettertypen als data-URI (werkt ook via file:// in Firefox)
const fontDir = path.join(src, 'assets', 'fonts');
const LATIN = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';
const LATIN_EXT = 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF';
const ARABIC = 'U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC';
function face(familie, bestand, gewicht, bereik) {
  const b64 = fs.readFileSync(path.join(fontDir, bestand)).toString('base64');
  return `@font-face{font-family:"${familie}";font-style:normal;font-weight:${gewicht};font-display:swap;src:url(data:font/woff2;base64,${b64}) format("woff2");unicode-range:${bereik};}`;
}
const latin = [
  face('Barlow', 'barlow-latin-400-normal.woff2', 400, LATIN),
  face('Barlow', 'barlow-latin-600-normal.woff2', 600, LATIN),
  face('Roboto Condensed', 'roboto-condensed-latin-400-normal.woff2', 400, LATIN)
];
const latinExt = [
  face('Barlow', 'barlow-latin-ext-400-normal.woff2', 400, LATIN_EXT),
  face('Barlow', 'barlow-latin-ext-600-normal.woff2', 600, LATIN_EXT),
  face('Roboto Condensed', 'roboto-condensed-latin-ext-400-normal.woff2', 400, LATIN_EXT)
];
const kopFonts = '/* Lettertypen: Barlow, Roboto Condensed, Noto Naskh Arabic en Vazirmatn, SIL Open Font License 1.1 (zie assets/fonts/). */\n';
schrijf('assets/css/fonts-latin.css', kopFonts + latin.join('\n') + '\n');
schrijf('assets/css/fonts-latin-ext.css', kopFonts + latin.concat(latinExt).join('\n') + '\n');
schrijf('assets/css/fonts-arabic.css', kopFonts + latin.concat([
  face('Noto Naskh Arabic', 'noto-naskh-arabic-arabic-400-normal.woff2', 400, ARABIC),
  face('Noto Naskh Arabic', 'noto-naskh-arabic-arabic-700-normal.woff2', 700, ARABIC)
]).join('\n') + '\n');
schrijf('assets/css/fonts-farsi.css', kopFonts + latin.concat([
  face('Vazirmatn', 'vazirmatn-arabic-400-normal.woff2', 400, ARABIC),
  face('Vazirmatn', 'vazirmatn-arabic-700-normal.woff2', 700, ARABIC)
]).join('\n') + '\n');
// Licenties meeleveren
fs.mkdirSync(path.join(dist, 'assets', 'fonts'), { recursive: true });
for (const f of fs.readdirSync(fontDir).filter((f) => f.startsWith('LICENSE'))) fs.copyFileSync(path.join(fontDir, f), path.join(dist, 'assets', 'fonts', f));

// robots.txt blokkeert niets (anders ziet een zoekmachine de noindex niet)
schrijf('robots.txt', 'User-agent: *\nAllow: /\n');
schrijf('.nojekyll', '');

// ---------- 5. Controle ----------
// Bronnen: verwijzingen in de vragenwijzer moeten bestaan; bronnen die nergens gebruikt worden, geven een waarschuwing.
for (const m of JSON.stringify(data.vragenwijzer).matchAll(/\(bron:([\w-]+)\)/g)) {
  gebruikteBronnen.add(m[1]);
  if (!data.bronnen.find((b) => b.id === m[1])) fouten.push(`vragenwijzer.js: onbekende bron ${m[1]}`);
}
for (const b of data.bronnen) if (!gebruikteBronnen.has(b.id)) waarschuwingen.push(`bron "${b.id}" wordt nergens gebruikt (haal hem weg of verwijs ernaar)`);

// Openstaande punten tellen
let punten = 0;
(function tel(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) tel(p);
    else if (e.name.endsWith('.html')) punten += (lees(p).match(/class="open-punt"/g) || []).length;
  }
})(dist);

if (waarschuwingen.length) console.warn('Waarschuwingen:\n- ' + waarschuwingen.join('\n- '));
if (fouten.length) {
  console.error('FOUTEN:\n- ' + fouten.join('\n- '));
  process.exitCode = 1;
}
console.log(`Klaar: ${aantal} pagina's in ${actieveTalen.join(', ')}; ${punten} markeringen [AANVULLEN]/[CONTROLEREN] in de site.`);
