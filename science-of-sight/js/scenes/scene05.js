/**
 * scene05.js
 * Scene 05: Focusing the World (Accommodation)
 * Clear before-and-after / interactive comparison showing how the lens changes shape:
 * - Distant objects: lens becomes flatter
 * - Nearby objects: lens becomes rounder
 * Removes confusing diopter figures and technical muscle terminology.
 */

class Scene05 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.focusFactor = 0.0; // 0.0 = Distant (Flatter), 1.0 = Near (Rounder)
    this.targetFocusFactor = 0.0;
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('lens-sim-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    const slider = document.getElementById('focus-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        this.targetFocusFactor = parseFloat(e.target.value);
        this.updateUI();
      });
    }

    const btnDistant = document.getElementById('btn-focus-distant');
    if (btnDistant) {
      btnDistant.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setFocus(0.0);
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const btnNear = document.getElementById('btn-focus-near');
    if (btnNear) {
      btnNear.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setFocus(1.0);
        if (window.soundEngine) window.soundEngine.playClick();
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

  setFocus(factor) {
    this.targetFocusFactor = factor;
    const slider = document.getElementById('focus-slider');
    if (slider) slider.value = factor;
    this.updateUI();
  }

  updateUI() {
    const isNear = this.targetFocusFactor >= 0.5;

    const boxDistant = document.getElementById('state-box-distant');
    const boxNear = document.getElementById('state-box-near');
    if (boxDistant && boxNear) {
      boxDistant.classList.toggle('active-state', !isNear);
      boxNear.classList.toggle('active-state', isNear);
    }

    const btnDistant = document.getElementById('btn-focus-distant');
    const btnNear = document.getElementById('btn-focus-near');
    if (btnDistant && btnNear) {
      btnDistant.classList.toggle('active', !isNear);
      btnNear.classList.toggle('active', isNear);
    }
  }

  onEnter() {
    this.isActive = true;
    this.resize();
    this.setFocus(0.0);
    this.loop();
  }

  onLeave() {
    this.isActive = false;
    if (this.animId) cancelAnimationFrame(this.animId);
  }

  loop() {
    if (!this.isActive) return;
    this.time += 0.02;
    this.focusFactor += (this.targetFocusFactor - this.focusFactor) * 0.1;
    this.draw();
    this.animId = requestAnimationFrame(() => this.loop());
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.48;
    const cy = h * 0.50;
    const isNear = this.focusFactor > 0.5;

    // Subtle Eyeball Frame
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(w * 0.62, cy, w * 0.28, h * 0.36, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#F7F9FB';
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Retina Wall on the right
    const retinaX = w * 0.88;
    ctx.save();
    ctx.strokeStyle = '#E07A5F';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(w * 0.62, cy, w * 0.27, -Math.PI * 0.25, Math.PI * 0.25);
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#E07A5F';
    ctx.textAlign = 'center';
    ctx.fillText('RETINA', retinaX - 18, cy - 110);
    ctx.restore();

    // Lens Shape: Flatter for distant, Rounder for near
    const lensHalfW = 16 + this.focusFactor * 30;
    const lensHalfH = 115 - this.focusFactor * 14;
    const topLensY = cy - lensHalfH;
    const bottomLensY = cy + lensHalfH;

    // Supporting Fibers
    ctx.save();
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.8;
    for (let i = -12; i <= 12; i += 8) {
      ctx.beginPath();
      ctx.moveTo(cx + i, cy - 148);
      ctx.lineTo(cx + i * 0.6, topLensY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + i, cy + 148);
      ctx.lineTo(cx + i * 0.6, bottomLensY);
      ctx.stroke();
    }
    ctx.restore();

    // Crystalline Lens
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, topLensY);
    ctx.quadraticCurveTo(cx + lensHalfW * 1.4, cy, cx, bottomLensY);
    ctx.quadraticCurveTo(cx - lensHalfW * 1.4, cy, cx, topLensY);
    ctx.closePath();

    const lensGrad = ctx.createLinearGradient(cx - lensHalfW, cy, cx + lensHalfW, cy);
    lensGrad.addColorStop(0, 'rgba(86, 133, 172, 0.25)');
    lensGrad.addColorStop(0.5, 'rgba(231, 240, 246, 0.85)');
    lensGrad.addColorStop(1, 'rgba(86, 133, 172, 0.25)');
    ctx.fillStyle = lensGrad;
    ctx.fill();
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText('LENS', cx, cy - 6);
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = '#5685AC';
    ctx.fillText(isNear ? '(Rounder)' : '(Flatter)', cx, cy + 12);
    ctx.restore();

    // Light Rays Converging onto Retina
    const rayAngles = [-55, -28, 0, 28, 55];
    const objectX = isNear ? w * 0.14 : w * 0.06;

    ctx.save();
    rayAngles.forEach((offsetY, idx) => {
      ctx.strokeStyle = idx === 2 ? '#E07A5F' : '#5685AC';
      ctx.lineWidth = idx === 2 ? 2.5 : 1.6;
      ctx.globalAlpha = 0.78;
      const lensHitY = cy + offsetY * 0.85;

      ctx.beginPath();
      if (this.focusFactor > 0.4) {
        ctx.moveTo(objectX, cy);
        ctx.lineTo(cx - lensHalfW * 0.5, lensHitY);
      } else {
        ctx.moveTo(objectX, lensHitY);
        ctx.lineTo(cx - lensHalfW * 0.5, lensHitY);
      }
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + lensHalfW * 0.5, lensHitY);
      ctx.lineTo(w * 0.89, cy);
      ctx.stroke();
    });
    ctx.restore();

    // Object Indicator on Left
    ctx.save();
    ctx.font = '26px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isNear ? '📱' : '🏔️', objectX, cy - 18);
    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.fillText(isNear ? 'Close Object' : 'Distant Object', objectX, cy + 18);
    ctx.restore();

    // Bottom Comparison Caption
    ctx.save();
    ctx.font = 'bold 13px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText(
      isNear ? 'LOOKING UP CLOSE → LENS BECOMES ROUNDER' : 'LOOKING FAR AWAY → LENS BECOMES FLATTER',
      w * 0.5,
      h * 0.92
    );
    ctx.restore();
  }
}

window.scene05 = new Scene05();
