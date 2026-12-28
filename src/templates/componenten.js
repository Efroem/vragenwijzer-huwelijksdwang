'use strict';
/*
 * Componenten die in de Markdown-teksten staan als [[naam: argumenten]].
 * Elke functie krijgt (args, ctx) en geeft HTML terug.
 */
const icoon = require('./iconen');
const { kiesTaal, datumTekst, escapeHtml } = require('./helpers');

const contactIcoon = { telefoon: icoon.telefoon, buitenland: icoon.telefoon, chat: icoon.chat, whatsapp: icoon.chat, email: icoon.mail, formulier: icoon.formulier, app: icoon.app };

function extLink(href, tekst, ctx, extraClass = '') {
  const isExtern = /^https?:/.test(href);
  if (!isExtern) return `<a href="${escapeHtml(href)}"${extraClass ? ` class="${extraClass}"` : ''}>${tekst}</a>`;
  return `<a class="extern${extraClass ? ' ' + extraClass : ''}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${tekst}<span class="sr-only"> ${escapeHtml(ctx.ui.extern)}</span></a>`;
}

/**
 * Zoektekst voor het zoekveld van de kennisbank: alle woorden van een onderwerp (laag 1, 2 en 3),
 * zonder opmaak, bronverwijzingen en accenten, elk woord één keer. Werkt offline: de tekst staat in de pagina.
 */
function zoektekst(o) {
  const delen = [o.meta.titel, o.meta.kort, o.meta.kernzin, ...(o.meta.laag2 || []), o.body || ''].join(' ');
  const plat = delen
    .replace(/\(\[[^\]]*\]\(bron:[^)]*\)(?:;\s*\[[^\]]*\]\(bron:[^)]*\))*\)/g, ' ') // (Auteur, jaar)
    .replace(/\[\[[^\]]*\]\]/g, ' ') // [[component]]
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // [tekst](link) → tekst
    .replace(/\[(AANVULLEN|CONTROLEREN)[^\]]*\]/g, ' ')
    .replace(/\{#[\w-]+\}/g, ' ')
    .toLowerCase();
  const woorden = zoekPlat(plat).match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu) || [];
  return Array.from(new Set(woorden)).join(' ');
}

/**
 * Maakt tekst vergelijkbaar voor het zoeken. Moet precies gelijk zijn aan "plat" in src/assets/js/site.js:
 * accenten en Arabische klinkertekens en hamza weg, halve spatie (ZWNJ) en tatweel weg,
 * Arabische en Perzische varianten van ya, kaf en ta marbuta gelijk, Turkse ı als i.
 */
function zoekPlat(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u06d6-\u06ed\u200c\u200d\u0640]/g, '')
    .replace(/[\u064a\u0649]/g, '\u06cc')
    .replace(/\u0643/g, '\u06a9')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0131/g, 'i');
}

function orgPerId(ctx, id) {
  const org = ctx.data.organisaties.find((o) => o.id === id);
  if (!org) throw new Error(`Onbekende organisatie: ${id}`);
  return org;
}

function contactRegel(c, ctx) {
  const t = (x) => kiesTaal(x, ctx.taal);
  const type = ctx.ui.contactTypes[c.type] || c.type;
  const waarde = c.href ? extLink(c.href, escapeHtml(c.waarde), ctx) : escapeHtml(c.waarde);
  const toel = c.toelichting ? ` <span class="contact__toelichting">${escapeHtml(t(c.toelichting))}</span>` : '';
  return `<li class="contact contact--${c.type}">${contactIcoon[c.type] || ''}<span class="contact__type">${escapeHtml(type)}:</span> <span class="contact__waarde"${/^(telefoon|buitenland|whatsapp|email)$/.test(c.type) ? ' translate="no"' : ''}>${waarde}</span>${toel}</li>`;
}

