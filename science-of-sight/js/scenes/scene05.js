/**
 * scene05.js
 * Scene 05: Focusing the World (Lens Accommodation Simulator)
 * Real-time canvas simulation showing the ciliary muscle, zonular fibers,
 * dynamic crystalline lens curvature change, and converging light rays.
 */

class Scene05 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.focusFactor = 0.0; // 0.0 = Distant (>6m), 1.0 = Near (<1m)
    this.targetFocusFactor = 0.0;
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('lens-sim-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    // Bind Focus Slider
    const slider = document.getElementById('focus-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        this.targetFocusFactor = parseFloat(e.target.value);
        this.updateTelemetry();
      });
    }

    // Quick Toggle Buttons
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

    const btnDistant = document.getElementById('btn-focus-distant');
    const btnNear = document.getElementById('btn-focus-near');
    if (btnDistant && btnNear) {
      btnDistant.classList.toggle('active', factor < 0.5);
      btnNear.classList.toggle('active', factor >= 0.5);
    }
    this.updateTelemetry();
  }

  updateTelemetry() {
    const isNear = this.focusFactor > 0.5;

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

    // Smooth spring interpolation
    this.focusFactor += (this.targetFocusFactor - this.focusFactor) * 0.1;
    this.updateTelemetry();

    this.draw();
    this.animId = requestAnimationFrame(() => this.loop());
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.45;
    const cy = h * 0.50;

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

    // Retina Wall (Right side)
    const retinaX = w * 0.88;
    ctx.save();
    ctx.strokeStyle = '#E07A5F';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(retinaX + 160, cy, 220, Math.PI * 0.78, Math.PI * 1.22);
    ctx.stroke();

    ctx.font = 'bold 11px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#E07A5F';
    ctx.textAlign = 'center';
    ctx.fillText('RETINA', retinaX - 10, cy - 90);
    ctx.restore();

    // Ciliary Muscle Blocks
    const ciliaryOffset = 170 - this.focusFactor * 30;
    const topCiliaryY = cy - ciliaryOffset;
    const bottomCiliaryY = cy + ciliaryOffset;

    ctx.save();
    ctx.fillStyle = this.focusFactor > 0.5 ? '#5685AC' : '#E2E5E8';
    ctx.strokeStyle = '#2D4A66';
    ctx.lineWidth = 2;

    // Top muscle
    ctx.beginPath();
    ctx.roundRect(cx - 35, topCiliaryY - 22, 70, 26, 6);
    ctx.fill();
    ctx.stroke();

    // Bottom muscle
    ctx.beginPath();
    ctx.roundRect(cx - 35, bottomCiliaryY - 4, 70, 26, 6);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 11px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText('CILIARY MUSCLE', cx, topCiliaryY - 30);
    ctx.fillText('CILIARY MUSCLE', cx, bottomCiliaryY + 36);
    ctx.restore();

    // Dynamic Lens Parameters
    const lensHalfW = 20 + this.focusFactor * 30; // 20px (flat) to 50px (thick)
    const lensHalfH = 120 - this.focusFactor * 16;

    // Zonular Fibers
    const topLensY = cy - lensHalfH;
    const bottomLensY = cy + lensHalfH;

    ctx.save();
    ctx.lineWidth = this.focusFactor > 0.5 ? 1.2 : 2.5;
    ctx.strokeStyle = this.focusFactor > 0.5 ? '#94A3B8' : '#5685AC';
    if (this.focusFactor > 0.5) ctx.setLineDash([3, 4]);

    for (let i = -16; i <= 16; i += 8) {
      ctx.beginPath();
      ctx.moveTo(cx + i, topCiliaryY + 4);
      ctx.lineTo(cx + i * 0.7, topLensY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + i, bottomCiliaryY - 4);
      ctx.lineTo(cx + i * 0.7, bottomLensY);
      ctx.stroke();
    }
    ctx.restore();

    // The Crystalline Lens (Biconvex transparent body)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, topLensY);
    ctx.quadraticCurveTo(cx + lensHalfW * 1.3, cy, cx, bottomLensY);
    ctx.quadraticCurveTo(cx - lensHalfW * 1.3, cy, cx, topLensY);
    ctx.closePath();

    const lensGrad = ctx.createLinearGradient(cx - lensHalfW, cy, cx + lensHalfW, cy);
    lensGrad.addColorStop(0, 'rgba(86, 133, 172, 0.25)');
    lensGrad.addColorStop(0.5, 'rgba(231, 240, 246, 0.75)');
    lensGrad.addColorStop(1, 'rgba(86, 133, 172, 0.25)');
    ctx.fillStyle = lensGrad;
    ctx.fill();
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText('NATURAL LENS', cx, cy - 6);
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = '#687789';
    ctx.fillText(`+${(20 + this.focusFactor * 13).toFixed(0)} D`, cx, cy + 12);
    ctx.restore();

    // Incoming and Refracted Light Rays
    const rayAngles = [-60, -30, 0, 30, 60];
    const objectX = this.focusFactor > 0.5 ? w * 0.12 : w * 0.05;

    ctx.save();
    rayAngles.forEach((offsetY, idx) => {
      ctx.strokeStyle = idx === 2 ? '#E07A5F' : '#5685AC';
      ctx.lineWidth = idx === 2 ? 2.5 : 1.5;
      ctx.globalAlpha = 0.75;

      const lensHitY = cy + offsetY * 0.85;

      // Object -> Lens
      ctx.beginPath();
      if (this.focusFactor > 0.5) {
        // Diverging from near point
        ctx.moveTo(objectX, cy);
        ctx.lineTo(cx - lensHalfW * 0.6, lensHitY);
      } else {
        // Parallel rays from distant source
        ctx.moveTo(objectX, lensHitY);
        ctx.lineTo(cx - lensHalfW * 0.6, lensHitY);
      }
      ctx.stroke();

      // Lens -> Retina Focus
      ctx.beginPath();
      ctx.moveTo(cx + lensHalfW * 0.6, lensHitY);
      ctx.lineTo(retinaX - 8, cy);
      ctx.stroke();
    });
    ctx.restore();

    // Near Target Object Indicator (if near focus)
    if (this.focusFactor > 0.3) {
      ctx.save();
      ctx.font = '22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('📱', objectX, cy);
      ctx.font = 'bold 11px Manrope, Inter, sans-serif';
      ctx.fillStyle = '#172B42';
      ctx.fillText('Near Target', objectX, cy + 24);
      ctx.restore();
    }
  }
}

window.scene05 = new Scene05();
