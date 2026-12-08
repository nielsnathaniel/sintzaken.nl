export async function setupBedrijven(element) {
  let data = {};
  try {
      const res = await fetch('/api/get_content.php?page=bedrijven');
      data = await res.json();
  } catch(e) {}

  const title = data.bf_title || 'Sinterklaas op het Bedrijf: Een Magisch Feest';
  const subtitle = data.bf_subtitle || 'Verwen de kinderen van uw werknemers met een onvergetelijk Sinterklaasfeest. Van compleet georganiseerde theatershows tot kleinschalige interactieve middagen.';
  const text1 = data.bf_text1 || 'Vergeet even de waan van de dag en laat de Sint en zijn Pieten de sfeer bepalen. Wij toveren uw bedrijf om tot een warme, feestelijke plek waar collega\'s en hun gezinnen samen genieten van een sfeervolle en onvergetelijke pakjesmiddag. Alles wordt tot in de puntjes verzorgd, zodat u zelf volop kunt meegenieten!';
  const text2 = data.bf_text2 || 'Met een professioneel team van acteurs en actrices zorgen wij voor een hoogwaardige beleving die past bij de cultuur van uw bedrijf.';
  const usp = data.bf_usp || '✓ Een onvergetelijke, warme Sinterklaas beleving';

  element.innerHTML = `
    <section id="bedrijven" class="section section-dark" style="background-color: var(--color-primary-light);">
      <div class="container" style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--spacing-lg);">
        
        <div style="flex: 1; min-width: 300px;">
          <h1 class="text-gold" style="font-size: 2.5rem;"><span class="cms-editable" data-page="bedrijven" data-key="bf_title">${title}</span></h1>
          <p style="font-size: 1.15rem; margin-bottom: 1.5rem; color: var(--color-background); opacity: 0.9;">
            <span class="cms-editable" data-page="bedrijven" data-key="bf_subtitle">${subtitle}</span>
          </p>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem; color: var(--color-background);">
            <span class="cms-editable" data-page="bedrijven" data-key="bf_text1">${text1}</span>
          </p>
          <p style="font-size: 1.1rem; margin-bottom: 1.5rem; color: var(--color-background);">
            <span class="cms-editable" data-page="bedrijven" data-key="bf_text2">${text2}</span>
          </p>
          <ul style="list-style: none; padding: 0; margin-bottom: 2rem;">
            <li style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
              <span style="color: var(--color-accent); font-weight: bold;"></span> <span class="cms-editable" data-page="bedrijven" data-key="bf_usp">${usp}</span>
            </li>
          </ul>
          <button type="button" class="btn btn-primary" data-open-quote>Bespreek het grote feest</button>
        </div>
        
        <div style="flex: 1; min-width: 300px; position: relative;">
          <!-- Placeholder for AI Image of Corporate Event -->
          <div style="border-radius: 8px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.3); border: 1px solid rgba(212, 175, 55, 0.3);">
            <img src="/images/bedrijfsfeest_definitief.jpg" alt="Sinterklaas op het hoofdkantoor bij een bedrijfsfeest" style="width: 100%; height: auto; display: block;" onerror="this.src='data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'600\\' height=\\'400\\' viewBox=\\'0 0 600 400\\'%3E%3Crect width=\\'600\\' height=\\'400\\' fill=\\'%230a192f\\'/%3E%3Ctext x=\\'50%25\\' y=\\'50%25\\' font-family=\\'serif\\' font-size=\\'24\\' fill=\\'%23d4af37\\' text-anchor=\\'middle\\' dominant-baseline=\\'middle\\'%3ESinterklaas Bedrijfsfeest%3C/text%3E%3C/svg%3E'">
          </div>
        </div>
        
      </div>
      
      <!--  Activiteiten Bedrijven -->
      <div class="container" style="margin-top: 5rem;">
        <h3 class="text-gold text-center" style="font-size: 2.2rem; margin-bottom: 2.5rem;">Magische Extra's voor de Kinderen</h3>
        <div class="grid-2x2">
          
          <div style="background: rgba(255,255,255,0.05); padding: 2rem; border-radius: 8px; border-left: 3px solid var(--color-accent);">
            <h4 class="text-gold" style="font-size: 1.3rem; margin-bottom: 0.5rem;">Sint's Knutselcorner</h4>
            <p style="color: var(--color-background); font-size: 0.95rem; opacity: 0.9;">
              Terwijl de ouders bijkletsen, maken de kinderen onder begeleiding prachtige pietenmutsen en schoentjes, klaar om gezet te worden!
            </p>
          </div>

          <div style="background: rgba(255,255,255,0.05); padding: 2rem; border-radius: 8px; border-left: 3px solid var(--color-accent);">
            <h4 class="text-gold" style="font-size: 1.3rem; margin-bottom: 0.5rem;">De Schmink Hoek</h4>
            <p style="color: var(--color-background); font-size: 0.95rem; opacity: 0.9;">
              Onze geweldige artiesten toveren ieder kind om: van magische ijsprinsessen tot glinsterende Sinterklaas-creaties.
            </p>
          </div>

          <div style="background: rgba(255,255,255,0.05); padding: 2rem; border-radius: 8px; border-left: 3px solid var(--color-accent);">
            <h4 class="text-gold" style="font-size: 1.3rem; margin-bottom: 0.5rem;">Feestelijke Fotostudio</h4>
            <p style="color: var(--color-background); font-size: 0.95rem; opacity: 0.9;">
              Een prachtige foto samen met de Sint als tastbaar aandenken. Zelfs de baas ontsnapt niet aan een vrolijk kiekje!
            </p>
          </div>
          
           <div style="background: rgba(255,255,255,0.05); padding: 2rem; border-radius: 8px; border-left: 3px solid var(--color-accent);">
            <h4 class="text-gold" style="font-size: 1.3rem; margin-bottom: 0.5rem;">De Pietengymzaal</h4>
            <p style="color: var(--color-background); font-size: 0.95rem; opacity: 0.9;">
              Cadeautjes in de schoorsteen mikken, balanceren over smalle daken en springen over de hindernisbaan. Hebben ze het Pietendiploma verdiend?
            </p>
          </div>

        </div>
      </div>

      <!-- Praktisch & FAQ Bedrijven -->
      <div class="container" style="margin-top: 4.5rem;">
        <div style="background: rgba(255,255,255,0.05); padding: 2.25rem; border-radius: 4px; border: 1px solid rgba(255,255,255,0.14);">
          <h3 class="text-gold text-center" style="font-size: 1.8rem; margin-bottom: 1.5rem;">Zo werkt een bedrijfsfeest met Sint Zaken</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem;">
            <div><strong style="color: var(--color-accent); display: block; margin-bottom: 0.35rem;">1. Voorprogramma &amp; ontvangst</strong><p style="font-size: 0.95rem; opacity: 0.9; margin: 0;">Entertainment-pieten zoals Proefpiet, DJ Piet of Schmink Pieten verwelkomen de kinderen en bouwen de spanning op.</p></div>
            <div><strong style="color: var(--color-accent); display: block; margin-bottom: 0.35rem;">2. Entree van Sinterklaas</strong><p style="font-size: 0.95rem; opacity: 0.9; margin: 0;">Een interactieve podiumshow of persoonlijk bezoek met het Grote Boek, afgestemd op de leeftijd en grootte van uw groep.</p></div>
            <div><strong style="color: var(--color-accent); display: block; margin-bottom: 0.35rem;">3. Volledig ontzorgd</strong><p style="font-size: 0.95rem; opacity: 0.9; margin: 0;">Uitsluitend roetveegpieten, eigen licht, geluid en decor mogelijk. Alleen een afgeschermde omkleedruimte met drinken op locatie is nodig.</p></div>
          </div>
        </div>
      </div>
    </section>
  `;
}
