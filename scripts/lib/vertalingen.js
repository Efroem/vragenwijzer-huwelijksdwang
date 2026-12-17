'use strict';
/*
 * Vertalingen en de controle daarop. Uitleg voor beheerders: docs/BEHEER.md ("Vertalingen").
 *
 * 1. Teksten in de data (src/data/vragenwijzer.js, organisaties.js, hulpwijzer.js) zijn objecten met
 *    een Nederlandse tekst: { nl: '…' }. De vertalingen staan per taal in src/vertalingen/<taal>.json:
 *      { "organisaties": { "<pad>": { "nl": "<Nederlands bij het vertalen>", "vertaling": "…" } }, … }
 *    Is het Nederlands daarna veranderd, dan is de vertaling verouderd. De site toont dan het
 *    Nederlands en de build geeft een waarschuwing. Zo staat er nooit een vertaling van oude inhoud.
 * 2. Vertaalde inhoudsbestanden (src/content/<taal>/…) hebben in de kopgegevens "vertaaldVan": een
 *    vingerafdruk van het Nederlandse bestand op het moment van vertalen. Verandert het Nederlands,
 *    dan meldt de build dat de vertaling verouderd is.
 * 3. Links, bronverwijzingen, componenten, ankers, markeringen en getallen moeten in de vertaling
 *    hetzelfde blijven. Wijkt dat af, dan geeft de build een waarschuwing.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const TAALCODES = Object.keys(require('../../config/site.config').talen);

/** Is dit een tekstobject: { nl: '…', en: '…' } (alleen taalcodes als sleutels)? De tekst mag ook een lijst zijn (zoals de maanden). */
function isTekst(x) {
  const tekstOfLijst = (v) => typeof v === 'string' || (Array.isArray(v) && v.length > 0 && v.every((s) => typeof s === 'string'));
  return !!x && typeof x === 'object' && !Array.isArray(x) && tekstOfLijst(x.nl) && Object.keys(x).every((k) => TAALCODES.includes(k));
}

const zelfde = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const leeg = (v) => v == null || v === '' || (Array.isArray(v) && (v.length === 0 || v.every((s) => !s)));
const alsTekst = (v) => (Array.isArray(v) ? v.join('\n') : String(v || ''));

/** Alle tekstobjecten in een dataset: Map pad → object. Een gedeeld object telt één keer (het eerste pad). */
function teksten(data) {
  const uit = new Map();
  const gezien = new Set();
  (function loop(x, pad) {
    if (!x || typeof x !== 'object' || gezien.has(x)) return;
    gezien.add(x);
    if (isTekst(x)) {
      if (uit.has(pad)) throw new Error(`Dubbel pad in de data: ${pad}`);
      uit.set(pad, x);
      return;
    }
    if (Array.isArray(x)) {
      x.forEach((el, i) => {
        const sleutel = el && typeof el === 'object' && (typeof el.id === 'string' ? el.id : typeof el.waarde === 'string' ? el.waarde : null);
        loop(el, `${pad}[${sleutel !== null ? sleutel : i}]`);
      });
    } else {
      for (const [k, v] of Object.entries(x)) loop(v, pad ? `${pad}.${k}` : k);
    }
  })(data, '');
  return uit;
}

/**
 * Wat in een vertaling gelijk moet blijven: links en bronverwijzingen (met hun tekst), componenten,
 * ankers en {plekhouders}, markeringen [AANVULLEN …] en getallen. Geeft een gesorteerde lijst.
 */
