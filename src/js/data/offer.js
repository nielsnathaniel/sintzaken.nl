// Aanbod voor de homepage-tabs. Alle teksten zijn afgeleid van bestaande pagina's.
// `price`: laat op null staan voor "Prijs op aanvraag", of vul bijv. '€595' in voor "vanaf €595".

export const OFFER_TABS = [
  {
    id: 'shows',
    label: 'Shows',
    items: [
      {
        title: 'De Magische Koffer Show',
        badge: 'Show',
        text: 'Interactieve hoofdshow van 30, 45 of 60 minuten. De kinderen zingen mee tot de meter op de koffer vol is en Sinterklaas verschijnt.',
        href: '/shows.html',
        img: '/images/sint_show_stage.jpg',
        price: null
      },
      {
        title: 'Proefpiet Show',
        badge: 'Voorprogramma',
        text: 'Een doldwaze, interactieve voorstelling vol grappen en liedjes die het publiek opwarmt voordat Sinterklaas arriveert.',
        href: '/proefpiet.html',
        img: '/images/proefpiet_1.jpg',
        price: null
      }
    ]
  },
  {
    id: 'bezoeken',
    label: 'Bezoeken & Meet & Greets',
    items: [
      {
        title: 'Meet & Greet',
        badge: 'Meet & Greet',
        text: 'Sinterklaas in uw winkelcentrum of op uw evenement: handjes schudden, foto\'s maken en een magische ontmoetingsplek.',
        href: '/meet-en-greets.html',
        img: '/images/winkelcentrum_sint.jpg',
        price: null
      },
      {
        title: 'Bedrijfsbezoek',
        badge: 'Zakelijk',
        text: 'Een warm en gezellig Sinterklaasfeest voor collega\'s en hun families, vol magie, strooigoed en blije gezichtjes.',
        href: '/bedrijven.html',
        img: '/images/bedrijfsfeest_definitief.jpg',
        price: null
      },
      {
        title: 'Huisbezoek',
        badge: 'Particulier',
        text: 'Sinterklaas op bezoek bij u thuis, een persoonlijk en onvergetelijk moment voor het hele gezin.',
        href: '/particulieren.html',
        img: '/images/sint_openhaard.jpg',
        price: null
      }
    ]
  },
  {
    id: 'acts',
    label: 'Pieten acts',
    items: [
      { title: 'Saxophone Piet', badge: 'Muziek', text: 'Gezellige live muziek.', href: '/saxophone-piet.html', emoji: '🎷', price: null },
      { title: 'DJ Piet', badge: 'Muziek', text: 'Draait de hits.', href: '/dj-piet.html', emoji: '🎧', price: null },
      { title: 'Liedjes Piet', badge: 'Zingen', text: 'Samen zingen.', href: '/liedjes-piet.html', emoji: '🎤', price: null },
      { title: 'Schmink Pieten', badge: 'Creatief', text: 'Gezichtsschilderingen.', href: '/schmink-piet.html', emoji: '🎨', price: null },
      { title: 'Knutsel Piet', badge: 'Creatief', text: 'Creatief aan de slag.', href: '/knutsel-piet.html', emoji: '✂️', price: null },
      { title: 'Circus Pieten', badge: 'Show', text: 'Acrobatiek & parade.', href: '/circus-pieten.html', emoji: '🎪', price: null }
    ]
  },
  {
    id: 'extras',
    label: 'Extra\'s',
    items: [
      { title: 'Decor', badge: 'Extra', text: 'Sfeervolle aankleding met een mooie troon, openhaard, cadeautjes en een bijpassende achtergrond.', emoji: '🏰', price: null },
      { title: 'Licht & Geluid', badge: 'Extra', text: 'Wij verzorgen het geluid (inclusief microfoons) en de verlichting, zodat u daar geen omkijken naar heeft.', emoji: '🎚️', price: null },
      { title: 'Fotograaf, knutselhoek of ballonnen-piet', badge: 'Extra', text: 'Maak de dag compleet met extra entertainment en herinneringen.', emoji: '📸', price: null }
    ]
  }
];
