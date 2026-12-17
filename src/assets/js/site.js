/*
 * Algemene functies van de site. Gewoon JavaScript, geen modules (werkt ook via file://).
 * - Snel weg: knop "Website sluiten" en twee keer Esc → location.replace()
 * - Menu op kleine schermen
 * - Voorlezen met een lokale stem (geen tekst naar een server)
 * - Hulpwijzer: hulp in passende volgorde, zonder score
 * - Kennisbank: zoeken in de onderwerpen (alleen in de pagina zelf)
 * Er wordt niets opgeslagen: geen cookies, localStorage of sessionStorage.
 */
(function () {
  'use strict';
  var cfg = window.VW_CONFIG || {};
  var doc = document;

  /* ---------- Snel weg ---------- */
  function snelWeg(e) {
    if (e) e.preventDefault();
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (err) { /* negeren */ }
    doc.body.style.visibility = 'hidden';
    doc.title = '';
    window.location.replace(cfg.quickExitUrl || 'https://www.knmi.nl/nederland-nu/weer/verwachtingen');
  }
  var knoppen = doc.querySelectorAll('[data-snelweg]');
  for (var i = 0; i < knoppen.length; i++) knoppen[i].addEventListener('click', snelWeg);

  var laatsteEsc = 0;
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' && e.key !== 'Esc') return;
    var nu = Date.now();
    if (nu - laatsteEsc < 1000) snelWeg(e);
    laatsteEsc = nu;
  });

  /* ---------- Menu ---------- */
  var menuknop = doc.querySelector('.menuknop');
  var menu = doc.getElementById('hoofdmenu');
  if (menuknop && menu) {
    menuknop.addEventListener('click', function () {
      var open = menuknop.getAttribute('aria-expanded') === 'true';
      menuknop.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('is-open', !open);
    });
  }

  /* Taalkeuze sluiten met Esc of bij klik buiten het menu */
  var taal = doc.querySelector('.taalkeuze__menu');
  if (taal) {
    doc.addEventListener('click', function (e) {
      if (taal.open && !taal.contains(e.target)) taal.open = false;
    });
    taal.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && taal.open) {
        taal.open = false;
        taal.querySelector('summary').focus();
      }
    });
  }

  /* ---------- Voorlezen (alleen lokale stemmen) ---------- */
  var voorleesKnoppen = doc.querySelectorAll('[data-voorlees]');
  if (voorleesKnoppen.length && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
    var paginaTaal = (doc.documentElement.lang || 'nl').toLowerCase();
    var stem = null;

    var kiesStem = function () {
      var stemmen = window.speechSynthesis.getVoices() || [];
      stem = null;
      for (var s = 0; s < stemmen.length; s++) {
        var v = stemmen[s];
        if (v.localService === true && v.lang && v.lang.toLowerCase().indexOf(paginaTaal) === 0) {
          stem = v;
          break;
        }
      }
      for (var k = 0; k < voorleesKnoppen.length; k++) voorleesKnoppen[k].hidden = !stem;
    };
    kiesStem();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', kiesStem);
    } else {
      window.speechSynthesis.onvoiceschanged = kiesStem;
    }

    var tekstVanPagina = function () {
      var main = doc.getElementById('inhoud');
      if (!main) return '';
      var kloon = main.cloneNode(true);
      var weg = kloon.querySelectorAll('button, .kruimelpad, script, .sr-only, .vw-zonderjs, input');
      for (var w = 0; w < weg.length; w++) weg[w].parentNode.removeChild(weg[w]);
      return (kloon.innerText || kloon.textContent || '').replace(/\s+\n/g, '\n').trim();
    };

    var zetKnop = function (knop, bezig) {
      knop.setAttribute('aria-pressed', bezig ? 'true' : 'false');
      var label = knop.querySelector('span');
      if (label) label.textContent = bezig ? knop.getAttribute('data-tekst-stop') : knop.getAttribute('data-tekst-start');
    };

    for (var k = 0; k < voorleesKnoppen.length; k++) {
      (function (knop) {
        zetKnop(knop, false);
        knop.addEventListener('click', function () {
          if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            zetKnop(knop, false);
            return;
          }
          if (!stem) return;
          // Lees in stukken: lange teksten worden door sommige browsers afgekapt.
          var stukken = tekstVanPagina().split(/\n+/).filter(function (x) { return x.trim(); });
          var n = 0;
          var volgende = function () {
            if (n >= stukken.length) {
              zetKnop(knop, false);
              return;
            }
            var u = new SpeechSynthesisUtterance(stukken[n++]);
            u.voice = stem;
            u.lang = stem.lang;
            u.onend = volgende;
            u.onerror = function () { zetKnop(knop, false); };
            window.speechSynthesis.speak(u);
          };
          zetKnop(knop, true);
          volgende();
        });
      })(voorleesKnoppen[k]);
    }
    window.addEventListener('pagehide', function () { window.speechSynthesis.cancel(); });
  }

  /* ---------- Hulpwijzer: hulp in passende volgorde ---------- */
  var hulpwijzers = doc.querySelectorAll('[data-hulpwijzer]');
  for (var h = 0; h < hulpwijzers.length; h++) {
    (function (hw) {
      var form = hw.querySelector('form');
      var lijst = hw.querySelector('.hw__lijst');
      var melding = hw.querySelector('[data-hw-melding]');
      if (!form || !lijst) return;
      var kaarten = Array.prototype.slice.call(lijst.children);

      var sorteer = function () {
        var tags = {};
        var invoer = form.querySelectorAll('input:checked');
        for (var x = 0; x < invoer.length; x++) {
          var t = (invoer[x].getAttribute('data-tags') || '').split(' ');
          for (var y = 0; y < t.length; y++) if (t[y]) tags[t[y]] = true;
        }
        var heeftAntwoord = invoer.length > 0;
        var score = function (kaart) {
          var s = Number(kaart.getAttribute('data-basis')) || 0;
          var extra = {};
          try { extra = JSON.parse(kaart.getAttribute('data-tags') || '{}'); } catch (err) { extra = {}; }
          for (var tag in extra) if (Object.prototype.hasOwnProperty.call(extra, tag) && tags[tag]) s += extra[tag];
          return s;
        };
        var volgorde = kaarten.slice().sort(function (a, b) {
          var verschil = score(b) - score(a);
          if (verschil !== 0) return verschil;
          return Number(a.getAttribute('data-volgorde')) - Number(b.getAttribute('data-volgorde'));
        });
        for (var z = 0; z < volgorde.length; z++) {
          lijst.appendChild(volgorde[z]);
          volgorde[z].classList.toggle('is-bovenaan', heeftAntwoord && z === 0);
        }
        if (melding) melding.textContent = heeftAntwoord ? melding.getAttribute('data-hw-melding') : '';
      };
      form.addEventListener('change', sorteer);
      form.addEventListener('reset', function () { window.setTimeout(sorteer, 0); });
      sorteer();
    })(hulpwijzers[h]);
  }

  /* ---------- Kennisbank: zoeken in de onderwerpen ---------- */
  var kbZoek = doc.querySelector('[data-kb-zoek]');
  var kbItems = doc.querySelectorAll('[data-kb-item]');
  if (kbZoek && kbItems.length) {
    var kbVeld = kbZoek.querySelector('input');
    var kbStatus = kbZoek.querySelector('[data-kb-zoekstatus]');
    // Moet precies gelijk zijn aan zoekPlat() in src/templates/componenten.js
    var plat = function (s) {
      s = String(s || '').toLowerCase();
      if (s.normalize) s = s.normalize('NFD');
      return s
        .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u06d6-\u06ed\u200c\u200d\u0640]/g, '')
        .replace(/[\u064a\u0649]/g, '\u06cc')
        .replace(/\u0643/g, '\u06a9')
        .replace(/\u0629/g, '\u0647')
        .replace(/\u0131/g, 'i');
    };
    var filter = function () {
      var woorden = plat(kbVeld.value).split(/[^0-9a-z\u00c0-\uffff'-]+|[\u060c\u061b\u061f\u066a-\u066d\u06d4\u2000-\u206f]+/).filter(function (w) { return w; });
      var aantal = 0;
      for (var q = 0; q < kbItems.length; q++) {
        var tekst = ' ' + (kbItems[q].getAttribute('data-zoektekst') || '') + ' ';
        var past = true;
        for (var r = 0; r < woorden.length && past; r++) past = tekst.indexOf(woorden[r]) !== -1;
        kbItems[q].hidden = !past;
        if (past) aantal++;
      }
      if (!woorden.length) kbStatus.textContent = '';
      else if (aantal === 0) kbStatus.textContent = kbZoek.getAttribute('data-tekst-geen');
      else if (aantal === 1) kbStatus.textContent = kbZoek.getAttribute('data-tekst-een');
      else kbStatus.textContent = kbZoek.getAttribute('data-tekst-meer').replace('{n}', String(aantal));
    };
    kbVeld.addEventListener('input', filter);
    kbVeld.addEventListener('search', filter);
    kbZoek.hidden = false;
    if (kbVeld.value) filter();
  }

  /* ---------- Print: uitklapblokken openen ---------- */
  var dichtBijPrint = [];
  window.addEventListener('beforeprint', function () {
    var ds = doc.querySelectorAll('details:not([open])');
    for (var d = 0; d < ds.length; d++) {
      if (ds[d].closest && ds[d].closest('.taalkeuze')) continue;
      ds[d].open = true;
      dichtBijPrint.push(ds[d]);
    }
  });
  window.addEventListener('afterprint', function () {
    while (dichtBijPrint.length) dichtBijPrint.pop().open = false;
  });
})();
