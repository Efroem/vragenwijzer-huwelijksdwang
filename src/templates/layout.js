'use strict';
/*
 * Omhulsel van elke pagina: kop, menu, snel-weg-knop, voettekst.
 */
const icoon = require('./iconen');
const { escapeHtml, datumTekst } = require('./helpers');

const SUBMENU = require('../menu');

// Secties waarvan het submenu op de eigen pagina's altijd in beeld staat.
const VASTE_SUBNAV = ['professional'];

/** Pagina's in het submenu van een sectie: { titel, url, huidig } (alleen pagina's die in deze taal bestaan). */
function submenuItems(ctx, sectie) {
  return (SUBMENU[sectie] || [])
    .map((doel) => {
      const [id, slug] = doel.split('/');
      if (!ctx.bestaat(id, ctx.taal, slug)) return null;
      const hier = ctx.pagina.id === id && (ctx.collectieSlug || '') === (slug || '');
      const erboven = !slug && !hier && (ctx.pagina.id === id || ctx.voorouders.includes(id));
      const onderwerp = slug && ctx.collectie(id).find((o) => o.slug === slug);
      return {
        titel: onderwerp ? onderwerp.meta.kort || onderwerp.meta.titel : titelVan(ctx, id),
        url: ctx.paginaUrl(id, ctx.taal, slug),
        huidig: hier ? 'page' : erboven ? 'true' : null
      };
    })
    .filter(Boolean);
}

function submenuLijst(items) {
  return items
    .map((i) => `<li><a href="${i.url}"${i.huidig ? ` aria-current="${i.huidig}"` : ''}>${escapeHtml(i.titel)}</a></li>`)
    .join('');
}

function titelVan(ctx, id) {
  return ctx.titels[id] || id;
}

/**
 * "Meer talen": de pagina openen in Google Vertalen. De lijst en de link maakt site.js pas als de bezoeker de
 * taalkeuze opent; er gaat niets naar Google tot de bezoeker op de knop klikt. Zonder JavaScript blijft dit weg.
 */
function meerTalen(ctx) {
  const { ui, config } = ctx;
  if (!config.meerTalen || !ctx.bronPad) return '';
  return `<div class="meertalen" data-meertalen data-pad="${ctx.bronPad}" data-eigen="${ctx.eigenTalen.join(',')}" hidden>
<label for="meertalen-taal">${escapeHtml(ui.meerTalen)}</label>
<select id="meertalen-taal" class="notranslate" translate="no"><option value="">${escapeHtml(ui.taalkeuzeLabel)}</option></select>
<p class="meertalen__uitleg">${escapeHtml(ui.meerTalenUitleg)}</p>
<button class="knop knop--blauw" type="button">${escapeHtml(ui.meerTalenKnop)}</button>
</div>`;
}