function kenmerken(s) {
  const k = [];
  const tekst = String(s || '');
  for (const m of tekst.matchAll(/\[[^\]]*\]\(bron:[^)\s]+\)/g)) k.push(m[0]); // [Auteur, jaar](bron:id): tekst blijft gelijk
  for (const m of tekst.matchAll(/\]\(((?:pagina:|https?:|tel:|mailto:|#)[^)\s]*)\)/g)) k.push('link ' + m[1]);
  for (const m of tekst.matchAll(/\[\[([\w-]+)(?::([^\]]*))?\]\]/g)) k.push(`[[${m[1]}${m[2] !== undefined ? ':' + m[2].replace(/\s+/g, '') : ''}]]`);
  for (const m of tekst.matchAll(/\{[#\w-][^}\s]*\}/g)) k.push(m[0]); // {#anker}, {open}, {n}
  for (const m of tekst.matchAll(/\[(?:AANVULLEN|CONTROLEREN)[^\]]*\]/g)) k.push(m[0]);
  // Getallen (telefoonnummers, artikelen, jaartallen, leeftijden); niet binnen bronverwijzingen en links
  const zonderLinks = tekst.replace(/\[[^\]]*\]\((?:bron|pagina):[^)]*\)/g, ' ').replace(/\]\([^)]*\)/g, '] ');
  for (const m of zonderLinks.matchAll(/\d+/g)) k.push('getal ' + m[0]);
  return k.sort();
}

/** Verschil tussen twee lijsten kenmerken, als leesbare tekst (leeg = gelijk). */
function verschil(a, b) {
  const tel = (l) => l.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());
  const ta = tel(a);
  const tb = tel(b);
  const mist = [];
  const extra = [];
  for (const [x, n] of ta) for (let i = (tb.get(x) || 0); i < n; i++) mist.push(x);
  for (const [x, n] of tb) for (let i = (ta.get(x) || 0); i < n; i++) extra.push(x);
  const delen = [];
  if (mist.length) delen.push('ontbreekt: ' + mist.join(' | '));
  if (extra.length) delen.push('extra: ' + extra.join(' | '));
  return delen.join('; ');
}

function vertaalBestand(src, taal) {
  return path.join(src, 'vertalingen', `${taal}.json`);
}

function leesJson(p) {
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

/**
 * Zet de vertalingen van één taal in de data (muteert de objecten: obj[taal] = vertaling).
 * datasets: { naam: data }. Geeft { ontbreekt, verouderd, onbekend, afwijkend } (lijsten met "dataset: pad").
 */
function pasDataToe(src, datasets, taal) {
  const json = leesJson(vertaalBestand(src, taal)) || {};
  const r = { ontbreekt: [], verouderd: [], onbekend: [], afwijkend: [] };
  for (const [naam, data] of Object.entries(datasets)) {
    const v = json[naam] || {};
    const alle = teksten(data);
    for (const [pad, obj] of alle) {
      const e = v[pad];
      if (!e || leeg(e.vertaling)) {
        r.ontbreekt.push(`${naam}: ${pad}`);
        continue;
      }
      if (!zelfde(e.nl, obj.nl)) {
        r.verouderd.push(`${naam}: ${pad}`);
        continue;
      }
      if (Array.isArray(obj.nl) && (!Array.isArray(e.vertaling) || e.vertaling.length !== obj.nl.length)) {
        r.afwijkend.push(`${naam}: ${pad} (de vertaling moet een lijst van ${obj.nl.length} teksten zijn; niet gebruikt)`);
        continue;
      }
      obj[taal] = e.vertaling;
      const d = verschil(kenmerken(alsTekst(obj.nl)), kenmerken(alsTekst(e.vertaling)));
      if (d) r.afwijkend.push(`${naam}: ${pad} (${d})`);
    }
    for (const pad of Object.keys(v)) if (!alle.has(pad)) r.onbekend.push(`${naam}: ${pad}`);
  }
  return r;
}

/**
 * Maak of werk het vertaalbestand van een taal bij: elk pad krijgt het huidige Nederlands.
 * Een bestaande vertaling blijft staan als het Nederlands gelijk is. Is het Nederlands veranderd,
 * dan wordt de vertaling leeg en staat de oude vertaling in "vorigeVertaling". Is de vertaling
 * weer ingevuld, dan verdwijnt "vorigeVertaling" bij de volgende run.
 */
function werkVertaalbestandBij(src, datasets, taal) {
  const p = vertaalBestand(src, taal);
  const oud = leesJson(p) || {};
  const nieuw = { _uitleg: 'Vul per pad "vertaling" in. Laat "nl" staan: daaraan ziet de build of de vertaling nog klopt. Zie docs/BEHEER.md.' };
  const tel = { nieuw: 0, verouderd: 0, gelijk: 0 };
  for (const [naam, data] of Object.entries(datasets)) {
    nieuw[naam] = {};
    for (const [pad, obj] of teksten(data)) {
      const e = (oud[naam] || {})[pad];
      const leegVertaling = Array.isArray(obj.nl) ? [] : '';
      if (e && zelfde(e.nl, obj.nl)) {
        // Is de vertaling weer ingevuld, dan is de oude vertaling niet meer nodig.
        nieuw[naam][pad] = leeg(e.vertaling) ? e : { nl: e.nl, vertaling: e.vertaling };
        tel.gelijk++;
      } else if (e) {
        nieuw[naam][pad] = { nl: obj.nl, vertaling: leegVertaling, vorigeVertaling: leeg(e.vertaling) ? e.vorigeVertaling || '' : e.vertaling };
        tel.verouderd++;
      } else {
        nieuw[naam][pad] = { nl: obj.nl, vertaling: leegVertaling };
        tel.nieuw++;
      }
    }
  }
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(nieuw, null, 2) + '\n');
  return { pad: p, ...tel };
}

