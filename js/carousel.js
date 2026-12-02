/**
 * PUB_EXPRESS - MOTEUR DU CARROUSEL VIDÉO INTERACTIF
 * Gestion du défilement fluide, du tactile, des filtres, de la lecture vidéo et du modal cinéma
 * Détection automatique des vraies vidéos locales et masquage du canvas dès présence d'un fichier vidéo.
 */

const SVG_ICONS = {
  volumeOn: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',
  volumeOff: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>',
  play: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>'
};

document.addEventListener('DOMContentLoaded', () => {
  const viewport = document.getElementById('carouselViewport');
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const paginationContainer = document.getElementById('carouselPagination');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const videoCards = Array.from(document.querySelectorAll('.video-card'));

  if (!viewport || !track) return;

  let isDown = false;
  let startX;
  let scrollLeft;
  let activeCardIndex = 0;
  const adGenerators = new Map();

  // 1. Initialisation & Détection des vraies vidéos locales vs démo canvas
  videoCards.forEach((card) => {
    const video = card.querySelector('video');
    const canvas = card.querySelector('.video-canvas');

    // Initialisation du canvas de secours (fallback)
    if (canvas && window.DynamicAdGenerator) {
      const config = {
        title: card.dataset.title || 'PUB EXPRESS',
        subtitle: card.dataset.subtitle || 'MONTAGE & POST-PRODUCTION',
        badge: card.dataset.badge || 'FORMAT VERTICAL',
        theme: card.dataset.theme || 'orange',
        type: card.dataset.category || 'ecommerce',
        cta: 'DISCUTER SUR WHATSAPP',
        speed: 1.1
      };
      const gen = new DynamicAdGenerator(canvas, config);
      adGenerators.set(card, gen);
    }

    // Gestion de la vidéo réelle
    if (video) {
      const onVideoReady = () => {
        // La vidéo est présente et fonctionnelle : masquer complètement le canvas
        card.classList.add('has-video');
        if (canvas) {
          canvas.style.display = 'none';
        }
        const gen = adGenerators.get(card);
        if (gen) gen.stop();
      };

      video.addEventListener('loadeddata', onVideoReady);
      video.addEventListener('canplay', onVideoReady);
      video.addEventListener('playing', onVideoReady);

      video.addEventListener('error', () => {
        // En l'absence de fichier vidéo local, activer le canvas animé
        card.classList.remove('has-video');
        if (canvas) {
          canvas.style.display = 'block';
        }
        const gen = adGenerators.get(card);
        if (gen) gen.start();
      });

      // Si le navigateur a déjà préchargé les métadonnées
      if (video.readyState >= 1) {
        onVideoReady();
      }

      // Un emplacement vidéo sans source garde le canvas de démonstration actif.
      if (!video.getAttribute('src')) {
        const gen = adGenerators.get(card);
        if (gen) gen.start();
      }
    }

    // Initialisation icône son
    const soundToggle = card.querySelector('.video-sound-toggle');
    if (soundToggle) {
      soundToggle.innerHTML = SVG_ICONS.volumeOn;
    }
  });

  // Démarre l'animation des cartes d'aperçu UNIQUEMENT si elles n'ont pas de vraie vidéo
  videoCards.slice(0, 3).forEach(card => {
    if (!card.classList.contains('has-video')) {
      const gen = adGenerators.get(card);
      if (gen) gen.start();
    }
  });

  // 2. Gestion du Drag & Swipe à la souris et au toucher
  viewport.addEventListener('mousedown', (e) => {
    isDown = true;
    viewport.classList.add('is-dragging');
    startX = e.pageX - viewport.offsetLeft;
    scrollLeft = viewport.scrollLeft;
  });

  viewport.addEventListener('mouseleave', () => {
    isDown = false;
    viewport.classList.remove('is-dragging');
  });

  viewport.addEventListener('mouseup', () => {
    isDown = false;
    viewport.classList.remove('is-dragging');
    updateActiveDot();
  });

  viewport.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - viewport.offsetLeft;
    const walk = (x - startX) * 1.5;
    viewport.scrollLeft = scrollLeft - walk;
  });

  // 3. Boutons Suivant / Précédent
  function getScrollStep() {
    const visibleCard = videoCards.find(c => !c.classList.contains('hidden'));
    return visibleCard ? visibleCard.offsetWidth + 28 : 368;
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      viewport.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
      setTimeout(updateActiveDot, 350);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      viewport.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
      setTimeout(updateActiveDot, 350);
    });
  }

  // 4. Pagination Dots
  function renderPagination() {
    if (!paginationContainer) return;
    paginationContainer.innerHTML = '';
    const visibleCards = videoCards.filter(c => !c.classList.contains('hidden'));

    visibleCards.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `carousel-dot ${idx === activeCardIndex ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Diapositive ${idx + 1}`);
      dot.addEventListener('click', () => {
        const step = getScrollStep();
        viewport.scrollTo({ left: idx * step, behavior: 'smooth' });
        activeCardIndex = idx;
        updateActiveDot();
      });
      paginationContainer.appendChild(dot);
    });
  }

  function updateActiveDot() {
    const visibleCards = videoCards.filter(c => !c.classList.contains('hidden'));
    if (!visibleCards.length) return;
    const step = getScrollStep();
    const currentIdx = Math.round(viewport.scrollLeft / step);
    activeCardIndex = Math.min(Math.max(currentIdx, 0), visibleCards.length - 1);

    const dots = paginationContainer ? paginationContainer.querySelectorAll('.carousel-dot') : [];
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeCardIndex);
    });
  }

  viewport.addEventListener('scroll', () => {
    window.requestAnimationFrame(updateActiveDot);
  });

  // 5. Filtrage par Catégories
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      videoCards.forEach(card => {
        const cardCategory = card.dataset.category;
        if (filter === 'all' || cardCategory === filter) {
          card.classList.remove('hidden');
          if (!card.classList.contains('has-video')) {
            const gen = adGenerators.get(card);
            if (gen) gen.start();
          }
        } else {
          card.classList.add('hidden');
          const gen = adGenerators.get(card);
          if (gen) gen.stop();
        }
      });

      activeCardIndex = 0;
      viewport.scrollTo({ left: 0, behavior: 'smooth' });
      renderPagination();
    });
  });

  // 6. Gestion de la lecture vidéo et des contrôles sur les cartes
  videoCards.forEach(card => {
    const playBtn = card.querySelector('.video-play-btn');
    const video = card.querySelector('video');
    const soundToggle = card.querySelector('.video-sound-toggle');
    const expandBtn = card.querySelector('.btn-card-expand');

    if (playBtn) {
      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlayCard(card);
      });
    }

    if (soundToggle) {
      soundToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (video) {
          video.muted = !video.muted;
          soundToggle.innerHTML = video.muted ? SVG_ICONS.volumeOff : SVG_ICONS.volumeOn;
        } else {
          const isOff = soundToggle.dataset.muted === 'true';
          soundToggle.dataset.muted = isOff ? 'false' : 'true';
          soundToggle.innerHTML = isOff ? SVG_ICONS.volumeOn : SVG_ICONS.volumeOff;
        }
      });
    }

    if (expandBtn) {
      expandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openVideoModal(card);
      });
    }

    card.addEventListener('click', () => {
      if (!card.classList.contains('has-video')) {
        const gen = adGenerators.get(card);
        if (gen) gen.start();
      }
    });
  });

  function togglePlayCard(card) {
    const video = card.querySelector('video');
    const canvas = card.querySelector('.video-canvas');
    const gen = adGenerators.get(card);
    const progressBar = card.querySelector('.video-progress-fill');
    const playBtn = card.querySelector('.video-play-btn');

    // Vérifie si la vidéo locale existe et fonctionne
    const hasValidVideo = video && video.src && !video.error && (video.readyState >= 1 || card.classList.contains('has-video'));

    if (hasValidVideo) {
      // S'assurer que le canvas est caché et arrêté
      card.classList.add('has-video');
      if (canvas) canvas.style.display = 'none';
      if (gen) gen.stop();

      if (video.paused) {
        // Pause les autres vidéos actives
        videoCards.forEach(c => {
          const otherVid = c.querySelector('video');
          if (otherVid && otherVid !== video) otherVid.pause();
          c.classList.remove('playing');
          const otherBtn = c.querySelector('.video-play-btn');
          if (otherBtn) otherBtn.innerHTML = SVG_ICONS.play;
        });

        video.play().then(() => {
          card.classList.add('playing');
          card.classList.add('has-video');
          if (playBtn) playBtn.innerHTML = SVG_ICONS.pause;
        }).catch((err) => {
          console.warn('Lecture vidéo:', err);
        });

        video.ontimeupdate = () => {
          if (progressBar && video.duration) {
            progressBar.style.width = (video.currentTime / video.duration * 100) + '%';
          }
        };

        video.onended = () => {
          card.classList.remove('playing');
          if (playBtn) playBtn.innerHTML = SVG_ICONS.play;
        };
      } else {
        video.pause();
        card.classList.remove('playing');
        if (playBtn) playBtn.innerHTML = SVG_ICONS.play;
      }
    } else {
      // Mode simulation canvas quand il n'y a pas de fichier vidéo
      const isPlaying = card.classList.contains('playing');
      if (isPlaying) {
        card.classList.remove('playing');
        if (playBtn) playBtn.innerHTML = SVG_ICONS.play;
        if (gen) gen.stop();
      } else {
        card.classList.add('playing');
        if (playBtn) playBtn.innerHTML = SVG_ICONS.pause;
        if (gen) gen.start();

        let progress = 0;
        const progressInterval = setInterval(() => {
          if (!card.classList.contains('playing')) {
            clearInterval(progressInterval);
            return;
          }
          progress = (progress + 2) % 100;
          if (progressBar) progressBar.style.width = progress + '%';
        }, 100);
      }
    }
  }

  // 7. Modal Plein Écran
  const modal = document.getElementById('videoModal');
  const modalClose = document.getElementById('videoModalClose');
  const modalPlayerBox = document.getElementById('videoModalPlayerBox');
  const modalTag = document.getElementById('videoModalTag');
  const modalTitle = document.getElementById('videoModalTitle');
  const modalDesc = document.getElementById('videoModalDesc');
  const modalKpiViews = document.getElementById('modalKpiViews');
  const modalKpiRoi = document.getElementById('modalKpiRoi');
  const modalWaBtn = document.getElementById('modalWaBtn');

  let modalActiveGen = null;

  function openVideoModal(card) {
    if (!modal) return;

    const title = card.dataset.title || 'Spot Vidéo';
    const subtitle = card.dataset.subtitle || '';
    const category = card.dataset.category || 'Publicité';
    const views = card.dataset.views || 'Diffusion Réseaux';
    const roi = card.dataset.roi || 'Format Optimisé';
    const desc = card.dataset.desc || "Montage dynamique réalisé par PUB_Express : accroche visuelle, sous-titres animés et appel à l'action calibré.";

    if (modalTag) modalTag.textContent = category.toUpperCase();
    if (modalTitle) modalTitle.textContent = title;
    if (modalDesc) modalDesc.textContent = desc;
    if (modalKpiViews) modalKpiViews.textContent = views;
    if (modalKpiRoi) modalKpiRoi.textContent = roi;

    if (modalWaBtn) {
      const waMsg = encodeURIComponent(`Bonjour PUB_Express, j'ai vu votre réalisation "${title}" sur votre site et je souhaite commander une vidéo dans ce style pour mon activité.`);
      modalWaBtn.href = `https://wa.me/237677309692?text=${waMsg}`;
    }

    if (modalPlayerBox) {
      modalPlayerBox.innerHTML = '';
      const cardVideo = card.querySelector('video');
      const videoSrc = cardVideo ? (cardVideo.currentSrc || cardVideo.src) : null;
      const isCardHasVideo = card.classList.contains('has-video') || (cardVideo && !cardVideo.error && cardVideo.readyState >= 1);
      
      if (videoSrc && isCardHasVideo) {
        const modalVideo = document.createElement('video');
        modalVideo.src = videoSrc;
        modalVideo.controls = true;
        modalVideo.autoplay = true;
        modalVideo.playsInline = true;
        modalVideo.style.width = '100%';
        modalVideo.style.height = '100%';
        modalVideo.style.objectFit = 'contain';
        modalPlayerBox.appendChild(modalVideo);
      } else {
        const modalCanvas = document.createElement('canvas');
        modalCanvas.style.width = '100%';
        modalCanvas.style.height = '100%';
        modalPlayerBox.appendChild(modalCanvas);

        if (window.DynamicAdGenerator) {
          modalActiveGen = new window.DynamicAdGenerator(modalCanvas, {
            title: title,
            subtitle: subtitle,
            badge: card.dataset.badge || 'PROJET RÉCENT',
            theme: card.dataset.theme || 'orange',
            type: category,
            cta: 'COMMANDER SUR WHATSAPP',
            speed: 1.2
          });
          modalActiveGen.start();
        }
      }
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';

    if (modalActiveGen) {
      modalActiveGen.stop();
      modalActiveGen = null;
    }

    if (modalPlayerBox) {
      const modalVid = modalPlayerBox.querySelector('video');
      if (modalVid) modalVid.pause();
      modalPlayerBox.innerHTML = '';
    }
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeVideoModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeVideoModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeVideoModal();
    }
  });

  renderPagination();
});
