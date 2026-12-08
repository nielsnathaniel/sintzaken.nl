// Centrale gegevens voor de nieuwe componenten (aanbod, offerte-modal, contact- en regiopagina's).
// Pas hier aan; de rest van de site pakt het automatisch op.

export const SITE = {
  name: 'Sint Zaken',
  phone: '085-8881101',
  phoneHref: 'tel:0858881101',
  email: 'sint@sintzaken.nl',

  // Reviewbadge (bijv. Google). Wordt ALLEEN getoond als score én count zijn ingevuld.
  // Voorbeeld: { score: '9,5', count: 40, url: 'https://g.page/...' }
  reviews: { score: null, count: null, url: '' },

  // Overige gegevens, alleen tonen als ze zijn ingevuld.
  address: '',
  kvk: '',

  usps: [
    'Tv-waardige kostuums',
    'Professionele acteurs',
    '100% ontzorging',
    'Jarenlange ervaring'
  ]
};
