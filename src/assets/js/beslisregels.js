/*
 * Beslisregels en route van de vragenwijzer (CONCEPT, te toetsen door een juridisch expert).
 *
 * Pure functies, geen opslag en geen DOM:
 * - route(antwoorden, data): welke vragen en schermen de vragenwijzer stelt, in welke volgorde;
 * - beoordeel(antwoorden, data): de uitkomst, met alleen de vragen op de route;
 * - beoordeelAlles(antwoorden, data): de uitkomst als alle vragen beantwoord zouden zijn (voor de tests).
 * De vragen, de volgorde en de drempels staan in src/data/vragenwijzer.js.
 * Uitleg in gewone taal: docs/beslisregels.md en de pagina "Zo werkt de vragenwijzer".
 *
 * Afspraken:
 * - "weet ik (nog) niet" telt nooit als "nee". Een vraag zonder antwoord telt als "weet ik (nog) niet".
 * - Een vraag met "alleenAls" telt alleen mee als hij gesteld is (bijvoorbeeld W5 en W6).
 * - Route, deel A: zodra deel A "sterk" is, vallen de andere vragen van deel A weg (behalve nietOverslaan).
 * - Route, deel B: een vraag valt weg als geen enkel antwoord de uitkomst van deel B nog kan veranderen,
 *   wat de open vragen (geen antwoord of "weet ik (nog) niet") ook blijken te zijn. Zo verandert de kortere
 *   route de uitkomst nooit (zie tests/unit/route.test.js).
 */
