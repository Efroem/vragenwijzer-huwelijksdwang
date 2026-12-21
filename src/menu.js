'use strict';
/*
 * Het submenu onder de drie knoppen in de kop (verschijnt als je er met de muis op staat).
 * Per knop een lijst van pagina's: de id uit src/paginas.js, of "kennisbank/<onderwerp>".
 * Een pagina toevoegen of weghalen: pas alleen deze lijst aan. De tekst in het menu is "kort" (of anders "titel")
 * uit het inhoudsbestand van die pagina, in elke taal.
 */
module.exports = {
  zelf: ['hulp', 'kennisbank/wat-is-huwelijksdwang', 'kennisbank/achterlating', 'veilig'],
  zorgen: ['kennisbank/signalen', 'kennisbank/wat-is-huwelijksdwang', 'hulp', 'veilig'],
  professional: ['vragenwijzer', 'gesprek', 'route', 'oefencasussen', 'kennisbank']
};
