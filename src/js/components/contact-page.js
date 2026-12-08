import { SITE } from '../data/site-config.js';

export function setupContactPage(element) {
  const address = SITE.address
    ? `<div class="contact-card"><div class="icon">📍</div><h3>Adres</h3><p>${SITE.address}</p>${SITE.kvk ? `<p>KvK ${SITE.kvk}</p>` : ''}</div>`
    : '';

  element.innerHTML = `
    <section class="section section-surface" style="padding-top: 140px;">
      <div class="container text-center">
        <span class="eyebrow">Contact</span>
        <h1 style="font-size: 3rem; margin-bottom: 1rem;">Neem contact op</h1>
        <p style="max-width: 650px; margin: 0 auto 3rem auto; font-size: 1.15rem; color: var(--color-text-light);">
          Een vraag, een idee of direct een offerte? Wij denken graag met u mee.
        </p>
        <div class="contact-cards">
          <div class="contact-card"><div class="icon">📞</div><h3>Telefoon</h3><a href="${SITE.phoneHref}">${SITE.phone}</a><p>Bel ons gerust voor overleg</p></div>
          <div class="contact-card"><div class="icon">✉️</div><h3>E-mail</h3><a href="mailto:${SITE.email}">${SITE.email}</a><p>Wij reageren zo snel mogelijk</p></div>
          ${address}
        </div>
        <div style="margin-top: 3rem; background: var(--color-primary); border-radius: 14px; padding: 2.5rem 1.5rem;">
          <h2 style="color: var(--color-accent); margin-bottom: 0.75rem;">Direct een offerte op maat?</h2>
          <p style="color: #f0f0f0; margin-bottom: 1.5rem;">Laat uw gegevens achter, dan ontvangt u snel een voorstel.</p>
          <button type="button" class="btn btn-primary" data-open-quote>Offerte aanvragen</button>
        </div>
      </div>
    </section>
  `;
}
