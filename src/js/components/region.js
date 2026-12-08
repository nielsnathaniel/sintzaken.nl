import { REGIONS } from '../data/regions.js';
import { SITE } from '../data/site-config.js';

export function setupRegion(element) {
  const slug = element.dataset.region;
  const region = REGIONS.find((r) => r.slug === slug);
  if (!region) return;
  const n = region.name;

  const others = REGIONS.filter((r) => r.slug !== slug)
    .map((r) => `<a href="/sint-huren-${r.slug}.html">Sinterklaas huren in ${r.name}</a>`)
    .join('');

  element.innerHTML = `
    <section class="region-hero">
      <div class="container">
        <span class="eyebrow" style="color: var(--color-accent);">Sinterklaas in de regio</span>
        <h1>Sinterklaas huren in ${n}</h1>
        <p>Wilt u Sinterklaas laten langskomen in ${n}? Sint Zaken verzorgt shows, bezoeken en meet &amp; greets voor bedrijven, scholen, winkelcentra en particulieren.</p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <button type="button" class="btn btn-primary" data-open-quote>Boek Sinterklaas</button>
          <a href="/index.html#home-contact-section" class="btn btn-outline">Welke show past bij mij?</a>
        </div>
      </div>
    </section>

    <section class="section section-light">
      <div class="container" style="max-width: 900px;">
        <h2 class="text-center" style="font-size: 2.2rem; margin-bottom: 2rem;">Wat wij in ${n} voor u regelen</h2>
        <div class="offer-grid" style="margin-bottom: 3rem;">
          <div class="contact-card" style="text-align:left;"><h3>Zakelijk</h3><p>Een warm Sinterklaasfeest voor collega's en hun families: show, bezoek of meet &amp; greet, volledig verzorgd.</p><a href="/bedrijven.html">Meer over bedrijfsfeesten</a></div>
          <div class="contact-card" style="text-align:left;"><h3>Winkelcentra &amp; evenementen</h3><p>Sinterklaas als publiekstrekker, met meet &amp; greets en doordachte looproutes.</p><a href="/meet-en-greets.html">Meer over meet &amp; greets</a></div>
          <div class="contact-card" style="text-align:left;"><h3>Particulier</h3><p>Een persoonlijk huisbezoek met Sinterklaas voor het hele gezin.</p><a href="/particulieren.html">Meer over huisbezoek</a></div>
        </div>

        <h2 class="text-center" style="font-size: 2rem; margin-bottom: 1rem;">Veelgestelde vragen</h2>
        <details class="faq-item"><summary>Komt Sinterklaas ook in ${n}?</summary><p>Ja, wij verzorgen Sinterklaasbezoeken en shows in ${n} en omgeving. Neem contact met ons op voor de mogelijkheden voor uw locatie en datum.</p></details>
        <details class="faq-item"><summary>Wat kost een bezoek of show in ${n}?</summary><p>De kosten hangen af van het type optreden, de duur en de locatie. Vraag vrijblijvend een offerte op maat aan, dan weet u precies waar u aan toe bent.</p></details>
        <details class="faq-item"><summary>Hoe ver van tevoren moet ik boeken?</summary><p>Hoe eerder u boekt, hoe groter de kans op uw voorkeursdatum en -tijd. Begin december is Sinterklaas erg populair.</p></details>
        <details class="faq-item"><summary>Wat is er mogelijk naast een bezoek?</summary><p>U kunt een bezoek of show uitbreiden met Pieten acts en extra's, zoals muziek, schminken, knutselen, decor en licht &amp; geluid.</p></details>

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

  document.title = `Sinterklaas huren in ${n} | Sint Zaken`;
}
