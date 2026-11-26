/**
 * scene01.js
 * Scene 01: The Science of Sight (Opening Keynote & Emergence)
 * Renders a clean, elegant, textbook-accurate eye illustration on canvas
 * with soft radial iris fibers, converging light rays, and touch parallax.
 */

class Scene01 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.mouseX = 0;
    this.mouseY = 0;
    this.targetMouseX = 0;
    this.targetMouseY = 0;
    this.time = 0;
    this.isActive = false;
  }

  init() {
    this.canvas = document.getElementById('scene-01-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    // Touch & Mouse parallax
    const handleMove = (clientX, clientY) => {
      const rect = this.canvas.getBoundingClientRect();
      this.targetMouseX = (clientX - rect.left - rect.width / 2) / (rect.width / 2);
      this.targetMouseY = (clientY - rect.top - rect.height / 2) / (rect.height / 2);
    };

    window.addEventListener('mousemove', (e) => handleMove(e.clientX, e.clientY));
    this.canvas.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    const btnStart = document.getElementById('btn-start-keynote');
    if (btnStart) {
      btnStart.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.soundEngine) window.soundEngine.playChime(523.25, 0.18);
        if (window.navigationEngine) window.navigationEngine.goToScene(2);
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

  onEnter() {
    this.isActive = true;
    this.time = 0;
    this.resize();
    this.loop();
  }

  onLeave() {
    this.isActive = false;
    if (this.animId) cancelAnimationFrame(this.animId);
  }

  loop() {
    if (!this.isActive) return;
    this.time += 0.02;
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.06;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.06;

    this.draw();
    this.animId = requestAnimationFrame(() => this.loop());
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.50 + this.mouseX * 12;
    const cy = h * 0.50 + this.mouseY * 12;
    const eyeRadius = Math.min(w, h) * 0.40;

    // Outer subtle guide circles
    ctx.save();
    ctx.strokeStyle = '#E2E5E8';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, eyeRadius * 1.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, eyeRadius * 1.10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Sclera base (Soft ivory white)
    const scleraGrad = ctx.createRadialGradient(cx, cy, eyeRadius * 0.5, cx, cy, eyeRadius);
    scleraGrad.addColorStop(0, '#FFFFFF');
    scleraGrad.addColorStop(0.7, '#F7F9FB');
    scleraGrad.addColorStop(1, '#ECEFF2');

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, eyeRadius * 1.25, eyeRadius * 0.88, 0, 0, Math.PI * 2);
    ctx.fillStyle = scleraGrad;
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Iris Outer Limbus
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, eyeRadius * 0.68, 0, Math.PI * 2);
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    // Iris Base Gradient (Muted Blue / Deep Navy)
    const irisGrad = ctx.createRadialGradient(cx, cy, eyeRadius * 0.18, cx, cy, eyeRadius * 0.66);
    irisGrad.addColorStop(0, '#172B42');
    irisGrad.addColorStop(0.35, '#2D4A66');
    irisGrad.addColorStop(0.70, '#5685AC');
    irisGrad.addColorStop(0.92, '#70A99E');
    irisGrad.addColorStop(1, '#2D4A66');

    ctx.beginPath();
    ctx.arc(cx, cy, eyeRadius * 0.66, 0, Math.PI * 2);
    ctx.fillStyle = irisGrad;
    ctx.fill();

    // Radial Iris Fibers
    ctx.save();
    ctx.translate(cx, cy);
    const fiberCount = 120;
    for (let i = 0; i < fiberCount; i++) {
      const angle = (i / fiberCount) * Math.PI * 2;
      const length = eyeRadius * (0.64 + Math.sin(i * 3 + this.time) * 0.015);
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * (eyeRadius * 0.22), Math.sin(angle) * (eyeRadius * 0.22));
      ctx.lineTo(Math.cos(angle) * length, Math.sin(angle) * length);

      if (i % 8 === 0) {
        ctx.strokeStyle = '#E7F0F6';
        ctx.lineWidth = 1.4;
        ctx.globalAlpha = 0.75;
      } else if (i % 3 === 0) {
        ctx.strokeStyle = '#70A99E';
        ctx.lineWidth = 0.9;
        ctx.globalAlpha = 0.55;
      } else {
        ctx.strokeStyle = '#2D4A66';
        ctx.lineWidth = 0.6;
        ctx.globalAlpha = 0.35;
      }
      ctx.stroke();
    }
    ctx.restore();

    // Pupil (Deep Navy/Black Aperture)
    const pupilRadius = eyeRadius * (0.24 + Math.sin(this.time * 0.8) * 0.015);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, pupilRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#172B42';
    ctx.fill();
    ctx.strokeStyle = '#2D4A66';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Specular Reflection (Clean Textbook Glint)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx - pupilRadius * 0.45, cy - pupilRadius * 0.45, pupilRadius * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - pupilRadius * 0.20, cy - pupilRadius * 0.20, pupilRadius * 0.10, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fill();
    ctx.restore();

    // Incoming Demonstrative Light Rays (Clean Muted Blue & Amber)
    ctx.save();
    for (let r = -2; r <= 2; r++) {
      const rayY = cy + r * 28;
      ctx.strokeStyle = r === 0 ? '#E07A5F' : '#5685AC';
      ctx.lineWidth = r === 0 ? 2 : 1.2;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.moveTo(0, rayY);
      ctx.lineTo(cx - pupilRadius, cy + r * 6);
      ctx.stroke();

      // Traveling photon particle
      const pProgress = ((this.time * 0.6 + r * 0.2) % 1 + 1) % 1;
      const px = pProgress * (cx - pupilRadius);
      const py = rayY + (cy + r * 6 - rayY) * pProgress;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = r === 0 ? '#E07A5F' : '#5685AC';
      ctx.fill();
    }
    ctx.restore();
  }
}

window.scene01 = new Scene01();