/** Vingerafdruk van een Nederlands inhoudsbestand (regeleinden gelijkgetrokken). alleenKop: alleen de kopgegevens. */
function vingerafdruk(tekst, alleenKop) {
  let t = String(tekst).replace(/\r\n?/g, '\n');
  if (alleenKop) {
    const m = t.match(/^---\n[\s\S]*?\n---\n/);
    t = m ? m[0] : '';
  }
  return crypto.createHash('sha1').update(t, 'utf8').digest('hex').slice(0, 10);
}

/** Alle teksten in de kopgegevens die in een vertaling terugkomen (voor de kenmerkencontrole). */
function kopTekst(meta) {
  const delen = [];
  for (const k of ['titel', 'kort', 'intro', 'kernzin', 'samenvatting', 'beschrijving']) if (meta[k]) delen.push(String(meta[k]));
  if (Array.isArray(meta.laag2)) delen.push(...meta.laag2.map(String));
  return delen.join('\n');
}

/** Controle van één vertaald inhoudsbestand tegen het Nederlands. Geeft een lijst meldingen. */
function controleerBestand(content, taal, rel) {
  const { leesFrontmatter } = require('./frontmatter');
  const lees = (p) => fs.readFileSync(p, 'utf8');
  const nlPad = path.join(content, 'nl', rel);
  const tPad = path.join(content, taal, rel);
  const nl = leesFrontmatter(lees(nlPad));
  const tl = leesFrontmatter(lees(tPad));
  const meldingen = [];
  const alleenKop = !tl.body.trim();
  const verwacht = vingerafdruk(lees(nlPad), alleenKop);
  if (!tl.meta.vertaaldVan) meldingen.push('geen "vertaaldVan" in de kopgegevens');
  else if (tl.meta.vertaaldVan !== verwacht) meldingen.push(`verouderd: het Nederlands is veranderd (vertaaldVan ${tl.meta.vertaaldVan}, nu ${verwacht})`);
  const dKop = verschil(kenmerken(kopTekst(nl.meta)), kenmerken(kopTekst(tl.meta)));
  if (dKop) meldingen.push('kopgegevens: ' + dKop);
  if (!alleenKop) {
    const dBody = verschil(kenmerken(nl.body), kenmerken(tl.body));
    if (dBody) meldingen.push('tekst: ' + dBody);
  }
  for (const k of ['volgorde', 'testcasus']) if (String(nl.meta[k] || '') !== String(tl.meta[k] || '')) meldingen.push(`"${k}" is anders dan in het Nederlands`);
  if (Array.isArray(nl.meta.laag2) && (!Array.isArray(tl.meta.laag2) || tl.meta.laag2.length !== nl.meta.laag2.length)) meldingen.push('laag2 heeft een ander aantal punten');
  return meldingen;
}

/** Sleutels die in nl staan maar niet in de vertaling (ook in geneste objecten). */
function ontbrekendeSleutels(nl, t, voor = '') {
  const uit = [];
  for (const [k, w] of Object.entries(nl)) {
    if (!(k in t)) uit.push(voor + k);
    else if (w && typeof w === 'object' && !Array.isArray(w)) uit.push(...ontbrekendeSleutels(w, t[k] || {}, voor + k + '.'));
    else if (Array.isArray(w) && (!Array.isArray(t[k]) || t[k].length !== w.length)) uit.push(voor + k + ' (lengte)');
  }
  return uit;
}

module.exports = { controleerBestand, ontbrekendeSleutels, TAALCODES, isTekst, teksten, kenmerken, verschil, pasDataToe, werkVertaalbestandBij, vingerafdruk, kopTekst, vertaalBestand };
