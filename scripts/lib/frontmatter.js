'use strict';
/*
 * Leest kopgegevens bovenaan een Markdown-bestand:
 *   ---
 *   titel: Hulp en contact
 *   intro: Korte inleiding.
 *   ---
 * Alleen "sleutel: waarde" per regel (waarde is tekst). true/false worden booleans.
 */
function leesFrontmatter(tekst) {
  const s = tekst.replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  const m = s.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: s };
  const meta = {};
  for (const regel of m[1].split('\n')) {
    if (!regel.trim() || regel.trim().startsWith('#')) continue;
    const i = regel.indexOf(':');
    if (i < 0) continue;
    const sleutel = regel.slice(0, i).trim();
    let waarde = regel.slice(i + 1).trim();
    if (/^".*"$/.test(waarde)) waarde = waarde.slice(1, -1);
    if (waarde === 'true') waarde = true;
    else if (waarde === 'false') waarde = false;
    meta[sleutel] = waarde;
  }
  return { meta, body: s.slice(m[0].length) };
}

module.exports = { leesFrontmatter };
