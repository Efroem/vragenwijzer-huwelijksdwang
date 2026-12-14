'use strict';
/*
 * Lijst van alle markeringen [AANVULLEN: …] en [CONTROLEREN: …] in de bronbestanden.
 * Gebruik dit om OPENSTAANDE-PUNTEN.md bij te werken.
 *   npm run punten
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const MAPPEN = ['src/content', 'src/data', 'config'];
const RE = /\[(AANVULLEN|CONTROLEREN)[^\]]*\]/g;

function bestanden(map) {
  const uit = [];
  for (const naam of fs.readdirSync(map)) {
    const vol = path.join(map, naam);
    if (fs.statSync(vol).isDirectory()) uit.push(...bestanden(vol));
    else if (/\.(md|js)$/.test(naam)) uit.push(vol);
  }
  return uit;
}

let aantal = 0;
for (const map of MAPPEN) {
  const vol = path.join(ROOT, map);
  if (!fs.existsSync(vol)) continue;
  for (const f of bestanden(vol)) {
    const regels = fs.readFileSync(f, 'utf8').split(/\r?\n/);
    regels.forEach((regel, i) => {
      for (const m of regel.matchAll(RE)) {
        if (/^\[(AANVULLEN|CONTROLEREN): …\]$/.test(m[0])) continue; // voorbeeld in commentaar
        aantal++;
        console.log(`${path.relative(ROOT, f).replace(/\\/g, '/')}:${i + 1}  ${m[0]}`);
      }
    });
  }
}
console.log(`\n${aantal} markeringen.`);
