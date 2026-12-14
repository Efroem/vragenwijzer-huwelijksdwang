'use strict';
const { escapeHtml } = require('../../scripts/lib/markdown');

/** Relatief pad van map `vanMap` (bijv. 'nl/hulp-en-contact/') naar `doel` (bijv. 'assets/css/site.css'). */
function relatief(vanMap, doel) {
  const van = vanMap.split('/').filter(Boolean);
  const naar = doel.split('/');
  let i = 0;
  while (i < van.length && i < naar.length - 1 && van[i] === naar[i]) i++;
  const omhoog = van.length - i;
  const rest = naar.slice(i).join('/');
  return ('../'.repeat(omhoog) + rest) || 'index.html';
}

/** Kies de tekst voor de taal uit { nl: '…', en: '…' }; valt terug op Nederlands. */
function kiesTaal(waarde, taal) {
  if (waarde == null) return '';
  if (typeof waarde === 'string') return waarde;
  if (Object.prototype.hasOwnProperty.call(waarde, taal) && waarde[taal]) return waarde[taal];
  return waarde.nl || '';
}

function datumTekst(iso, ui) {
  const [j, m, d] = iso.split('-').map(Number);
  return `${d} ${ui.maanden[m - 1]} ${j}`;
}

function attr(obj) {
  return Object.entries(obj)
    .filter(([, v]) => v !== false && v != null)
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${escapeHtml(String(v))}"`))
    .join('');
}

module.exports = { relatief, kiesTaal, datumTekst, attr, escapeHtml };
