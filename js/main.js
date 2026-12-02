/**
 * PUB_EXPRESS - LOGIQUE PRINCIPALE DU SITE
 * Studio de création vidéo publicitaire | Contact direct WhatsApp : +237 677 309 692
 * Tarifs adaptés à l'économie locale et design professionnel sans artifices IA
 */

const WHATSAPP_PHONE = '237677309692';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroPreview();
  initQuoteCalculator();
  initFaqAccordion();
  initContactForm();
  initCopyPhone();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   1. NAVBAR & NAVIGATION MOBILE
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  // Effet d'élévation au scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Menu mobile
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.innerHTML = isOpen 
        ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
        : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
      });
    });
  }

  // Active state au défilement
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 140;
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const targetLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (scrollPos >= top && scrollPos < top + height) {
        links.forEach(l => l.classList.remove('active'));
        if (targetLink) targetLink.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   2. HERO AD PREVIEW (CANVASPost-Production)
   -------------------------------------------------------------------------- */
function initHeroPreview() {
  const heroCanvas = document.getElementById('heroAdCanvas');
  if (heroCanvas && window.DynamicAdGenerator) {
    const heroGen = new window.DynamicAdGenerator(heroCanvas, {
      title: 'SPOT PUBLICITAIRE',
      subtitle: 'MONTAGE DYNAMIQUE & SOUS-TITRES',
      badge: 'FORMAT 9:16 VERTICAL',
      theme: 'orange',
      type: 'ecommerce',
      cta: 'COMMANDER SUR WHATSAPP',
      speed: 1.1
    });
    heroGen.start();
  }
}

/* --------------------------------------------------------------------------
   3. CALCULATEUR DE DEVIS EXPRESS (TARIFS RÉDUITS & ACCESSIBLES)
   -------------------------------------------------------------------------- */
function initQuoteCalculator() {
  const typeSelect = document.getElementById('calcType');
  const countChips = document.querySelectorAll('#calcCountChips .calc-chip');
  const durationChips = document.querySelectorAll('#calcDurationChips .calc-chip');
  const optVoice = document.getElementById('calcOptVoice');
  const optActor = document.getElementById('calcOptActor');
  const optExpress = document.getElementById('calcOptExpress');
  
  const displayFcfa = document.getElementById('calcDisplayFcfa');
  const displayEur = document.getElementById('calcDisplayEur');
  const summaryList = document.getElementById('calcSummaryList');
  const calcWaBtn = document.getElementById('calcWaBtn');

  if (!displayFcfa) return;

  let state = {
    type: 'tiktok',
    count: 1,
    duration: 30,
    voice: true,
    actor: false,
    express: false
  };

  // Grille tarifaire révisée et accessible au marché local
  const basePrices = {
    tiktok: 15000,     // 15 000 FCFA (~23 €)
    ecommerce: 18000,  // 18 000 FCFA (~27 €)
    corporate: 30000,  // 30 000 FCFA (~45 €)
    motion: 25000,     // 25 000 FCFA (~38 €)
    pack: 39000        // 39 000 FCFA (~60 €)
  };

  const typeLabels = {
    tiktok: 'TikTok & Reels Viral (9:16)',
    ecommerce: 'Publicité Produit / E-commerce',
    corporate: 'Spot Entreprise & Présentation',
    motion: 'Motion Design & Animation Graphique',
    pack: 'Pack Multi-formats (9:16 + 1:1 + 16:9)'
  };

  function update() {
    if (typeSelect) state.type = typeSelect.value;
    if (optVoice) state.voice = optVoice.checked;
    if (optActor) state.actor = optActor.checked;
    if (optExpress) state.express = optExpress.checked;

    let unitBase = basePrices[state.type] || 15000;
    
    // Facteur durée
    if (state.duration === 60) unitBase *= 1.3;
    else if (state.duration === 15) unitBase *= 0.85;

    let total = unitBase * state.count;

    // Remises sur le volume
    if (state.count === 3) total *= 0.88;  // -12%
    else if (state.count === 5) total *= 0.80;  // -20%
    else if (state.count >= 10) total *= 0.72; // -28%

    // Options accessibles
    if (state.voice) total += 5000 * state.count;   // 5 000 FCFA par vidéo
    if (state.actor) total += 10000 * state.count;  // 10 000 FCFA par vidéo
    if (state.express) total += 5000;               // 5 000 FCFA pour livraison 24h

    // Arrondi propre
    total = Math.round(total / 1000) * 1000;
    const totalEur = Math.round(total / 655.957);

    // Affichage
    displayFcfa.textContent = new Intl.NumberFormat('fr-FR').format(total) + ' FCFA';
    displayEur.textContent = `Soit environ ~${totalEur} €`;

    // Récapitulatif sobre sans emojis
    if (summaryList) {
      summaryList.innerHTML = `
        <li><span class="bullet-check">✓</span> <strong>Type :</strong> ${typeLabels[state.type]}</li>
        <li><span class="bullet-check">✓</span> <strong>Quantité :</strong> ${state.count} vidéo${state.count > 1 ? 's' : ''} (${state.duration}s)</li>
        <li><span class="bullet-check">✓</span> <strong>Voix-off enregistrée :</strong> ${state.voice ? 'Incluse' : 'Non'}</li>
        <li><span class="bullet-check">✓</span> <strong>Créateur UGC :</strong> ${state.actor ? 'Inclus' : 'Non'}</li>
        <li><span class="bullet-check">✓</span> <strong>Délai :</strong> ${state.express ? 'Livraison 24h' : 'Livraison normale 48h'}</li>
      `;
    }

    // Message WhatsApp professionnel et naturel
    if (calcWaBtn) {
      const messageText = `Bonjour PUB_Express, je viens de faire une estimation sur votre site pour mon projet :
- Format : ${typeLabels[state.type]}
- Volume : ${state.count} vidéo${state.count > 1 ? 's' : ''} (${state.duration} secondes)
- Voix-off : ${state.voice ? 'Oui' : 'Non'}
- Acteur / UGC : ${state.actor ? 'Oui' : 'Non'}
- Délai : ${state.express ? 'Express 24h' : 'Standard 48h'}
- Budget estimé : ${new Intl.NumberFormat('fr-FR').format(total)} FCFA (~${totalEur} €)

Pouvez-vous me confirmer les modalités pour démarrer ? Merci.`;

      calcWaBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(messageText)}`;
    }
  }

  if (typeSelect) typeSelect.addEventListener('change', update);
  if (optVoice) optVoice.addEventListener('change', update);
  if (optActor) optActor.addEventListener('change', update);
  if (optExpress) optExpress.addEventListener('change', update);

  countChips.forEach(chip => {
    chip.addEventListener('click', () => {
      countChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.count = parseInt(chip.dataset.count, 10);
      update();
    });
  });

  durationChips.forEach(chip => {
    chip.addEventListener('click', () => {
      durationChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.duration = parseInt(chip.dataset.duration, 10);
      update();
    });
  });

  update();
}

/* --------------------------------------------------------------------------
   4. FAQ ACCORDÉON
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach(other => {
        if (other !== item) other.classList.remove('active');
      });

      item.classList.toggle('active', !isActive);
      questionBtn.setAttribute('aria-expanded', !isActive);
    });
  });
}

/* --------------------------------------------------------------------------
   5. FORMULAIRE DE CONTACT AVEC REDIRECTION WHATSAPP
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName')?.value.trim() || 'Client';
    const phone = document.getElementById('contactPhone')?.value.trim() || '';
    const project = document.getElementById('contactProject')?.value || 'Spot Vidéo';
    const message = document.getElementById('contactMessage')?.value.trim() || '';

    const text = `Bonjour PUB_Express, je vous contacte au sujet d'une vidéo publicitaire :
- Nom / Marque : ${name}
- Téléphone : ${phone}
- Type de vidéo : ${project}
- Description : ${message}

Merci de me revenir avec les modalités de réalisation.`;

    const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');

    showToast('Redirection vers WhatsApp en cours...');
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   6. COPIER LE NUMÉRO WHATSAPP EN 1 CLIC
   -------------------------------------------------------------------------- */
function initCopyPhone() {
  const copyBtns = document.querySelectorAll('.btn-copy-phone');
  
  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const rawNumber = '+237677309692';
      navigator.clipboard.writeText(rawNumber).then(() => {
        showToast('Numéro copié : +237 677 309 692');
      }).catch(() => {
        showToast('+237 677 309 692');
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. NOTIFICATION DISCRÈTE (TOAST)
   -------------------------------------------------------------------------- */
function showToast(message) {
  let toast = document.getElementById('toastNotice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* --------------------------------------------------------------------------
   8. ANIMATIONS D'APPARITION AU SCROLL
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.service-card, .process-step, .pricing-card, .testimonial-card');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
      observer.observe(el);
    });
  }
}
