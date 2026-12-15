'use strict';
/*
 * Leest kopgegevens bovenaan een Markdown-bestand:
 *   ---
 *   titel: Hulp en contact
 *   intro: Korte inleiding.
 *   laag2:
 *     - Eerste punt.
 *     - Tweede punt.
 *   ---
 * Per regel "sleutel: waarde" (tekst; true/false worden booleans).
 * Een sleutel zonder waarde, gevolgd door regels met "- ", wordt een lijst.
 */
function leesFrontmatter(tekst) {
  const s = tekst.replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  const m = s.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: s };
  const meta = {};
  let lijstSleutel = null;
  for (const regel of m[1].split('\n')) {
    if (!regel.trim() || regel.trim().startsWith('#')) continue;
    const item = regel.match(/^\s+-\s+(.*)$/);
    if (item && lijstSleutel) {
      let waarde = item[1].trim();
      if (/^".*"$/.test(waarde)) waarde = waarde.slice(1, -1);
      meta[lijstSleutel].push(waarde);
      continue;
    }
    lijstSleutel = null;
    const i = regel.indexOf(':');
    if (i < 0) continue;
    const sleutel = regel.slice(0, i).trim();
    let waarde = regel.slice(i + 1).trim();
    if (waarde === '') {
      meta[sleutel] = [];
      lijstSleutel = sleutel;
      continue;
    }
    if (/^".*"$/.test(waarde)) waarde = waarde.slice(1, -1);
    if (waarde === 'true') waarde = true;
    else if (waarde === 'false') waarde = false;
    meta[sleutel] = waarde;
  }
  return { meta, body: s.slice(m[0].length) };
}

module.exports = { leesFrontmatter };
