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
const zlib = require('zlib');

const config = require('../config/site.config');
const ui = require('../src/i18n/ui');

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

function bestanden(map, basis = '') {
  const uit = [];
  for (const naam of fs.readdirSync(map).sort()) {
    const vol = path.join(map, naam);
    const rel = basis ? basis + '/' + naam : naam;
    if (fs.statSync(vol).isDirectory()) uit.push(...bestanden(vol, rel));
    else uit.push({ naam: rel, data: fs.readFileSync(vol) });
  }
  return uit;
}

// DOS-tijd en -datum: de datum uit de config, 12.00 uur, zodat de zip bij dezelfde inhoud gelijk blijft.
function dosTijd(iso) {
  const [j, m, d] = iso.split('-').map(Number);
  return { tijd: 12 << 11, datum: ((j - 1980) << 9) | (m << 5) | d };
}

function maakZip(items, iso) {
  const { tijd, datum } = dosTijd(iso);
  const lokaal = [];
  const centraal = [];
  let positie = 0;
  for (const { naam, data } of items) {
    const naamBuf = Buffer.from(naam, 'utf8');
    const ingepakt = zlib.deflateRawSync(data, { level: 9 });
    const crc = zlib.crc32(data);
    const kop = Buffer.alloc(30);
    kop.writeUInt32LE(0x04034b50, 0);
    kop.writeUInt16LE(20, 4);          // versie nodig om uit te pakken
    kop.writeUInt16LE(0x0800, 6);      // namen in UTF-8
    kop.writeUInt16LE(8, 8);           // deflate
    kop.writeUInt16LE(tijd, 10);
    kop.writeUInt16LE(datum, 12);
    kop.writeUInt32LE(crc, 14);
    kop.writeUInt32LE(ingepakt.length, 18);
    kop.writeUInt32LE(data.length, 22);
    kop.writeUInt16LE(naamBuf.length, 26);
    kop.writeUInt16LE(0, 28);
    lokaal.push(kop, naamBuf, ingepakt);

    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0);
    c.writeUInt16LE(20, 4);
    c.writeUInt16LE(20, 6);
    c.writeUInt16LE(0x0800, 8);
    c.writeUInt16LE(8, 10);
    c.writeUInt16LE(tijd, 12);
    c.writeUInt16LE(datum, 14);
    c.writeUInt32LE(crc, 16);
    c.writeUInt32LE(ingepakt.length, 20);
    c.writeUInt32LE(data.length, 24);
    c.writeUInt16LE(naamBuf.length, 28);
    // extra veld, opmerking, schijf, interne en externe kenmerken: 0
    c.writeUInt32LE(positie, 42);
    centraal.push(c, naamBuf);

    positie += kop.length + naamBuf.length + ingepakt.length;
  }
  const cd = Buffer.concat(centraal);
  const eind = Buffer.alloc(22);
  eind.writeUInt32LE(0x06054b50, 0);
  eind.writeUInt16LE(items.length, 8);
  eind.writeUInt16LE(items.length, 10);
  eind.writeUInt32LE(cd.length, 12);
  eind.writeUInt32LE(positie, 16);
  return Buffer.concat([...lokaal, cd, eind]);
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
