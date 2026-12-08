// Plaatsen voor de regionale SEO-pagina's (sint-huren-<slug>.html).
// Voeg een plaats toe of pas aan en draai daarna: npm run generate

export const REGIONS = [
  {
    slug: 'amsterdam',
    name: 'Amsterdam',
    province: 'Noord-Holland',
    nearby: ['Amstelveen', 'Haarlem', 'Zaandam', 'Diemen'],
    localText: 'Of het nu gaat om een bedrijfsfeest rond de Zuidas, een middag voor gezinnen in het centrum of een Sinterklaasbezoek in Amsterdam-Zuid, Oost of Noord: wij stemmen de aankomst, het programma en de tijden nauwkeurig af op uw locatie en bereikbaarheid in de hoofdstad.'
  },
  {
    slug: 'rotterdam',
    name: 'Rotterdam',
    province: 'Zuid-Holland',
    nearby: ['Schiedam', 'Vlaardingen', 'Capelle aan den IJssel', 'Barendrecht'],
    localText: 'Van grote kantoorlocaties rond de Maas en het centrum tot wijkfeesten en winkelcentra in Rotterdam en omgeving: onze Sint en roetveegpieten zorgen voor een strak georganiseerde en hartelijke ontvangst voor jong en oud.'
  },
  {
    slug: 'den-haag',
    name: 'Den Haag',
    province: 'Zuid-Holland',
    nearby: ['Voorburg', 'Rijswijk', 'Wassenaar', 'Delft'],
    localText: 'In Den Haag en omstreken verzorgen wij Sinterklaasbezoeken, interactieve shows en meet & greets voor ministeries, kantoren, scholen, winkelcentra en gezinnen aan huis — altijd stipt op tijd en volledig ontzorgd.'
  },
  {
    slug: 'utrecht',
    name: 'Utrecht',
    province: 'Utrecht',
    nearby: ['Nieuwegein', 'Zeist', 'Maarssen', 'De Bilt'],
    localText: 'Dankzij de centrale ligging in Nederland komen onze acteurs graag naar Utrecht, Leidsche Rijn en omliggende gemeenten voor complete Sinterklaasshows, bedrijfsbezoeken en intieme huisbezoeken.'
  },
  {
    slug: 'eindhoven',
    name: 'Eindhoven',
    province: 'Noord-Brabant',
    nearby: ['Veldhoven', 'Best', 'Geldrop', 'Helmond'],
    localText: 'Voor hightechbedrijven, scholen en winkelcentra in Eindhoven en de Brainport-regio verzorgen wij Sinterklaasentertainment op niveau — van een energieke Proefpiet Show tot een persoonlijk bezoek op de werkvloer.'
  },
  {
    slug: 'groningen',
    name: 'Groningen',
    province: 'Groningen',
    nearby: ['Haren', 'Hoogezand', 'Assen', 'Zuidhorn'],
    localText: 'Ook in het noorden van het land staan wij klaar: in de stad Groningen en omliggende plaatsen brengen Sinterklaas en zijn Pieten een compleet programma met muziek, humor en aandacht voor ieder kind.'
  },
  {
    slug: 'tilburg',
    name: 'Tilburg',
    province: 'Noord-Brabant',
    nearby: ['Goirle', 'Oisterwijk', 'Waalwijk', 'Dongen'],
    localText: 'In Tilburg en Midden-Brabant verzorgt Sint Zaken zowel grootschalige Sinterklaasmiddagen voor organisaties als warme bezoeken voor verenigingen, winkels en families.'
  },
  {
    slug: 'almere',
    name: 'Almere',
    province: 'Flevoland',
    nearby: ['Lelystad', 'Huizen', 'Naarden', 'Weesp'],
    localText: 'Met veel jonge gezinnen, scholen en moderne bedrijven in Almere Haven, Stad en Buiten sluiten onze interactieve shows en huisbezoeken naadloos aan op ieder Sinterklaasfeest in Flevoland.'
  },
  {
    slug: 'breda',
    name: 'Breda',
    province: 'Noord-Brabant',
    nearby: ['Oosterhout', 'Etten-Leur', 'Prinsenbeek', 'Roosendaal'],
    localText: 'Voor bedrijven, horeca, winkelcentra en gezinnen in Breda en West-Brabant regelen wij alles rond het bezoek van Sinterklaas, inclusief Pieten acts, decor en geluidsapparatuur indien gewenst.'
  },
  {
    slug: 'nijmegen',
    name: 'Nijmegen',
    province: 'Gelderland',
    nearby: ['Wijchen', 'Beuningen', 'Malden', 'Arnhem'],
    localText: 'In Nijmegen en het Rijk van Nijmegen brengen onze ervaren acteurs een onvergetelijke Sinterklaasmiddag — van een kleinschalig bezoek met het Grote Boek tot een complete podiumproductie.'
  },
  {
    slug: 'apeldoorn',
    name: 'Apeldoorn',
    province: 'Gelderland',
    nearby: ['Deventer', 'Zutphen', 'Epe', 'Beekbergen'],
    localText: 'Voor kantoren, scholen en families op de Veluwe en in Apeldoorn verzorgt Sint Zaken hoogwaardige Sinterklaasbezoeken en shows zonder dat u zelf omkijken heeft naar planning of techniek.'
  },
  {
    slug: 'haarlem',
    name: 'Haarlem',
    province: 'Noord-Holland',
    nearby: ['Heemstede', 'Bloemendaal', 'Hoofddorp', 'Zandvoort'],
    localText: 'In Haarlem en Kennemerland combineren wij klassieke Sinterklaastraditie met verzorgde entertainmentacts, geschikt voor zowel sfeervolle winkelstraten als besloten bedrijfsfeesten en woonkamers.'
  },
  {
    slug: 'arnhem',
    name: 'Arnhem',
    province: 'Gelderland',
    nearby: ['Velp', 'Oosterbeek', 'Duiven', 'Zevenaar'],
    localText: 'Of uw feest nu plaatsvindt op een kantoor in Arnhem, in een buurtcentrum of bij u thuis in de regio: wij zorgen dat Sinterklaas en de Pieten zorgeloos en goed voorbereid verschijnen.'
  },
  {
    slug: 'zwolle',
    name: 'Zwolle',
    province: 'Overijssel',
    nearby: ['Kampen', 'Hattem', 'Dalfsen', 'Meppel'],
    localText: 'In Zwolle en omgeving verzorgt Sint Zaken verzorgde Sinterklaasproducties voor bedrijven, winkelcentra en gezinnen — compleet met aankleding, geluid en vrolijke roetveegpieten.'
  },
  {
    slug: 'enschede',
    name: 'Enschede',
    province: 'Overijssel',
    nearby: ['Hengelo', 'Almelo', 'Oldenzaal', 'Haaksbergen'],
    localText: 'In Enschede en Twente staan wij garant voor professionele Sinterklaasshows en warme bezoeken waarbij kinderen actief meezingen, lachen en natuurlijk tijd krijgen voor een foto.'
  },
  {
    slug: 'amersfoort',
    name: 'Amersfoort',
    province: 'Utrecht',
    nearby: ['Leusden', 'Soest', 'Baarn', 'Nijkerk'],
    localText: 'In Amersfoort, Vathorst en de omliggende plaatsen verzorgen wij Sinterklaasfeesten op maat voor bedrijven, scholen, verenigingen en gezinnen die kwaliteit en rust waarderen.'
  },
  {
    slug: 'leiden',
    name: 'Leiden',
    province: 'Zuid-Holland',
    nearby: ['Leiderdorp', 'Oegstgeest', 'Katwijk', 'Alphen aan den Rijn'],
    localText: 'Voor instellingen, bedrijven, winkelcentra en families in Leiden en de Bollenstreek biedt Sint Zaken sfeervolle bezoeken en shows die precies passen bij de grootte van uw groep.'
  },
  {
    slug: 'maastricht',
    name: 'Maastricht',
    province: 'Limburg',
    nearby: ['Meerssen', 'Valkenburg', 'Heerlen', 'Sittard'],
    localText: 'Ook in Maastricht en Zuid-Limburg verzorgt Sint Zaken professioneel Sinterklaasentertainment: van intieme huisbezoeken tot compleet aangeklede bedrijfsfeesten met decor en extra Pieten.'
  },
  {
    slug: 's-hertogenbosch',
    name: '\'s-Hertogenbosch',
    province: 'Noord-Brabant',
    nearby: ['Rosmalen', 'Vught', 'Boxtel', 'Waalwijk'],
    localText: 'In \'s-Hertogenbosch en omgeving verzorgen wij gastvrije Sinterklaasbezoeken en shows voor kantoren, verenigingen, winkels en families — met persoonlijke aandacht en tv-waardige kostuums.'
  },
  {
    slug: 'dordrecht',
    name: 'Dordrecht',
    province: 'Zuid-Holland',
    nearby: ['Zwijndrecht', 'Papendrecht', 'Sliedrecht', 'Gorinchem'],
    localText: 'In Dordrecht en de Drechtsteden organiseert Sint Zaken Sinterklaasbezoeken, meet & greets en complete shows waarbij wij de logistiek en entertainment volledig uit handen nemen.'
  }
];