function kop(ctx) {
  const { ui, config, pagina } = ctx;
  const tabs = ['zelf', 'zorgen', 'professional']
    .map((id) => {
      const actief = pagina.sectie === id;
      const items = submenuItems(ctx, id);
      const submenu = items.length
        ? `<button class="tabblok__meer" type="button" aria-expanded="false" aria-controls="submenu-${id}">${icoon.omlaag}<span class="sr-only">${escapeHtml(ui.submenuVan.replace('{naam}', ui[id]))}</span></button>
<ul class="submenu" id="submenu-${id}">${submenuLijst(items)}</ul>`
        : '';
      return `<li class="tabblok tabblok--${id}${actief ? ' is-huidig' : ''}"><a class="tab" href="${ctx.paginaUrl(id)}"${actief ? ' aria-current="true"' : ''}>${escapeHtml(ui[id])}</a>${submenu}</li>`;
    })
    .join('');
  const extra = ['hulp', 'kennisbank']
    .filter((id) => ctx.bestaat(id))
    .map((id) => `<li><a href="${ctx.paginaUrl(id)}"${pagina.id === id ? ' aria-current="page"' : ''}>${escapeHtml(ui[id])}</a></li>`)
    .join('');

  const talen = ctx.actieveTalen;
  let taalkeuze = '';
  if (talen.length > 1) {
    const items = talen
      .map((tl) => {
        const info = config.talen[tl];
        const href = ctx.taalWisselUrl(tl);
        const huidig = tl === ctx.taal ? ' aria-current="true"' : '';
        return `<li><a href="${href}" lang="${tl}" hreflang="${tl}" dir="${info.dir}"${huidig}>${escapeHtml(info.naam)}</a></li>`;
      })
      .join('');
    taalkeuze = `<div class="taalkeuze">
<details class="taalkeuze__menu">
<summary>${icoon.wereld}<span>${escapeHtml(config.talen[ctx.taal].naam)}</span><span class="sr-only">. ${escapeHtml(ui.taalkeuzeLabel)}</span></summary>
<div class="taalkeuze__paneel">
<ul>${items}</ul>
${meerTalen(ctx)}
</div>
</details>
</div>`;
  }

  const logoLabel = config.brand === 'student' ? `<span class="logo__label">${escapeHtml(ui.prototype)}</span>` : '';
  const logoBeeld = config.brand === 'lkha' && config.lkha && config.lkha.logo ? `<img class="logo__beeld" src="${ctx.rel('assets/' + config.lkha.logo)}" alt="">` : '';
  const naam = config.brand === 'lkha' && config.lkha && config.lkha.naam ? config.lkha.naam : config.siteName;

  let subnav = '';
  if (VASTE_SUBNAV.includes(pagina.sectie)) {
    subnav = `<nav class="subnav subnav--${pagina.sectie}" aria-label="${escapeHtml(ui.subnavigatie)}"><div class="container"><ul>${submenuLijst(submenuItems(ctx, pagina.sectie))}</ul></div></nav>`;
  }

  return `<header class="kop">
<div class="kop__rij">
<div class="kop__balk container">
<a class="logo" href="${ctx.paginaUrl('home')}">${logoBeeld}<span class="logo__naam">${escapeHtml(naam)}</span>${logoLabel}</a>
<button class="menuknop" type="button" aria-expanded="false" aria-controls="hoofdmenu">${icoon.menu}<span>${escapeHtml(ui.menu)}</span></button>
<nav class="hoofdmenu" id="hoofdmenu" aria-label="${escapeHtml(ui.hoofdmenu)}">
<ul class="hoofdmenu__tabs">${tabs}</ul>
<ul class="hoofdmenu__extra">${extra}</ul>
</nav>
${taalkeuze}
</div>
</div>
${subnav}
</header>`;
}

function kruimelpad(ctx) {
  if (ctx.pagina.id === 'home') return '';
  const ketting = [...ctx.voorouders].reverse();
  const items = ketting
    .map((id) => `<li><a href="${ctx.paginaUrl(id)}">${escapeHtml(id === 'home' ? ctx.ui.home : titelVan(ctx, id))}</a></li>`)
    .join('');
  return `<nav class="kruimelpad" aria-label="${escapeHtml(ctx.ui.kruimelpad)}"><ol>${items}<li><span aria-current="page">${escapeHtml(ctx.meta.kort || ctx.meta.titel)}</span></li></ol></nav>`;
}

function voet(ctx) {
  const { ui, config } = ctx;
  const link = (id) => (ctx.bestaat(id) ? `<li><a href="${ctx.paginaUrl(id)}">${escapeHtml(titelVan(ctx, id))}</a></li>` : '');
  const studenten = config.brand === 'student' ? `<p class="voet__studenten">${escapeHtml(ui.studentenregel)}</p>` : '';
  return `<footer class="voet">
<div class="container voet__kolommen">
<section aria-labelledby="voet-hulp">
<h2 id="voet-hulp">${escapeHtml(ui.voetDirectHulp)}</h2>
<ul class="voet__nummers">
<li>${escapeHtml(ui.noodGevaarKop)}: <a href="tel:112">112</a></li>
<li><span translate="no">Veilig Thuis</span>: <a href="tel:08002000">0800-2000</a></li>
<li><span translate="no">LKHA</span>: <a href="tel:0703454319">070-3454319</a></li>
<li><span translate="no">Nederland Wereldwijd</span>: <a href="tel:+31247247247">+31 247 247 247</a></li>
</ul>
</section>
<section aria-labelledby="voet-info">
<h2 id="voet-info">${escapeHtml(ui.voetInformatie)}</h2>
<ul>${link('hulp')}${link('kennisbank')}${link('veilig')}${link('bronnen')}</ul>
</section>
<section aria-labelledby="voet-over">
<h2 id="voet-over">${escapeHtml(ui.voetOver)}</h2>
<ul>${link('over')}${link('zo-werkt-het')}${config.testMode ? link('testen') : ''}</ul>
</section>
</div>
<div class="container voet__onder">
${studenten}
<p>${escapeHtml(ui.geenOordeel)} ${escapeHtml(ui.versie)} ${escapeHtml(config.versie)}, ${escapeHtml(ui.bijgewerkt)} ${escapeHtml(datumTekst(config.datum, ui))}.</p>
</div>
</footer>`;
}

