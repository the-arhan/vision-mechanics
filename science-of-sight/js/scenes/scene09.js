/**
 * scene09.js
 * Scene 09: Common Vision Problems & Optical Correction
 * Interactive Refractive Error Lab:
 * Myopia (concave diverging lens), Hyperopia (convex converging lens),
 * and Color Vision Deficiency.
 */

class Scene09 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.condition = 'myopia'; // 'myopia', 'hyperopia', 'color'
    this.hasCorrectiveLens = false;
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('conditions-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    // Tab buttons for conditions
    const tabBtns = document.querySelectorAll('.cond-tab-btn, .condition-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cond = btn.getAttribute('data-condition');
        if (cond) this.setCondition(cond);
      });
    });

    // Toggle Corrective Lens button
    const btnLens = document.getElementById('btn-toggle-lens');
    if (btnLens) {
      btnLens.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleCorrectiveLens();
      });
    }
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : 750;
    const h = parent ? parent.clientHeight : 520;
    this.canvas.width = (w || 750) * (window.devicePixelRatio || 1);
    this.canvas.height = (h || 520) * (window.devicePixelRatio || 1);
  }

  setCondition(cond) {
    this.condition = cond;
    this.hasCorrectiveLens = false;

    const tabBtns = document.querySelectorAll('.cond-tab-btn, .condition-tab-btn');
    tabBtns.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-condition') === cond);
    });

    const lensBtn = document.getElementById('btn-toggle-lens');
    if (lensBtn) lensBtn.textContent = 'APPLY CORRECTIVE LENS';

    const elDesc = document.getElementById('condition-summary-desc');
    if (elDesc) {
      if (cond === 'myopia') {
        elDesc.innerHTML = "<strong>MYOPIA (NEARSIGHTEDNESS):</strong> The eyeball is slightly too long, causing light to focus <em>in front of</em> the retina. Distant objects look blurry. Corrected with a <strong>concave (diverging)</strong> lens that pushes the focal point back onto the retina.";
      } else if (cond === 'hyperopia') {
        elDesc.innerHTML = "<strong>HYPEROPIA (FARSIGHTEDNESS):</strong> The eyeball is slightly too short, causing light to focus <em>behind</em> the retina. Close-up reading is blurry. Corrected with a <strong>convex (converging)</strong> lens that pulls the focal point forward.";
      } else {
        elDesc.innerHTML = "<strong>COLOR VISION DEFICIENCY:</strong> One or more types of cone photopigments are missing or altered. Most commonly, red and green cones have overlapping spectral sensitivities, making reds and greens hard to distinguish.";
      }
    }

    if (window.soundEngine) window.soundEngine.playClick();
  }

  toggleCorrectiveLens() {
    this.hasCorrectiveLens = !this.hasCorrectiveLens;
    const btn = document.getElementById('btn-toggle-lens');
    if (btn) {
      btn.textContent = this.hasCorrectiveLens ? 'REMOVE CORRECTIVE LENS' : 'APPLY CORRECTIVE LENS';
    }
    if (window.soundEngine) {
      window.soundEngine.playChime(this.hasCorrectiveLens ? 880 : 440, 0.12);
    }
  }

  onEnter() {
    this.isActive = true;
    this.time = 0;
    this.resize();
    this.setCondition('myopia');
    this.loop();
  }

  onLeave() {
    this.isActive = false;
    if (this.animId) cancelAnimationFrame(this.animId);
  }

  loop() {
    if (!this.isActive) return;
    this.time += 0.02;
    this.draw();
    this.animId = requestAnimationFrame(() => this.loop());
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (this.condition === 'color') {
      this.drawColorVision(ctx, w, h);
    } else {
      this.drawRefractionLab(ctx, w, h);
    }
  }

  drawRefractionLab(ctx, w, h) {
    const cy = h * 0.50;
    const eyeCenterX = w * 0.56;
    const isMyopia = this.condition === 'myopia';

    // Eyeball Shape (Elongated for Myopia, Shortened for Hyperopia)
    const eyeRadiusX = isMyopia ? 175 : 135;
    const eyeRadiusY = 145;
    const retinaX = eyeCenterX + eyeRadiusX;

    // Optical Axis
    ctx.save();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(w * 0.05, cy);
    ctx.lineTo(w * 0.95, cy);
    ctx.stroke();
    ctx.restore();

    // Sclera / Eyeball Outline
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(eyeCenterX, cy, eyeRadiusX, eyeRadiusY, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#F7F9FB';
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Cornea Dome
    ctx.beginPath();
    ctx.arc(eyeCenterX - eyeRadiusX + 25, cy, 115, Math.PI * 0.78, Math.PI * 1.22);
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Retina Surface (Amber arc)
    ctx.beginPath();
    ctx.arc(eyeCenterX - 20, cy, eyeRadiusX + 20, -Math.PI * 0.28, Math.PI * 0.28);
    ctx.strokeStyle = '#E07A5F';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#E07A5F';
    ctx.textAlign = 'center';
    ctx.fillText('RETINA', retinaX - 10, cy - 80);
    ctx.restore();

    // Natural Lens inside Eye
    const lensX = eyeCenterX - eyeRadiusX + 70;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(lensX, cy, 14, 55, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(86, 133, 172, 0.3)';
    ctx.fill();
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    // Corrective Glasses Lens (if active)
    const glassesX = lensX - 100;
    if (this.hasCorrectiveLens) {
      ctx.save();
      ctx.lineWidth = 3;
      ctx.strokeStyle = isMyopia ? '#E07A5F' : '#70A99E';
      ctx.fillStyle = 'rgba(231, 240, 246, 0.7)';

      if (isMyopia) {
        // Concave Diverging Lens
        ctx.beginPath();
        ctx.moveTo(glassesX - 10, cy - 65);
        ctx.quadraticCurveTo(glassesX + 4, cy, glassesX - 10, cy + 65);
        ctx.lineTo(glassesX + 10, cy + 65);
        ctx.quadraticCurveTo(glassesX - 4, cy, glassesX + 10, cy - 65);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 11px Manrope, Inter, sans-serif';
        ctx.fillStyle = '#E07A5F';
        ctx.textAlign = 'center';
        ctx.fillText('CONCAVE LENS', glassesX, cy - 76);
      } else {
        // Convex Converging Lens
        ctx.beginPath();
        ctx.moveTo(glassesX, cy - 65);
        ctx.quadraticCurveTo(glassesX + 12, cy, glassesX, cy + 65);
        ctx.quadraticCurveTo(glassesX - 12, cy, glassesX, cy - 65);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 11px Manrope, Inter, sans-serif';
        ctx.fillStyle = '#70A99E';
        ctx.textAlign = 'center';
        ctx.fillText('CONVEX LENS', glassesX, cy - 76);
      }
      ctx.restore();
    }

    // Focal Point Calculation
    let focalPointX;
    if (this.hasCorrectiveLens) {
      focalPointX = retinaX - 2; // Perfectly on retina with lens
    } else {
      if (isMyopia) {
        focalPointX = retinaX - 65; // In front of retina
      } else {
        focalPointX = retinaX + 65; // Behind retina
      }
    }

    // Draw Light Rays
    const rayYs = [-40, -20, 0, 20, 40];
    ctx.save();
    rayYs.forEach((ry, idx) => {
      ctx.strokeStyle = idx === 2 ? '#E07A5F' : '#5685AC';
      ctx.lineWidth = idx === 2 ? 2.5 : 1.5;
      ctx.globalAlpha = 0.8;

      ctx.beginPath();
      if (this.hasCorrectiveLens) {
        // Source to Glasses
        ctx.moveTo(w * 0.05, cy + ry);
        ctx.lineTo(glassesX, cy + ry);

        // Glasses to Eye Lens (slight divergence for concave, convergence for convex)
        const bendY = isMyopia ? ry * 1.15 : ry * 0.85;
        ctx.lineTo(lensX, cy + bendY);

        // Eye Lens to Focal Point
        ctx.lineTo(focalPointX, cy);
      } else {
        // Source directly to Eye Lens
        ctx.moveTo(w * 0.05, cy + ry);
        ctx.lineTo(lensX, cy + ry);

        // Eye Lens to Focal Point
        ctx.lineTo(focalPointX, cy);
      }
      ctx.stroke();
    });

    // Draw Focal Point Marker
    ctx.beginPath();
    ctx.arc(focalPointX, cy, 6, 0, Math.PI * 2);
    ctx.fillStyle = this.hasCorrectiveLens ? '#70A99E' : '#E07A5F';
    ctx.fill();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = this.hasCorrectiveLens ? '#70A99E' : '#E07A5F';
    ctx.textAlign = 'center';
    const focalText = this.hasCorrectiveLens ? '✓ SHARP FOCUS ON RETINA' : (isMyopia ? '✗ FOCUS IN FRONT' : '✗ FOCUS BEHIND');
    ctx.fillText(focalText, focalPointX, cy + 24);
    ctx.restore();
  }

  drawColorVision(ctx, w, h) {
    const cx = w * 0.50;
    const cy = h * 0.50;

    ctx.save();
    ctx.font = 'bold 18px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText('TRICHROMATIC VS COLOR DEFICIENCY', cx, cy - 140);

    // Spectrum Bars Comparison
    const barW = Math.min(560, w * 0.75);
    const barH = 46;
    const barX = cx - barW / 2;

    // Normal Trichromatic Vision Spectrum
    ctx.font = 'bold 13px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#5685AC';
    ctx.textAlign = 'left';
    ctx.fillText('NORMAL TRICHROMATIC VISION (Red, Green, Blue Cones):', barX, cy - 85);

    const normalGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    normalGrad.addColorStop(0.0, '#3B82F6'); // Blue
    normalGrad.addColorStop(0.35, '#10B981'); // Green
    normalGrad.addColorStop(0.70, '#F59E0B'); // Yellow
    normalGrad.addColorStop(1.0, '#EF4444'); // Red

    ctx.fillStyle = normalGrad;
    ctx.beginPath();
    ctx.roundRect(barX, cy - 70, barW, barH, 8);
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.stroke();

    // Red-Green Deficiency Spectrum (Deuteranopia)
    ctx.fillStyle = '#E07A5F';
    ctx.fillText('RED-GREEN DEFICIENCY (Overlapping Spectral Curves):', barX, cy + 25);

    const deutGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    deutGrad.addColorStop(0.0, '#3B82F6'); // Blue
    deutGrad.addColorStop(0.35, '#94A3B8'); // Muted Grey-Blue
    deutGrad.addColorStop(0.70, '#D97706'); // Muddy Yellow
    deutGrad.addColorStop(1.0, '#B45309'); // Muddy Brown
    ctx.fillStyle = deutGrad;
    ctx.beginPath();
    ctx.roundRect(barX, cy + 40, barW, barH, 8);
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.stroke();

    ctx.font = '12px Inter, sans-serif';
    ctx.fillStyle = '#687789';
    ctx.textAlign = 'center';
    ctx.fillText('When green-sensing cone pigments shift toward red wavelengths, red and green hues appear nearly identical.', cx, cy + 130);
    ctx.restore();
  }
}

window.scene09 = new Scene09();