/** Volledige kaart van een organisatie. */
function orgKaart(org, ctx, opties = {}) {
  const t = (x) => kiesTaal(x, ctx.taal);
  const kop = opties.kop || 'h3';
  const datum = ctx.config.controleDatums[org.id];
  const delen = [];
  delen.push(`<${kop} class="org__naam" translate="no">${escapeHtml(org.naam)}</${kop}>`);
  if (org.wat) delen.push(`<p class="org__wat">${escapeHtml(t(org.wat))}</p>`);
  if (org.voorWie && !opties.kort) delen.push(`<p class="org__voorwie">${escapeHtml(t(org.voorWie))}</p>`);
  if (org.voorProfessionals && opties.professional) delen.push(`<p class="org__prof"><strong>${escapeHtml(ctx.ui.voorProfessionals || 'Voor professionals')}:</strong> ${escapeHtml(t(org.voorProfessionals))}</p>`);
  if (org.contact && org.contact.length) delen.push(`<ul class="org__contact">${org.contact.map((c) => contactRegel(c, ctx)).join('')}</ul>`);
  if (org.anoniem && !opties.kort) delen.push(`<p class="org__anoniem"><strong>${escapeHtml(ctx.ui.anoniem || 'Anoniem')}:</strong> ${escapeHtml(t(org.anoniem))}</p>`);
  if (org.alsJeBelt && opties.alsJeBelt) delen.push(`<p class="org__belt"><strong>${escapeHtml(ctx.ui.alsJeBelt || 'Als je contact opneemt')}:</strong> ${escapeHtml(t(org.alsJeBelt))}</p>`);
  if (org.letOp) delen.push(`<p class="org__letop">${icoon.let}<span>${escapeHtml(t(org.letOp))}</span></p>`);
  const voet = [];
  if (org.url) voet.push(extLink(org.url, escapeHtml(ctx.ui.naarWebsite ? ctx.ui.naarWebsite.replace('{naam}', org.kortNaam || org.naam) : 'Website'), ctx));
  if (datum) voet.push(`<span class="org__datum">${escapeHtml(ctx.ui.gecontroleerd)} ${escapeHtml(datumTekst(datum, ctx.ui))}</span>`);
  delen.push(`<p class="org__voet">${voet.join(' ')}</p>`);
  const attrs = opties.dataAttrs || '';
  return `<article class="org" id="org-${escapeHtml(org.id)}"${attrs}>\n${delen.join('\n')}\n</article>`;
}

function parseOpties(args) {
  const ids = [];
  const opties = {};
  for (const a of args) {
    const m = a.match(/^(\w+)=(.*)$/);
    if (m) opties[m[1]] = m[2];
    else if (a.startsWith('+')) opties[a.slice(1)] = true;
    else ids.push(a);
  }
  return { ids, opties };
}

