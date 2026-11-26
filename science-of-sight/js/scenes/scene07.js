/**
 * scene07.js
 * Scene 07: Rods vs. Cones
 * Intuitive visual comparison of:
 * - Rods: work in dim light, detect shapes and movement, no colour vision
 * - Cones: work best in brighter conditions, help us see colours and fine details
 */

class Scene07 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.mode = 'cones'; // 'cones' or 'rods'
    this.lightLevel = 1.0; // 1.0 = Brightly lit colourful scene, 0.0 = Dimly lit scene
    this.targetLightLevel = 1.0;
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('retina-micro-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    const btnCones = document.getElementById('btn-retina-cones');
    const btnRods = document.getElementById('btn-retina-rods');

    if (btnCones) {
      btnCones.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setMode('cones');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    if (btnRods) {
      btnRods.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setMode('rods');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const slider = document.getElementById('retina-light-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.targetLightLevel = val;
        this.mode = val >= 0.5 ? 'cones' : 'rods';
        this.updateUI();
      });
    }

    const btnTrigger = document.getElementById('btn-trigger-photon');
    if (btnTrigger) {
      btnTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextMode = this.mode === 'cones' ? 'rods' : 'cones';
        this.setMode(nextMode);
        if (window.soundEngine) window.soundEngine.playChime(nextMode === 'cones' ? 880 : 440, 0.12);
      });
    }

    this.canvas.addEventListener('click', (e) => {
      e.stopPropagation();
      const nextMode = this.mode === 'cones' ? 'rods' : 'cones';
      this.setMode(nextMode);
      if (window.soundEngine) window.soundEngine.playChime(nextMode === 'cones' ? 880 : 440, 0.12);
    });
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : 750;
    const h = parent ? parent.clientHeight : 520;
    this.canvas.width = (w || 750) * (window.devicePixelRatio || 1);
    this.canvas.height = (h || 520) * (window.devicePixelRatio || 1);
  }

  setMode(m) {
    this.mode = m;
    this.targetLightLevel = m === 'cones' ? 1.0 : 0.0;

    const slider = document.getElementById('retina-light-slider');
    if (slider) slider.value = this.targetLightLevel;

    this.updateUI();
  }

  updateUI() {
    const btnCones = document.getElementById('btn-retina-cones');
    const btnRods = document.getElementById('btn-retina-rods');
    const elDesc = document.getElementById('retina-mode-desc');
    const elLabel = document.getElementById('retina-light-label');

    if (btnCones && btnRods) {
      btnCones.classList.toggle('active', this.mode === 'cones');
      btnRods.classList.toggle('active', this.mode === 'rods');
    }

    if (elLabel) {
      if (this.targetLightLevel > 0.65) {
        elLabel.textContent = '☀️ Brightly Lit Scene (Cones Active)';
      } else if (this.targetLightLevel > 0.3) {
        elLabel.textContent = '🌅 Dimming Light (Transition)';
      } else {
        elLabel.textContent = '🌙 Dimly Lit Scene (Rods Active)';
      }
    }

    if (elDesc) {
      if (this.mode === 'cones') {
        elDesc.innerHTML = "<strong>CONES:</strong> Work best in brighter conditions. They help us see rich colours and fine details.";
      } else {
        elDesc.innerHTML = "<strong>RODS:</strong> Help us see in dim light and are important for detecting shapes and movement, but they do not provide colour vision.";
      }
    }
  }

  onEnter() {
    this.isActive = true;
    this.time = 0;
    this.resize();
    this.setMode('cones');
    this.loop();
  }

  onLeave() {
    this.isActive = false;
    if (this.animId) cancelAnimationFrame(this.animId);
  }

  loop() {
    if (!this.isActive) return;
    this.time += 0.02;
    this.lightLevel += (this.targetLightLevel - this.lightLevel) * 0.08;
    this.draw();
    this.animId = requestAnimationFrame(() => this.loop());
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const topH = h * 0.42;

    // Divider
    ctx.save();
    ctx.strokeStyle = '#E2E5E8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.05, topH);
    ctx.lineTo(w * 0.95, topH);
    ctx.stroke();
    ctx.restore();

    const isConesActive = this.lightLevel > 0.45;
    const isRodsActive = this.lightLevel <= 0.55;
    const cellBaseY = topH * 0.78;

    // 1. CONE CELL ILLUSTRATION
    const coneX = w * 0.28;
    ctx.save();
    ctx.translate(coneX, cellBaseY);
    if (isConesActive) {
      ctx.fillStyle = 'rgba(231, 240, 246, 0.7)';
      ctx.beginPath();
      ctx.roundRect(-90, -120, 180, 145, 12);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.moveTo(0, -98);
    ctx.lineTo(-22, -32);
    ctx.lineTo(22, -32);
    ctx.closePath();
    ctx.fillStyle = isConesActive ? '#5685AC' : '#94A3B8';
    ctx.fill();
    ctx.strokeStyle = '#172B42';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -14, 15, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 13px Manrope, Inter, sans-serif';
    ctx.fillStyle = isConesActive ? '#172B42' : '#687789';
    ctx.textAlign = 'center';
    ctx.fillText('☀️ CONES', 0, -106);
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = '#687789';
    ctx.fillText('Bright light • Colour & detail', 0, 16);
    ctx.restore();

    // 2. ROD CELL ILLUSTRATION
    const rodX = w * 0.72;
    ctx.save();
    ctx.translate(rodX, cellBaseY);
    if (isRodsActive) {
      ctx.fillStyle = 'rgba(231, 240, 246, 0.7)';
      ctx.beginPath();
      ctx.roundRect(-90, -120, 180, 145, 12);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.roundRect(-13, -98, 26, 66, 6);
    ctx.fillStyle = isRodsActive ? '#70A99E' : '#94A3B8';
    ctx.fill();
    ctx.strokeStyle = '#172B42';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -14, 15, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 13px Manrope, Inter, sans-serif';
    ctx.fillStyle = isRodsActive ? '#172B42' : '#687789';
    ctx.textAlign = 'center';
    ctx.fillText('🌙 RODS', 0, -106);
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = '#687789';
    ctx.fillText('Dim light • Shapes & movement', 0, 16);
    ctx.restore();

    // BOTTOM: INTUITIVE SCENE COMPARISON (Brightly Lit Colourful vs Dimly Lit)
    const simY = topH + 18;
    const simH = h - simY - 14;
    const simW = w * 0.90;
    const simX = (w - simW) / 2;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(simX, simY, simW, simH, 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E5E8';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.clip();

    // Sky/Backdrop interpolates from bright soft blue to dim charcoal-grey
    const skyR = Math.round(231 * this.lightLevel + 38 * (1 - this.lightLevel));
    const skyG = Math.round(240 * this.lightLevel + 44 * (1 - this.lightLevel));
    const skyB = Math.round(248 * this.lightLevel + 52 * (1 - this.lightLevel));
    ctx.fillStyle = `rgb(${skyR}, ${skyG}, ${skyB})`;
    ctx.fillRect(simX, simY, simW, simH);

    // Draw a colourful flower & apple scene that desaturates smoothly in dim light
    const objCx = simX + simW * 0.50;
    const objCy = simY + simH * 0.58;

    // Gentle movement in dim light to subtly illustrate motion sensitivity
    const sway = (1 - this.lightLevel) * Math.sin(this.time * 1.5) * 4;

    // Leafy Branch
    const brR = Math.round(115 * this.lightLevel + 70 * (1 - this.lightLevel));
    const brG = Math.round(85 * this.lightLevel + 70 * (1 - this.lightLevel));
    const brB = Math.round(60 * this.lightLevel + 70 * (1 - this.lightLevel));
    ctx.strokeStyle = `rgb(${brR}, ${brG}, ${brB})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(objCx - 130, objCy - 15 + sway);
    ctx.quadraticCurveTo(objCx, objCy - 35 + sway, objCx + 130, objCy - 10 + sway);
    ctx.stroke();

    // Green Leaf
    const lfR = Math.round(82 * this.lightLevel + 95 * (1 - this.lightLevel));
    const lfG = Math.round(168 * this.lightLevel + 95 * (1 - this.lightLevel));
    const lfB = Math.round(120 * this.lightLevel + 95 * (1 - this.lightLevel));
    ctx.fillStyle = `rgb(${lfR}, ${lfG}, ${lfB})`;
    ctx.beginPath();
    ctx.ellipse(objCx - 16, objCy - 52 + sway, 24, 11, -Math.PI * 0.18, 0, Math.PI * 2);
    ctx.fill();

    // Bright Apple (Colourful in bright light, greyscale in dim light)
    const apR = Math.round(224 * this.lightLevel + 115 * (1 - this.lightLevel));
    const apG = Math.round(92 * this.lightLevel + 115 * (1 - this.lightLevel));
    const apB = Math.round(78 * this.lightLevel + 115 * (1 - this.lightLevel));
    ctx.fillStyle = `rgb(${apR}, ${apG}, ${apB})`;
    ctx.beginPath();
    ctx.arc(objCx - 16, objCy + sway, 38, 0, Math.PI * 2);
    ctx.arc(objCx + 16, objCy + sway, 38, 0, Math.PI * 2);
    ctx.fill();

    // Top Status Banner
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.fillRect(simX, simY, simW, 36);
    ctx.strokeStyle = '#E2E5E8';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(simX, simY + 36);
    ctx.lineTo(simX + simW, simY + 36);
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = this.lightLevel > 0.5 ? '#172B42' : '#5685AC';
    ctx.fillText(
      this.lightLevel > 0.5
        ? '☀️ BRIGHTLY LIT SCENE — Cones let us see colours & fine details'
        : '🌙 DIMLY LIT SCENE — Rods detect shapes & movement without colour',
      objCx,
      simY + 23
    );
    ctx.restore();
  }
}

window.scene07 = new Scene07();
