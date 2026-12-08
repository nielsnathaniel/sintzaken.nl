// Genereert de statische regionale SEO-pagina's (sint-huren-<plaats>.html),
// plus public/sitemap.xml en public/robots.txt op basis van src/js/data/regions.js.
// Gebruik: npm run generate
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { REGIONS } from '../src/js/data/regions.js';
import { SITE } from '../src/js/data/site-config.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const template = readFileSync(resolve(root, 'bedrijven.html'), 'utf8');
const BASE_URL = 'https://sintzaken.nl';

const esc = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

// Verwijder eerder gegenereerde pagina's die niet meer in de lijst staan
const wanted = new Set(REGIONS.map((r) => `sint-huren-${r.slug}.html`));
for (const f of readdirSync(root)) {
  if (f.startsWith('sint-huren-') && f.endsWith('.html') && !wanted.has(f)) unlinkSync(resolve(root, f));
}

function buildRegionMarkup(r) {
  const n = esc(r.name);
  const prov = esc(r.province);
  const nearby = (r.nearby || []).map(esc).join(', ');
  const others = REGIONS.filter((x) => x.slug !== r.slug)
    .map((x) => `<a href="/sint-huren-${x.slug}.html">Sinterklaas huren in ${esc(x.name)}</a>`)
    .join('');

  const faqs = [
    {
      q: `Komt Sinterklaas ook in ${r.name} en omgeving?`,
      a: `Ja, wij verzorgen Sinterklaasbezoeken, shows en meet & greets in ${r.name} en omliggende plaatsen${r.nearby?.length ? ` zoals ${r.nearby.join(', ')}` : ''}. Neem contact met ons op voor uw locatie en datum.`
    },
    {
      q: `Wat kost een bezoek of show in ${r.name}?`,
      a: 'Een particulier huisbezoek van 30 minuten is vanaf €450,- incl. BTW. Zakelijke optredens en complete shows zijn maatwerk; vraag vrijblijvend een offerte aan voor een exacte prijs.'
    },
    {
      q: 'Werkt Sint Zaken met roetveegpieten?',
      a: 'Ja, Sint Zaken werkt uitsluitend met verzorgde roetveegpieten in tv-waardige kostuums en volgens een vaste gedragscode.'
    },
    {
      q: 'Wat is er mogelijk naast een standaard bezoek?',
      a: 'U kunt een bezoek of show uitbreiden met Pieten acts (zoals Proefpiet, DJ Piet, Schmink Pieten of Knutsel Piet), decor, licht & geluid en extra begeleiding.'
    }
  ];

  const html = `
    <section class="region-hero">
      <div class="container">
        <span class="eyebrow" style="color: var(--color-accent);">Sinterklaas in ${prov}</span>
        <h1>Sinterklaas huren in ${n}</h1>
        <p>Wilt u Sinterklaas laten langskomen in ${n}${nearby ? ` of omgeving (${nearby})` : ''}? Sint Zaken verzorgt shows, bezoeken en meet &amp; greets voor bedrijven, scholen, winkelcentra en particulieren.</p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <button type="button" class="btn btn-primary" data-open-quote>Boek Sinterklaas</button>
          <a href="/index.html#home-contact-section" class="btn btn-outline">Welke show past bij mij?</a>
        </div>
      </div>
    </section>

    <section class="section section-light">
      <div class="container" style="max-width: 960px;">
        <h2 class="text-center" style="font-size: 2.2rem; margin-bottom: 1.5rem;">Wat wij in ${n} voor u regelen</h2>
        <p style="text-align: center; max-width: 760px; margin: 0 auto 2.5rem auto; color: var(--color-text-light); font-size: 1.05rem;">
          ${esc(r.localText || '')}
        </p>
        <div class="offer-grid" style="margin-bottom: 3rem;">
          <div class="contact-card" style="text-align:left;"><h3>Zakelijk in ${n}</h3><p>Een warm Sinterklaasfeest voor collega's en hun families: show, bezoek of meet &amp; greet, volledig verzorgd.</p><a href="/bedrijven.html">Meer over bedrijfsfeesten</a></div>
          <div class="contact-card" style="text-align:left;"><h3>Winkelcentra &amp; evenementen</h3><p>Sinterklaas als publiekstrekker in ${prov}, met meet &amp; greets en doordachte looproutes.</p><a href="/meet-en-greets.html">Meer over meet &amp; greets</a></div>
          <div class="contact-card" style="text-align:left;"><h3>Particulier huisbezoek</h3><p>Een persoonlijk huisbezoek van 30 minuten met Sinterklaas bij u thuis (vanaf €450,- incl. BTW).</p><a href="/particulieren.html">Meer over huisbezoek</a></div>
        </div>

        <h2 class="text-center" style="font-size: 2rem; margin-bottom: 1rem;">Veelgestelde vragen over ${n}</h2>
        ${faqs.map((f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n        ')}

        <div class="text-center" style="margin-top: 3rem;">
          <p style="margin-bottom: 1rem; color: var(--color-text-light);">Liever direct overleg? Bel <a href="${SITE.phoneHref}" style="color: var(--color-primary); font-weight: 700;">${SITE.phone}</a> of mail <a href="mailto:${SITE.email}" style="color: var(--color-primary); font-weight: 700;">${SITE.email}</a>.</p>
        </div>
      </div>
    </section>

    <section class="section section-surface" style="padding: 3rem 0;">
      <div class="container text-center">
        <h3 style="font-size: 1.3rem; margin-bottom: 1.25rem;">Ook actief in andere plaatsen</h3>
        <div class="region-links">${others}</div>
      </div>
    </section>
  `;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `Sinterklaas huren in ${r.name}`,
        serviceType: 'Sinterklaas shows, bezoeken en meet & greets',
        provider: {
          '@type': 'EntertainmentBusiness',
          name: 'Sint Zaken',
          url: `${BASE_URL}/`,
          telephone: '+31858881101',
          email: SITE.email
        },
        areaServed: [
          { '@type': 'City', name: r.name },
          { '@type': 'AdministrativeArea', name: r.province }
        ],
        url: `${BASE_URL}/sint-huren-${r.slug}.html`
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  return { html, schema };
}

