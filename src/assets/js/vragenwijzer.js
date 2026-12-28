/*
 * Vragenwijzer huwelijksdwang en uitbuiting (widget, prefix vw-).
 * Een digitaal stroomschema: steeds één vraag; het antwoord bepaalt de volgende vraag (VW_REGELS.route).
 * Je kunt op elk moment stoppen en het advies bekijken.
 *
 * Nodig in de pagina: <div id="vw-app" data-vw-taal="nl" data-vw-links='{…}'> met <template data-vw-org="…">
 * en de scripts vragenwijzer-data.js (VW_DATA) en beslisregels.js (VW_REGELS).
 * Gewoon JavaScript zonder modules: werkt ook via file://.
 *
 * Privacy: de antwoorden staan alleen in het geheugen van deze pagina. Er wordt niets opgeslagen of verstuurd.
 * "Opnieuw beginnen" en het sluiten of verlaten van de pagina wissen alles.
 */
(function () {
  'use strict';
  var app = document.getElementById('vw-app');
  var D = window.VW_DATA;
  var R = window.VW_REGELS;
  if (!app || !D || !R) return;

  var taal = app.getAttribute('data-vw-taal') || 'nl';
  var links = {};
  try {
    links = JSON.parse(app.getAttribute('data-vw-links') || '{}');
  } catch (err) {
    links = {};
  }
  var ui = D.ui;

  // Organisatiekaarten (gemaakt door de build) bewaren voordat de widget de inhoud vervangt
  var sjablonen = {};
  var tpls = app.querySelectorAll('template[data-vw-org]');
  for (var i = 0; i < tpls.length; i++) {
    sjablonen[tpls[i].getAttribute('data-vw-org')] = tpls[i].innerHTML.replace(/\sid="[^"]*"/g, '');
  }

  var antwoorden = {};
  var positie = { soort: 'start' };

  /* ---------- Hulpfuncties ---------- */
  function t(x) {
    if (x === undefined || x === null) return '';
    if (typeof x === 'string' || Array.isArray(x)) return x;
    return x[taal] !== undefined ? x[taal] : x.nl;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function vul(tekst, waarden) {
    return String(tekst).replace(/\{(\w+)\}/g, function (m, k) {
      return waarden[k] !== undefined ? waarden[k] : m;
    });
  }
  function nadruk(s) {
    return s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }
  function nieuwTab() {
    return '<span class="sr-only"> ' + esc(t(ui.nieuwTabblad)) + '</span>';
  }
  /** Mini-opmaak uit het databestand: **vet**, *cursief*, [tekst](bron:id), [AANVULLEN: …] en [CONTROLEREN: …]. */
  function inline(tekst) {
    var re = /\[([^\]]+)\]\(bron:([\w-]+)\)|\[((?:AANVULLEN|CONTROLEREN)[^\]]*)\]/g;
    var uit = '';
    var laatste = 0;
    var m;
    tekst = String(tekst);
    while ((m = re.exec(tekst))) {
      uit += nadruk(esc(tekst.slice(laatste, m.index)));
      if (m[1] !== undefined) {
        uit += links.bronnen
          ? '<a href="' + esc(links.bronnen) + '#bron-' + esc(m[2]) + '" target="_blank" rel="noopener">' + nadruk(esc(m[1])) + nieuwTab() + '</a>'
          : nadruk(esc(m[1]));
      } else {
        uit += '<mark class="open-punt">' + esc('[' + m[3] + ']') + '</mark>';
      }
      laatste = re.lastIndex;
    }
    return uit + nadruk(esc(tekst.slice(laatste)));
  }
  function link(href, tekst) {
    return '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(tekst) + nieuwTab() + '</a>';
  }
  function lijst(items, tag) {
    tag = tag || 'ul';
    var html = '<' + tag + '>';
    for (var k = 0; k < items.length; k++) html += '<li>' + inline(t(items[k])) + '</li>';
    return html + '</' + tag + '>';
  }
  function orgKaarten(ids) {
    var html = '';
    var gezien = {};
    for (var k = 0; k < ids.length; k++) {
      if (gezien[ids[k]] || !sjablonen[ids[k]]) continue;
      gezien[ids[k]] = true;
      html += sjablonen[ids[k]];
    }
    return html ? '<div class="orgs vw-orgs">' + html + '</div>' : '';
  }
  function datumVandaag() {
    var d = new Date();
    var maanden = t(ui.maanden);
    return d.getDate() + ' ' + maanden[d.getMonth()] + ' ' + d.getFullYear();
  }
  function kop(niveau, tekst, extra) {
    return '<h' + niveau + (extra || '') + '>' + esc(tekst) + '</h' + niveau + '>';
  }

  /** Links in de widget openen in een nieuw tabblad, zodat de antwoorden op deze pagina blijven staan. */
  function nieuweTabs(el) {
    var as = el.querySelectorAll('a[href]');
    for (var k = 0; k < as.length; k++) {
      var a = as[k];
      if (a.getAttribute('target') || /^(tel:|mailto:|#)/.test(a.getAttribute('href'))) continue;
      a.setAttribute('target', '_blank');
      if (!/noopener/.test(a.getAttribute('rel') || '')) a.setAttribute('rel', ((a.getAttribute('rel') || '') + ' noopener').trim());
      var sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = ' ' + t(ui.nieuwTabblad);
      a.appendChild(sr);
    }
  }

  var live;
  function meld(tekst) {
    if (!live) return;
    live.textContent = '';
    window.setTimeout(function () {
      live.textContent = tekst;
    }, 60);
  }

  /* ---------- Route ---------- */
  function stapPerId(id) {
    for (var k = 0; k < D.stappen.length; k++) if (D.stappen[k].id === id) return D.stappen[k];
    return null;
  }
  function stapVan(vid) {
    for (var k = 0; k < D.stappen.length; k++) if (D.stappen[k].vragen && D.stappen[k].vragen.indexOf(vid) !== -1) return D.stappen[k];
    return null;
  }
  function zelfde(a, b) {
    return a.soort === b.soort && (a.soort !== 'vraag' || a.id === b.id);
  }
  function plekIn(rt, pos) {
    for (var k = 0; k < rt.schermen.length; k++) if (zelfde(rt.schermen[k], pos)) return k;
    return -1;
  }
  function volgendeNa(pos) {
    var rt = R.route(antwoorden, D);
    if (pos.soort === 'start') return rt.schermen[0];
    var k = plekIn(rt, pos);
    if (k === -1) return rt.huidig ? { soort: 'vraag', id: rt.huidig } : { soort: 'uitkomst' };
    return rt.schermen[k + 1] || { soort: 'uitkomst' };
  }
  function vorigeVoor(pos) {
    var rt = R.route(antwoorden, D);
    var k = pos.soort === 'uitkomst' ? rt.schermen.length : plekIn(rt, pos);
    return k > 0 ? rt.schermen[k - 1] : { soort: 'start' };
  }

  /* ---------- Opbouw ---------- */
  app.innerHTML =
    // Zichtbaar als Google Vertalen of de browser de pagina vertaalt (class op <html>, zie vragenwijzer.css)
    '<p class="vw-vertaalmelding">' + esc(t(ui.vertaalmelding)) + '</p>' +
    '<nav class="vw-stappen-nav" aria-label="' + esc(t(ui.stappenNav)) + '" hidden></nav>' +
    '<div class="vw-scherm"></div>' +
    '<p class="sr-only" aria-live="polite" data-vw-live></p>';
  app.classList.add('vw--actief');
  var nav = app.querySelector('.vw-stappen-nav');
  var scherm = app.querySelector('.vw-scherm');
  live = app.querySelector('[data-vw-live]');

  /** Overzicht van de stappen: klaar, nu bezig, niet nodig of nog niet aan bod. */
  function tekenNav(rt) {
    if (positie.soort === 'start') {
      nav.hidden = true;
      nav.innerHTML = '';
      return;
    }
    nav.hidden = false;
    var stapNu = positie.soort === 'vraag' ? stapVan(positie.id).id : positie.soort === 'nood' ? 'vooraf' : positie.soort;
    var html = '<ol class="vw-stappen">';
    for (var k = 0; k < D.stappen.length; k++) {
      var s = D.stappen[k];
      if (s.type === 'start') continue;
      if (s.type === 'kortpad' && plekIn(rt, { soort: 'kortpad' }) === -1) continue;
      var status;
      if (s.id === stapNu) status = 'huidig';
      else if (rt.stappen[s.id] === 'overgeslagen') status = 'overgeslagen';
      else if (s.type === 'uitkomst') status = 'open';
      else if (s.type === 'kortpad') status = 'klaar';
      else {
        status = 'klaar';
        for (var q = 0; q < rt.vragen.length; q++) {
          if (stapVan(rt.vragen[q]) === s && antwoorden[rt.vragen[q]] === undefined) status = 'open';
        }
      }
      html += '<li class="vw-stap vw-stap--' + status + '"' + (status === 'huidig' ? ' aria-current="step"' : '') + '>' +
        '<span class="vw-stap__naam">' + esc(t(s.kort || s.titel)) + '</span>' +
        (status === 'overgeslagen' ? '<span class="vw-stap__status">' + esc(t(ui.stapStatus.overgeslagen)) + '</span>'
          : '<span class="sr-only">, ' + esc(t(ui.stapStatus[status])) + '</span>') + '</li>';
    }
    nav.innerHTML = html + '</ol>';
  }

  function gaNaar(pos, stil) {
    positie = pos;
    var rt = R.route(antwoorden, D);
    tekenNav(rt);
    if (pos.soort === 'start') scherm.innerHTML = schermStart();
    else if (pos.soort === 'vraag') scherm.innerHTML = schermVraag(pos.id, rt);
    else if (pos.soort === 'nood') scherm.innerHTML = schermNood(rt);
    else if (pos.soort === 'kortpad') scherm.innerHTML = schermKortpad(rt);
    else scherm.innerHTML = schermUitkomst();
    scherm.setAttribute('data-stap', pos.soort);
    if (pos.soort === 'vraag') scherm.setAttribute('data-vw-vraag', pos.id);
    else scherm.removeAttribute('data-vw-vraag');
    nieuweTabs(scherm);
    if (!stil) {
      var titel = scherm.querySelector('.vw-titel');
      if (titel) titel.focus();
    }
  }

  /* ---------- Schermen ---------- */
  function titelHtml(tekst) {
    return '<h2 class="vw-titel" tabindex="-1">' + esc(tekst) + '</h2>';
  }

  function schermStart() {
    var st = D.start;
    var html = titelHtml(t(st.titel));
    for (var k = 0; k < st.tekst.length; k++) html += '<p>' + inline(t(st.tekst[k])) + '</p>';
    html += '<p class="vw-klein">' + esc(t(ui.linksUitleg)) + '</p>';
    html += '<div class="vw-acties"><button type="button" class="knop knop--goud" data-actie="begin">' + esc(t(ui.begin)) + '</button></div>';
    var extra = [];
    if (links.zoWerktHet) extra.push(link(links.zoWerktHet, t(ui.zoWerktHet)));
    if (links.gesprek) extra.push(link(links.gesprek, t(ui.gesprekVoeren)));
    if (extra.length) html += '<ul class="vw-links"><li>' + extra.join('</li><li>') + '</li></ul>';
    return html;
  }

  function antwoordLabel(vid) {
    var a = antwoorden[vid];
    if (a === undefined) return D.vragen[vid].opties ? t(ui.geenWerkveld) : t(ui.nietBeantwoord);
    return t(D.opties[a]);
  }

  /** Knoppen onder elke vraag: terug, en op elk moment het advies bekijken. */
  function navHtml(rt, verder) {
    var html = '<div class="vw-nav"><button type="button" class="knop knop--licht" data-actie="vorige">' + esc(t(ui.vorigeVraag)) + '</button>';
    if (verder) html += '<button type="button" class="knop knop--goud" data-actie="verder">' + esc(t(verder)) + '</button>';
    html += '<button type="button" class="knop knop--licht" data-actie="advies">' + esc(t(rt.huidig ? ui.adviesNu : ui.bekijkAdvies)) + '</button>';
    return html + '</div>';
  }

  /** De antwoorden tot nu toe (het pad door het stroomschema), elk met een knop om te wijzigen. */
  function padHtml(rt, tot) {
    var items = '';
    var n = 0;
    for (var k = 0; k < rt.vragen.length; k++) {
      var vid = rt.vragen[k];
      if (vid === tot) break;
      if (antwoorden[vid] === undefined) continue;
      n++;
      items += '<li><span class="vw-code" translate="no">' + esc(vid) + '</span> ' + esc(t(D.vragen[vid].kort)) + ': <strong>' + esc(antwoordLabel(vid)) + '</strong> ' +
        '<button type="button" class="vw-wijzig" data-wijzig="' + esc(vid) + '">' + esc(t(ui.wijzig)) + '<span class="sr-only"> ' + esc(vid) + '</span></button></li>';
    }
    if (!n) return '';
    return '<details class="vw-pad"><summary>' + esc(t(ui.routeKop)) + ' (' + n + ')</summary><ol class="vw-pad__lijst">' + items + '</ol></details>';
  }

  function schermVraag(vid, rt) {
    var v = D.vragen[vid];
    var s = stapVan(vid);
    var opties = v.opties || R.STANDAARD;
    var nr = rt.vragen.indexOf(vid) + 1;
    var html = '<p class="vw-stapnaam">' + esc(t(s.titel)) + (nr ? ' <span class="vw-vraagnr">' + esc(vul(t(ui.vraagNummer), { n: nr })) + '</span>' : '') + '</p>';
    html += '<h2 class="vw-titel vw-vraagtitel" id="vw-vraagtitel" tabindex="-1"><span class="vw-code" translate="no">' + esc(vid) + '</span> ' + esc(t(v.vraag)) + '</h2>';
    var beschrijving = [];
    if (v.hint) {
      html += '<p class="vw-hint" id="vw-hint">' + inline(t(v.hint)) + '</p>';
      beschrijving.push('vw-hint');
    }
    if (v.denkAan) {
      html += '<div class="vw-signalen" id="vw-denkaan"><p class="vw-signalen__kop">' + esc(t(ui.denkAanKop)) + '</p><ul>';
      for (var da = 0; da < v.denkAan.length; da++) html += '<li>' + esc(t(v.denkAan[da])) + '</li>';
      html += '</ul></div>';
      beschrijving.push('vw-denkaan');
    }
    if (v.voorbeeld) {
      html += '<p class="vw-voorbeeld" id="vw-voorbeeld"><span class="vw-voorbeeld__label">' + esc(t(ui.voorbeeld)) + ':</span> ' + inline(t(v.voorbeeld)) + '</p>';
      beschrijving.push('vw-voorbeeld');
    }
    if (v.signalen) {
      html += '<div class="vw-signalen" id="vw-signalen"><p class="vw-signalen__kop">' + esc(t(ui.signalenKop)) + '</p><ul>';
      for (var g = 0; g < v.signalen.length; g++) html += '<li>' + esc(t(D.vragen[v.signalen[g]].vraag)) + '</li>';
      html += '</ul><p class="vw-klein">' + nadruk(esc(t(ui.kiesJa))) + '</p></div>';
      beschrijving.push('vw-signalen');
    }
    html += '<div class="vw-opties vw-antwoordknoppen' + (v.opties ? ' vw-opties--lijst' : '') + '" role="group" aria-labelledby="vw-vraagtitel"' +
      (beschrijving.length ? ' aria-describedby="' + beschrijving.join(' ') + '"' : '') + '>';
    for (var k = 0; k < opties.length; k++) {
      var o = opties[k];
      html += '<button type="button" class="vw-optie vw-antwoord" data-antwoord="' + esc(o) + '" aria-pressed="' + (antwoorden[vid] === o ? 'true' : 'false') + '">' + esc(t(D.opties[o])) + '</button>';
    }
    html += '</div>';
    if (v.gespreksvraag) html += '<p class="vw-gesprek"><span class="vw-gesprek__label">' + esc(t(ui.gespreksvraag)) + ':</span> ' + inline(t(v.gespreksvraag)) + '</p>';
    if (v.waarom) html += '<details class="vw-waarom"><summary>' + esc(t(ui.waarom)) + '</summary><p>' + inline(t(v.waarom)) + '</p></details>';
    if (s.intro || s.element) {
      html += '<details class="vw-waarom"><summary>' + esc(t(ui.overDitOnderdeel)) + '</summary>' +
        (s.intro ? '<p>' + inline(t(s.intro)) + '</p>' : '') + (s.element ? '<p>' + inline(t(s.element)) + '</p>' : '') + '</details>';
    }
    return html + navHtml(rt) + padHtml(rt, vid);
  }

  function noodHtml() {
    return '<section class="vw-nood" aria-labelledby="vw-nood-kop">' + kop(3, t(D.nood.titel), ' id="vw-nood-kop" class="vw-nood__kop"') +
      '<p>' + inline(t(D.nood.tekst)) + '</p>' + orgKaarten(D.nood.contacten) + '</section>';
  }

  function schermNood(rt) {
    var html = '<div class="vw-nood vw-nood--scherm">' + '<h2 class="vw-titel vw-nood__kop" tabindex="-1">' + esc(t(D.nood.titel)) + '</h2>' +
      '<p>' + inline(t(D.nood.tekst)) + '</p>' + orgKaarten(D.nood.contacten) + '</div>';
    return html + navHtml(rt, ui.verderVragen);
  }

  function schermKortpad(rt) {
    var k = D.kortpad;
    var onbekend = antwoorden[D.regels.leeftijd] !== 'minderjarig';
    var html = titelHtml(t(onbekend ? k.titelOnbekend : k.titel));
    if (onbekend) html += '<p>' + inline(t(k.tekstOnbekend)) + '</p>';
    html += kop(3, t(k.regelsKop)) + lijst(k.regels);
    html += kop(3, t(k.stappenKop)) + lijst(k.stappen) + orgKaarten(k.contacten);
    var extra = [];
    if (links.route) extra.push(link(links.route, t(ui.naarRoute)));
    if (links.kennisbank) extra.push(link(links.kennisbank, t(ui.naarKennisbank)));
    if (extra.length) html += '<ul class="vw-links"><li>' + extra.join('</li><li>') + '</li></ul>';
    html += '<p>' + inline(t(k.verderTekst)) + '</p>';
    return html + navHtml(rt, ui.verderMetVragen);
  }

  function codeLijst(ids) {
    var html = '<ul class="vw-codes">';
    for (var k = 0; k < ids.length; k++) html += '<li><span class="vw-code" translate="no">' + esc(ids[k]) + '</span> ' + esc(t(D.vragen[ids[k]].kort)) + '</li>';
    return html + '</ul>';
  }
  function melding(titel, tekst, punten) {
    return '<section class="vw-melding">' + kop(3, t(titel)) + (tekst ? '<p>' + inline(t(tekst)) + '</p>' : '') + (punten ? lijst(punten) : '') + '</section>';
  }

  function schermUitkomst() {
    var u = R.beoordeel(antwoorden, D);
    var rt = u.route;
    var U = D.uitkomst;
    var V = D.vervolg;
    var html = titelHtml(t(U.titel));

    // Kop voor de print
    html += '<div class="vw-printkop"><p class="vw-printkop__titel">' + esc(t(ui.printKop)) + '</p><dl>' +
      '<dt>' + esc(t(ui.printDatum)) + '</dt><dd>' + esc(datumVandaag()) + '</dd>' +
      '<dt>' + esc(t(ui.printWerkveld)) + '</dt><dd>' + esc(antwoordLabel(D.regels.werkveld)) + '</dd>' +
      '<dt>' + esc(t(ui.printLeeftijd)) + '</dt><dd>' + esc(antwoordLabel(D.regels.leeftijd)) + '</dd>' +
      '<dt>' + esc(t(ui.printVersie)) + '</dt><dd>' + esc(D.versie) + '</dd></dl></div>';

    html += '<p class="vw-intro">' + inline(t(U.intro)) + '</p>';
    if (u.nietBeantwoord) {
      html += '<div class="vw-gestopt"><p>' + esc(vul(t(U.onbeantwoord), { n: u.nietBeantwoord })) + '</p>' +
        '<div class="vw-acties"><button type="button" class="knop knop--goud" data-actie="verder-vragen">' + esc(t(ui.verderVragen)) + '</button></div></div>';
    }
    if (u.gevaar) html += noodHtml();
    if (u.minderjarig) html += melding(U.minderjarig.titel, u.leeftijdOnbekend ? U.minderjarig.tekstOnbekend : U.minderjarig.tekst);

    // Deel A
    html += '<section class="vw-resultaat vw-resultaat--' + u.deelA.uitkomst + '" aria-labelledby="vw-res-a">' +
      '<p class="vw-resultaat__deel">' + esc(t(U.deelA.kop)) + '</p>' +
      kop(3, t(U.deelA[u.deelA.uitkomst].titel), ' id="vw-res-a" class="vw-resultaat__titel"');
    html += u.deelA.ja.length ? '<p>' + esc(t(U.deelAJa)) + '</p>' + codeLijst(u.deelA.ja) : '<p>' + esc(t(U.deelAGeenJa)) + '</p>';
    if (u.deelA.onbekend.length) html += '<p>' + esc(vul(t(U.deelA.onbekendLet), { n: u.deelA.onbekend.length })) + '</p>';
    html += '</section>';

    // Deel B
    var b = U.deelB[u.deelB.uitkomst];
    html += '<section class="vw-resultaat vw-resultaat--' + u.deelB.uitkomst + '" aria-labelledby="vw-res-b">' +
      '<p class="vw-resultaat__deel">' + esc(t(U.deelB.kop)) + '</p>' +
      kop(3, t(b.titel), ' id="vw-res-b" class="vw-resultaat__titel"') + '<p>' + inline(t(b.tekst)) + '</p>';
    if (u.deelB.redenen.length) {
      var redenen = [];
      for (var r = 0; r < u.deelB.redenen.length; r++) redenen.push(U.redenen[u.deelB.redenen[r]]);
      html += lijst(redenen);
    }
    html += '</section>';

    // Meldingen
    if (u.meldingen.zonderGedwongenHuwelijk) html += melding(U.zonderGedwongenHuwelijk.titel, U.zonderGedwongenHuwelijk.tekst);
    if (u.meldingen.art284) html += melding(U.art284.titel, U.art284.tekst);
    if (u.meldingen.buitenland) html += melding(U.buitenland.titel, null, U.buitenland.punten);

    // Waarom deze uitkomst?
    html += '<section class="vw-sectie">' + kop(3, t(U.waaromKop));
    // Op een smal scherm staat elke rij als blok onder elkaar (vw-tabel--stapel). De rollen
    // houden de tabel ook dan een tabel voor schermlezers.
    var kolommen = [t(D.regelsUitleg.kolomOnderdeel), t(ui.kolomStatus), t(ui.jaBij), t(ui.criterium)];
    html += '<div class="tabel-wrapper" tabindex="0" role="region" aria-label="' + esc(t(U.waaromKop)) + '"><table class="vw-tabel vw-tabel--stapel" role="table"><thead role="rowgroup"><tr role="row">';
    for (var c = 0; c < kolommen.length; c++) html += '<th scope="col" role="columnheader">' + esc(kolommen[c]) + '</th>';
    html += '</tr></thead><tbody role="rowgroup">';
    for (var s = 0; s < D.stappen.length; s++) {
      var st = D.stappen[s];
      if (!st.onderdeel) continue;
      var o = u.onderdelen[st.onderdeel];
      var status = o.overgeslagen ? '<span class="vw-status vw-status--overgeslagen">' + esc(t(ui.overgeslagen)) + '</span>'
        : '<span class="vw-status vw-status--' + o.status + '">' + esc(t(ui.status[o.status])) + '</span>';
      var ja = o.overgeslagen ? '<p>' + esc(t(ui.overgeslagenUitleg)) + '</p>' : o.ja.length ? codeLijst(o.ja) : '';
      if (o.kanWeigeren) ja += '<p>' + esc(t(U.werkKanWeigeren)) + '</p>';
      html += '<tr role="row"><th scope="row" role="rowheader">' + esc(t(st.titel)) + '</th><td role="cell" data-kop="' + esc(kolommen[1]) + '">' + status + '</td>' +
        '<td role="cell" data-kop="' + esc(kolommen[2]) + '"' + (ja ? '' : ' class="vw-leeg"') + '>' + ja + '</td><td role="cell" data-kop="' + esc(kolommen[3]) + '">' + inline(t(st.element)) + '</td></tr>';
    }
    html += '</tbody></table></div></section>';

    // Hierover weet je nog te weinig
    html += '<section class="vw-sectie">' + kop(3, t(U.onbekendKop));
    if (u.onbekend.length) {
      html += '<p>' + esc(t(U.onbekendIntro)) + '</p><ul class="vw-onbekend">';
      for (var q = 0; q < u.onbekend.length; q++) {
        var v = D.vragen[u.onbekend[q]];
        html += '<li><p class="vw-onbekend__vraag"><span class="vw-code" translate="no">' + esc(u.onbekend[q]) + '</span> ' + esc(t(v.vraag)) + '</p>';
        if (v.signalen) {
          html += '<ul class="vw-signalen__lijst">';
          for (var g = 0; g < v.signalen.length; g++) html += '<li>' + esc(t(D.vragen[v.signalen[g]].vraag)) + '</li>';
          html += '</ul>';
        }
        html += (v.gespreksvraag ? '<p class="vw-gesprek"><span class="vw-gesprek__label">' + esc(t(ui.gespreksvraag)) + ':</span> ' + inline(t(v.gespreksvraag)) + '</p>' : '') + '</li>';
      }
      html += '</ul>';
    } else {
      html += '<p>' + esc(t(U.onbekendLeeg)) + '</p>';
    }
    html += '</section>';

    // Vervolgstappen
    var wv = D.werkvelden[u.werkveld] || D.werkvelden.anders;
    html += '<section class="vw-sectie">' + kop(3, t(U.vervolgKop));
    html += '<p>' + (u.werkveld ? '<strong>' + esc(t(D.opties[u.werkveld])) + ':</strong> ' : '') + inline(t(wv.tekst)) + '</p>';
    if (wv.punten) html += lijst(wv.punten);
    html += kop(4, t(V.iedereenKop)) + lijst(V.iedereen);
    if (u.deelB.uitkomst !== 'geen') {
      html += kop(4, t(V.uitbuitingKop));
      if (u.deelB.uitkomst === 'sterk') html += '<p>' + inline(t(V.sterkExtra)) + '</p>';
      html += lijst(V.uitbuiting);
    }
    if (u.minderjarig) html += kop(4, t(V.minderjarigKop)) + lijst(V.minderjarig);
    if (wv.meldcode) html += kop(4, t(V.meldcodeKop)) + lijst(V.meldcodeStappen, 'ol') + '<p class="vw-klein">' + inline(t(V.meldcodeBron)) + '</p>';
    if (links.route) html += '<p>' + link(links.route, t(ui.naarRoute)) + '</p>';
    html += '</section>';

    // Contact en advies
    var C = V.contacten;
    var ids = C.altijd.slice();
    if (u.deelB.uitkomst !== 'geen') ids = ids.concat(C.uitbuiting);
    if (u.meldingen.buitenland) ids = ids.concat(C.buitenland);
    if (u.minderjarig) ids = ids.concat(C.minderjarig);
    html += '<section class="vw-sectie">' + kop(3, t(U.contactKop)) + orgKaarten(ids);
    if (links.hulp) html += '<p>' + link(links.hulp, t(ui.alleHulp)) + '</p>';
    html += '</section>';

    // Stand en geen oordeel
    html += '<section class="vw-sectie">' + kop(3, t(U.standKop)) + '<p>' + inline(t(U.stand)) + '</p></section>';
    html += '<p class="vw-oordeel">' + inline(t(U.geenOordeel)) + '</p>';

    // Antwoorden, in de volgorde van de route
    html += '<section class="vw-sectie vw-antwoorden">' + kop(3, t(ui.antwoordenKop)) +
      '<div class="tabel-wrapper" tabindex="0" role="region" aria-label="' + esc(t(ui.antwoordenKop)) + '"><table class="vw-tabel"><thead><tr>' +
      '<th scope="col">' + esc(t(ui.vraag)) + '</th><th scope="col">' + esc(t(ui.antwoord)) + '</th></tr></thead>';
    for (var p = 0; p < D.stappen.length; p++) {
      var stap = D.stappen[p];
      if (!stap.vragen) continue;
      html += '<tbody><tr><th colspan="2" scope="colgroup" class="vw-tabel__groep">' + esc(t(stap.titel)) + '</th></tr>';
      if (rt.stappen[stap.id] === 'overgeslagen') html += '<tr><td colspan="2">' + esc(t(ui.overgeslagenUitleg)) + '</td></tr>';
      for (var w = 0; w < stap.vragen.length; w++) {
        var vid = stap.vragen[w];
        if (!rt.opRoute[vid]) continue;
        html += '<tr><td><span class="vw-code" translate="no">' + esc(vid) + '</span> ' + esc(t(D.vragen[vid].vraag)) + '</td><td>' + esc(antwoordLabel(vid)) +
          ' <button type="button" class="vw-wijzig" data-wijzig="' + esc(vid) + '">' + esc(t(ui.wijzig)) + '<span class="sr-only"> ' + esc(vid) + '</span></button></td></tr>';
      }
      html += '</tbody>';
    }
    html += '</table></div></section>';

    html += '<p class="vw-privacy"><strong>' + esc(t(ui.printPrivacy)) + '</strong></p>';

    // Knoppen
    html += '<div class="vw-acties vw-acties--uitkomst">' +
      '<button type="button" class="knop knop--goud" data-actie="print">' + esc(t(ui.afdrukken)) + '</button>' +
      '<button type="button" class="knop knop--licht" data-actie="opnieuw" aria-expanded="false" aria-controls="vw-bevestig">' + esc(t(ui.opnieuw)) + '</button></div>' +
      '<div class="vw-bevestig" id="vw-bevestig" hidden><p>' + esc(t(ui.opnieuwBevestig)) + '</p><div class="vw-acties">' +
      '<button type="button" class="knop knop--rood" data-actie="wis">' + esc(t(ui.opnieuwJa)) + '</button>' +
      '<button type="button" class="knop knop--licht" data-actie="annuleer">' + esc(t(ui.annuleren)) + '</button></div></div>';
    return html;
  }

  /* ---------- Interactie ---------- */

  /** Na een antwoord: meld welke onderdelen niet meer nodig zijn (voor schermlezers). */
  function meldOvergeslagen(voor, na) {
    var namen = [];
    for (var k = 0; k < D.stappen.length; k++) {
      var s = D.stappen[k];
      if (na.stappen[s.id] === 'overgeslagen' && voor.stappen[s.id] !== 'overgeslagen') namen.push(t(s.kort || s.titel));
    }
    if (namen.length) meld(vul(t(ui.stappenWeg), { stappen: namen.join(', ') }));
  }

  function printen() {
    document.body.classList.add('vw-printen');
    window.print();
  }
  window.addEventListener('beforeprint', function () {
    if (positie.soort === 'uitkomst') document.body.classList.add('vw-printen');
  });
  window.addEventListener('afterprint', function () {
    document.body.classList.remove('vw-printen');
  });

  app.addEventListener('click', function (e) {
    var knop = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!knop || !app.contains(knop)) return;
    var antwoord = knop.getAttribute('data-antwoord');
    var wijzig = knop.getAttribute('data-wijzig');
    var actie = knop.getAttribute('data-actie');
    if (antwoord && positie.soort === 'vraag') {
      var voor = R.route(antwoorden, D);
      antwoorden[positie.id] = antwoord;
      meldOvergeslagen(voor, R.route(antwoorden, D));
      gaNaar(volgendeNa(positie));
    } else if (wijzig) {
      gaNaar({ soort: 'vraag', id: wijzig });
    } else if (actie === 'begin' || actie === 'verder') {
      gaNaar(volgendeNa(positie));
    } else if (actie === 'vorige') {
      gaNaar(vorigeVoor(positie));
    } else if (actie === 'advies') {
      gaNaar({ soort: 'uitkomst' });
    } else if (actie === 'verder-vragen') {
      var rt = R.route(antwoorden, D);
      gaNaar(rt.huidig ? { soort: 'vraag', id: rt.huidig } : { soort: 'uitkomst' });
    } else if (actie === 'print') {
      printen();
    } else if (actie === 'opnieuw') {
      var vak = scherm.querySelector('#vw-bevestig');
      vak.hidden = false;
      knop.setAttribute('aria-expanded', 'true');
      vak.querySelector('button').focus();
    } else if (actie === 'annuleer') {
      scherm.querySelector('#vw-bevestig').hidden = true;
      var opnieuw = scherm.querySelector('[data-actie="opnieuw"]');
      opnieuw.setAttribute('aria-expanded', 'false');
      opnieuw.focus();
    } else if (actie === 'wis') {
      antwoorden = {};
      gaNaar({ soort: 'start' });
      meld(t(ui.gewist));
    }
  });

  // Antwoorden niet laten terugkomen via de terug-knop van de browser (bfcache)
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      antwoorden = {};
      gaNaar({ soort: 'start' }, true);
    }
  });

  gaNaar({ soort: 'start' }, true);
})();
