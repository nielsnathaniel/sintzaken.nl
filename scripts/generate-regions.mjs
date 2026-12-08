// Genereert de regionale pagina's (sint-huren-<plaats>.html) op basis van
// src/js/data/regions.js, met bedrijven.html als sjabloon voor nav en footer.
// Gebruik: npm run generate
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { REGIONS } from '../src/js/data/regions.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const template = readFileSync(resolve(root, 'bedrijven.html'), 'utf8');

// Verwijder eerder gegenereerde pagina's die niet meer in de lijst staan
const wanted = new Set(REGIONS.map((r) => `sint-huren-${r.slug}.html`));
for (const f of readdirSync(root)) {
  if (f.startsWith('sint-huren-') && f.endsWith('.html') && !wanted.has(f)) unlinkSync(resolve(root, f));
}

for (const r of REGIONS) {
  const title = `Sinterklaas huren in ${r.name} | Sint Zaken`;
  const description = `Sinterklaas huren in ${r.name}? Sint Zaken verzorgt shows, bezoeken en meet & greets voor bedrijven, scholen, winkelcentra en particulieren. Vraag direct een offerte aan.`;

  let html = template
    .replace('<title>Sint Zaken - Bedrijven</title>',
      `<title>${title}</title>\n  <meta name="description" content="${description.replace(/&/g, '&amp;')}">`)
    .replace('<div id="bedrijven-section"></div>', `<div id="region-section" data-region="${r.slug}"></div>`)
    .replace(/\s*<div id="social-proof-section"><\/div>/, '')
    .replace(/\s*<div style="padding-top: 80px;"><\/div>/, '');

  writeFileSync(resolve(root, `sint-huren-${r.slug}.html`), html);
}

console.log(`${REGIONS.length} regiopagina's gegenereerd.`);
