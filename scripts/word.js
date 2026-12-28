'use strict';
/*
 * Maakt de Word-documenten voor de oplevering (Calibri 11):
 *   - Handleiding voor de beroepsgroep (concept).docx  ← docs/handleiding-beroepsgroep.md
 *   - Beheerhandleiding website.docx                   ← docs/BEHEER.md
 *   - Voor het LKHA/Overnemen op de website.docx       ← docs/OVERNEMEN.md, met de WordPress-plugin (zip) ernaast
 *   - Literatuurlijst (APA).docx                       ← src/data/bronnen.js (dezelfde lijst als de bronnenpagina)
 *
 * Gebruik: node scripts/word.js [uitvoermap]   (standaard: ../oplevering)
 *
 * Markdown: koppen (#), alinea's, lijsten (-, 1., - [ ]), tabellen, **vet**, *cursief*, `code`, codeblokken,
 * links en afbeeldingen (png, op een eigen regel). [tekst](bron:id) wordt gewone tekst en de bron komt in de literatuurlijst achteraan;
 * [tekst](pagina:id) linkt naar de live site (config.basisUrl). In de tekst worden {versie}, {datum},
 * {basisUrl} en {siteName} ingevuld.
 *
 * De inhoudsopgave is een veld: Word vult het in bij "Veld bijwerken" (rechtermuisknop op de inhoudsopgave).
 */
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, HeadingLevel, AlignmentType, LevelFormat,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, Footer, PageNumber, TabStopType,
  TableOfContents, PageBreak, ImageRun, LineRuleType
} = require('docx');

const config = require('../config/site.config');
const bronnen = require('../src/data/bronnen');
const paginas = require('../src/paginas');
const { gesorteerd, apaNaarDelen } = require('./lib/bronnen');

const ROOT = path.join(__dirname, '..');
const UIT = path.resolve(process.argv[2] || path.join(ROOT, '..', 'oplevering'));

const LETTER = 'Calibri';
const GROOTTE = 22; // halve punten: 11 pt
const BLAUW = '1A6389';
const BREEDTE = 9026; // A4 (11906) min marges van 2,54 cm (2 × 1440)
const MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];

function langeDatum(iso) {
  const [j, m, d] = iso.split('-').map(Number);
  return `${d} ${MAANDEN[m - 1]} ${j}`;
}

function invullen(tekst) {
  return tekst
    .replace(/\{versie\}/g, config.versie)
    .replace(/\{datum\}/g, langeDatum(config.datum))
    .replace(/\{basisUrl\}/g, config.basisUrl)
    .replace(/\{siteName\}/g, config.siteName);
}

function paginaUrl(doel) {
  const [id, anker] = doel.split('#');
  const p = paginas.find((x) => x.id === id);
  if (!p) throw new Error('Onbekende pagina in Word-document: ' + id);
  return config.basisUrl + 'nl/' + p.pad + (anker ? '#' + anker : '');
}

/* ---------- kopgegevens ---------- */

function leesMarkdown(bestand) {
  let t = fs.readFileSync(bestand, 'utf8').replace(/\r\n?/g, '\n');
  const kop = {};
  const m = t.match(/^---\n([\s\S]*?)\n---\n/);
  if (m) {
    for (const regel of m[1].split('\n')) {
      const k = regel.match(/^(\w+):\s*(.*)$/);
      if (k) kop[k[1]] = k[2].replace(/^"(.*)"$/, '$1');
    }
    t = t.slice(m[0].length);
  }
  return { kop, tekst: invullen(t) };
}

/* ---------- inline ---------- */