for (const r of REGIONS) {
  const title = `Sinterklaas huren in ${r.name} | Sint Zaken`;
  const description = `Sinterklaas huren in ${r.name} (${r.province})? Sint Zaken verzorgt shows, bedrijfsbezoeken, meet & greets en huisbezoeken. Vraag direct een offerte aan.`;
  const canonical = `${BASE_URL}/sint-huren-${r.slug}.html`;
  const { html: regionHtml, schema } = buildRegionMarkup(r);

  const headTags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${canonical}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="nl_NL">`,
    `<meta property="og:site_name" content="Sint Zaken">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${BASE_URL}/images/hero_nieuwBreed.jpeg">`,
    `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
  ].join('\n  ');

  const page = template
    .replace(/<meta name="description"[\s\S]*?>\s*/g, '')
    .replace(/<link rel="canonical"[\s\S]*?>\s*/g, '')
    .replace(/<meta property="og:[^>]*>\s*/g, '')
    .replace(/<title>[\s\S]*?<\/title>/, headTags)
    .replace(/<div id="bedrijven-section">[\s\S]*?<\/div>\s*(?=<div id="social-proof-section">|<div id="home-contact-section">|<script|<\/main>)/, `<div id="region-section" data-region="${r.slug}">${regionHtml}</div>\n      `)
    .replace(/\s*<div id="social-proof-section"><\/div>/, '')
    .replace(/\s*<div class="nav-spacer"><\/div>/, '')
    .replace(/\s*<div style="padding-top: 80px;"><\/div>/, '');

  writeFileSync(resolve(root, `sint-huren-${r.slug}.html`), page);
}

// Genereer sitemap.xml & robots.txt in public/ (worden door Vite gekopieerd naar dist/)
const today = new Date().toISOString().slice(0, 10);
const staticUrls = [
  { path: '/', priority: '1.0' },
  { path: '/mogelijkheden.html', priority: '0.9' },
  { path: '/shows.html', priority: '0.9' },
  { path: '/meet-en-greets.html', priority: '0.9' },
  { path: '/bedrijven.html', priority: '0.9' },
  { path: '/particulieren.html', priority: '0.9' },
  { path: '/extras.html', priority: '0.8' },
  { path: '/proefpiet.html', priority: '0.8' },
  { path: '/dj-piet.html', priority: '0.7' },
  { path: '/saxophone-piet.html', priority: '0.7' },
  { path: '/liedjes-piet.html', priority: '0.7' },
  { path: '/schmink-piet.html', priority: '0.7' },
  { path: '/knutsel-piet.html', priority: '0.7' },
  { path: '/circus-pieten.html', priority: '0.7' },
  { path: '/over-ons.html', priority: '0.7' },
  { path: '/contact.html', priority: '0.8' },
  { path: '/voorwaarden.html', priority: '0.4' },
  { path: '/privacy.html', priority: '0.4' }
];
const regionUrls = REGIONS.map((r) => ({ path: `/sint-huren-${r.slug}.html`, priority: '0.8' }));
const allUrls = [...staticUrls, ...regionUrls];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url>
    <loc>${BASE_URL}${u.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: ${BASE_URL}/sitemap.xml
`;

writeFileSync(resolve(root, 'public/sitemap.xml'), sitemap);
writeFileSync(resolve(root, 'public/robots.txt'), robots);

console.log(`${REGIONS.length} statische regiopagina's + sitemap.xml + robots.txt gegenereerd.`);
