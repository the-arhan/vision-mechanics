/**
 * scene07.js
 * Scene 07: Rods vs. Cones — Night Vision vs. Color Vision
 * Intuitive, classroom-friendly visual simulator showing:
 * 1. Illustrated comparison of a Rod Cell (Night Vision) vs. a Cone Cell (Color Camera)
 * 2. Live interactive vision simulator (Vibrant Daylight Color <-> Low-light Monochrome Night Vision)
 */

class Scene07 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.mode = 'cones'; // 'cones' or 'rods'
    this.lightLevel = 1.0; // 1.0 = Bright Daylight (Color), 0.0 = Pitch Dark (B&W)
    this.targetLightLevel = 1.0;
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('retina-micro-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    // Mode Selector Buttons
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

    // Light Level Slider
    const slider = document.getElementById('retina-light-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.targetLightLevel = val;
        this.updateModeFromSlider(val);
      });
    }

    // Toggle Button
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

  updateModeFromSlider(val) {
    this.mode = val >= 0.5 ? 'cones' : 'rods';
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
      if (this.targetLightLevel > 0.7) {
        elLabel.textContent = '☀️ Bright Daylight (100% Color)';
      } else if (this.targetLightLevel > 0.3) {
        elLabel.textContent = '🌅 Dusk / Twilight (Fading Color)';
      } else {
        elLabel.textContent = '🌙 Dark Night (100% Black & White)';
      }
    }

    if (elDesc) {
      if (this.mode === 'cones') {
        elDesc.innerHTML = "<strong>CONE CELLS (THE 4K COLOR CAMERA):</strong> Packed tightly in the very center of your eye (the fovea). They require bright light to activate, giving you razor-sharp 20/20 vision and rich color across Red, Green, and Blue wavelengths.";
      } else {
        elDesc.innerHTML = "<strong>ROD CELLS (NIGHT VISION GOGGLES):</strong> Spread all around the edges of your retina. They are over 1,000 times more sensitive than cones and can detect a single photon, but they cannot see color at all.";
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

    // Smooth transition toward target light level
    this.lightLevel += (this.targetLightLevel - this.lightLevel) * 0.08;

    this.draw();
    this.animId = requestAnimationFrame(() => this.loop());
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    // =========================================================================
    // TOP HALF: THE TWO CELL HEROES (ANATOMY COMPARISON)
    // =========================================================================
    const topH = h * 0.44;

    // Divider line between top and bottom
    ctx.save();
    ctx.strokeStyle = '#E2E5E8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.05, topH);
    ctx.lineTo(w * 0.95, topH);
    ctx.stroke();
    ctx.restore();

    // 1. LEFT HERO: CONE CELL (The Color Camera)
    const coneX = w * 0.28;
    const cellBaseY = topH * 0.76;
    const isConesActive = this.lightLevel > 0.4;

    ctx.save();
    ctx.translate(coneX, cellBaseY);

    // Subtle Highlight Box if active
    if (isConesActive) {
      ctx.fillStyle = 'rgba(231, 240, 246, 0.6)';
      ctx.beginPath();
      ctx.roundRect(-75, -125, 150, 140, 10);
      ctx.fill();
    }

    // Cone Cell Body (Tapered triangle with RGB color stripes)
    const coneGrad = ctx.createLinearGradient(0, -105, 0, -35);
    coneGrad.addColorStop(0, '#E07A5F'); // Red
    coneGrad.addColorStop(0.5, '#70A99E'); // Green
    coneGrad.addColorStop(1, '#5685AC'); // Blue

    ctx.beginPath();
    ctx.moveTo(0, -110);
    ctx.lineTo(-24, -35);
    ctx.lineTo(24, -35);
    ctx.closePath();
    ctx.fillStyle = isConesActive ? coneGrad : '#94A3B8';
    ctx.fill();
    ctx.strokeStyle = '#172B42';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Nucleus Bulb at base
    ctx.beginPath();
    ctx.arc(0, -15, 18, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -15, 9, 0, Math.PI * 2);
    ctx.fillStyle = isConesActive ? '#5685AC' : '#64748B';
    ctx.fill();

    // Cone Labels
    ctx.font = 'bold 13px Manrope, Inter, sans-serif';
    ctx.fillStyle = isConesActive ? '#172B42' : '#687789';
    ctx.textAlign = 'center';
    ctx.fillText('☀️ CONE CELL', 0, -118);

    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = isConesActive ? '#5685AC' : '#8E9BAA';
    ctx.fillText('6M • 4K Color Camera', 0, 14);
    ctx.restore();

    // 2. RIGHT HERO: ROD CELL (The Night Vision Goggles)
    const rodX = w * 0.72;
    const isRodsActive = this.lightLevel <= 0.6;

    ctx.save();
    ctx.translate(rodX, cellBaseY);

    if (isRodsActive) {
      ctx.fillStyle = 'rgba(231, 240, 246, 0.6)';
      ctx.beginPath();
      ctx.roundRect(-75, -125, 150, 140, 10);
      ctx.fill();
    }

    // Rod Cell Body (Slender cylindrical capsule)
    ctx.beginPath();
    ctx.roundRect(-14, -110, 28, 75, 6);
    ctx.fillStyle = isRodsActive ? '#5685AC' : '#94A3B8';
    ctx.fill();
    ctx.strokeStyle = '#172B42';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Horizontal Disc Lines
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.2;
    for (let dy = -100; dy < -40; dy += 8) {
      ctx.beginPath();
      ctx.moveTo(-10, dy);
      ctx.lineTo(10, dy);
      ctx.stroke();
    }

    // Nucleus Bulb
    ctx.beginPath();
    ctx.arc(0, -15, 18, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#172B42';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -15, 9, 0, Math.PI * 2);
    ctx.fillStyle = isRodsActive ? '#E07A5F' : '#64748B';
    ctx.fill();

    // Rod Labels
    ctx.font = 'bold 13px Manrope, Inter, sans-serif';
    ctx.fillStyle = isRodsActive ? '#172B42' : '#687789';
    ctx.textAlign = 'center';
    ctx.fillText('🌙 ROD CELL', 0, -118);

    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = isRodsActive ? '#E07A5F' : '#8E9BAA';
    ctx.fillText('120M • Night Vision Goggles', 0, 14);
    ctx.restore();

    // =========================================================================
    // BOTTOM HALF: LIVE VISION SIMULATOR (HOW CLASSMATES SEE THE WORLD)
    // =========================================================================
    const simY = topH + 20;
    const simH = h - simY - 16;
    const simW = w * 0.90;
    const simX = (w - simW) / 2;

    ctx.save();
    // Container Frame
    ctx.beginPath();
    ctx.roundRect(simX, simY, simW, simH, 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E5E8';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.clip(); // Clip within screen

    // Background Sky / Room (Interpolates from soft bright sky to dark room)
    const colorSky = `rgb(${Math.round(231 - (1 - this.lightLevel) * 190)}, ${Math.round(240 - (1 - this.lightLevel) * 190)}, ${Math.round(246 - (1 - this.lightLevel) * 190)})`;
    ctx.fillStyle = colorSky;
    ctx.fillRect(simX, simY, simW, simH);

    // Draw Demonstrative Test Object (A Beautiful Vibrant Apple on Branch)
    const objCx = simX + simW * 0.50;
    const objCy = simY + simH * 0.56;

    // Branch
    ctx.strokeStyle = `rgb(${Math.round(139 * this.lightLevel + 60 * (1 - this.lightLevel))}, ${Math.round(69 * this.lightLevel + 60 * (1 - this.lightLevel))}, ${Math.round(19 * this.lightLevel + 60 * (1 - this.lightLevel))})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(objCx - 140, objCy - 20);
    ctx.quadraticCurveTo(objCx, objCy - 40, objCx + 140, objCy - 10);
    ctx.stroke();

    // Green Leaf
    const leafR = Math.round(76 * this.lightLevel + 90 * (1 - this.lightLevel));
    const leafG = Math.round(175 * this.lightLevel + 90 * (1 - this.lightLevel));
    const leafB = Math.round(80 * this.lightLevel + 90 * (1 - this.lightLevel));
    ctx.fillStyle = `rgb(${leafR}, ${leafG}, ${leafB})`;
    ctx.beginPath();
    ctx.ellipse(objCx - 15, objCy - 58, 26, 12, -Math.PI * 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Apple Body (Vibrant Red in Day -> Soft Grey at Night)
    const redVal = Math.round(224 * this.lightLevel + 110 * (1 - this.lightLevel));
    const greenVal = Math.round(70 * this.lightLevel + 110 * (1 - this.lightLevel));
    const blueVal = Math.round(60 * this.lightLevel + 110 * (1 - this.lightLevel));

    ctx.fillStyle = `rgb(${redVal}, ${greenVal}, ${blueVal})`;
    ctx.beginPath();
    ctx.arc(objCx - 20, objCy, 42, 0, Math.PI * 2);
    ctx.arc(objCx + 20, objCy, 42, 0, Math.PI * 2);
    ctx.fill();

    // Apple Specular Highlight
    ctx.fillStyle = `rgba(255, 255, 255, ${0.4 + this.lightLevel * 0.4})`;
    ctx.beginPath();
    ctx.ellipse(objCx - 24, objCy - 16, 10, 16, Math.PI * 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Status Banner across top of simulation
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillRect(simX, simY, simW, 36);
    ctx.strokeStyle = '#E2E5E8';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(simX, simY + 36);
    ctx.lineTo(simX + simW, simY + 36);
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.textAlign = 'center';
    if (this.lightLevel > 0.5) {
      ctx.fillStyle = '#172B42';
      ctx.fillText(`☀️ DAYLIGHT VISION (CONES ACTIVE) — Crisp Detail & Vibrant Color`, objCx, simY + 23);
    } else {
      ctx.fillStyle = '#5685AC';
      ctx.fillText(`🌙 NIGHT VISION (RODS ACTIVE) — Color Disappears, Black & White Only`, objCx, simY + 23);
    }
    ctx.restore();
  }
}

window.scene07 = new Scene07();
