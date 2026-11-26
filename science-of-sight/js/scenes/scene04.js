/**
 * scene04.js
 * Scene 04: Controlling the Light (Pupil & Iris Reflex Simulator)
 * Real-time canvas simulation of pupillary light reflex (Constriction <-> Dilation).
 * Interactive Bright/Dim toggle cards, continuous Lux slider, and live telemetry.
 */

class Scene04 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.currentDiameterMm = 7.5;
    this.targetDiameterMm = 7.5;
    this.lux = 0.2;
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('pupil-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    // Bind Bright & Dim Buttons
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

    // Bind Lux Slider
    const slider = document.getElementById('lux-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.setLux(val);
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
    const btnDark = document.getElementById('btn-env-dark');
    const btnBright = document.getElementById('btn-env-bright');
    const slider = document.getElementById('lux-slider');

    if (mode === 'dark') {
      this.targetDiameterMm = 7.5;
      this.lux = 0.2;
      if (slider) slider.value = 0.2;
      if (btnDark) btnDark.classList.add('active');
      if (btnBright) btnBright.classList.remove('active');
    } else {
      this.targetDiameterMm = 2.5;
      this.lux = 10000;
      if (slider) slider.value = 10000;
      if (btnDark) btnDark.classList.remove('active');
      if (btnBright) btnBright.classList.add('active');
    }
    this.updateTelemetry();
  }

  setLux(luxVal) {
    this.lux = luxVal;
    const logMin = Math.log10(0.1);
    const logMax = Math.log10(10000);
    const logCur = Math.log10(Math.max(0.1, luxVal));
    const factor = (logCur - logMin) / (logMax - logMin); // 0 (dark) to 1 (bright)
    this.targetDiameterMm = 7.8 - factor * (7.8 - 2.2);

    const btnDark = document.getElementById('btn-env-dark');
    const btnBright = document.getElementById('btn-env-bright');
    if (btnDark && btnBright) {
      btnDark.classList.toggle('active', factor < 0.4);
      btnBright.classList.toggle('active', factor >= 0.4);
    }
    this.updateTelemetry();
  }

  updateTelemetry() {
    const elDiam = document.getElementById('telemetry-pupil-diam');
    const elMuscle = document.getElementById('telemetry-active-muscle');
    const elEffect = document.getElementById('telemetry-pupil-effect');
    const elLuxVal = document.getElementById('lux-readout-val');

    if (elDiam) elDiam.textContent = `~${this.currentDiameterMm.toFixed(1)} mm`;
    if (elLuxVal) {
      elLuxVal.textContent = this.lux < 10 
        ? `Dim Light (${this.lux.toFixed(1)} Lux)` 
        : `Bright Daylight (${Math.round(this.lux)} Lux)`;
    }

    if (this.currentDiameterMm > 5.0) {
      if (elMuscle) elMuscle.textContent = 'Radial Dilator Muscle';
      if (elEffect) {
        elEffect.textContent = 'In dim light, the pupil widens (dilation) to maximize light capture so we can see in low-light environments.';
      }
    } else {
      if (elMuscle) elMuscle.textContent = 'Circular Sphincter Muscle';
      if (elEffect) {
        elEffect.textContent = 'In bright sunlight, the pupil constricts to protect the retina from overwhelming light and sharpen depth of focus.';
      }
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

    // Smooth transition toward target diameter
    this.currentDiameterMm += (this.targetDiameterMm - this.currentDiameterMm) * 0.08;
    this.updateTelemetry();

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
    const maxRadius = Math.min(w, h) * 0.42;

    // Ambient Lighting Background Bloom
    const isBright = this.currentDiameterMm < 5.0;
    const bgGlow = ctx.createRadialGradient(cx, cy, maxRadius * 0.4, cx, cy, maxRadius * 1.5);
    if (isBright) {
      bgGlow.addColorStop(0, 'rgba(224, 122, 95, 0.12)');
      bgGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    } else {
      bgGlow.addColorStop(0, 'rgba(86, 133, 172, 0.10)');
      bgGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    }
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    // Sclera Outer Ring (Soft Ivory/White)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, maxRadius * 1.05, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fill();
    ctx.restore();

    // Iris Base Outer Limbus
    const irisRadius = maxRadius * 0.88;
    const irisGrad = ctx.createRadialGradient(cx, cy, irisRadius * 0.25, cx, cy, irisRadius);
    irisGrad.addColorStop(0, '#172B42');
    irisGrad.addColorStop(0.35, '#2D4A66');
    irisGrad.addColorStop(0.70, '#5685AC');
    irisGrad.addColorStop(0.92, '#70A99E');
    irisGrad.addColorStop(1, '#2D4A66');

    ctx.beginPath();
    ctx.arc(cx, cy, irisRadius, 0, Math.PI * 2);
    ctx.fillStyle = irisGrad;
    ctx.fill();
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Dynamic Pupil Radius based on current diameter (2.2mm -> 0.24, 7.8mm -> 0.65)
    const normalizedDiam = (this.currentDiameterMm - 2.0) / (8.0 - 2.0); // 0 to 1
    const pupilRadius = irisRadius * (0.24 + normalizedDiam * 0.42);

    // Procedural Radial Muscle Fibers adjusting dynamically to pupil size
    ctx.save();
    ctx.translate(cx, cy);
    const fiberCount = 120;
    for (let i = 0; i < fiberCount; i++) {
      const angle = (i / fiberCount) * Math.PI * 2;
      const innerR = pupilRadius * 1.02;
      const outerR = irisRadius * (0.95 + Math.sin(i * 4 + this.time) * 0.015);

      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * innerR, Math.sin(angle) * innerR);
      ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);

      if (i % 6 === 0) {
        ctx.strokeStyle = '#E7F0F6';
        ctx.lineWidth = 1.3;
        ctx.globalAlpha = 0.8;
      } else if (i % 2 === 0) {
        ctx.strokeStyle = '#70A99E';
        ctx.lineWidth = 0.9;
        ctx.globalAlpha = 0.6;
      } else {
        ctx.strokeStyle = '#2D4A66';
        ctx.lineWidth = 0.6;
        ctx.globalAlpha = 0.4;
      }
      ctx.stroke();
    }
    ctx.restore();

    // Pupil Aperture (Dark Navy Void)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, pupilRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#172B42';
    ctx.fill();
    ctx.strokeStyle = '#2D4A66';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Specular Corneal Highlights
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx - pupilRadius * 0.40, cy - pupilRadius * 0.40, 10, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - pupilRadius * 0.15, cy - pupilRadius * 0.15, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fill();
    ctx.restore();

    // Dimension Callout Ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, pupilRadius, 0, Math.PI * 2);
    ctx.strokeStyle = isBright ? '#E07A5F' : '#5685AC';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 6]);
    ctx.stroke();

    ctx.font = 'bold 13px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText(`${this.currentDiameterMm.toFixed(1)} mm`, cx, cy + pupilRadius + 22);
    ctx.restore();
  }
}

window.scene04 = new Scene04();