const componenten = {
  /** [[orgs: veilig-thuis, lkha, +professional, +alsJeBelt, kop=h3]] */
  orgs(args, ctx) {
    const { ids, opties } = parseOpties(args);
    return `<div class="orgs">\n${ids.map((id) => orgKaart(orgPerId(ctx, id), ctx, opties)).join('\n')}\n</div>`;
  },

  /** [[orgs-kort: 112, veilig-thuis, lkha]]: compacte lijst met het hoofdnummer. */
  'orgs-kort'(args, ctx) {
    const { ids } = parseOpties(args);
    const items = ids.map((id) => {
      const org = orgPerId(ctx, id);
      const hoofd = (org.contact || []).find((c) => c.type === 'telefoon') || (org.contact || [])[0];
      const nummer = hoofd ? extLink(hoofd.href, `${icoon.telefoon}<span>${escapeHtml(hoofd.waarde)}</span>`, ctx, 'kort__nummer') : '';
      return `<li class="kort"><span class="kort__naam">${escapeHtml(org.kortNaam || org.naam)}</span><span class="kort__wat">${escapeHtml(kiesTaal(org.kort, ctx.taal))}</span>${nummer}</li>`;
    });
    return `<ul class="kortlijst">\n${items.join('\n')}\n</ul>`;
  },

  /** Blok "Direct hulp nodig?" met 112, Veilig Thuis/LKHA en Nederland Wereldwijd. */
  noodhulp(args, ctx) {
    const ui = ctx.ui;
    const kopNiveau = args[0] === 'h3' ? 'h3' : 'h2';
    const sub = kopNiveau === 'h2' ? 'h3' : 'h4';
    const bel = (href, tekst) => `<a class="nood__nummer" href="${href}">${icoon.telefoon}<span>${tekst}</span></a>`;
    return `<section class="nood" aria-labelledby="nood-kop">
<${kopNiveau} class="nood__kop" id="nood-kop">${escapeHtml(ui.noodhulpKop)}</${kopNiveau}>
<div class="nood__kaarten">
<div class="noodkaart noodkaart--gevaar"><${sub}>${escapeHtml(ui.noodGevaarKop)}</${sub}><p>${escapeHtml(ui.noodGevaarTekst)}</p>${bel('tel:112', '112')}</div>
<div class="noodkaart"><${sub}>${escapeHtml(ui.noodNlKop)}</${sub}><p>${escapeHtml(ui.noodNlTekst)}</p>${bel('tel:08002000', 'Veilig Thuis: 0800-2000')}<p>${escapeHtml(ui.noodNlLkha)}</p>${bel('tel:0703454319', 'LKHA: 070-3454319')}</div>
<div class="noodkaart"><${sub}>${escapeHtml(ui.noodBuitenlandKop)}</${sub}><p>${escapeHtml(ui.noodBuitenlandTekst)}</p>${bel('tel:+31247247247', '+31 247 247 247')}${extLink('https://wa.me/31857737400', `${icoon.chat}<span>WhatsApp: +31 85 773 7400</span>`, ctx, 'nood__nummer')}</div>
</div>
<p class="nood__meer"><a href="${ctx.paginaUrl('hulp')}">${escapeHtml(ui.alleHulp)}</a></p>
</section>`;
  },

  /** Vragen op "Ik heb zelf hulp nodig" / "Ik maak me zorgen om iemand" met hulp in passende volgorde. */
  hulpwijzer(args, ctx) {
    const soort = args[0];
    const def = ctx.data.hulpwijzer[soort];
    if (!def) throw new Error('Onbekende hulpwijzer: ' + soort);
    const t = (x) => kiesTaal(x, ctx.taal);
    const vragen = def.vragen.map((v, vi) => {
      const naam = `hw-${soort}-${v.id}`;
      const opties = v.opties.map((o, oi) => {
        const id = `${naam}-${oi}`;
        return `<li><input type="${v.type}" id="${id}" name="${naam}" value="${escapeHtml(o.waarde)}" data-tags="${escapeHtml((o.tags || []).join(' '))}" autocomplete="off"><label for="${id}">${escapeHtml(t(o.label))}</label></li>`;
      });
      return `<fieldset class="hw__vraag">
<legend><span class="hw__nr">${vi + 1}</span> ${escapeHtml(t(v.vraag))}</legend>
<ul class="hw__opties hw__opties--${v.type}">${opties.join('')}</ul>
</fieldset>`;
    });
    const kaarten = def.hulp.map((h, i) => {
      const org = orgPerId(ctx, h.org);
      const data = ` data-basis="${h.basis}" data-volgorde="${i}" data-tags='${escapeHtml(JSON.stringify(h.tags))}'`;
      return `<li class="hw__kaart"${data}>${orgKaart(org, ctx, { kop: 'h3', alsJeBelt: false })}</li>`;
    });
    return `<div class="hw" data-hulpwijzer="${escapeHtml(soort)}">
<form class="hw__vragen" action="#" onsubmit="return false" novalidate>
<p class="hw__uitleg">${escapeHtml(ctx.ui.vraagOptioneel)}</p>
${vragen.join('\n')}
<button type="reset" class="knop knop--licht hw__wis">${escapeHtml(ctx.ui.wisAntwoorden)}</button>
</form>
<div class="hw__resultaat">
<h2 id="hw-hulp-${escapeHtml(soort)}" class="hw__kop">${escapeHtml(ctx.ui.hulpVoorJou && soort === 'zelf' ? ctx.ui.hulpVoorJou : ctx.ui.hulpVoorAnder || ctx.ui.hulp)}</h2>
<p class="hw__melding sr-only" aria-live="polite" data-hw-melding="${escapeHtml(ctx.ui.hulpOpMaat)}"></p>
<ol class="hw__lijst" aria-labelledby="hw-hulp-${escapeHtml(soort)}">
${kaarten.join('\n')}
</ol>
</div>
</div>`;
  },

  /** Plek van de vragenwijzer. */
  vragenwijzer(args, ctx) {
    const links = {
      route: ctx.paginaUrl('route'),
      hulp: ctx.paginaUrl('hulp'),
      zoWerktHet: ctx.paginaUrl('zo-werkt-het'),
      gesprek: ctx.paginaUrl('gesprek'),
      kennisbank: ctx.bestaat('kennisbank') ? ctx.paginaUrl('kennisbank') : '',
      bronnen: ctx.bestaat('bronnen') ? ctx.paginaUrl('bronnen') : ''
    };
    // Organisatiekaarten als sjabloon: de widget toont ze in het noodblok, het korte pad en de uitkomst.
    const vw = ctx.data.vragenwijzer;
    const c = vw.vervolg.contacten;
    const ids = [...new Set([...vw.nood.contacten, ...vw.kortpad.contacten, ...vw.uitkomst.buitenland.contacten, ...c.altijd, ...c.uitbuiting, ...c.buitenland, ...c.minderjarig])];
    const sjablonen = ids.map((id) => `<template data-vw-org="${escapeHtml(id)}">${orgKaart(orgPerId(ctx, id), ctx, { kop: 'h4', kort: true, professional: true })}</template>`).join('\n');
    return `<div id="vw-app" class="vw" data-vw-taal="${ctx.taal}" data-vw-links='${escapeHtml(JSON.stringify(links))}'>
<div class="vw-zonderjs">
<p><strong>${escapeHtml(ctx.ui.vwZonderJs)}</strong></p>
<p><a href="${links.zoWerktHet}#vragenlijst">${escapeHtml(ctx.ui.vwZonderJsLink)}</a></p>
</div>
${sjablonen}
</div>`;
  },

  /** Tabel met de beslisregels (uit de data van de vragenwijzer). */
  beslisregels(args, ctx) {
    const vw = ctx.data.vragenwijzer;
    const t = (x) => kiesTaal(x, ctx.taal);
    const r = vw.regelsUitleg;
    const rij = (cellen) => `<tr>${cellen.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`;
    const tabel = (titel, kop, rijen) => `<div class="tabel-wrapper" tabindex="0"><table class="regels">
<caption>${escapeHtml(titel)}</caption>
<thead><tr>${kop.map((k) => `<th scope="col">${escapeHtml(k)}</th>`).join('')}</tr></thead>
<tbody>${rijen.map(rij).join('\n')}</tbody></table></div>`;
    const onderdelen = tabel(t(r.onderdelenTitel), [t(r.kolomOnderdeel), t(r.kolomAanwijzing), t(r.kolomOnbekend), t(r.kolomElement)],
      r.onderdelen.map((o) => [escapeHtml(t(o.naam)), escapeHtml(t(o.aanwijzing)), escapeHtml(t(o.onbekend)), escapeHtml(t(o.element))]));
    const deelA = tabel(t(r.deelATitel), [t(r.kolomUitkomst), t(r.kolomRegel)], r.deelA.map((o) => [escapeHtml(t(o.uitkomst)), escapeHtml(t(o.regel))]));
    const deelB = tabel(t(r.deelBTitel), [t(r.kolomUitkomst), t(r.kolomRegel)], r.deelB.map((o) => [escapeHtml(t(o.uitkomst)), escapeHtml(t(o.regel))]));
    const minder = tabel(t(r.minderjarigTitel), [t(r.kolomUitkomst), t(r.kolomRegel)], r.minderjarig.map((o) => [escapeHtml(t(o.uitkomst)), escapeHtml(t(o.regel))]));
    return `<div class="regels-blok">\n${onderdelen}\n${deelA}\n${deelB}\n${minder}\n</div>`;
  },

  /** [[stroomschema]]: de route door de vragen, als blokken met pijlen (uit de data van de vragenwijzer). */
  stroomschema(args, ctx) {
    const r = ctx.data.vragenwijzer.regelsUitleg;
    const t = (x) => kiesTaal(x, ctx.taal);
    const stappen = r.route.map((s) => `<li class="stroom__stap"><p class="stroom__naam">${escapeHtml(t(s.stap))}</p><p>${ctx.inline(t(s.tekst))}</p></li>`);
    return `<div class="stroom"><p>${ctx.inline(t(r.routeIntro))}</p>\n<ol class="stroom__lijst" aria-label="${escapeHtml(t(r.routeTitel))}">${stappen.join('\n')}</ol></div>`;
  },

  /** Alle vragen van de vragenwijzer als lijst (ook te printen, werkt zonder JavaScript). */
  vragenlijst(args, ctx) {
    const vw = ctx.data.vragenwijzer;
    const t = (x) => kiesTaal(x, ctx.taal);
    const html = [];
    for (const stap of vw.stappen) {
      if (!stap.vragen) continue;
      html.push(`<section class="vl-stap"><h3>${escapeHtml(t(stap.titel))}</h3>`);
      if (stap.intro) html.push(`<p class="vl-intro">${ctx.inline(t(stap.intro))}</p>`);
      if (stap.element) html.push(`<p class="vl-element">${ctx.inline(t(stap.element))}</p>`);
      html.push('<ol class="vl-vragen">');
      for (const vid of stap.vragen) {
        const v = vw.vragen[vid];
        const opties = v.opties ? v.opties.map((o) => escapeHtml(t(vw.opties[o] || o))).join(' / ') : escapeHtml(t(vw.ui.jaNeeOnbekend));
        html.push(`<li id="vraag-${escapeHtml(vid)}"><p class="vl-vraag"><span class="vl-code">${escapeHtml(vid)}</span> ${escapeHtml(t(v.vraag))}</p>
${v.hint ? `<p class="vl-hint">${ctx.inline(t(v.hint))}</p>` : ''}
${v.denkAan ? `<div class="vl-signalen"><p>${escapeHtml(t(vw.ui.denkAanKop))}</p><ul>${v.denkAan.map((x) => `<li>${escapeHtml(t(x))}</li>`).join('')}</ul></div>` : ''}
${v.voorbeeld ? `<p class="vl-voorbeeld"><strong>${escapeHtml(t(vw.ui.voorbeeld))}:</strong> ${ctx.inline(t(v.voorbeeld))}</p>` : ''}
<p class="vl-opties">${opties}</p>
${v.signalen ? `<div class="vl-signalen"><p>${escapeHtml(t(vw.ui.signalenKop))}</p><ul>${v.signalen.map((s) => `<li id="vraag-${escapeHtml(s)}"><span class="vl-code">${escapeHtml(s)}</span> ${escapeHtml(t(vw.vragen[s].vraag))}</li>`).join('')}</ul><p>${ctx.inline(t(vw.ui.kiesJa))}</p></div>` : ''}
${v.alleenAls ? `<p class="vl-voorwaarde">${escapeHtml(t(v.alleenAlsTekst))}</p>` : ''}
${v.gespreksvraag ? `<p class="vl-gesprek"><strong>${escapeHtml(t(vw.ui.gespreksvraag))}:</strong> ${ctx.inline(t(v.gespreksvraag))}</p>` : ''}
${v.waarom ? `<p class="vl-waarom"><strong>${escapeHtml(t(vw.ui.waarom))}</strong> ${ctx.inline(t(v.waarom))}</p>` : ''}</li>`);
      }
      html.push('</ol></section>');
    }
    return `<div class="vragenlijst">\n${html.join('\n')}\n</div>`;
  },

  /** Gespreksvragen uit de vragenwijzer, per onderdeel. */
  gespreksvragen(args, ctx) {
    const vw = ctx.data.vragenwijzer;
    const t = (x) => kiesTaal(x, ctx.taal);
    const delen = [];
    for (const stap of vw.stappen) {
      if (!stap.vragen) continue;
      // De overkoepelende vraag en daarna de gespreksvragen bij de signalen (zonder dubbele)
      const vragen = stap.vragen.flatMap((vid) => [vid, ...(vw.vragen[vid].signalen || [])]).map((vid) => vw.vragen[vid]);
      const teksten = [...new Set(vragen.filter((v) => v.gespreksvraag).map((v) => t(v.gespreksvraag)))];
      const items = teksten.map((x) => `<li>${ctx.inline(x)}</li>`);
      if (items.length) delen.push(`<h3>${escapeHtml(t(stap.titel))}</h3>\n<ul class="gespreksvragen">${items.join('')}</ul>`);
    }
    return delen.join('\n');
  },

  /** Wat geldt per werkveld (uit de vragenwijzer). */
  werkvelden(args, ctx) {
    const vw = ctx.data.vragenwijzer;
    const t = (x) => kiesTaal(x, ctx.taal);
    const punten = (lijst) => (lijst ? `<ul>${lijst.map((x) => `<li>${ctx.inline(t(x))}</li>`).join('')}</ul>` : '');
    const rijen = vw.vragen[vw.regels.werkveld].opties.map((o) => `<tr><th scope="row">${escapeHtml(t(vw.opties[o]))}</th><td>${ctx.inline(t(vw.werkvelden[o].tekst))}${punten(vw.werkvelden[o].punten)}</td></tr>`);
    return `<div class="tabel-wrapper" tabindex="0" role="region" aria-label="${escapeHtml(t(vw.vragen[vw.regels.werkveld].vraag))}"><table>
<thead><tr><th scope="col">${escapeHtml(t(vw.ui.printWerkveld))}</th><th scope="col">${escapeHtml(t(vw.uitkomst.vervolgKop))}</th></tr></thead>
<tbody>${rijen.join('\n')}</tbody></table></div>`;
  },

  /** De vijf stappen van de meldcode (uit de vragenwijzer). */
  meldcode(args, ctx) {
    const v = ctx.data.vragenwijzer.vervolg;
    const t = (x) => kiesTaal(x, ctx.taal);
    return `<ol class="meldcode">${v.meldcodeStappen.map((s) => `<li>${ctx.inline(t(s))}</li>`).join('')}</ol>`;
  },

  /** [[zoekveld-kennisbank]]: zoeken in de onderwerpen. Verborgen zonder JavaScript; het zoeken gebeurt in de browser. */
  'zoekveld-kennisbank'(args, ctx) {
    const u = ctx.ui;
    return `<div class="kb-zoek" data-kb-zoek hidden data-tekst-een="${escapeHtml(u.kbZoekEen)}" data-tekst-meer="${escapeHtml(u.kbZoekMeer)}" data-tekst-geen="${escapeHtml(u.kbZoekGeen)}">
<label class="kb-zoek__label" for="kb-zoekveld">${escapeHtml(u.kbZoekLabel)}</label>
<p class="kb-zoek__hulp" id="kb-zoekhulp">${escapeHtml(u.kbZoekHulp)}</p>
<input class="kb-zoek__veld" type="search" id="kb-zoekveld" aria-describedby="kb-zoekhulp" autocomplete="off" spellcheck="false">
<p class="kb-zoek__status" role="status" data-kb-zoekstatus></p>
</div>`;
  },

  /** [[onderwerpen]]: alle onderwerpen van de kennisbank met laag 1 en 2. */
  onderwerpen: (args, ctx) => {
    const items = ctx.collectie('kennisbank');
    if (!items.length) return '';
    return `<div class="kb-lijst">\n${items.map((o) => `<article class="kb-item" data-kb-item data-zoektekst="${escapeHtml(zoektekst(o))}">
<h2 class="kb-item__vraag"><a href="${o.url}">${escapeHtml(o.meta.titel)}</a></h2>
<p class="kb-item__kern"><strong>${ctx.inline(o.meta.kernzin || '')}</strong></p>
<ul class="kb-item__punten">${(o.meta.laag2 || []).map((z) => `<li>${ctx.inline(z)}</li>`).join('')}</ul>
<p class="kb-item__meer"><a href="${o.url}">${escapeHtml(o.body && o.body.trim() ? ctx.ui.leesVolledig : ctx.ui.kbNaarOnderwerp)}<span class="sr-only">: ${escapeHtml(o.meta.titel)}</span></a></p>
</article>`).join('\n')}\n</div>`;
  },

  /** [[casussen]]: lijst van de oefencasussen; testcasussen krijgen een label. */
  casussen: (args, ctx) => {
    const items = ctx.collectie('oefencasussen');
    if (!items.length) return '';
    return `<ul class="casuslijst">\n${items.map((c) => `<li class="casuslijst__item">
<h2 class="casuslijst__titel"><a href="${c.url}">${escapeHtml(c.meta.titel)}</a></h2>
${c.meta.testcasus ? `<p class="label label--test">${escapeHtml(ctx.ui.testcasus)}</p>\n` : ''}<p>${ctx.inline(c.meta.samenvatting || '')}</p>
</li>`).join('\n')}\n</ul>`;
  },

  /** De literatuurlijst in APA (uit src/data/bronnen.js). */
  bronnenlijst(args, ctx) {
    const lijst = ctx.bronnenHtml();
    return `<ul class="bronnenlijst">\n${lijst.map((b) => `<li id="bron-${b.id}">${b.html}</li>`).join('\n')}\n</ul>`;
  },

  /** Namen van de groep (alleen als teamNamen in de config gevuld is). */
  team(args, ctx) {
    const namen = ctx.config.teamNamen || [];
    if (!namen.length) return '';
    return `<ul class="team">${namen.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>`;
  },

  /** Versie en datum. */
  versie(args, ctx) {
    return `<p class="versie">${escapeHtml(ctx.ui.versie)} ${escapeHtml(ctx.config.versie)}, ${escapeHtml(ctx.ui.bijgewerkt)} ${escapeHtml(datumTekst(ctx.config.datum, ctx.ui))}.</p>`;
  },

  /**
   * Knop naar een testformulier: [[feedback: professionals]] of [[feedback: techniek]].
   * Zonder link in de config: "volgt nog".
   * [[feedback]] zonder keuze: in de testfase een link naar de testpagina, daar kiest de lezer zelf.
   */
  feedback(args, ctx) {
    const keuze = String(args || '').trim();
    if (!keuze && ctx.config.testMode && ctx.bestaat('testen')) {
      return `<p><a class="knop knop--goud" href="${ctx.paginaUrl('testen')}">${escapeHtml(ctx.ui.testbannerLink)}</a></p>`;
    }
    const formulieren = {
      professionals: [ctx.config.feedbackUrl, ctx.ui.feedbackProfessional],
      techniek: [ctx.config.feedbackUrlTechniek, ctx.ui.feedbackTechniek]
    };
    const formulier = formulieren[keuze || 'professionals'];
    if (!formulier) throw new Error(`Onbekend formulier: [[feedback: ${keuze}]]`);
    const [url, naam] = formulier;
    if (!url) return `<p class="feedback-leeg">${escapeHtml(ctx.ui.feedbackVolgt)}</p>`;
    return `<p><a class="knop knop--goud extern" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(naam)}<span class="sr-only"> ${escapeHtml(ctx.ui.extern)}</span></a></p>`;
  },

  /** Drie kaarten "Wat gebeurt er als je belt?" (uit de gegevens van de organisaties). */
  'als-je-belt'(args, ctx) {
    const { ids } = parseOpties(args);
    const iconen = [icoon.luisteren, icoon.advies, icoon.hulp];
    return `<ul class="stappenkaarten">${ids.map((id, i) => {
      const org = orgPerId(ctx, id);
      return `<li class="stappenkaart">${iconen[i % iconen.length]}<h3>${escapeHtml(org.kortNaam || org.naam)}</h3><p>${escapeHtml(kiesTaal(org.alsJeBelt, ctx.taal))}</p></li>`;
    }).join('')}</ul>`;
  },

  /** Lijst van wat organisaties zelf over anoniem contact zeggen. */
  anoniem(args, ctx) {
    const { ids } = parseOpties(args);
    return `<ul class="anoniemlijst">${ids.map((id) => {
      const org = orgPerId(ctx, id);
      return `<li><strong>${escapeHtml(org.kortNaam || org.naam)}:</strong> ${escapeHtml(kiesTaal(org.anoniem, ctx.taal))}</li>`;
    }).join('')}</ul>`;
  }
};

module.exports = { componenten, orgKaart };
