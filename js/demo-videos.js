/**
 * PUB_EXPRESS - MOTEUR DE DÉMONSTRATION VIDÉO STUDIO
 * Rendu graphique cinématique épuré simulant une régie de montage vidéo professionnelle
 * Sans artifices ni stickers génériques IA : typographie nette, timecode studio, HUD caméra et spectre audio.
 */

class DynamicAdGenerator {
  constructor(canvas, config = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.config = Object.assign({
      title: 'PUB EXPRESS',
      subtitle: 'SPOT PUBLICITAIRE HAUT IMPACT',
      badge: 'FORMAT 9:16 VERTICAL',
      theme: 'orange', // 'orange', 'cyan', 'purple', 'gold', 'emerald'
      type: 'ecommerce',
      cta: 'COMMANDER SUR WHATSAPP',
      speed: 1
    }, config);

    this.isPlaying = false;
    this.animationId = null;
    this.time = 0;
    this.audioBars = [];
    this.initAudioBars();
    this.resize();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = (rect.width || 340) * dpr;
    this.canvas.height = (rect.height || 520) * dpr;
    this.width = this.canvas.width;
    this.height = this.canvas.height;
    this.ctx.scale(dpr, dpr);
    this.cssWidth = rect.width || 340;
    this.cssHeight = rect.height || 520;
  }