const INLINE = /`([^`]+)`|\*\*(.+?)\*\*|\*([^*\s][^*]*?)\*|\[([^\]]+)\]\(([^)\s]+)\)/;

function runs(tekst, stijl, ctx) {
  const uit = [];
  let rest = tekst;
  while (rest) {
    const m = rest.match(INLINE);
    if (!m) { uit.push(run(rest, stijl)); break; }
    if (m.index > 0) uit.push(run(rest.slice(0, m.index), stijl));
    if (m[1] !== undefined) uit.push(run(m[1], { ...stijl, code: true }));
    else if (m[2] !== undefined) uit.push(...runs(m[2], { ...stijl, vet: true }, ctx));
    else if (m[3] !== undefined) uit.push(...runs(m[3], { ...stijl, cursief: true }, ctx));
    else {
      const [label, doel] = [m[4], m[5]];
      if (doel.startsWith('bron:')) {
        ctx.bronnen.add(doel.slice(5));
        uit.push(...runs(label, stijl, ctx));
      } else if (doel.startsWith('pagina:') || /^https?:\/\//.test(doel)) {
        const href = doel.startsWith('pagina:') ? paginaUrl(doel.slice(7)) : doel;
        uit.push(new ExternalHyperlink({ link: href, children: runs(label, { ...stijl, link: true }, ctx) }));
      } else {
        uit.push(...runs(label, stijl, ctx)); // tel:, mailto: en paden: alleen de tekst
      }
    }
    rest = rest.slice(m.index + m[0].length);
  }
  return uit;
}

function run(tekst, s = {}) {
  return new TextRun({
    text: tekst,
    bold: s.vet,
    italics: s.cursief,
    style: s.link ? 'Hyperlink' : undefined,
    shading: s.code ? { type: ShadingType.CLEAR, color: 'auto', fill: 'EEF2F5' } : undefined,
    noProof: s.code || undefined
  });
}

/* ---------- blokken ---------- */

function blokken(md) {
  const regels = md.split('\n');
  const uit = [];
  let alinea = [];
  const sluitAlinea = () => { if (alinea.length) { uit.push({ type: 'alinea', tekst: alinea.join(' ') }); alinea = []; } };
  for (let i = 0; i < regels.length; i++) {
    const r = regels[i];
    if (/^```/.test(r)) {
      sluitAlinea();
      const code = [];
      for (i++; i < regels.length && !/^```/.test(regels[i]); i++) code.push(regels[i]);
      uit.push({ type: 'code', regels: code });
      continue;
    }
    let m;
    if ((m = r.match(/^!\[([^\]]*)\]\(([^)\s]+\.png)\)\s*$/))) {
      sluitAlinea();
      uit.push({ type: 'beeld', alt: m[1], pad: m[2] });
    } else if ((m = r.match(/^(#{1,6})\s+(.*?)\s*(\{#[\w-]+\})?\s*$/))) {
      sluitAlinea();
      uit.push({ type: 'kop', niveau: m[1].length, tekst: m[2] });
    } else if (/^\|/.test(r)) {
      sluitAlinea();
      const rijen = [];
      for (; i < regels.length && /^\|/.test(regels[i]); i++) {
        if (/^\|\s*:?-{3,}/.test(regels[i])) continue;
        rijen.push(regels[i].replace(/^\|\s*|\s*\|\s*$/g, '').split(/\s*\|\s*/));
      }
      i--;
      uit.push({ type: 'tabel', rijen });
    } else if ((m = r.match(/^(\s*)(- \[[ x]\]|[-*]|\d+\.)\s+(.*)$/))) {
      sluitAlinea();
      const item = {
        niveau: Math.floor(m[1].length / 2),
        soort: m[2].startsWith('- [') ? 'vink' : /\d/.test(m[2]) ? 'nummer' : 'punt',
        tekst: m[3]
      };
      const vorige = uit[uit.length - 1];
      if (vorige && vorige.type === 'lijst') vorige.items.push(item);
      else uit.push({ type: 'lijst', items: [item] });
    } else if (/^\s+\S/.test(r) && uit.length && uit[uit.length - 1].type === 'lijst' && !alinea.length) {
      const items = uit[uit.length - 1].items;
      items[items.length - 1].tekst += ' ' + r.trim(); // vervolgregel van een lijstitem
    } else if ((m = r.match(/^>\s?(.*)$/))) {
      sluitAlinea();
      uit.push({ type: 'citaat', tekst: m[1] });
    } else if (!r.trim()) {
      sluitAlinea();
    } else {
      alinea.push(r.trim());
    }
  }
  sluitAlinea();
  return uit;
}

/* ---------- omzetten naar Word ---------- */

const KOPPEN = [HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3, HeadingLevel.HEADING_4];

function tabel(rijen, ctx) {
  const kolommen = Math.max(...rijen.map((r) => r.length));
  const gewicht = [];
  for (let k = 0; k < kolommen; k++) {
    const lengte = Math.max(...rijen.map((r) => (r[k] || '').replace(/\]\([^)]*\)|[*`[]/g, '').length));
    gewicht.push(Math.min(Math.max(lengte, 12), 70));
  }
  const som = gewicht.reduce((a, b) => a + b, 0);
  const breedtes = gewicht.map((g) => Math.floor((g / som) * BREEDTE));
  breedtes[breedtes.length - 1] += BREEDTE - breedtes.reduce((a, b) => a + b, 0);
  const rand = { style: BorderStyle.SINGLE, size: 4, color: 'B8C4CC' };
  return new Table({
    width: { size: BREEDTE, type: WidthType.DXA },
    columnWidths: breedtes,
    rows: rijen.map((rij, ri) => new TableRow({
      tableHeader: ri === 0,
      cantSplit: true,
      children: breedtes.map((b, k) => new TableCell({
        width: { size: b, type: WidthType.DXA },
        borders: { top: rand, bottom: rand, left: rand, right: rand },
        shading: ri === 0 ? { type: ShadingType.CLEAR, color: 'auto', fill: 'DCE8EF' } : undefined,
        margins: { top: 60, bottom: 60, left: 100, right: 100 },
        children: [new Paragraph({ spacing: { before: 0, after: 0, line: 259 }, children: runs(rij[k] || '', { vet: ri === 0 }, ctx) })]
      }))
    }))
  });
}

