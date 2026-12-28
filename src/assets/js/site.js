/*
 * Algemene functies van de site. Gewoon JavaScript, geen modules (werkt ook via file://).
 * - Snel weg: knop "Website sluiten" en twee keer Esc → location.replace()
 * - Menu op kleine schermen, en het submenu onder de drie knoppen in de kop
 * - Meer talen: de pagina openen in Google Vertalen (pas na een klik)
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
    window.location.replace(cfg.quickExitUrl || 'https://www.google.com/');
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

  /* Submenu onder de drie knoppen in de kop. Breed scherm: open met de muis erop, met het pijltje of met het
     toetsenbord. Smal scherm: open en dicht met het pijltje. Eén keer Esc sluit het submenu. */
  var blokken = doc.querySelectorAll('.tabblok');
  var wacht = null;
  function zetSubmenu(blok, open) {
    var knop = blok.querySelector('.tabblok__meer');
    if (!knop) return;
    blok.classList.toggle('is-open', open);
    knop.setAttribute('aria-expanded', String(open));
  }
  function sluitSubmenus(behalve) {
    for (var b = 0; b < blokken.length; b++) if (blokken[b] !== behalve) zetSubmenu(blokken[b], false);
  }
  function breedScherm() {
    return window.matchMedia('(min-width: 64em)').matches;
  }
  function koppelSubmenu(blok) {
    var knop = blok.querySelector('.tabblok__meer');
    if (!knop) return;
    var metMuis = false;
    knop.addEventListener('click', function () {
      clearTimeout(wacht);
      // Staat het submenu al open door de muis? Dan laat een klik op het pijltje het open.
      var open = metMuis || !blok.classList.contains('is-open');
      metMuis = false;
      if (breedScherm()) sluitSubmenus(blok);
      zetSubmenu(blok, open);
    });
    blok.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse' || !breedScherm()) return;
      clearTimeout(wacht);
      // Kort wachten, zodat het submenu niet verspringt als de muis schuin over een andere knop gaat.
      wacht = setTimeout(function () {
        metMuis = !blok.classList.contains('is-open');
        sluitSubmenus(blok);
        zetSubmenu(blok, true);
      }, doc.querySelector('.tabblok.is-open') ? 180 : 60);
    });
    blok.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse' || !breedScherm()) return;
      clearTimeout(wacht);
      wacht = setTimeout(function () { metMuis = false; zetSubmenu(blok, false); }, 300);
    });
    blok.addEventListener('focusout', function (e) {
      if (breedScherm() && e.relatedTarget && !blok.contains(e.relatedTarget)) zetSubmenu(blok, false);
    });
  }
  for (var t = 0; t < blokken.length; t++) koppelSubmenu(blokken[t]);
  if (blokken.length) {
    doc.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' && e.key !== 'Esc') return;
      var open = doc.querySelector('.tabblok.is-open');
      if (!open) return;
      clearTimeout(wacht);
      if (open.contains(doc.activeElement)) open.querySelector('.tabblok__meer').focus();
      sluitSubmenus();
    });
    doc.addEventListener('click', function (e) {
      if (breedScherm() && !(e.target.closest && e.target.closest('.tabblok'))) sluitSubmenus();
    });
  }

  /* Meer talen: opent deze pagina in Google Vertalen. Pas na de klik gaat er iets naar Google. */
  var meer = doc.querySelector('[data-meertalen]');
  if (meer && cfg.meerTalen && cfg.meerTalen.length && cfg.basisUrl) {
    var keuze = meer.querySelector('select');
    var eigen = (meer.getAttribute('data-eigen') || '').split(',');
    for (var m = 0; m < cfg.meerTalen.length; m++) {
      if (eigen.indexOf(cfg.meerTalen[m][0]) !== -1) continue;
      var optie = doc.createElement('option');
      optie.value = cfg.meerTalen[m][0];
      optie.textContent = cfg.meerTalen[m][1];
      keuze.appendChild(optie);
    }
    meer.hidden = false;
    meer.querySelector('button').addEventListener('click', function () {
      if (!keuze.value) { keuze.focus(); return; }
      var adres = new URL(meer.getAttribute('data-pad'), cfg.basisUrl);
      // efroem.github.io → efroem-github-io.translate.goog (een streepje in de naam wordt twee streepjes)
      var host = adres.hostname.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog';
      window.location.href = 'https://' + host + adres.pathname + '?_x_tr_sl=nl&_x_tr_tl=' + encodeURIComponent(keuze.value) + '&_x_tr_hl=nl';
    });
    // De rij met talen in de pagina zelf: "Meer talen" opent de taalkeuze in de kop.
    var rijMeer = doc.querySelector('[data-taalrij-meer]');
    var taalMenu = doc.querySelector('.taalkeuze__menu');
    if (rijMeer && taalMenu) {
      rijMeer.hidden = false;
      rijMeer.querySelector('button').addEventListener('click', function (e) {
        e.stopPropagation(); // anders telt dit als een klik buiten het menu en gaat het meteen weer dicht
        taalMenu.open = true;
        keuze.focus();
      });
    }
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
      var weg = kloon.querySelectorAll('button, .kruimelpad, .taalrij, script, .sr-only, .vw-zonderjs, input');
      for (var w = 0; w < weg.length; w++) weg[w].parentNode.removeChild(weg[w]);
      return (kloon.innerText || kloon.textContent || '').replace(/\s+\n/g, '\n').trim();
    };

    // Alle voorleesknoppen tonen dezelfde stand.
    var zetKnoppen = function (bezig) {
      for (var b = 0; b < voorleesKnoppen.length; b++) {
        var knop = voorleesKnoppen[b];
        knop.setAttribute('aria-pressed', bezig ? 'true' : 'false');
        var label = knop.querySelector('span');
        if (label) label.textContent = bezig ? knop.getAttribute('data-tekst-stop') : knop.getAttribute('data-tekst-start');
      }
    };

    // Elke start krijgt een eigen nummer. Na "stop" hoort een zin bij een oude ronde:
    // die mag niets meer doen. Chrome en Edge sturen na cancel() namelijk nog een "end"
    // naar de zin die bezig was; zonder dit nummer begon dan de volgende zin.
    var ronde = 0;
    var bezig = false;

    var stopVoorlezen = function () {
      ronde++;
      bezig = false;
      try { window.speechSynthesis.cancel(); } catch (err) { /* negeren */ }
      zetKnoppen(false);
    };

    var startVoorlezen = function () {
      if (!stem) return;
      // Lees in stukken: lange teksten worden door sommige browsers afgekapt.
      var stukken = tekstVanPagina().split(/\n+/).filter(function (x) { return x.trim(); });
      if (!stukken.length) return;
      try { window.speechSynthesis.cancel(); } catch (err) { /* negeren */ }
      var mijnRonde = ++ronde;
      var n = 0;
      var volgende = function () {
        if (mijnRonde !== ronde) return;
        if (n >= stukken.length) {
          bezig = false;
          zetKnoppen(false);
          return;
        }
        var u = new SpeechSynthesisUtterance(stukken[n++]);
        u.voice = stem;
        u.lang = stem.lang;
        u.onend = volgende;
        u.onerror = function () {
          if (mijnRonde === ronde) stopVoorlezen();
        };
        window.speechSynthesis.speak(u);
      };
      bezig = true;
      zetKnoppen(true);
      volgende();
    };

    zetKnoppen(false);
    for (var k = 0; k < voorleesKnoppen.length; k++) {
      voorleesKnoppen[k].addEventListener('click', function () {
        if (bezig) stopVoorlezen();
        else startVoorlezen();
      });
    }
    window.addEventListener('pagehide', stopVoorlezen);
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