  initAudioBars() {
    this.audioBars = [];
    for (let i = 0; i < 20; i++) {
      this.audioBars.push({
        baseHeight: Math.random() * 20 + 8,
        freq: Math.random() * 3 + 1.5,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  start() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.resize();
    this.render();
  }

  stop() {
    this.isPlaying = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  render() {
    if (!this.isPlaying) return;
    this.time += 0.025 * this.config.speed;
    const ctx = this.ctx;
    const w = this.cssWidth;
    const h = this.cssHeight;

    // 1. Fond bleu nuit / indigo studio de post-production
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (this.config.theme === 'orange' || this.config.theme === 'cyan') {
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(0.5, '#182238');
      bgGrad.addColorStop(1, '#080c16');
    } else if (this.config.theme === 'gold') {
      bgGrad.addColorStop(0, '#111827');
      bgGrad.addColorStop(0.5, '#1e293b');
      bgGrad.addColorStop(1, '#0b0f19');
    } else {
      bgGrad.addColorStop(0, '#0d1527');
      bgGrad.addColorStop(0.5, '#162035');
      bgGrad.addColorStop(1, '#080c16');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Halo d'éclairage ambré ou cyan en arrière-plan
    const glowX = w / 2;
    const glowY = h * 0.42 + Math.sin(this.time * 0.8) * 15;
    const glow = ctx.createRadialGradient(glowX, glowY, 20, glowX, glowY, w * 0.65);
    if (this.config.theme === 'cyan') {
      glow.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
      glow.addColorStop(0.5, 'rgba(99, 102, 241, 0.12)');
    } else {
      glow.addColorStop(0, 'rgba(255, 122, 61, 0.28)');
      glow.addColorStop(0.5, 'rgba(255, 167, 38, 0.12)');
    }
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // 3. HUD Studio : Lignes de cadrage et indicateurs caméra
    this.drawCameraHUD(ctx, w, h);

    // 4. Objet graphique central stylisé (Formes épurées, graphiques vectoriels)
    this.drawStudioVisual(ctx, w, h);

    // 5. Visualiseur Audio Réel au bas de l'écran
    this.drawAudioSpectrum(ctx, w, h);

    // 6. Typographie & Accroche éditoriale de la publicité
    this.drawAdTypography(ctx, w, h);

    this.animationId = requestAnimationFrame(() => this.render());
  }

  drawCameraHUD(ctx, w, h) {
    ctx.save();
    // Repères d'angles de caméra (Coins discrets)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1.5;
    const pad = 20;
    const len = 12;

    // Haut Gauche
    ctx.beginPath();
    ctx.moveTo(pad, pad + len);
    ctx.lineTo(pad, pad);
    ctx.lineTo(pad + len, pad);
    ctx.stroke();

    // Haut Droit
    ctx.beginPath();
    ctx.moveTo(w - pad - len, pad);
    ctx.lineTo(w - pad, pad);
    ctx.lineTo(w - pad, pad + len);
    ctx.stroke();

    // Bas Gauche
    ctx.beginPath();
    ctx.moveTo(pad, h - pad - len);
    ctx.lineTo(pad, h - pad);
    ctx.lineTo(pad + len, h - pad);
    ctx.stroke();

    // Bas Droit
    ctx.beginPath();
    ctx.moveTo(w - pad - len, h - pad);
    ctx.lineTo(w - pad, h - pad);
    ctx.lineTo(w - pad, h - pad - len);
    ctx.stroke();

    // Point REC clignotant
    const isBlink = Math.floor(this.time * 2) % 2 === 0;
    if (isBlink) {
      ctx.fillStyle = '#ff3344';
      ctx.beginPath();
      ctx.arc(pad + 12, pad + 14, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.font = '600 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('REC', pad + 20, pad + 17);

    // Résolution et Timecode
    ctx.textAlign = 'right';
    const seconds = Math.floor(this.time) % 60;
    const frames = Math.floor((this.time * 30) % 30);
    const tc = `00:00:${seconds < 10 ? '0' : ''}${seconds}:${frames < 10 ? '0' : ''}${frames}`;
    ctx.fillText(tc, w - pad - 6, pad + 17);

    ctx.restore();
  }

  drawStudioVisual(ctx, w, h) {
    ctx.save();
    ctx.translate(w / 2, h * 0.40);

    const floatY = Math.sin(this.time * 1.5) * 8;
    ctx.translate(0, floatY);

    if (this.config.type === 'ecommerce') {
      // Cadre de produit minimaliste avec podium et reflet
      ctx.strokeStyle = 'rgba(255, 107, 0, 0.4)';
      ctx.lineWidth = 1.5;
      this.drawRoundedRect(ctx, -65, -55, 130, 110, 12);
      ctx.stroke();

      // Cercle d'accent lumineux
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 107, 0, 0.08)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 107, 0, 0.6)';
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Libellé épuré du produit
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.letterSpacing = '1px';
      ctx.fillText('PRODUIT VEDETTE', 0, -4);
      ctx.font = '600 10px sans-serif';
      ctx.fillStyle = '#ff8a00';
      ctx.fillText('ZOOM MATIÈRE 4K', 0, 14);

    } else if (this.config.type === 'tiktok') {
      // Écran vertical smartphone avec interface de reel stylisée
      ctx.strokeStyle = 'rgba(0, 242, 254, 0.5)';
      ctx.lineWidth = 1.5;
      this.drawRoundedRect(ctx, -48, -72, 96, 144, 14);
      ctx.stroke();

      // Barre de progression story
      ctx.fillStyle = '#00f2fe';
      ctx.fillRect(-40, -64, 80, 2);

      // Cœur et partages minimalistes
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HOOK 3 SEC', 0, -10);
      ctx.fillStyle = '#00f2fe';
      ctx.font = '600 9px monospace';
      ctx.fillText('REELS / SHORTS', 0, 12);

    } else if (this.config.type === 'food') {
      // Cadre gastronomique & composition épurée
      ctx.strokeStyle = 'rgba(255, 184, 0, 0.4)';
      ctx.lineWidth = 1.5;
      this.drawRoundedRect(ctx, -62, -52, 124, 104, 12);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 184, 0, 0.08)';
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('MENU DU CHEF', 0, -4);
      ctx.font = '600 9px sans-serif';
      ctx.fillStyle = '#ffb800';
      ctx.fillText('PLANS MACRO & ASMR', 0, 12);

    } else if (this.config.type === 'immo') {
      // Perspective architecturale minimaliste
      ctx.strokeStyle = 'rgba(79, 172, 254, 0.4)';
      ctx.lineWidth = 1.5;
      this.drawRoundedRect(ctx, -65, -55, 130, 110, 8);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VISITE IMMERSIVE', 0, -4);
      ctx.font = '600 9px sans-serif';
      ctx.fillStyle = '#4facfe';
      ctx.fillText('TRAVELLING & DRONE', 0, 14);

    } else {
      // Corporate & Présentation professionnelle
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
      ctx.lineWidth = 1.5;
      this.drawRoundedRect(ctx, -65, -55, 130, 110, 10);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('IMAGE DE MARQUE', 0, -4);
      ctx.font = '600 9px sans-serif';
      ctx.fillStyle = '#c084fc';
      ctx.fillText('STORYTELLING B2B', 0, 14);
    }

    ctx.restore();
  }

  drawAudioSpectrum(ctx, w, h) {
    ctx.save();
    const barWidth = 4;
    const gap = 3;
    const totalW = this.audioBars.length * (barWidth + gap);
    const startX = (w - totalW) / 2;
    const baseY = h * 0.62;

    this.audioBars.forEach((bar, idx) => {
      const dynamicH = bar.baseHeight + Math.sin(this.time * bar.freq + bar.phase) * (bar.baseHeight * 0.7);
      const x = startX + idx * (barWidth + gap);
      
      const grad = ctx.createLinearGradient(0, baseY, 0, baseY - dynamicH);
      if (this.config.theme === 'orange') {
        grad.addColorStop(0, '#ff3366');
        grad.addColorStop(1, '#ff8a00');
      } else if (this.config.theme === 'cyan') {
        grad.addColorStop(0, '#00f2fe');
        grad.addColorStop(1, '#4facfe');
      } else {
        grad.addColorStop(0, '#a855f7');
        grad.addColorStop(1, '#ec4899');
      }

      ctx.fillStyle = grad;
      ctx.fillRect(x, baseY - dynamicH, barWidth, dynamicH);
    });

    ctx.restore();
  }

  drawAdTypography(ctx, w, h) {
    ctx.save();

    // Badge catégorie sobre
    const badgeW = 160;
    const badgeH = 22;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1;
    this.drawRoundedRect(ctx, (w - badgeW) / 2, h * 0.68, badgeW, badgeH, 11);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 9.5px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = '1px';
    ctx.fillText(this.config.badge.toUpperCase(), w / 2, h * 0.68 + badgeH / 2);

    // Titre de la réalisation
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 17px sans-serif';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(this.config.title, w / 2, h * 0.78);

    // Sous-titre
    ctx.font = '600 11.5px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(this.config.subtitle, w / 2, h * 0.83);

    // Bouton Action sobre et professionnel
    const btnW = 190;
    const btnH = 34;
    ctx.fillStyle = '#25d366';
    this.drawRoundedRect(ctx, (w - btnW) / 2, h * 0.88, btnW, btnH, 17);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.config.cta, w / 2, h * 0.88 + btnH / 2);

    ctx.restore();
  }

  drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }
}

window.DynamicAdGenerator = DynamicAdGenerator;
