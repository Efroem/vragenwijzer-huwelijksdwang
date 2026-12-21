'use strict';
/* Eenvoudige eigen SVG-iconen (stroke = currentColor). Decoratief: aria-hidden. */
const svg = (inner, cls = '') =>
  `<svg class="icoon${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

module.exports = {
  pijl: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 'icoon--pijl'),
  omlaag: svg('<path d="M6 9l6 6 6-6"/>', 'icoon--omlaag'),
  telefoon: svg('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),
  chat: svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/>'),
  formulier: svg('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>'),
  extern: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', 'icoon--extern'),
  wereld: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
  menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  sluiten: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  luidspreker: svg('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
  stop: svg('<rect x="6" y="6" width="12" height="12"/>'),
  luisteren: svg('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6"/><rect x="17" y="14" width="4" height="6"/>'),
  advies: svg('<circle cx="12" cy="9" r="5"/><path d="M10 14v3h4v-3M10 20h4"/>'),
  hulp: svg('<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>'),
  app: svg('<rect x="7" y="2" width="10" height="20"/><path d="M11 18h2"/>'),
  print: svg('<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8"/><path d="M7 14h10v7H7z"/>'),
  vinkje: svg('<path d="M5 12l5 5 9-10"/>'),
  let: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>')
};