/** Een schermafbeelding over de volle tekstbreedte (15,9 cm), met een dunne rand. */
function beeld(b, ctx) {
  const data = fs.readFileSync(path.join(ctx.map, b.pad));
  const [breed, hoog] = [data.readUInt32BE(16), data.readUInt32BE(20)]; // uit de kop van het png-bestand
  const w = 600;
  return new Paragraph({
    spacing: { before: 60, after: 200, line: 240, lineRule: LineRuleType.AUTO }, // zonder eigen regelafstand snijdt LibreOffice de afbeelding af
    children: [new ImageRun({
      type: 'png', data, transformation: { width: w, height: Math.round((w * hoog) / breed) },
      altText: { name: path.basename(b.pad, '.png'), title: '', description: b.alt },
      outline: { type: 'solidFill', solidFillType: 'rgb', value: 'B8C4CC', width: 9525 }
    })]
  });
}

function naarWord(lijst, ctx, verschuif = 0) {
  const uit = [];
  for (const b of lijst) {
    if (b.type === 'kop') {
      const niveau = Math.max(1, b.niveau - verschuif);
      uit.push(new Paragraph({ heading: KOPPEN[Math.min(niveau, 4) - 1], pageBreakBefore: niveau === 1 && ctx.hoofdstukOpNieuwePagina, children: runs(b.tekst, {}, ctx) }));
    } else if (b.type === 'alinea') {
      // Een alinea die helemaal vet is, is een tussenkopje: niet los onderaan een pagina zetten
      uit.push(new Paragraph({ keepNext: /^\*\*[^*]+\*\*$/.test(b.tekst.trim()), children: runs(b.tekst, {}, ctx) }));
    } else if (b.type === 'beeld') {
      uit.push(beeld(b, ctx));
    } else if (b.type === 'citaat') {
      uit.push(new Paragraph({ indent: { left: 567 }, children: runs(b.tekst, { cursief: true }, ctx) }));
    } else if (b.type === 'code') {
      b.regels.forEach((r, i) => uit.push(new Paragraph({
        spacing: { before: i === 0 ? 60 : 0, after: i === b.regels.length - 1 ? 160 : 0, line: 259 },
        indent: { left: 284 },
        keepNext: i < b.regels.length - 1,
        children: [run(r || ' ', { code: true })]
      })));
    } else if (b.type === 'tabel') {
      uit.push(tabel(b.rijen, ctx));
      uit.push(new Paragraph({ spacing: { before: 0, after: 0 }, children: [] }));
    } else if (b.type === 'lijst') {
      const instantie = ++ctx.lijsten;
      b.items.forEach((it, i) => uit.push(new Paragraph({
        numbering: { reference: it.soort === 'nummer' ? 'nummers' : it.soort === 'vink' ? 'vinkjes' : 'punten', level: Math.min(it.niveau, 2), instance: it.soort === 'nummer' ? instantie : undefined },
        spacing: { before: 0, after: i === b.items.length - 1 ? 160 : 60 },
        children: runs(it.tekst, {}, ctx)
      })));
    }
  }
  return uit;
}

