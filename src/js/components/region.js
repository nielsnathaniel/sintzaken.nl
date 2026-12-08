import { REGIONS } from '../data/regions.js';
import { SITE } from '../data/site-config.js';

export function setupRegion(element) {
  // Als de HTML al statisch op de server/bij de build is gerenderd, overschrijven we niets.
  if (element.children.length > 0) return;

  const slug = element.dataset.region;
  const region = REGIONS.find((r) => r.slug === slug);
  if (!region) return;
  const n = region.name;
  const nearby = (region.nearby || []).join(', ');

  const others = REGIONS.filter((r) => r.slug !== slug)
    .map((r) => `<a href="/sint-huren-${r.slug}.html">Sinterklaas huren in ${r.name}</a>`)
    .join('');

  element.innerHTML = `
    <section class="region-hero">
      <div class="container">
        <span class="eyebrow" style="color: var(--color-accent);">Sinterklaas in ${region.province}</span>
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
          ${region.localText || ''}
        </p>
        <div class="offer-grid" style="margin-bottom: 3rem;">
          <div class="contact-card" style="text-align:left;"><h3>Zakelijk in ${n}</h3><p>Een warm Sinterklaasfeest voor collega's en hun families: show, bezoek of meet &amp; greet, volledig verzorgd.</p><a href="/bedrijven.html">Meer over bedrijfsfeesten</a></div>
          <div class="contact-card" style="text-align:left;"><h3>Winkelcentra &amp; evenementen</h3><p>Sinterklaas als publiekstrekker in ${region.province}, met meet &amp; greets en doordachte looproutes.</p><a href="/meet-en-greets.html">Meer over meet &amp; greets</a></div>
          <div class="contact-card" style="text-align:left;"><h3>Particulier huisbezoek</h3><p>Een persoonlijk huisbezoek van 30 minuten met Sinterklaas bij u thuis (vanaf €450,- incl. BTW).</p><a href="/particulieren.html">Meer over huisbezoek</a></div>
        </div>

        <h2 class="text-center" style="font-size: 2rem; margin-bottom: 1rem;">Veelgestelde vragen over ${n}</h2>
        <details class="faq-item"><summary>Komt Sinterklaas ook in ${n} en omgeving?</summary><p>Ja, wij verzorgen Sinterklaasbezoeken, shows en meet &amp; greets in ${n} en omliggende plaatsen${nearby ? ` zoals ${nearby}` : ''}. Neem contact met ons op voor uw locatie en datum.</p></details>
        <details class="faq-item"><summary>Wat kost een bezoek of show in ${n}?</summary><p>Een particulier huisbezoek van 30 minuten is vanaf €450,- incl. BTW. Zakelijke optredens en complete shows zijn maatwerk; vraag vrijblijvend een offerte aan voor een exacte prijs.</p></details>
        <details class="faq-item"><summary>Werkt Sint Zaken met roetveegpieten?</summary><p>Ja, Sint Zaken werkt uitsluitend met verzorgde roetveegpieten in tv-waardige kostuums en volgens een vaste gedragscode.</p></details>
        <details class="faq-item"><summary>Wat is er mogelijk naast een standaard bezoek?</summary><p>U kunt een bezoek of show uitbreiden met Pieten acts (zoals Proefpiet, DJ Piet, Schmink Pieten of Knutsel Piet), decor, licht &amp; geluid en extra begeleiding.</p></details>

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
