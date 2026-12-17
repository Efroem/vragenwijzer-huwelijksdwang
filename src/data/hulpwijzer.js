/*
 * Korte vragen op "Ik heb zelf hulp nodig" en "Ik maak me zorgen om iemand".
 *
 * Er is geen score en geen oordeel: de antwoorden bepalen alleen de volgorde van de hulp.
 * Elke organisatie heeft een basiswaarde (de standaardvolgorde) en extra punten per label.
 * De labels komen van de antwoorden (tags). De hoogste som komt bovenaan.
 * Teksten per taal: { nl: '…' }.
 */
(function (root) {
  var ja = { nl: 'Ja' };
  var nee = { nl: 'Nee' };
  var weetNiet = { nl: 'Weet ik niet' };

  var hulpwijzer = {
    zelf: {
      vragen: [
        {
          id: 'gevaar',
          type: 'radio',
          vraag: { nl: 'Ben je nu in gevaar?' },
          opties: [
            { waarde: 'ja', label: ja, tags: ['gevaar'] },
            { waarde: 'nee', label: nee },
            { waarde: 'weetniet', label: weetNiet, tags: ['gevaar'] }
          ]
        },
        {
          id: 'waar',
          type: 'radio',
          vraag: { nl: 'Waar ben je nu?' },
          opties: [
            { waarde: 'nl', label: { nl: 'In Nederland' }, tags: ['nederland'] },
            { waarde: 'reis', label: { nl: 'In Nederland, maar ik moet binnenkort op reis' }, tags: ['reis'] },
            { waarde: 'buitenland', label: { nl: 'In het buitenland' }, tags: ['buitenland'] }
          ]
        },
        {
          id: 'leeftijd',
          type: 'radio',
          vraag: { nl: 'Ben je jonger dan 18 jaar?' },
          opties: [
            { waarde: 'ja', label: ja, tags: ['jong'] },
            { waarde: 'nee', label: nee }
          ]
        },
        {
          id: 'herken',
          type: 'checkbox',
          vraag: { nl: 'Herken je dit? Kies wat bij jou past.' },
          opties: [
            { waarde: 'trouwen', label: { nl: 'Ik moet trouwen met iemand die ik niet zelf heb gekozen.' }, tags: ['huwelijk'] },
            { waarde: 'vast', label: { nl: 'Ik mag niet scheiden of weggaan.' }, tags: ['vast'] },
            { waarde: 'spullen', label: { nl: 'Iemand anders heeft mijn paspoort, geld of telefoon.' }, tags: ['controle'] },
            { waarde: 'werk', label: { nl: 'Ik moet veel werken voor mijn partner of familie en ik krijg er niets voor.' }, tags: ['werk'] },
            { waarde: 'bang', label: { nl: 'Ik ben bang voor wat er gebeurt als ik nee zeg of wegga.' }, tags: ['bang'] },
            { waarde: 'buitenland', label: { nl: 'Ik ben bang dat ik in het buitenland moet blijven of daar moet trouwen.' }, tags: ['reis'] }
          ]
        }
      ],
      hulp: [
        { org: '112', basis: 0, tags: { gevaar: 100 } },
        { org: 'veilig-thuis', basis: 50, tags: { gevaar: 30, nederland: 10, huwelijk: 10, controle: 10, bang: 10, vast: 5 } },
        { org: 'lkha', basis: 45, tags: { huwelijk: 15, reis: 30, buitenland: 30, vast: 10 } },
        { org: 'nederland-wereldwijd', basis: 10, tags: { buitenland: 70, reis: 15 } },
        { org: 'kindertelefoon', basis: 5, tags: { jong: 60 } },
        { org: 'fier', basis: 25, tags: { werk: 15, huwelijk: 5, bang: 5, jong: 10 } },
        { org: 'femmes-for-freedom', basis: 20, tags: { vast: 25, huwelijk: 5 } },
        { org: 'slachtofferhulp', basis: 12, tags: {} },
        { org: 'politie', basis: 8, tags: { werk: 5 } }
      ]
    },
    zorgen: {
      vragen: [
        {
          id: 'gevaar',
          type: 'radio',
          vraag: { nl: 'Is de persoon nu in gevaar?' },
          opties: [
            { waarde: 'ja', label: ja, tags: ['gevaar'] },
            { waarde: 'nee', label: nee },
            { waarde: 'weetniet', label: weetNiet, tags: ['gevaar'] }
          ]
        },
        {
          id: 'waar',
          type: 'radio',
          vraag: { nl: 'Waar is de persoon nu?' },
          opties: [
            { waarde: 'nl', label: { nl: 'In Nederland' }, tags: ['nederland'] },
            { waarde: 'reis', label: { nl: 'In Nederland, maar de persoon gaat binnenkort op reis' }, tags: ['reis'] },
            { waarde: 'buitenland', label: { nl: 'In het buitenland' }, tags: ['buitenland'] },
            { waarde: 'weetniet', label: weetNiet }
          ]
        },
        {
          id: 'leeftijd',
          type: 'radio',
          vraag: { nl: 'Hoe oud is de persoon?' },
          opties: [
            { waarde: 'jong', label: { nl: 'Jonger dan 18 jaar' }, tags: ['jong'] },
            { waarde: 'volwassen', label: { nl: '18 jaar of ouder' } },
            { waarde: 'weetniet', label: weetNiet, tags: ['jong'] }
          ]
        },
        {
          id: 'zie',
          type: 'checkbox',
          vraag: { nl: 'Wat zie of hoor je? Kies wat past.' },
          opties: [
            { waarde: 'trouwen', label: { nl: 'De persoon moet trouwen, of is getrouwd met iemand die hij of zij niet zelf koos.' }, tags: ['huwelijk'] },
            { waarde: 'vast', label: { nl: 'De persoon mag niet scheiden of weggaan.' }, tags: ['vast'] },
            { waarde: 'spullen', label: { nl: 'Iemand anders heeft het paspoort, het geld of de telefoon van de persoon.' }, tags: ['controle'] },
            { waarde: 'werk', label: { nl: 'De persoon moet veel werken voor partner of familie en krijgt er niets voor.' }, tags: ['werk'] },
            { waarde: 'bang', label: { nl: 'De persoon is bang voor wat er gebeurt als hij of zij nee zegt of weggaat.' }, tags: ['bang'] },
            { waarde: 'buitenland', label: { nl: 'Er is een reis naar het buitenland, en ik ben bang dat de persoon daar moet blijven of trouwen.' }, tags: ['reis'] }
          ]
        }
      ],
      hulp: [
        { org: '112', basis: 0, tags: { gevaar: 100 } },
        { org: 'veilig-thuis', basis: 50, tags: { gevaar: 30, nederland: 10, huwelijk: 10, controle: 10, bang: 10, jong: 10 } },
        { org: 'lkha', basis: 45, tags: { huwelijk: 15, reis: 30, buitenland: 30, vast: 10 } },
        { org: 'nederland-wereldwijd', basis: 10, tags: { buitenland: 70, reis: 10 } },
        { org: 'fier', basis: 25, tags: { werk: 15, jong: 5 } },
        { org: 'femmes-for-freedom', basis: 20, tags: { vast: 25 } },
        { org: 'comensha', basis: 15, tags: { werk: 20 } },
        { org: 'meld-misdaad-anoniem', basis: 10, tags: { werk: 10 } },
        { org: 'politie', basis: 8, tags: { werk: 5 } }
      ]
    }
  };

  if (typeof module === 'object' && module.exports) module.exports = hulpwijzer;
  else root.VW_HULPWIJZER = hulpwijzer;
})(typeof self !== 'undefined' ? self : this);
