/**
 * scene04.js
 * Scene 04: Controlling the Light (Pupil & Iris Simulator)
 * Demonstrates how the pupil becomes smaller in bright light and larger in dim light.
 * Avoids unnecessary numerical measurements and advanced muscle terminology.
 */

class Scene04 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.currentScale = 0.85; // 0.0 (smallest) to 1.0 (largest)
    this.targetScale = 0.85;
    this.lightLevel = 0.15; // 0 (dark) to 1 (bright)
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('pupil-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    const btnBright = document.getElementById('btn-env-bright');
    if (btnBright) {
      btnBright.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setEnvironment('bright');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const btnDark = document.getElementById('btn-env-dark');
    if (btnDark) {
      btnDark.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setEnvironment('dark');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const slider = document.getElementById('lux-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.setBrightness(val);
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

  setEnvironment(mode) {
    const slider = document.getElementById('lux-slider');
    if (mode === 'dark') {
      this.lightLevel = 0.1;
      this.targetScale = 0.90;
      if (slider) slider.value = 0.1;
    } else {
      this.lightLevel = 0.95;
      this.targetScale = 0.15;
      if (slider) slider.value = 0.95;
    }
    this.updateUI();
  }

  setBrightness(val) {
    this.lightLevel = val;
    this.targetScale = 0.95 - val * 0.80; // Bright -> small pupil, Dim -> large pupil
    this.updateUI();
  }

  updateUI() {
    const btnDark = document.getElementById('btn-env-dark');
    const btnBright = document.getElementById('btn-env-bright');
    const elState = document.getElementById('telemetry-pupil-diam');
    const elRole = document.getElementById('telemetry-active-muscle');
    const elEffect = document.getElementById('telemetry-pupil-effect');
    const elReadout = document.getElementById('lux-readout-val');

    const isBright = this.lightLevel >= 0.5;

    if (btnDark && btnBright) {
      btnDark.classList.toggle('active', !isBright);
      btnBright.classList.toggle('active', isBright);
    }

    if (elReadout) {
      elReadout.textContent = isBright ? '☀️ Bright Environment' : '🌙 Dim Environment';
    }

    if (elState) {
      elState.textContent = isBright ? 'Smaller Pupil' : 'Larger Pupil';
    }
    if (elRole) {
      elRole.textContent = isBright ? 'Limits incoming light' : 'Lets in more light';
    }
    if (elEffect) {
      elEffect.textContent = isBright
        ? 'In bright light, the coloured iris closes inward so the pupil becomes smaller, protecting the eye from glare.'
        : 'In dim light, the iris opens outward so the pupil becomes larger, letting in as much light as possible.';
    }
  }

  onEnter() {
    this.isActive = true;
    this.resize();
    this.setEnvironment('dark');
    this.loop();
  }

  onLeave() {
    this.isActive = false;
    if (this.animId) cancelAnimationFrame(this.animId);
  }

  loop() {
    if (!this.isActive) return;
    this.time += 0.02;
    this.currentScale += (this.targetScale - this.currentScale) * 0.09;
    this.draw();
    this.animId = requestAnimationFrame(() => this.loop());
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxRadius = Math.min(w, h) * 0.40;
    const isBright = this.lightLevel >= 0.5;

    // Subtle Background Lighting Indicator
    const bgGlow = ctx.createRadialGradient(cx, cy, maxRadius * 0.4, cx, cy, maxRadius * 1.45);
    bgGlow.addColorStop(0, isBright ? 'rgba(224, 122, 95, 0.14)' : 'rgba(23, 43, 66, 0.08)');
    bgGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    // Outer Eye (Sclera)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, maxRadius * 1.05, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 3;
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Coloured Iris
    const irisRadius = maxRadius * 0.86;
    const irisGrad = ctx.createRadialGradient(cx, cy, irisRadius * 0.2, cx, cy, irisRadius);
    irisGrad.addColorStop(0, '#2D4A66');
    irisGrad.addColorStop(0.65, '#5685AC');
    irisGrad.addColorStop(0.95, '#70A99E');
    irisGrad.addColorStop(1, '#2D4A66');

    ctx.beginPath();
    ctx.arc(cx, cy, irisRadius, 0, Math.PI * 2);
    ctx.fillStyle = irisGrad;
    ctx.fill();
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dynamic Pupil Size
    const pupilRadius = irisRadius * (0.20 + this.currentScale * 0.46);

    // Radial Iris Texture Lines
    ctx.save();
    ctx.translate(cx, cy);
    const fiberCount = 96;
    for (let i = 0; i < fiberCount; i++) {
      const angle = (i / fiberCount) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * (pupilRadius + 2), Math.sin(angle) * (pupilRadius + 2));
      ctx.lineTo(Math.cos(angle) * (irisRadius * 0.94), Math.sin(angle) * (irisRadius * 0.94));
      ctx.strokeStyle = i % 4 === 0 ? 'rgba(231, 240, 246, 0.55)' : 'rgba(23, 43, 66, 0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();

    // Pupil Opening (Black/Deep Navy)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, pupilRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#172B42';
    ctx.fill();
    ctx.restore();

    // Clean Specular Highlight
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx - pupilRadius * 0.38, cy - pupilRadius * 0.38, Math.max(5, pupilRadius * 0.16), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fill();
    ctx.restore();

    // Clear Label Below Eye
    ctx.save();
    ctx.font = 'bold 14px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText(isBright ? 'BRIGHT LIGHT → SMALLER PUPIL' : 'DIM LIGHT → LARGER PUPIL', cx, cy + maxRadius * 1.18);
    ctx.restore();
  }
}

window.scene04 = new Scene04();
