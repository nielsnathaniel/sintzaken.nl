import { SITE } from '../data/site-config.js';

const TYPES = [
  { val: 'Bedrijf', label: '🏢 Bedrijf' },
  { val: 'Winkelcentrum', label: '🛍️ Winkelcentrum' },
  { val: 'School / Vereniging', label: '🏫 School / Club' },
  { val: 'Particulier', label: '🏠 Particulier' }
];

export function initQuoteModal() {
  if (document.getElementById('quote-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'quote-overlay';
  overlay.className = 'quote-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'quote-title');
  overlay.innerHTML = `
    <div class="quote-dialog">
      <button type="button" class="quote-close" aria-label="Sluiten">&times;</button>
      <h2 id="quote-title">Offerte aanvragen</h2>
      <p class="quote-sub">Vertel ons kort wat u zoekt, dan nemen wij snel contact met u op. Liever bellen? <a href="${SITE.phoneHref}" style="color: var(--color-primary); font-weight: 700;">${SITE.phone}</a></p>
      <form id="quote-form" novalidate>
        <div class="quote-field">
          <label>Voor wie is de aanvraag?</label>
          <div class="quote-types">
            ${TYPES.map((t, i) => `
              <label class="quote-type${i === 0 ? ' selected' : ''}">
                <input type="radio" name="type" value="${t.val}" ${i === 0 ? 'checked' : ''}>${t.label}
              </label>`).join('')}
          </div>
        </div>
        <div class="quote-row">
          <div class="quote-field"><label for="q-name">Naam *</label><input id="q-name" name="name" type="text" required autocomplete="name"></div>
          <div class="quote-field"><label for="q-company">Bedrijfsnaam</label><input id="q-company" name="company" type="text" autocomplete="organization"></div>
        </div>
        <div class="quote-row">
          <div class="quote-field"><label for="q-email">E-mailadres *</label><input id="q-email" name="email" type="email" required autocomplete="email"></div>
          <div class="quote-field"><label for="q-phone">Telefoon</label><input id="q-phone" name="phone" type="tel" autocomplete="tel"></div>
        </div>
        <div class="quote-row">
          <div class="quote-field"><label for="q-date">Datum van het feest</label><input id="q-date" name="date" type="text" placeholder="Bijv. 3 december"></div>
          <div class="quote-field"><label for="q-loc">Locatie</label><input id="q-loc" name="location" type="text" placeholder="Plaats of 'op kantoor'"></div>
        </div>
        <div class="quote-row">
          <div class="quote-field"><label for="q-time">Starttijd (ongeveer)</label><input id="q-time" name="time" type="text" placeholder="Bijv. 14:00"></div>
          <div class="quote-field"><label for="q-kids">Aantal kinderen / gasten</label><input id="q-kids" name="kids" type="text" placeholder="Bijv. 40"></div>
        </div>
        <div class="quote-field"><label for="q-msg">Opmerkingen of wensen</label><textarea id="q-msg" name="remarks" rows="3"></textarea></div>
        <div style="position: absolute; left: -9999px;" aria-hidden="true"><label for="q-website">Website</label><input id="q-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
        <button type="submit" id="quote-submit" class="btn btn-contact" style="width: 100%;">Verstuur aanvraag</button>
        <div id="quote-status" class="quote-status" role="status"></div>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);

  const floating = document.createElement('button');
  floating.type = 'button';
  floating.className = 'btn floating-quote';
  floating.setAttribute('data-open-quote', '');
  floating.textContent = 'Offerte aanvragen';
  document.body.appendChild(floating);

  const form = overlay.querySelector('#quote-form');
  const statusEl = overlay.querySelector('#quote-status');
  const submitBtn = overlay.querySelector('#quote-submit');
  let lastFocus = null;

  function open() {
    lastFocus = document.activeElement;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => overlay.querySelector('#q-name').focus(), 50);
  }
  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // Elke knop of link met data-open-quote opent de modal (ook later toegevoegde elementen)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-quote]');
    if (trigger) {
      e.preventDefault();
      open();
    }
  });
  overlay.querySelector('.quote-close').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) close(); });

  overlay.querySelectorAll('.quote-type input').forEach((input) => {
    input.addEventListener('change', () => {
      overlay.querySelectorAll('.quote-type').forEach((l) => l.classList.remove('selected'));
      input.closest('.quote-type').classList.add('selected');
    });
  });

  function showStatus(ok, html) {
    statusEl.style.display = 'block';
    statusEl.style.backgroundColor = ok ? '#dcfce7' : '#f8d7da';
    statusEl.style.color = ok ? '#166534' : '#721c24';
    statusEl.innerHTML = html;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(form).entries());
    if (!fd.name.trim() || !/^\S+@\S+\.\S+$/.test(fd.email.trim())) {
      showStatus(false, 'Vul minimaal uw naam en een geldig e-mailadres in.');
      return;
    }

    const lines = [
      'Nieuwe offerte-aanvraag via de website:',
      '',
      `Voor wie: ${fd.type || 'Niet ingevuld'}`,
      `Bedrijfsnaam: ${fd.company || 'Niet ingevuld'}`,
      `Datum: ${fd.date || 'Niet ingevuld'}`,
      `Locatie: ${fd.location || 'Niet ingevuld'}`,
      `Starttijd: ${fd.time || 'Niet ingevuld'}`,
      `Aantal kinderen/gasten: ${fd.kids || 'Niet ingevuld'}`,
      `Pagina: ${location.pathname}`,
      '',
      `Opmerkingen: ${fd.remarks || '-'}`
    ];

    submitBtn.disabled = true;
    submitBtn.textContent = 'Verzenden...';
    try {
      const res = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.name,
          email: fd.email,
          phone: fd.phone,
          company: fd.company || '',
          address: fd.location || '',
          website: fd.website || '',
          subject: 'Offerte-aanvraag',
          message: lines.join('\n')
        })
      });
      const result = await res.json();
      if (result.status === 'success') {
        showStatus(true, '<strong>Bedankt voor uw aanvraag! 🎁</strong><br>Wij nemen zo snel mogelijk contact met u op.');
        form.reset();
        overlay.querySelectorAll('.quote-type').forEach((l, i) => l.classList.toggle('selected', i === 0));
        setTimeout(close, 4000);
      } else {
        showStatus(false, result.message || 'Er ging iets mis. Probeer het later opnieuw.');
      }
    } catch (err) {
      showStatus(false, `Er ging iets mis met het verzenden. Bel ons gerust op ${SITE.phone} of mail naar ${SITE.email}.`);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Verstuur aanvraag';
    }
  });
}
