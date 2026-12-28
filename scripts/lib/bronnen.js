'use strict';
/*
 * Zet de bronnen uit src/data/bronnen.js om naar HTML (bronnenpagina) of naar tekstdelen (Word-lijst).
 * Opmaak in de APA-tekst: *cursief*. URL's worden links.
 */
const { escapeHtml } = require('./markdown');

function sorteerSleutel(b) {
  return (b.sorteer || b.apa).replace(/\*/g, '').toLocaleLowerCase('nl');
}

function gesorteerd(bronnen) {
  return [...bronnen].sort((a, b) => sorteerSleutel(a).localeCompare(sorteerSleutel(b), 'nl', { sensitivity: 'base', numeric: true }));
}

/** HTML voor één APA-vermelding. Eerst opdelen, dan per deel escapen (anders breekt &amp; in URL's). */
function apaNaarHtml(apa, ui) {
  return apaNaarDelen(apa)
    .map((d) => {
      if (d.link) {
        // <wbr> na / . ? & = _ - zodat lange URL's netjes afbreken
        const tekst = d.tekst.split(/(?<=[/.?&=_-])/).map(escapeHtml).join('<wbr>');
        return `<a class="extern" href="${escapeHtml(d.link)}" target="_blank" rel="noopener noreferrer">${tekst}<span class="sr-only"> ${escapeHtml(ui ? ui.extern : '')}</span></a>`;
      }
      const t = escapeHtml(d.tekst);
      return d.cursief ? `<em>${t}</em>` : t;
    })
    .join('');
}

function bronnenAlsHtml(bronnen, taal, ui) {
  return gesorteerd(bronnen).map((b) => ({ id: b.id, html: apaNaarHtml(b.apa, ui) }));
}

/** Delen voor Word: [{ tekst, cursief, link }] */
function apaNaarDelen(apa) {
  const delen = [];
  const re = /\*([^*]+)\*|(https?:\/\/[^\s]+[^\s.,;)])/g;
  let laatst = 0;
  let m;
  while ((m = re.exec(apa))) {
    if (m.index > laatst) delen.push({ tekst: apa.slice(laatst, m.index) });
    if (m[1]) delen.push({ tekst: m[1], cursief: true });
    else delen.push({ tekst: m[2], link: m[2] });
    laatst = re.lastIndex;
  }
  if (laatst < apa.length) delen.push({ tekst: apa.slice(laatst) });
  return delen;
}

module.exports = { bronnenAlsHtml, gesorteerd, apaNaarDelen, apaNaarHtml };
