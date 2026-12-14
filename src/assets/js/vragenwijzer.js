/*
 * Vragenwijzer huwelijksdwang en uitbuiting (widget, prefix vw-).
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
  var huidig = 'start';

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

  /* ---------- Stappen ---------- */
  function stapPerId(id) {
    for (var k = 0; k < D.stappen.length; k++) if (D.stappen[k].id === id) return D.stappen[k];
    return null;
  }
  function kortpadNodig() {
    return D.regels.minderjarigBij.indexOf(antwoorden[D.regels.leeftijd]) !== -1;
  }
  function zichtbareStappen() {
    var uit = [];
    for (var k = 0; k < D.stappen.length; k++) {
      var s = D.stappen[k];
      if (s.type === 'kortpad' && !kortpadNodig()) continue;
      uit.push(s);
    }
    return uit;
  }
  function buur(richting) {
    var lijstStappen = zichtbareStappen();
    for (var k = 0; k < lijstStappen.length; k++) {
      if (lijstStappen[k].id === huidig) return lijstStappen[k + richting] || null;
    }
    return null;
  }
  function telling(stap) {
    var n = 0;
    var totaal = 0;
    var vragen = stap.vragen || [];
    for (var k = 0; k < vragen.length; k++) {
      if (!R.vraagGesteld(vragen[k], antwoorden, D)) continue;
      totaal++;
      if (antwoorden[vragen[k]]) n++;
    }
    return { n: n, totaal: totaal };
  }

  /* ---------- Opbouw ---------- */
  app.innerHTML =
    '<nav class="vw-stappen-nav" aria-label="' + esc(t(ui.stappenNav)) + '" hidden></nav>' +
    '<div class="vw-scherm"></div>' +
    '<p class="sr-only" aria-live="polite" data-vw-live></p>';
  app.classList.add('vw--actief');
  var nav = app.querySelector('.vw-stappen-nav');
  var scherm = app.querySelector('.vw-scherm');
  live = app.querySelector('[data-vw-live]');

  function tekenNav() {
    if (huidig === 'start') {
      nav.hidden = true;
      nav.innerHTML = '';
      return;
    }
    nav.hidden = false;
    var html = '<ol class="vw-stappen">';
    var stappen = zichtbareStappen();
    for (var k = 0; k < stappen.length; k++) {
      var s = stappen[k];
      if (s.type === 'start') continue;
      var tel = s.vragen ? telling(s) : null;
      var klasse = 'vw-stap vw-stap--' + s.type + (tel && tel.totaal && tel.n === tel.totaal ? ' is-klaar' : '');
      html += '<li><button type="button" class="' + klasse + '" data-naar="' + s.id + '"' + (s.id === huidig ? ' aria-current="step"' : '') + '>' +
        '<span class="vw-stap__naam">' + esc(t(s.kort || s.titel)) + '</span>' +
        (tel ? '<span class="vw-stap__teller" aria-hidden="true">' + tel.n + '/' + tel.totaal + '</span><span class="sr-only">, ' + esc(vul(t(ui.beantwoord), tel)) + '</span>' : '') +
        '</button></li>';
    }
    nav.innerHTML = html + '</ol>';
  }

  function gaNaar(id, stil) {
    var s = stapPerId(id);
    if (!s) return;
    huidig = id;
    tekenNav();
    if (s.type === 'start') scherm.innerHTML = schermStart();
    else if (s.type === 'vragen') scherm.innerHTML = schermVragen(s);
    else if (s.type === 'kortpad') scherm.innerHTML = schermKortpad();
    else scherm.innerHTML = schermUitkomst();
    scherm.setAttribute('data-stap', id);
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
    html += '<div class="vw-acties"><button type="button" class="knop knop--goud" data-actie="volgende">' + esc(t(ui.begin)) + '</button></div>';
    var extra = [];
    if (links.zoWerktHet) extra.push(link(links.zoWerktHet, t(ui.zoWerktHet)));
    if (links.gesprek) extra.push(link(links.gesprek, t(ui.gesprekVoeren)));
    if (extra.length) html += '<ul class="vw-links"><li>' + extra.join('</li><li>') + '</li></ul>';
    return html;
  }

  function voortgangHtml(tel) {
    var pct = tel.totaal ? Math.round((100 * tel.n) / tel.totaal) : 0;
    return '<div class="vw-voortgang" data-vw-voortgang><p class="vw-voortgang__tekst">' + esc(vul(t(ui.beantwoord), tel)) + '</p>' +
      '<div class="vw-balk" aria-hidden="true"><div class="vw-balk__vulling" style="inline-size:' + pct + '%"></div></div></div>';
  }

  function vraagHtml(vid) {
    var v = D.vragen[vid];
    var opties = v.opties || R.STANDAARD;
    var gesteld = R.vraagGesteld(vid, antwoorden, D);
    var html = '<div class="vw-vraagblok" data-vw-vraag="' + vid + '"' + (gesteld ? '' : ' hidden') + '>';
    html += '<fieldset class="vw-vraag"' + (v.hint ? ' aria-describedby="vw-hint-' + vid + '"' : '') + '>';
    html += '<legend><span class="vw-code">' + esc(vid) + '</span> <span class="vw-vraag__tekst">' + esc(t(v.vraag)) + '</span></legend>';
    if (v.hint) html += '<p class="vw-hint" id="vw-hint-' + vid + '">' + inline(t(v.hint)) + '</p>';
    html += '<div class="vw-opties' + (v.opties ? ' vw-opties--lijst' : '') + '">';
    for (var k = 0; k < opties.length; k++) {
      var o = opties[k];
      html += '<label class="vw-optie"><input type="radio" name="vw-' + vid + '" value="' + esc(o) + '" data-vraag="' + vid + '" autocomplete="off"' +
        (antwoorden[vid] === o ? ' checked' : '') + '><span>' + esc(t(D.opties[o])) + '</span></label>';
    }
    html += '</div>';
    if (v.gespreksvraag) html += '<p class="vw-gesprek"><span class="vw-gesprek__label">' + esc(t(ui.gespreksvraag)) + ':</span> ' + inline(t(v.gespreksvraag)) + '</p>';
    if (v.waarom) html += '<details class="vw-waarom"><summary>' + esc(t(ui.waarom)) + '</summary><p>' + inline(t(v.waarom)) + '</p></details>';
    return html + '</fieldset></div>';
  }

  function noodNodig() {
    var a = antwoorden[D.regels.gevaar];
    return a === 'ja' || a === 'onbekend';
  }
  function noodHtml() {
    return '<section class="vw-nood" aria-labelledby="vw-nood-kop">' + kop(3, t(D.nood.titel), ' id="vw-nood-kop" class="vw-nood__kop"') +
      '<p>' + inline(t(D.nood.tekst)) + '</p>' + orgKaarten(D.nood.contacten) + '</section>';
  }

  function navHtml() {
    var vorige = buur(-1);
    var volgende = buur(1);
    var html = '<div class="vw-nav">';
    html += vorige ? '<button type="button" class="knop knop--licht" data-actie="vorige">' + esc(t(ui.vorige)) + '</button>' : '<span></span>';
    if (volgende) html += '<button type="button" class="knop knop--goud" data-actie="volgende">' + esc(t(volgende.type === 'uitkomst' ? ui.naarUitkomst : ui.volgende)) + '</button>';
    return html + '</div>';
  }

  function schermVragen(s) {
    var html = titelHtml(t(s.titel));
    html += voortgangHtml(telling(s));
    if (s.id === 'vooraf') html += '<p class="vw-klein">' + esc(t(ui.nietBeantwoordMelding)) + '</p>';
    if (s.intro) html += '<p class="vw-intro">' + inline(t(s.intro)) + '</p>';
    if (s.element) html += '<p class="vw-element">' + inline(t(s.element)) + '</p>';
    for (var k = 0; k < s.vragen.length; k++) {
      html += vraagHtml(s.vragen[k]);
      if (s.vragen[k] === D.regels.gevaar) html += '<div class="vw-noodplek" data-vw-nood>' + (noodNodig() ? noodHtml() : '') + '</div>';
    }
    return html + navHtml();
  }

  function schermKortpad() {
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
    html += '<div class="vw-nav"><button type="button" class="knop knop--licht" data-actie="vorige">' + esc(t(ui.vorige)) + '</button>' +
      '<button type="button" class="knop knop--goud" data-actie="volgende">' + esc(t(ui.verderMetVragen)) + '</button></div>';
    return html;
  }

  function codeLijst(ids) {
    var html = '<ul class="vw-codes">';
    for (var k = 0; k < ids.length; k++) html += '<li><span class="vw-code">' + esc(ids[k]) + '</span> ' + esc(t(D.vragen[ids[k]].kort)) + '</li>';
    return html + '</ul>';
  }
  function melding(titel, tekst, punten) {
    return '<section class="vw-melding">' + kop(3, t(titel)) + (tekst ? '<p>' + inline(t(tekst)) + '</p>' : '') + (punten ? lijst(punten) : '') + '</section>';
  }
  function antwoordTekst(vid) {
    if (!R.vraagGesteld(vid, antwoorden, D)) return t(ui.nietGesteld);
    var a = antwoorden[vid];
    if (!a) return D.vragen[vid].opties ? t(ui.geenWerkveld) : t(ui.nietBeantwoord);
    return t(D.opties[a]);
  }

  function schermUitkomst() {
    var u = R.beoordeel(antwoorden, D);
    var U = D.uitkomst;
    var V = D.vervolg;
    var html = titelHtml(t(U.titel));

    // Kop voor de print
    html += '<div class="vw-printkop"><p class="vw-printkop__titel">' + esc(t(ui.printKop)) + '</p><dl>' +
      '<dt>' + esc(t(ui.printDatum)) + '</dt><dd>' + esc(datumVandaag()) + '</dd>' +
      '<dt>' + esc(t(ui.printWerkveld)) + '</dt><dd>' + esc(antwoordTekst(D.regels.werkveld)) + '</dd>' +
      '<dt>' + esc(t(ui.printLeeftijd)) + '</dt><dd>' + esc(antwoordTekst(D.regels.leeftijd)) + '</dd>' +
      '<dt>' + esc(t(ui.printVersie)) + '</dt><dd>' + esc(D.versie) + '</dd></dl></div>';

    html += '<p class="vw-intro">' + inline(t(U.intro)) + '</p>';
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
    if (u.nietBeantwoord) html += '<p class="vw-klein">' + esc(vul(t(U.onbeantwoord), { n: u.nietBeantwoord })) + '</p>';

    // Waarom deze uitkomst?
    html += '<section class="vw-sectie">' + kop(3, t(U.waaromKop));
    html += '<div class="tabel-wrapper" tabindex="0" role="region" aria-label="' + esc(t(U.waaromKop)) + '"><table class="vw-tabel"><thead><tr>' +
      '<th scope="col">' + esc(t(D.regelsUitleg.kolomOnderdeel)) + '</th><th scope="col">' + esc(t(ui.kolomStatus)) + '</th>' +
      '<th scope="col">' + esc(t(ui.jaBij)) + '</th><th scope="col">' + esc(t(ui.criterium)) + '</th></tr></thead><tbody>';
    for (var s = 0; s < D.stappen.length; s++) {
      var st = D.stappen[s];
      if (!st.onderdeel) continue;
      var o = u.onderdelen[st.onderdeel];
      var ja = o.ja.length ? codeLijst(o.ja) : '';
      if (o.kanWeigeren) ja += '<p>' + esc(t(U.werkKanWeigeren)) + '</p>';
      html += '<tr><th scope="row">' + esc(t(st.titel)) + '</th><td><span class="vw-status vw-status--' + o.status + '">' + esc(t(ui.status[o.status])) + '</span></td>' +
        '<td>' + ja + '</td><td>' + inline(t(st.element)) + '</td></tr>';
    }
    html += '</tbody></table></div></section>';

    // Hierover weet je nog te weinig
    html += '<section class="vw-sectie">' + kop(3, t(U.onbekendKop));
    if (u.onbekend.length) {
      html += '<p>' + esc(t(U.onbekendIntro)) + '</p><ul class="vw-onbekend">';
      for (var q = 0; q < u.onbekend.length; q++) {
        var v = D.vragen[u.onbekend[q]];
        html += '<li><p class="vw-onbekend__vraag"><span class="vw-code">' + esc(u.onbekend[q]) + '</span> ' + esc(t(v.vraag)) + '</p>' +
          (v.gespreksvraag ? '<p class="vw-gesprek"><span class="vw-gesprek__label">' + esc(t(ui.gespreksvraag)) + ':</span> ' + inline(t(v.gespreksvraag)) + '</p>' : '') + '</li>';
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

    // Antwoorden
    html += '<section class="vw-sectie vw-antwoorden">' + kop(3, t(ui.antwoordenKop)) +
      '<div class="tabel-wrapper" tabindex="0" role="region" aria-label="' + esc(t(ui.antwoordenKop)) + '"><table class="vw-tabel"><thead><tr>' +
      '<th scope="col">' + esc(t(ui.vraag)) + '</th><th scope="col">' + esc(t(ui.antwoord)) + '</th></tr></thead>';
    for (var p = 0; p < D.stappen.length; p++) {
      var stap = D.stappen[p];
      if (!stap.vragen) continue;
      html += '<tbody><tr><th colspan="2" scope="colgroup" class="vw-tabel__groep">' + esc(t(stap.titel)) + '</th></tr>';
      for (var w = 0; w < stap.vragen.length; w++) {
        var vid = stap.vragen[w];
        html += '<tr><td><span class="vw-code">' + esc(vid) + '</span> ' + esc(t(D.vragen[vid].vraag)) + '</td><td>' + esc(antwoordTekst(vid)) + '</td></tr>';
      }
      html += '</tbody>';
    }
    html += '</table></div></section>';

    html += '<p class="vw-privacy"><strong>' + esc(t(ui.printPrivacy)) + '</strong></p>';

    // Knoppen
    html += '<div class="vw-acties vw-acties--uitkomst">' +
      '<button type="button" class="knop knop--goud" data-actie="print">' + esc(t(ui.afdrukken)) + '</button>' +
      '<button type="button" class="knop knop--licht" data-actie="aanpassen">' + esc(t(ui.aanpassen)) + '</button>' +
      '<button type="button" class="knop knop--licht" data-actie="opnieuw" aria-expanded="false" aria-controls="vw-bevestig">' + esc(t(ui.opnieuw)) + '</button></div>' +
      '<div class="vw-bevestig" id="vw-bevestig" hidden><p>' + esc(t(ui.opnieuwBevestig)) + '</p><div class="vw-acties">' +
      '<button type="button" class="knop knop--rood" data-actie="wis">' + esc(t(ui.opnieuwJa)) + '</button>' +
      '<button type="button" class="knop knop--licht" data-actie="annuleer">' + esc(t(ui.annuleren)) + '</button></div></div>';
    return html;
  }

  /* ---------- Interactie ---------- */
  function bijwerken(vid) {
    var s = stapPerId(huidig);
    if (!s || s.type !== 'vragen') return;
    var erbij = [];
    var weg = [];
    for (var k = 0; k < s.vragen.length; k++) {
      var q = s.vragen[k];
      var blok = scherm.querySelector('[data-vw-vraag="' + q + '"]');
      if (!blok) continue;
      var gesteld = R.vraagGesteld(q, antwoorden, D);
      if (gesteld === blok.hidden) {
        blok.hidden = !gesteld;
        (gesteld ? erbij : weg).push(q);
      }
    }
    if (erbij.length) meld(vul(t(ui.vragenErbij), { ids: erbij.join(', ') }));
    else if (weg.length) meld(vul(t(ui.vragenWeg), { ids: weg.join(', ') }));

    if (vid === D.regels.gevaar) {
      var plek = scherm.querySelector('[data-vw-nood]');
      var nodig = noodNodig();
      if (plek && nodig !== !!plek.firstChild) {
        plek.innerHTML = nodig ? noodHtml() : '';
        nieuweTabs(plek);
        if (nodig) meld(t(D.nood.titel) + '. ' + t(D.nood.tekst));
      }
    }
    var vg = scherm.querySelector('[data-vw-voortgang]');
    if (vg) vg.outerHTML = voortgangHtml(telling(s));
    tekenNav();
  }

  app.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || el.type !== 'radio' || !el.getAttribute('data-vraag')) return;
    var vid = el.getAttribute('data-vraag');
    antwoorden[vid] = el.value;
    bijwerken(vid);
  });

  function printen() {
    document.body.classList.add('vw-printen');
    window.print();
  }
  window.addEventListener('beforeprint', function () {
    if (huidig === 'uitkomst') document.body.classList.add('vw-printen');
  });
  window.addEventListener('afterprint', function () {
    document.body.classList.remove('vw-printen');
  });

  app.addEventListener('click', function (e) {
    var knop = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!knop || !app.contains(knop)) return;
    var naar = knop.getAttribute('data-naar');
    var actie = knop.getAttribute('data-actie');
    var doel;
    if (naar) {
      gaNaar(naar);
    } else if (actie === 'volgende' || actie === 'vorige') {
      doel = buur(actie === 'volgende' ? 1 : -1);
      if (doel) gaNaar(doel.id);
    } else if (actie === 'print') {
      printen();
    } else if (actie === 'aanpassen') {
      gaNaar(zichtbareStappen()[1].id);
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
      gaNaar('start');
      meld(t(ui.gewist));
    }
  });

  // Antwoorden niet laten terugkomen via de terug-knop van de browser (bfcache)
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      antwoorden = {};
      gaNaar('start', true);
    }
  });

  gaNaar('start', true);
})();