function snelweg(ctx) {
  const { ui, config } = ctx;
  return `<div class="snelweg">
<a class="snelweg__knop" href="${escapeHtml(config.quickExitUrl)}" rel="noopener noreferrer" data-snelweg title="${escapeHtml(ui.snelwegTitel)}">${icoon.sluiten}<span>${escapeHtml(ui.snelweg)}</span></a>
<a class="snelweg__wis" href="${ctx.paginaUrl('veilig')}">${escapeHtml(ui.wisGeschiedenis)}</a>
</div>`;
}

function labels(ctx) {
  const { ui, config, taal } = ctx;
  const out = [];
  if (config.testMode && config.testbalk) {
    const testLink = ctx.bestaat('testen', 'nl') ? ` <a href="${ctx.paginaUrl('testen', 'nl')}">${escapeHtml(ui.testbannerLink)}</a>` : '';
    out.push(`<div class="testbalk"><div class="container"><p>${escapeHtml(ui.testbanner)}${testLink}</p></div></div>`);
  }
  if (config.talen[taal].status === 'automatisch') {
    out.push(`<div class="vertaallabel"><div class="container"><p>${escapeHtml(ui.vertaallabel)}</p></div></div>`);
  }
  return out.join('\n');
}

// Pagina's waar iemand die geen Nederlands leest vaak binnenkomt: daar staan de talen ook in de pagina zelf.
const TAALRIJ_OP = ['home', 'zelf', 'zorgen', 'hulp', 'veilig'];

/** De andere talen van de site als links, elk in de eigen taal. "Meer talen" opent de taalkeuze in de kop (site.js). */
function taalrij(ctx) {
  const { ui, config } = ctx;
  const talen = ctx.actieveTalen.filter((tl) => tl !== ctx.taal);
  if (!talen.length || !TAALRIJ_OP.includes(ctx.pagina.id)) return '';
  const items = talen.map((tl) => {
    const info = config.talen[tl];
    return `<li><a href="${ctx.taalWisselUrl(tl)}" lang="${tl}" hreflang="${tl}" dir="${info.dir}" translate="no">${escapeHtml(info.naam)}</a></li>`;
  });
  if (config.meerTalen && ctx.bronPad) items.push(`<li data-taalrij-meer hidden><button type="button">${escapeHtml(ui.meerTalenKort)}</button></li>`);
  return `<nav class="taalrij" aria-labelledby="taalrij-kop">
<p class="taalrij__kop" id="taalrij-kop">${icoon.wereld}<span>${escapeHtml(ui.andereTaal)}</span></p>
<ul>${items.join('')}</ul>
</nav>`;
}

function voorleesknop(ctx) {
  return `<button class="voorlees" type="button" data-voorlees hidden data-tekst-start="${escapeHtml(ctx.ui.voorlezen)}" data-tekst-stop="${escapeHtml(ctx.ui.voorlezenStop)}">${icoon.luidspreker}<span>${escapeHtml(ctx.ui.voorlezen)}</span></button>`;
}

