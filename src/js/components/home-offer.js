import { OFFER_TABS } from '../data/offer.js';

function card(item) {
  const visual = item.img
    ? `<div class="offer-card-img" style="background-image: url('${item.img}');"></div>`
    : `<div class="offer-card-img" aria-hidden="true">${item.emoji || '🎁'}</div>`;
  const price = item.price ? `vanaf ${item.price}` : 'Prijs op aanvraag';
  const link = item.href
    ? `<a href="${item.href}" class="btn btn-secondary btn-sm">Bekijk details</a>`
    : `<button type="button" class="btn btn-secondary btn-sm" data-open-quote>Vraag aan</button>`;
  return `
    <article class="offer-card">
      ${visual}
      <div class="offer-card-body">
        <span class="offer-badge">${item.badge}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
        <div class="offer-card-foot"><span class="offer-price">${price}</span>${link}</div>
      </div>
    </article>`;
}

export function setupHomeOffer(element) {
  element.innerHTML = `
    <section id="home-offer" class="section section-dark">
      <div class="container text-center">
        <span class="eyebrow" style="color: var(--color-accent);">Ons aanbod</span>
        <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Van intiem bezoek tot complete show</h2>
        <p style="max-width: 700px; margin: 0 auto 2.5rem auto; font-size: 1.1rem; color: #f0f0f0;">
          Combineer een show of bezoek met Pieten acts en extra's. Twijfelt u? Wij denken graag met u mee.
        </p>
        <div class="offer-tabs" role="tablist">
          ${OFFER_TABS.map((t, i) => `<button type="button" class="offer-tab${i === 0 ? ' active' : ''}" role="tab" aria-selected="${i === 0}" data-tab="${t.id}">${t.label}</button>`).join('')}
        </div>
        <div class="offer-grid" id="offer-grid" role="tabpanel"></div>
        <div style="margin-top: 3rem;">
          <a href="/index.html#home-contact-section" class="btn btn-primary">Welke show past bij mij?</a>
        </div>
      </div>
    </section>
  `;

  const grid = element.querySelector('#offer-grid');
  const tabs = element.querySelectorAll('.offer-tab');

  function show(id) {
    const tab = OFFER_TABS.find((t) => t.id === id) || OFFER_TABS[0];
    grid.innerHTML = tab.items.map(card).join('');
    tabs.forEach((b) => {
      const active = b.dataset.tab === tab.id;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active);
    });
  }

  tabs.forEach((b) => b.addEventListener('click', () => show(b.dataset.tab)));
  show(OFFER_TABS[0].id);
}
