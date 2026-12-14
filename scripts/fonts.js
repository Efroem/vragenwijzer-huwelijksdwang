'use strict';
/*
 * Kopieert de lettertypen (open licentie, SIL OFL 1.1) uit @fontsource naar src/assets/fonts/.
 * Alleen nodig als je de lettertypen wilt bijwerken; de bestanden staan al in de repository,
 * zodat de build zonder npm-pakketten werkt.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const doel = path.join(root, 'src', 'assets', 'fonts');
fs.mkdirSync(doel, { recursive: true });

const sets = [
  { pakket: 'barlow', bestanden: ['latin-400', 'latin-600', 'latin-ext-400', 'latin-ext-600'] },
  { pakket: 'roboto-condensed', bestanden: ['latin-400', 'latin-ext-400'] },
  { pakket: 'noto-naskh-arabic', bestanden: ['arabic-400', 'arabic-700'] },
  { pakket: 'vazirmatn', bestanden: ['arabic-400', 'arabic-700'] }
];

for (const set of sets) {
  const bron = path.join(root, 'node_modules', '@fontsource', set.pakket);
  for (const b of set.bestanden) {
    const naam = `${set.pakket}-${b}-normal.woff2`;
    fs.copyFileSync(path.join(bron, 'files', naam), path.join(doel, naam));
  }
  fs.copyFileSync(path.join(bron, 'LICENSE'), path.join(doel, `LICENSE-${set.pakket}.txt`));
  console.log('Gekopieerd:', set.pakket);
}
