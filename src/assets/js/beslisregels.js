/*
 * Beslisregels van de vragenwijzer (CONCEPT, te toetsen door een juridisch expert).
 *
 * Eén pure functie: beoordeel(antwoorden, data) → uitkomst. Geen opslag, geen DOM.
 * De vragen per onderdeel en de drempels staan in src/data/vragenwijzer.js (regels).
 * Uitleg in gewone taal: docs/beslisregels.md en de pagina "Zo werkt de vragenwijzer".
 *
 * Afspraken:
 * - "weet ik (nog) niet" telt nooit als "nee". Een vraag zonder antwoord telt als "weet ik (nog) niet".
 * - Een vraag met "alleenAls" telt alleen mee als hij gesteld is (bijvoorbeeld W5 en W6).
 */
(function (root) {
  'use strict';

  var STANDAARD = ['ja', 'nee', 'onbekend'];

  function isOnbekend(a) {
    return a === undefined || a === null || a === '' || a === 'onbekend';
  }

  function bevat(lijst, x) {
    return lijst.indexOf(x) !== -1;
  }

  /** Wordt deze vraag gesteld? (Alleen vragen met "alleenAls" kunnen wegvallen.) */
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
  function statusVragen(ids, antwoorden, data) {
    var ja = [];
    var onbekend = [];
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      if (!vraagGesteld(id, antwoorden, data)) continue;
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
   * 18+: aanwijzing = een vorm (W1–W4) ja én W6 (kan niet weigeren) ja.
   * Minderjarig: aanwijzing = een vorm ja én (W6 ja of W5 ja); er hoeft geen middel te zijn.
   * Onbekend = een vorm ja, maar de beslissende vraag is onbekend; of geen vorm ja, maar wel een vorm onbekend.
   * W5 (veel uren, elke dag, lange tijd) is daarnaast een vlag voor de ernst.
   */
  function statusWerk(def, antwoorden, data, minder) {
    var vormen = statusVragen(def.vormen, antwoorden, data);
    var extra = statusVragen([def.ernst, def.weigeren], antwoorden, data);
    var ernstGesteld = vraagGesteld(def.ernst, antwoorden, data);
    var weigerenGesteld = vraagGesteld(def.weigeren, antwoorden, data);
    var w5 = ernstGesteld ? antwoorden[def.ernst] : 'nee';
    var w6 = weigerenGesteld ? antwoorden[def.weigeren] : 'nee';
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

  /**
   * Beoordeel de antwoorden.
   * @param {Object} antwoorden  bijvoorbeeld { P1: 'nee', P2: 'zorg', P3: 'volwassen', A1: 'ja', … }
   * @param {Object} data        de inhoud van src/data/vragenwijzer.js
   */
  function beoordeel(antwoorden, data) {
    antwoorden = antwoorden || {};
    var r = data.regels;
    var minder = minderjarig(antwoorden, data);

    // Deel A
    var a = statusVragen(r.deelA.vragen, antwoorden, data);
    var zwaar = false;
    for (var i = 0; i < a.ja.length; i++) if (bevat(r.deelA.zwaar, a.ja[i])) zwaar = true;
    var deelA = zwaar || a.ja.length >= r.deelA.sterkVanaf ? 'sterk' : a.ja.length ? 'enkele' : 'geen';

    // Deel B: status per onderdeel
    var o = {};
    var namen = Object.keys(r.onderdelen);
    for (var j = 0; j < namen.length; j++) {
      var def = r.onderdelen[namen[j]];
      o[namen[j]] = def.vormen ? statusWerk(def, antwoorden, data, minder) : statusVragen(def.vragen, antwoorden, data);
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
      if (deelA === 'sterk' && antwoorden[m.geldBijHuwelijk] === 'ja') redenen.push('c');
      // (d) werk onbekend terwijl er een vorm is, plus een aanwijzing bij een ander onderdeel
      if (is('werk', 'onbekend') && o.werk.vormJa && aantal(m.naastOnbekendWerk, 'aanwijzing') > 0) redenen.push('d');
    }
    var deelB = sterk ? 'sterk' : redenen.length ? 'mogelijk' : 'geen';

    // Vragen die op "weet ik (nog) niet" staan of geen antwoord hebben (alleen gestelde ja/nee-vragen)
    var onbekend = [];
    var nietBeantwoord = 0;
    var ids = alleVragen(data);
    for (var q = 0; q < ids.length; q++) {
      var id = ids[q];
      var v = data.vragen[id];
      if (!isJaNee(id, data) || v.telt === false || !vraagGesteld(id, antwoorden, data)) continue;
      if (isOnbekend(antwoorden[id])) onbekend.push(id);
      if (antwoorden[id] === undefined || antwoorden[id] === null || antwoorden[id] === '') nietBeantwoord++;
    }

    var leeftijd = antwoorden[r.leeftijd];
    return {
      versie: data.versie,
      gevaar: antwoorden[r.gevaar] === 'ja' || isOnbekend(antwoorden[r.gevaar]),
      werkveld: antwoorden[r.werkveld] || null,
      minderjarig: minder,
      leeftijdOnbekend: minder && leeftijd !== 'minderjarig',
      deelA: { uitkomst: deelA, ja: a.ja, onbekend: a.onbekend },
      onderdelen: o,
      deelB: { uitkomst: deelB, redenen: redenen },
      meldingen: {
        zonderGedwongenHuwelijk: deelB !== 'geen' && deelA !== 'sterk',
        art284: deelA === 'sterk' && deelB === 'geen',
        buitenland: antwoorden[r.buitenland] === 'ja'
      },
      onbekend: onbekend,
      nietBeantwoord: nietBeantwoord
    };
  }

  var api = {
    beoordeel: beoordeel,
    vraagGesteld: vraagGesteld,
    minderjarig: minderjarig,
    isOnbekend: isOnbekend,
    isJaNee: isJaNee,
    STANDAARD: STANDAARD
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VW_REGELS = api;
})(typeof self !== 'undefined' ? self : this);