function literatuur(ids, metKop) {
  const lijst = gesorteerd(bronnen.filter((b) => !ids || ids.has(b.id)));
  const uit = metKop ? [new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun('Literatuurlijst')] })] : [];
  for (const b of lijst) {
    uit.push(new Paragraph({
      indent: { left: 720, hanging: 720 },
      spacing: { before: 0, after: 0, line: 480 },
      children: apaNaarDelen(b.apa).map((d) => d.link
        ? new ExternalHyperlink({ link: d.link, children: [run(d.tekst, { link: true })] })
        : run(d.tekst, { cursief: d.cursief }))
    }));
  }
  return uit;
}

function titelpagina(kop) {
  const p = (tekst, opties = {}) => new Paragraph({ spacing: { before: 0, after: opties.na || 120 }, children: [new TextRun({ text: tekst, ...opties.run })] });
  const uit = [
    new Paragraph({ spacing: { before: 2800, after: 240 }, children: [new TextRun({ text: kop.titel + (kop.status === 'concept' ? ' (concept)' : ''), bold: true, size: 52, color: BLAUW })] })
  ];
  if (kop.ondertitel) uit.push(p(kop.ondertitel, { na: 600, run: { size: 30 } }));
  uit.push(p(`Versie ${config.versie}, ${langeDatum(config.datum)}`));
  if (kop.groep) uit.push(p(kop.groep));
  if (kop.opleiding) uit.push(p(kop.opleiding));
  uit.push(p(config.basisUrl, { na: 0 }));
  return uit;
}

function inhoudsopgave() {
  return [
    new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 240 }, children: [new TextRun({ text: 'Inhoud', bold: true, size: 32, color: BLAUW })] }),
    new TableOfContents('Inhoud', { hyperlink: true, headingStyleRange: '1-2' }),
    new Paragraph({ children: [new PageBreak()] })
  ];
}

function voettekst(titel) {
  return new Footer({
    children: [new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: BREEDTE }],
      children: [new TextRun({ text: titel, size: 18, color: '595959' }), new TextRun({ children: ['\t', PageNumber.CURRENT], size: 18, color: '595959' })]
    })]
  });
}

function opmaak() {
  const kop = (size, before, after, extra = {}) => ({ run: { font: LETTER, size, bold: true, color: BLAUW, ...extra }, paragraph: { spacing: { before, after }, keepNext: true, keepLines: true } });
  const niveaus = (tekens) => tekens.map((t, i) => ({
    level: i, format: t === 'getal' ? LevelFormat.DECIMAL : LevelFormat.BULLET, text: t === 'getal' ? `%${i + 1}.` : t, alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 360 + i * 360, hanging: 360 } } }
  }));
  return {
    creator: 'Minor Mensenhandel, Hogeschool Rotterdam',
    styles: {
      default: {
        document: { run: { font: LETTER, size: GROOTTE, language: { value: 'nl-NL' } }, paragraph: { spacing: { before: 0, after: 160, line: 276 } } },
        heading1: kop(32, 360, 160),
        heading2: kop(26, 280, 120),
        heading3: kop(GROOTTE, 240, 80),
        heading4: kop(GROOTTE, 200, 60, { color: '231F20' }),
        hyperlink: { run: { color: BLAUW, underline: { type: 'single' } } }
      },
      // Compacte inhoudsopgave: die past dan op één pagina
      paragraphStyles: [1, 2].map((n) => ({
        id: 'TOC' + n, name: 'toc ' + n, basedOn: 'Normal', next: 'Normal',
        paragraph: { spacing: { before: 0, after: 60, line: 240 }, indent: { left: (n - 1) * 220 } }
      }))
    },
    numbering: {
      config: [
        { reference: 'punten', levels: niveaus(['•', '–', '▪']) },
        { reference: 'nummers', levels: niveaus(['getal', 'getal', 'getal']) },
        { reference: 'vinkjes', levels: niveaus(['☐', '☐', '☐']) }
      ]
    }
  };
}