function hero(ctx) {
  const { ui, meta } = ctx;
  const knop = (id) => `<li><a class="doelgroepknop doelgroepknop--${id}" href="${ctx.paginaUrl(id)}"><span>${escapeHtml(ui[id])}</span>${icoon.pijl}</a></li>`;
  return `<section class="hero">
<div class="container hero__binnen">
<div class="hero__tekst">
<h1>${escapeHtml(meta.titel)}</h1>
<p class="hero__kernzin">${escapeHtml(meta.kernzin || '')}</p>
${taalrij(ctx)}
<ul class="doelgroepknoppen">${knop('zelf')}${knop('zorgen')}${knop('professional')}</ul>
${voorleesknop(ctx)}
</div>
<div class="hero__beeld"><img src="${ctx.rel('assets/img/hero.svg')}" alt="" width="480" height="400"></div>
</div>
</section>`;
}

function paginakop(ctx) {
  const { meta, pagina } = ctx;
  return `<div class="paginakop${pagina.sectie ? ' paginakop--' + pagina.sectie : ''}">
<div class="container">
${kruimelpad(ctx)}
<h1>${escapeHtml(meta.titel)}</h1>
${meta.intro ? `<p class="paginakop__intro">${ctx.inline(meta.intro)}</p>` : ''}
${taalrij(ctx)}
${voorleesknop(ctx)}
</div>
</div>`;
}

function pagina(ctx, inhoudHtml) {
  const { config, taal, meta, ui } = ctx;
  const info = config.talen[taal];
  const css = [ctx.rel(`assets/css/fonts-${ctx.lettertype}.css`), ctx.rel('assets/css/site.css')];
  if (ctx.pagina.scripts && ctx.pagina.scripts.includes('vragenwijzer')) css.push(ctx.rel('assets/css/vragenwijzer.css'));
  const scripts = [ctx.rel('assets/js/config.js'), ctx.rel('assets/js/site.js')];
  if (ctx.pagina.scripts && ctx.pagina.scripts.includes('vragenwijzer')) {
    scripts.push(ctx.rel('assets/js/organisaties.js'), ctx.rel('assets/js/vragenwijzer-data.js'), ctx.rel('assets/js/beslisregels.js'), ctx.rel('assets/js/vragenwijzer.js'));
  }
  const titel = ctx.pagina.id === 'home' ? `${meta.titel} | ${config.siteName}` : `${meta.titel} | ${config.siteName}`;
  const alternates = ctx.actieveTalen
    .filter((tl) => ctx.bestaat(ctx.pagina.id, tl, ctx.collectieSlug))
    .map((tl) => `<link rel="alternate" hreflang="${tl}" href="${ctx.taalWisselUrl(tl)}">`)
    .join('\n');

  const body = meta.layout === 'home' ? `${hero(ctx)}\n<div class="container inhoud__tekst">\n${inhoudHtml}\n</div>` : `${paginakop(ctx)}\n<div class="container inhoud__tekst${meta.breed ? ' inhoud__tekst--breed' : ''}">\n${inhoudHtml}\n</div>`;

  return `<!DOCTYPE html>
<html lang="${taal}" dir="${info.dir}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(titel)}</title>
<meta name="description" content="${escapeHtml(meta.beschrijving || ui.geenOordeel)}">
${config.noindex ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<meta name="referrer" content="no-referrer">
<meta name="color-scheme" content="light">
${css.map((h) => `<link rel="stylesheet" href="${h}">`).join('\n')}
<link rel="icon" href="${ctx.rel('assets/img/favicon.svg')}" type="image/svg+xml">
${alternates}
<script>document.documentElement.className=document.documentElement.className.replace('no-js','js');</script>
</head>
<body class="${['pagina-' + ctx.pagina.id, ctx.pagina.sectie ? 'sectie-' + ctx.pagina.sectie : '', meta.layout === 'home' ? 'layout-home' : ''].filter(Boolean).join(' ')}">
<a class="skiplink" href="#inhoud">${escapeHtml(ui.skiplink)}</a>
${snelweg(ctx)}
${labels(ctx)}
${kop(ctx)}
<main id="inhoud" class="inhoud" tabindex="-1">
${body}
</main>
${voet(ctx)}
${scripts.map((s) => `<script src="${s}"></script>`).join('\n')}
</body>
</html>
`;
}

module.exports = { pagina };
