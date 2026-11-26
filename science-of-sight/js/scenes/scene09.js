/**
 * scene09.js
 * Scene 09: Common Vision Problems
 * Equal visual importance for three common conditions:
 * 1. Myopia (Nearsightedness) — light focuses in front of retina; lens redirects it
 * 2. Hyperopia (Farsightedness) — light focuses behind retina; lens redirects it
 * 3. Colour Vision Deficiency — respectful comparison of how colours may be harder to distinguish
 */

class Scene09 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.condition = 'myopia';
    this.hasCorrectiveLens = false;
    this.simulateDeficiency = false;
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('conditions-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    const tabBtns = document.querySelectorAll('.cond-tab-btn, .condition-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cond = btn.getAttribute('data-condition');
        if (cond) this.setCondition(cond);
      });
    });

    const btnLens = document.getElementById('btn-toggle-lens');
    if (btnLens) {
      btnLens.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.condition === 'color') {
          this.simulateDeficiency = !this.simulateDeficiency;
          btnLens.textContent = this.simulateDeficiency ? 'SHOW TYPICAL VIEW' : 'SHOW EXAMPLE VIEW';
          if (window.soundEngine) window.soundEngine.playClick();
        } else {
          this.toggleCorrectiveLens();
        }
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
    this.simulateDeficiency = false;

    const tabBtns = document.querySelectorAll('.cond-tab-btn, .condition-tab-btn');
    tabBtns.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-condition') === cond);
    });

    const lensBtn = document.getElementById('btn-toggle-lens');
    const lensBarLabel = document.getElementById('lens-bar-label');
    if (lensBtn) {
      lensBtn.textContent = cond === 'color' ? 'SHOW EXAMPLE VIEW' : 'APPLY CORRECTIVE LENS';
    }
    if (lensBarLabel) {
      lensBarLabel.textContent = cond === 'color' ? 'COLOUR COMPARISON' : 'CORRECTIVE LENS';
    }

    const elDesc = document.getElementById('condition-summary-desc');
    if (elDesc) {
      if (cond === 'myopia') {
        elDesc.innerHTML = "<strong>MYOPIA — NEARSIGHTEDNESS:</strong> Nearby objects appear clearer than distant objects. Incoming light focuses <em>in front of</em> the retina. A corrective lens spreads the light slightly so it lands on the retina.";
      } else if (cond === 'hyperopia') {
        elDesc.innerHTML = "<strong>HYPEROPIA — FARSIGHTEDNESS:</strong> Nearby objects can be harder to focus on. Light focuses <em>behind</em> the retina. A corrective lens bends the light inward sooner so it lands on the retina.";
      } else {
        elDesc.innerHTML = "<strong>COLOUR VISION DEFICIENCY:</strong> Some colours can be difficult to distinguish from one another. People experience colour vision deficiency in different ways depending on which light-sensitive cones are affected.";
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

    const eyeRadiusX = isMyopia ? 175 : 135;
    const eyeRadiusY = 145;
    const retinaX = eyeCenterX + eyeRadiusX;

    // Center Guide Line
    ctx.save();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(w * 0.05, cy);
    ctx.lineTo(w * 0.95, cy);
    ctx.stroke();
    ctx.restore();

    // Eyeball
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(eyeCenterX, cy, eyeRadiusX, eyeRadiusY, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#F7F9FB';
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Cornea
    ctx.beginPath();
    ctx.arc(eyeCenterX - eyeRadiusX + 25, cy, 115, Math.PI * 0.78, Math.PI * 1.22);
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Retina hugging the inner back wall of the eyeball
    ctx.beginPath();
    ctx.ellipse(eyeCenterX, cy, eyeRadiusX - 6, eyeRadiusY - 6, 0, -Math.PI * 0.32, Math.PI * 0.32);
    ctx.strokeStyle = '#E07A5F';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#E07A5F';
    ctx.textAlign = 'center';
    ctx.fillText('RETINA', retinaX + 18, cy - 92);
    ctx.restore();

    // Eye Lens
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

    // Corrective Lens
    const glassesX = lensX - 100;
    if (this.hasCorrectiveLens) {
      ctx.save();
      ctx.lineWidth = 3;
      ctx.strokeStyle = isMyopia ? '#E07A5F' : '#70A99E';
      ctx.fillStyle = 'rgba(231, 240, 246, 0.7)';

      if (isMyopia) {
        ctx.beginPath();
        ctx.moveTo(glassesX - 10, cy - 65);
        ctx.quadraticCurveTo(glassesX + 4, cy, glassesX - 10, cy + 65);
        ctx.lineTo(glassesX + 10, cy + 65);
        ctx.quadraticCurveTo(glassesX - 4, cy, glassesX + 10, cy - 65);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(glassesX, cy - 65);
        ctx.quadraticCurveTo(glassesX + 12, cy, glassesX, cy + 65);
        ctx.quadraticCurveTo(glassesX - 12, cy, glassesX, cy - 65);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.font = 'bold 11px Manrope, Inter, sans-serif';
      ctx.fillStyle = isMyopia ? '#E07A5F' : '#70A99E';
      ctx.textAlign = 'center';
      ctx.fillText('CORRECTIVE LENS', glassesX, cy - 76);
      ctx.restore();
    }

    const focalPointX = this.hasCorrectiveLens
      ? retinaX - 2
      : (isMyopia ? retinaX - 65 : retinaX + 65);

    const rayYs = [-40, -20, 0, 20, 40];
    ctx.save();
    rayYs.forEach((ry, idx) => {
      ctx.strokeStyle = idx === 2 ? '#E07A5F' : '#5685AC';
      ctx.lineWidth = idx === 2 ? 2.5 : 1.5;
      ctx.globalAlpha = 0.8;

      ctx.beginPath();
      if (this.hasCorrectiveLens) {
        ctx.moveTo(w * 0.05, cy + ry);
        ctx.lineTo(glassesX, cy + ry);
        const bendY = isMyopia ? ry * 1.15 : ry * 0.85;
        ctx.lineTo(lensX, cy + bendY);
        ctx.lineTo(focalPointX, cy);
      } else {
        ctx.moveTo(w * 0.05, cy + ry);
        ctx.lineTo(lensX, cy + ry);
        ctx.lineTo(focalPointX, cy);
      }
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.arc(focalPointX, cy, 6, 0, Math.PI * 2);
    ctx.fillStyle = this.hasCorrectiveLens ? '#70A99E' : '#E07A5F';
    ctx.fill();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = this.hasCorrectiveLens ? '#70A99E' : '#E07A5F';
    ctx.textAlign = 'center';
    const focalText = this.hasCorrectiveLens
      ? '✓ FOCUSED ON RETINA'
      : (isMyopia ? 'FOCUSES IN FRONT OF RETINA' : 'FOCUSES BEHIND RETINA');
    ctx.fillText(focalText, focalPointX, cy + 26);
    ctx.restore();
  }

  drawColorVision(ctx, w, h) {
    const cx = w * 0.50;
    const cy = h * 0.50;

    ctx.save();
    ctx.font = 'bold 16px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText('COLOUR PERCEPTION COMPARISON (ONE EXAMPLE)', cx, cy - 140);

    // Side-by-side cards showing everyday colourful shapes
    const cardW = Math.min(260, w * 0.38);
    const cardH = 210;
    const leftX = cx - cardW - 18;
    const rightX = cx + 18;
    const topY = cy - 105;

    const drawPaletteCard = (x, title, colors, highlight) => {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, topY, cardW, cardH, 12);
      ctx.fillStyle = '#F7F9FB';
      ctx.fill();
      ctx.strokeStyle = highlight ? '#5685AC' : '#CBD5E1';
      ctx.lineWidth = highlight ? 2.5 : 1.5;
      ctx.stroke();

      ctx.font = 'bold 12px Manrope, Inter, sans-serif';
      ctx.fillStyle = '#172B42';
      ctx.textAlign = 'center';
      ctx.fillText(title, x + cardW / 2, topY + 26);

      // 4 everyday colour circles (e.g., Red, Green, Yellow, Blue)
      const r = 24;
      const positions = [
        { cx: x + cardW * 0.30, cy: topY + 84,  label: 'Red',    c: colors[0] },
        { cx: x + cardW * 0.70, cy: topY + 84,  label: 'Green',  c: colors[1] },
        { cx: x + cardW * 0.30, cy: topY + 154, label: 'Orange', c: colors[2] },
        { cx: x + cardW * 0.70, cy: topY + 154, label: 'Blue',   c: colors[3] }
      ];

      positions.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.cx, p.cy, r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.font = '600 11px Inter, sans-serif';
        ctx.fillStyle = '#687789';
        ctx.fillText(p.label, p.cx, p.cy + r + 15);
      });
      ctx.restore();
    };

    // Typical Colour Vision
    drawPaletteCard(
      leftX,
      'TYPICAL COLOUR VISION',
      ['#E05252', '#3FA36C', '#E88D38', '#3B82F6'],
      !this.simulateDeficiency
    );

    // One Example of Red-Green Colour Vision Deficiency
    drawPaletteCard(
      rightX,
      'EXAMPLE: HARDER TO DISTINGUISH',
      ['#9E8C44', '#A69650', '#B89E4A', '#3B82F6'],
      this.simulateDeficiency
    );

    ctx.font = '12px Inter, sans-serif';
    ctx.fillStyle = '#687789';
    ctx.textAlign = 'center';
    ctx.fillText('Note: Colour vision deficiency varies widely—not everyone perceives colours the same way.', cx, cy + 142);
    ctx.restore();
  }
}

window.scene09 = new Scene09();
