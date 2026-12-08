export async function setupParticulieren(element) {
  let data = {};
  try {
      const res = await fetch('/api/get_content.php?page=particulieren');
      data = await res.json();
  } catch(e) {}

  const title = data.part_title || 'Een Exclusief Huisbezoek';
  const subtitle = data.part_subtitle || 'Haal de absolute magie naar uw huiskamer. Wij bieden een onvergetelijke, tot in de puntjes verzorgde Sinterklaas beleving voor het hele gezin.';
  const price = data.part_price || '€450,-';
  const disclaimer = data.part_disclaimer || 'Vul onderstaand formulier in om een tijdslot (30 min) aan te vragen. Beschikbaarheid is beperkt. <br><strong>Let op: dit is een aanvraag. De definitieve boeking wordt per mail bevestigd.</strong>';

  element.innerHTML = `
    <section class="section section-dark" style="min-height: 50vh; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; margin-bottom: 2rem;">
      <img src="/images/particulieren_header.png" alt="Premium Sinterklaas Huisbezoek" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 30%; z-index: 0;">
      <div style="position: absolute; top:0; left:0; width:100%; height:100%; background: linear-gradient(to top, rgba(30,0,10,0.85) 0%, rgba(80,0,32,0.3) 100%); z-index: 1;"></div>
      
      <div class="container" style="position: relative; z-index: 2; text-align: center; padding-top: 3rem; padding-bottom: 3rem;">
        <h1 style="font-size: clamp(2.5rem, 5vw, 4rem); font-family: var(--font-heading); color: var(--color-surface); text-shadow: 0 4px 15px rgba(0,0,0,0.8); margin-bottom: 1rem; font-weight: 700;">
          <span class="cms-editable" data-page="particulieren" data-key="part_title">${title}</span>
        </h1>
        <p style="font-size: 1.2rem; color: #f0f0f0; max-width: 800px; margin: 0 auto; line-height: 1.6; text-shadow: 0 2px 10px rgba(0,0,0,0.8);">
          <span class="cms-editable" data-page="particulieren" data-key="part_subtitle">${subtitle}</span>
        </p>
      </div>
    </section>

    <section id="particulieren" class="section section-light" style="padding-top: 0;">
      <div class="container">
        <div style="max-width: 800px; margin: 0 auto;">
          <div style="background-color: var(--color-surface); padding: 3rem; border-radius: 8px; border: 1px solid rgba(138, 21, 56, 0.1); box-shadow: 0 10px 40px rgba(0,0,0,0.05); border-top: 4px solid var(--color-accent);">
            <h3 class="text-red" style="font-size: 1.8rem; margin-bottom: 0.5rem; text-align: center;">Aanvraag Premium Tijdslot</h3>
            <p style="font-size: 2.2rem; color: var(--color-primary); font-weight: 700; margin-bottom: 1.5rem; text-align: center;">
              <span class="cms-editable" data-page="particulieren" data-key="part_price">${price}</span> <span style="font-size: 1.1rem; font-weight: 400; color: var(--color-text-light);">incl. BTW</span>
            </p>
            <p style="margin-bottom: 2rem; color: var(--color-text-light); border-top: 1px solid #eee; padding-top: 1.5rem; font-size: 1rem; text-align: center; line-height: 1.6;">
              <span class="cms-editable" data-page="particulieren" data-key="part_disclaimer">${disclaimer.replace(/\n/g, '<br>')}</span>
            </p>
            <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-bottom: 2rem; font-size: 0.95rem; color: var(--color-navy); background: rgba(138, 21, 56, 0.05); padding: 0.6rem 1.2rem; border-radius: 30px;">
              <span>Vragen over de beschikbaarheid? Bel gerust naar</span>
              <a href="tel:0858881101" style="color: var(--color-primary); font-weight: 700; text-decoration: none;">085-8881101</a>
            </div>

            <form id="contact-form" action="/contact.php" method="POST" style="display: flex; flex-direction: column; gap: 1.5rem;">
              
              <div class="contact-grid">
                <div class="form-group">
                  <label for="name" style="display: block; margin-bottom: 0.5rem; font-weight: 500; color: var(--color-navy);">Naam Ouder/Verzorger *</label>
                  <input type="text" id="name" name="name" required style="width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 4px; font-family: var(--font-body);">
                </div>
                <div class="form-group">
                  <label for="phone" style="display: block; margin-bottom: 0.5rem; font-weight: 500; color: var(--color-navy);">Telefoonnummer *</label>
                  <input type="tel" id="phone" name="phone" required style="width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 4px; font-family: var(--font-body);">
                </div>
              </div>
              
              <div class="form-group">
                <label for="email" style="display: block; margin-bottom: 0.5rem; font-weight: 500; color: var(--color-navy);">E-mailadres *</label>
                <input type="email" id="email" name="email" required style="width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 4px; font-family: var(--font-body);">
              </div>
              
              <div class="form-group">
                <label for="address" style="display: block; margin-bottom: 0.5rem; font-weight: 500; color: var(--color-navy);">Volledig Adres (voor het bezoek) *</label>
                <input type="text" id="address" name="address" required style="width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 4px; font-family: var(--font-body);" placeholder="Straat, Huisnummer, Postcode, Plaats">
              </div>

              <div class="form-group">
                <label for="kids" style="display: block; margin-bottom: 0.5rem; font-weight: 500; color: var(--color-navy);">Aantal kinderen aanwezig</label>
                <input type="number" id="kids" name="kids" min="1" max="20" style="width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 4px; font-family: var(--font-body);">
              </div>
              
              <div class="form-group" style="display: none;">
                <label for="subject">Onderwerp</label>
                <input type="text" id="subject" name="subject" value="Aanvraag Premium Huisbezoek">
              </div>

              <div class="form-group">
                <label for="message" style="display: block; margin-bottom: 0.5rem; font-weight: 500; color: var(--color-navy);">Voorkeursdatum & Bijzonderheden</label>
                <textarea id="message" name="message" rows="4" style="width: 100%; padding: 0.8rem; border: 1px solid #ccc; border-radius: 4px; font-family: var(--font-body); resize: vertical;" placeholder="Bijv. 3 of 4 december, evt. bijzonderheden over de locatie of de kinderen..."></textarea>
              </div>
              <div style="position: absolute; left: -9999px;" aria-hidden="true">
                <input type="text" name="website" tabindex="-1" autocomplete="off">
              </div>
              
              <button type="submit" id="part-submit-btn" class="btn btn-primary" style="align-self: center; font-size: 1.1rem; padding: 1rem 3rem; margin-top: 1rem; width: 100%;">
                Vraag Tijdslot Aan
              </button>
              <div id="part-form-status" style="display: none; padding: 1rem; border-radius: 4px; text-align: center;"></div>
              
            </form>
          </div>
        </div>
      </div>
    </section>
  `;

  const form = element.querySelector('#contact-form');
  const statusEl = element.querySelector('#part-form-status');
  const submitBtn = element.querySelector('#part-submit-btn');
  if (!form) return;

  const showStatus = (ok, html) => {
    statusEl.style.display = 'block';
    statusEl.style.backgroundColor = ok ? '#dcfce7' : '#f8d7da';
    statusEl.style.color = ok ? '#166534' : '#721c24';
    statusEl.innerHTML = html;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(form).entries());
    if (!fd.name?.trim() || !/^\S+@\S+\.\S+$/.test((fd.email || '').trim())) {
      showStatus(false, 'Vul minimaal uw naam en een geldig e-mailadres in.');
      return;
    }

    const compiled = [
      'Aanvraag Particulier Huisbezoek (30 min):',
      '',
      `Adres: ${fd.address || 'Niet ingevuld'}`,
      `Aantal kinderen: ${fd.kids || 'Niet ingevuld'}`,
      '',
      `Voorkeursdatum & bijzonderheden: ${fd.message || '-'}`
    ].join('\n');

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
          address: fd.address || '',
          website: fd.website || '',
          subject: fd.subject || 'Aanvraag Premium Huisbezoek',
          message: compiled
        })
      });
      const result = await res.json();
      if (result.status === 'success') {
        showStatus(true, '<strong>Aanvraag ontvangen! 🎁</strong><br>Wij controleren de beschikbaarheid en nemen per mail contact met u op.');
        form.reset();
      } else {
        showStatus(false, result.message || 'Er ging iets mis. Probeer het later opnieuw.');
      }
    } catch (err) {
      showStatus(false, 'Er ging iets mis met het verzenden. Bel ons gerust via 085-8881101 of mail sint@sintzaken.nl.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Vraag Tijdslot Aan';
    }
  });
}