function sectie(titel, kinderen) {
  return {
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } }, titlePage: true },
    footers: { default: voettekst(titel), first: new Footer({ children: [new Paragraph({ children: [] })] }) },
    children: kinderen
  };
}

async function schrijf(naam, doc) {
  const p = path.join(UIT, naam);
  fs.writeFileSync(p, await Packer.toBuffer(doc));
  console.log('  ' + path.relative(process.cwd(), p));
}

/* ---------- de documenten ---------- */

async function handleiding(bron, naam, standaardKop) {
  const { kop: k, tekst } = leesMarkdown(bron);
  let lijst = blokken(tekst);
  const kop = { ...standaardKop, ...k };
  if (!kop.titel) throw new Error(`${naam}: geen titel`);
  let verschuif = 0;
  if (!k.titel && lijst[0] && lijst[0].type === 'kop' && lijst[0].niveau === 1) {
    lijst = lijst.slice(1); // de eerste kop is de titel
    verschuif = 1;
  }
  const ctx = { bronnen: new Set(), lijsten: 0, hoofdstukOpNieuwePagina: false, map: path.dirname(bron) };
  const inhoud = naarWord(lijst, ctx, verschuif);
  const titel = kop.titel + (kop.status === 'concept' ? ' (concept)' : '');
  const kinderen = [...titelpagina(kop), ...inhoudsopgave(), ...inhoud];
  if (ctx.bronnen.size) {
    for (const id of ctx.bronnen) if (!bronnen.find((b) => b.id === id)) throw new Error(`${naam}: onbekende bron ${id}`);
    kinderen.push(...literatuur(ctx.bronnen, true));
  }
  await schrijf(naam, new Document({ ...opmaak(), title: titel, sections: [sectie(titel, kinderen)] }));
}

async function literatuurlijst() {
  const kinderen = [
    new Paragraph({ spacing: { before: 0, after: 120 }, children: [new TextRun({ text: 'Literatuurlijst', bold: true, size: 40, color: BLAUW })] }),
    new Paragraph({ spacing: { before: 0, after: 360 }, children: [new TextRun(`Bij het beroepsproduct "${config.siteName}" (versie ${config.versie}, ${langeDatum(config.datum)}). Dezelfde lijst staat op de bronnenpagina van de website.`)] }),
    ...literatuur(null, false)
  ];
  const doc = new Document({ ...opmaak(), title: 'Literatuurlijst', sections: [{ ...sectie('Literatuurlijst', kinderen), properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } }, footers: { default: voettekst('Literatuurlijst') } }] });
  await schrijf('Literatuurlijst (APA).docx', doc);
}

(async () => {
  fs.mkdirSync(UIT, { recursive: true });
  console.log('Word-documenten in ' + UIT + ':');
  await handleiding(path.join(ROOT, 'docs', 'handleiding-beroepsgroep.md'), 'Handleiding voor de beroepsgroep (concept).docx', {});
  await handleiding(path.join(ROOT, 'docs', 'BEHEER.md'), 'Beheerhandleiding website.docx', {
    titel: 'Beheerhandleiding website', ondertitel: config.siteName, opleiding: 'Minor Mensenhandel, Hogeschool Rotterdam'
  });
  // Eén map voor het LKHA: de handleiding en de plugin, meer niet.
  fs.mkdirSync(path.join(UIT, 'Voor het LKHA'), { recursive: true });
  await handleiding(path.join(ROOT, 'docs', 'OVERNEMEN.md'), 'Voor het LKHA/Overnemen op de website.docx', {
    titel: 'Overnemen op de website van het LKHA', ondertitel: config.siteName, opleiding: 'Minor Mensenhandel, Hogeschool Rotterdam'
  });
  const plugin = 'vragenwijzer-huwelijksdwang.zip';
  fs.copyFileSync(path.join(ROOT, 'overdracht', 'wordpress', plugin), path.join(UIT, 'Voor het LKHA', plugin));
  console.log('  ' + path.relative(process.cwd(), path.join(UIT, 'Voor het LKHA', plugin)));
  await literatuurlijst();
})().catch((e) => { console.error(e.message); process.exit(1); });