(function (root) {
  'use strict';

  var STANDAARD = ['ja', 'nee', 'onbekend'];
  var UITKOMSTEN_B = ['geen', 'mogelijk', 'sterk'];

  function isOnbekend(a) {
    return a === undefined || a === null || a === '' || a === 'onbekend';
  }
  function heeftAntwoord(a) {
    return a !== undefined && a !== null && a !== '';
  }

  function bevat(lijst, x) {
    return lijst.indexOf(x) !== -1;
  }

  /** Klopt de voorwaarde (alleenAls) van deze vraag? Een vraag zonder antwoord voldoet niet. */
  function vraagGesteld(id, antwoorden, data) {
    var v = data.vragen[id];
    if (!v) return false;
    if (!v.alleenAls) return true;
    for (var i = 0; i < v.alleenAls.vragen.length; i++) {
      if (bevat(v.alleenAls.antwoorden, antwoorden[v.alleenAls.vragen[i]])) return true;
    }
    return false;
  }

  /** Jonger dan 18, of leeftijd onbekend: dan gelden de regels voor minderjarigen. */
  function minderjarig(antwoorden, data) {
    var a = antwoorden[data.regels.leeftijd];
    return isOnbekend(a) || bevat(data.regels.minderjarigBij, a);
  }

  /** Is dit een vraag met de antwoorden ja / nee / weet ik (nog) niet? */
  function isJaNee(id, data) {
    var v = data.vragen[id];
    return !!v && !v.opties;
  }

  /** Status van een groep vragen: aanwijzing (minstens één ja), onbekend of geen. */
  function statusVragen(ids, antwoorden, gesteld) {
    var ja = [];
    var onbekend = [];
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      if (!gesteld(id)) continue;
      var a = antwoorden[id];
      if (a === 'ja') ja.push(id);
      else if (isOnbekend(a)) onbekend.push(id);
    }
    return {
      status: ja.length ? 'aanwijzing' : onbekend.length ? 'onbekend' : 'geen',
      ja: ja,
      onbekend: onbekend
    };
  }

  /**
   * Werk en diensten.
   * 18+: aanwijzing = werk of diensten (W0) ja én W6 (kan niet weigeren) ja.
   * Minderjarig: aanwijzing = W0 ja én (W6 ja of W5 ja); er hoeft geen middel te zijn.
   * Onbekend = W0 ja, maar de beslissende vraag is onbekend; of W0 onbekend.
   * W5 (veel uren, elke dag, lange tijd) is daarnaast een vlag voor de ernst.
   */
  function statusWerk(def, antwoorden, gesteld, minder) {
    var vormen = statusVragen(def.vormen, antwoorden, gesteld);
    var extra = statusVragen([def.ernst, def.weigeren], antwoorden, gesteld);
    var w5 = gesteld(def.ernst) ? antwoorden[def.ernst] : 'nee';
    var w6 = gesteld(def.weigeren) ? antwoorden[def.weigeren] : 'nee';
    var vormJa = vormen.ja.length > 0;
    var beslissend = minder ? [w6, w5] : [w6];
    var aanwijzing = false;
    var beslissendOnbekend = false;
    for (var i = 0; i < beslissend.length; i++) {
      if (beslissend[i] === 'ja') aanwijzing = true;
      else if (isOnbekend(beslissend[i])) beslissendOnbekend = true;
    }
    aanwijzing = vormJa && aanwijzing;
    var status;
    if (aanwijzing) status = 'aanwijzing';
    else if (vormJa && beslissendOnbekend) status = 'onbekend';
    else if (!vormJa && vormen.onbekend.length) status = 'onbekend';
    else status = 'geen';
    return {
      status: status,
      ja: vormen.ja.concat(extra.ja),
      onbekend: vormen.onbekend.concat(extra.onbekend),
      vormJa: vormJa,
      ernst: w5 === 'ja',
      kanWeigeren: vormJa && status === 'geen'
    };
  }

  /** Alle vragen in de volgorde van de stappen. */
  function alleVragen(data) {
    var ids = [];
    for (var i = 0; i < data.stappen.length; i++) {
      var s = data.stappen[i];
      if (s.vragen) ids = ids.concat(s.vragen);
    }
    return ids;
  }

  /** Deel A: sterk (de zware vraag ja, of minstens "sterkVanaf" keer ja), enkele of geen. */
  function deelAUit(antwoorden, data, gesteld) {
    var r = data.regels.deelA;
    var a = statusVragen(r.vragen, antwoorden, gesteld);
    var zwaar = false;
    for (var i = 0; i < a.ja.length; i++) if (bevat(r.zwaar, a.ja[i])) zwaar = true;
    return {
      uitkomst: zwaar || a.ja.length >= r.sterkVanaf ? 'sterk' : a.ja.length ? 'enkele' : 'geen',
      ja: a.ja,
      onbekend: a.onbekend
    };
  }

  /** Deel B: status per onderdeel en de uitkomst (sterk, mogelijk of geen). */
  function deelBUit(antwoorden, data, gesteld, deelASterk, minder) {
    var r = data.regels;
    var o = {};
    var namen = Object.keys(r.onderdelen);
    for (var j = 0; j < namen.length; j++) {
      var def = r.onderdelen[namen[j]];
      o[namen[j]] = def.vormen ? statusWerk(def, antwoorden, gesteld, minder) : statusVragen(def.vragen, antwoorden, gesteld);
    }
    function is(naam, status) {
      return o[naam].status === status;
    }
    function aantal(lijst, status) {
      var n = 0;
      for (var k = 0; k < lijst.length; k++) if (is(lijst[k], status)) n++;
      return n;
    }

    var werk = is('werk', 'aanwijzing');
    var voordeelOfErnst = is('voordeel', 'aanwijzing') || o.werk.ernst;
    var sterk = minder
      ? werk && voordeelOfErnst
      : werk && aantal(r.sterk.uit, 'aanwijzing') >= r.sterk.aantal && voordeelOfErnst;

    var redenen = [];
    if (sterk) {
      redenen.push(minder ? 'sterkMinderjarig' : 'sterk');
    } else {
      var m = r.mogelijk;
      // (a) aanwijzing bij werk en diensten
      if (werk) redenen.push('a');
      // (b) onbekend bij minstens twee onderdelen, waaronder werk of voordeel
      if (aantal(namen, 'onbekend') >= m.onbekendVanaf && aantal(m.onbekendWaaronder, 'onbekend') > 0) redenen.push('b');
      // (c) deel A sterk én geld of iets anders betaald bij het huwelijk
      if (deelASterk && gesteld(m.geldBijHuwelijk) && antwoorden[m.geldBijHuwelijk] === 'ja') redenen.push('c');
      // (d) werk onbekend terwijl er werk of diensten zijn, plus een aanwijzing bij een ander onderdeel
      if (is('werk', 'onbekend') && o.werk.vormJa && aantal(m.naastOnbekendWerk, 'aanwijzing') > 0) redenen.push('d');
    }
    return { uitkomst: sterk ? 'sterk' : redenen.length ? 'mogelijk' : 'geen', redenen: redenen, onderdelen: o };
  }

  /* ---------- Route ---------- */

  /** De vragen van deel B (stappen met een onderdeel), in volgorde. */
  function vragenDeelB(data) {
    var ids = [];
    for (var i = 0; i < data.stappen.length; i++) {
      var s = data.stappen[i];
      if (s.onderdeel && s.vragen) ids = ids.concat(s.vragen);
    }
    return ids;
  }

  // Uitkomst van deel B per combinatie van antwoorden (0 = nee, 1 = ja, 2 = onbekend), per data-object bewaard
  var WAARDEN = ['nee', 'ja', 'onbekend'];
  var geheugen = typeof WeakMap === 'function' ? new WeakMap() : null;

  function rekenhulp(data) {
    var h = geheugen && geheugen.get(data);
    if (h) return h;
    var ids = vragenDeelB(data);
    var aantal = Math.pow(3, ids.length);
    h = { ids: ids, aantal: aantal, tabel: new Int8Array(aantal * 4) };
    if (geheugen) geheugen.set(data, h);
    return h;
  }

  function uitkomstCode(h, data, index, deelASterk, minder) {
    var plek = index * 4 + (deelASterk ? 2 : 0) + (minder ? 1 : 0);
    var c = h.tabel[plek];
    if (c) return c;
    var wereld = {};
    var rest = index;
    for (var k = 0; k < h.ids.length; k++) {
      wereld[h.ids[k]] = WAARDEN[rest % 3];
      rest = Math.floor(rest / 3);
    }
    var b = deelBUit(wereld, data, function (id) {
      return vraagGesteld(id, wereld, data);
    }, deelASterk, minder);
    c = UITKOMSTEN_B.indexOf(b.uitkomst) + 1;
    h.tabel[plek] = c;
    return c;
  }

  /**
   * Kan het antwoord op deze vraag van deel B de uitkomst nog veranderen?
   * vast: antwoorden die vaststaan (ja of nee, eerder op de route). Alle andere vragen van deel B zijn open.
   */
  function nodigInDeelB(id, vast, opties, data) {
    var h = rekenhulp(data);
    var positie = h.ids.indexOf(id);
    var basis = 0;
    var open = [];
    for (var k = 0; k < h.ids.length; k++) {
      var q = h.ids[k];
      var a = vast[q];
      if (k === positie) continue;
      if (a === 'ja' || a === 'nee') basis += (a === 'ja' ? 1 : 0) * Math.pow(3, k);
      else if (data.vragen[q].alleenAls && !onbepaaldeVoorwaarde(q, vast, data)) continue; // valt zeker weg: telt als nee
      else open.push(Math.pow(3, k));
    }
    var stap = Math.pow(3, positie);
    var combinaties = Math.pow(3, open.length);
    for (var oi = 0; oi < opties.length; oi++) {
      var o = opties[oi];
      for (var c = 0; c < combinaties; c++) {
        var index = basis;
        var rest = c;
        for (var p = 0; p < open.length; p++) {
          index += (rest % 3) * open[p];
          rest = Math.floor(rest / 3);
        }
        var eerste = uitkomstCode(h, data, index, o.deelASterk, o.minder);
        if (uitkomstCode(h, data, index + stap, o.deelASterk, o.minder) !== eerste) return true;
        if (uitkomstCode(h, data, index + 2 * stap, o.deelASterk, o.minder) !== eerste) return true;
      }
    }
    return false;
  }

  /** Kan de voorwaarde (alleenAls) van deze vraag nog kloppen? Nee als alle vragen in de voorwaarde vaststaan en niet passen. */
  function onbepaaldeVoorwaarde(id, vast, data) {
    var v = data.vragen[id].alleenAls;
    for (var i = 0; i < v.vragen.length; i++) {
      var a = vast[v.vragen[i]];
      if (a !== 'ja' && a !== 'nee') return true;
      if (bevat(v.antwoorden, a)) return true;
    }
    return false;
  }

  /** Mogelijke waarden van "deel A sterk" en "minderjarig" voor de rekensom van deel B. */
  function optiesDeelB(bekend, data) {
    var r = data.regels;
    var gesteld = function (id) {
      return vraagGesteld(id, bekend, data);
    };
    var a = deelAUit(bekend, data, gesteld);
    var sterk = [a.uitkomst === 'sterk'];
    if (!sterk[0]) {
      var ja = a.ja.length;
      var openVragen = 0;
      var zwaarOpen = false;
      for (var i = 0; i < r.deelA.vragen.length; i++) {
        var id = r.deelA.vragen[i];
        var ant = bekend[id];
        if (ant === 'ja' || ant === 'nee') continue;
        if (data.vragen[id].alleenAls && !onbepaaldeVoorwaarde(id, bekend, data)) continue;
        openVragen++;
        if (bevat(r.deelA.zwaar, id)) zwaarOpen = true;
      }
      if (zwaarOpen || ja + openVragen >= r.deelA.sterkVanaf) sterk.push(true);
    }
    var minder = heeftAntwoord(bekend[r.leeftijd]) ? [minderjarig(bekend, data)] : [true, false];
    var uit = [];
    for (var s = 0; s < sterk.length; s++) for (var m = 0; m < minder.length; m++) uit.push({ deelASterk: sterk[s], minder: minder[m] });
    return uit;
  }

  /**
   * De route: welke vragen en schermen de vragenwijzer stelt, in volgorde.
   * Elke beslissing hangt alleen af van antwoorden eerder op de route.
   * @returns {{ vragen: string[], schermen: Object[], opRoute: Object, reden: Object, huidig: (string|null), stappen: Object }}
   *   reden per vraag die wegvalt: 'voorwaarde' (alleenAls), 'sterk' (deel A is al sterk) of 'nietNodig' (deel B).
   *   stappen per stap-id: 'overgeslagen' als geen enkele vraag van die stap op de route staat.
   */
  function route(antwoorden, data) {
    antwoorden = antwoorden || {};
    var r = data.regels;
    var bekend = {};
    var vragen = [];
    var schermen = [];
    var opRoute = {};
    var reden = {};
    var stappen = {};
    var huidig = null;
    var optiesB = null;
    for (var i = 0; i < data.stappen.length; i++) {
      var s = data.stappen[i];
      if (s.type === 'kortpad') {
        if (bevat(r.minderjarigBij, bekend[r.leeftijd])) schermen.push({ soort: 'kortpad', stap: s.id });
        continue;
      }
      if (!s.vragen) continue;
      var opDezeStap = 0;
      for (var j = 0; j < s.vragen.length; j++) {
        var id = s.vragen[j];
        var v = data.vragen[id];
        if (!vraagGesteld(id, bekend, data)) {
          reden[id] = 'voorwaarde';
          continue;
        }
        if (s.stopBijSterk && !v.nietOverslaan && deelAUit(bekend, data, function (q) {
          return vraagGesteld(q, bekend, data);
        }).uitkomst === 'sterk') {
          reden[id] = 'sterk';
          continue;
        }
        if (s.onderdeel) {
          if (!optiesB) optiesB = optiesDeelB(bekend, data);
          if (!nodigInDeelB(id, bekend, optiesB, data)) {
            reden[id] = 'nietNodig';
            continue;
          }
        }
        opRoute[id] = true;
        opDezeStap++;
        vragen.push(id);
        schermen.push({ soort: 'vraag', id: id, stap: s.id });
        if (heeftAntwoord(antwoorden[id])) bekend[id] = antwoorden[id];
        else if (!huidig) huidig = id;
        if (id === r.gevaar && (bekend[id] === 'ja' || bekend[id] === 'onbekend')) schermen.push({ soort: 'nood', stap: s.id });
      }
      if (!opDezeStap) stappen[s.id] = 'overgeslagen';
    }
    return { vragen: vragen, schermen: schermen, opRoute: opRoute, reden: reden, huidig: huidig, stappen: stappen };
  }

  /* ---------- Uitkomst ---------- */

  function bereken(antwoorden, data, gesteld, rt) {
    var r = data.regels;
    var minder = minderjarig(antwoorden, data);
    var a = deelAUit(antwoorden, data, gesteld);
    var b = deelBUit(antwoorden, data, gesteld, a.uitkomst === 'sterk', minder);

    // Onderdelen die helemaal wegvallen op de route
    if (rt) {
      for (var s = 0; s < data.stappen.length; s++) {
        var st = data.stappen[s];
        if (st.onderdeel && rt.stappen[st.id] === 'overgeslagen') b.onderdelen[st.onderdeel].overgeslagen = true;
      }
    }

    // Vragen die op "weet ik (nog) niet" staan of geen antwoord hebben (alleen gestelde ja/nee-vragen)
    var onbekend = [];
    var nietBeantwoord = 0;
    var ids = alleVragen(data);
    for (var q = 0; q < ids.length; q++) {
      var id = ids[q];
      var v = data.vragen[id];
      if (!isJaNee(id, data) || v.telt === false || !gesteld(id)) continue;
      if (isOnbekend(antwoorden[id])) onbekend.push(id);
      if (!heeftAntwoord(antwoorden[id])) nietBeantwoord++;
    }

    var leeftijd = antwoorden[r.leeftijd];
    return {
      versie: data.versie,
      gevaar: antwoorden[r.gevaar] === 'ja' || isOnbekend(antwoorden[r.gevaar]),
      werkveld: antwoorden[r.werkveld] || null,
      minderjarig: minder,
      leeftijdOnbekend: minder && leeftijd !== 'minderjarig',
      deelA: a,
      onderdelen: b.onderdelen,
      deelB: { uitkomst: b.uitkomst, redenen: b.redenen },
      meldingen: {
        zonderGedwongenHuwelijk: b.uitkomst !== 'geen' && a.uitkomst !== 'sterk',
        art284: a.uitkomst === 'sterk' && b.uitkomst === 'geen',
        buitenland: gesteld(r.buitenland) && antwoorden[r.buitenland] === 'ja'
      },
      onbekend: onbekend,
      nietBeantwoord: nietBeantwoord,
      route: rt || null
    };
  }

  /**
   * Beoordeel de antwoorden. Alleen de vragen op de route tellen mee.
   * @param {Object} antwoorden  bijvoorbeeld { P1: 'nee', P2: 'zorg', P3: 'volwassen', A1: 'ja', … }
   * @param {Object} data        de inhoud van src/data/vragenwijzer.js
   */
  function beoordeel(antwoorden, data) {
    antwoorden = antwoorden || {};
    var rt = route(antwoorden, data);
    return bereken(antwoorden, data, function (id) {
      return rt.opRoute[id] === true;
    }, rt);
  }

  /** De uitkomst als elke vraag gesteld wordt (alleen alleenAls telt). Voor de tests van de route. */
  function beoordeelAlles(antwoorden, data) {
    antwoorden = antwoorden || {};
    return bereken(antwoorden, data, function (id) {
      return vraagGesteld(id, antwoorden, data);
    }, null);
  }

  var api = {
    beoordeel: beoordeel,
    beoordeelAlles: beoordeelAlles,
    route: route,
    vraagGesteld: vraagGesteld,
    minderjarig: minderjarig,
    isOnbekend: isOnbekend,
    isJaNee: isJaNee,
    STANDAARD: STANDAARD
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VW_REGELS = api;
})(typeof self !== 'undefined' ? self : this);
