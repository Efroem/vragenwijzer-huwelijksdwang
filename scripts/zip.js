'use strict';
/*
 * Maakt de offline versie als zip-bestand: de gebouwde site (dist/) plus LEESMIJ.txt.
 *
 * Gebruik: npm run build, daarna node scripts/zip.js [uitvoermap]   (standaard: ../oplevering)
 * Bestandsnaam: "Beroepsproduct website - <siteName> - v<major>.<minor>.zip".
 *
 * Alleen ingebouwde Node-modules (zlib); de bestandsnamen in de zip zijn UTF-8 met "/".
 */
const fs = require('fs');
const path = require('path');

const config = require('../config/site.config');
const ui = require('../src/i18n/ui');
const { bestanden, maakZip } = require('./lib/zip');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const UIT = path.resolve(process.argv[2] || path.join(ROOT, '..', 'oplevering'));

const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus',
  'september', 'oktober', 'november', 'december'];

function datumTekst(iso) {
  const [j, m, d] = iso.split('-').map(Number);
  return d + ' ' + MAANDEN[m - 1] + ' ' + j;
}

function leesmij() {
  const regels = [
    config.siteName,
    'Versie ' + config.versie + ', ' + datumTekst(config.datum),
    '',
    'Open index.html.',
    '',
    'Zo open je de site:',
    '1. Pak het zip-bestand eerst helemaal uit: klik met de rechtermuisknop op het bestand en kies "Alles uitpakken".',
    '   Vanuit het zip-bestand zelf werkt de site niet goed.',
    '2. Open in de uitgepakte map het bestand index.html (dubbelklikken). De site opent in je browser.',
    '',
    'De site werkt zonder internet, in een gewone browser zoals Chrome, Edge of Firefox.',
    'Er wordt niets opgeslagen of verstuurd. Alleen links naar andere websites, zoals die van',
    'organisaties en bronnen, hebben internet nodig.',
    '',
    'Online: ' + config.basisUrl
  ];
  if (config.brand === 'student') regels.push('', ui.nl.studentenregel);
  return '﻿' + regels.join('\r\n') + '\r\n';
}

function main() {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) {
    console.error('dist/ ontbreekt: draai eerst npm run build.');
    process.exit(1);
  }
  const items = bestanden(DIST);
  if (items.length > 65535) throw new Error('Te veel bestanden voor een gewone zip.');
  items.unshift({ naam: 'LEESMIJ.txt', data: Buffer.from(leesmij(), 'utf8') });

  const [major, minor] = config.versie.split('.');
  const naam = 'Beroepsproduct website - ' + config.siteName + ' - v' + major + '.' + minor + '.zip';
  fs.mkdirSync(UIT, { recursive: true });
  const doel = path.join(UIT, naam);
  const zip = maakZip(items, config.datum);
  fs.writeFileSync(doel, zip);
  console.log('Zip: ' + path.relative(process.cwd(), doel) + ' (' + items.length + ' bestanden, ' +
    Math.round(zip.length / 1024) + ' kB)');
}

main();
