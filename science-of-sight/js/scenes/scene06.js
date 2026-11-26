/**
 * scene06.js
 * Scene 06: How an Image is Formed
 * Clean ray diagram showing light rays entering the eye, converging towards the retina,
 * and forming a real, inverted, and smaller image on the retina.
 */

class Scene06 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.isDragging = false;
    this.viewMode = 'diagram';
    this.objectDistance = 320;
    this.objectHeight = 110;
    this.focalLength = 155;
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('ray-tracing-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    this.canvas.addEventListener('mousedown', (e) => this.handlePointerDown(e));
    window.addEventListener('mousemove', (e) => this.handlePointerMove(e));
    window.addEventListener('mouseup', () => this.handlePointerUp());

    this.canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) this.handlePointerDown(e.touches[0]);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) this.handlePointerMove(e.touches[0]);
    }, { passive: true });
    window.addEventListener('touchend', () => this.handlePointerUp());

    const btnDiagram = document.getElementById('btn-mode-ray-diagram');
    const btnAnatomy = document.getElementById('btn-mode-eye-anatomy');

    if (btnDiagram) {
      btnDiagram.addEventListener('click', (e) => {
        e.stopPropagation();
        this.viewMode = 'diagram';
        btnDiagram.classList.add('active');
        if (btnAnatomy) btnAnatomy.classList.remove('active');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    if (btnAnatomy) {
      btnAnatomy.addEventListener('click', (e) => {
        e.stopPropagation();
        this.viewMode = 'anatomy';
        btnAnatomy.classList.add('active');
        if (btnDiagram) btnDiagram.classList.remove('active');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const btnReplay = document.getElementById('btn-replay-rays');
    if (btnReplay) {
      btnReplay.addEventListener('click', (e) => {
        e.stopPropagation();
        this.time = 0;
        if (window.soundEngine) window.soundEngine.playChime(659.25, 0.15);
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

  handlePointerDown(e) {
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const mx = (e.clientX - rect.left) * scaleX;
    const opticalCenterX = this.canvas.width * 0.48;
    const objX = opticalCenterX - this.objectDistance;

    if (Math.abs(mx - objX) < 60) {
      this.isDragging = true;
    }
  }

  handlePointerMove(e) {
    if (!this.isDragging) return;
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const mx = (e.clientX - rect.left) * scaleX;
    const opticalCenterX = this.canvas.width * 0.48;

    const newDist = opticalCenterX - mx;
    this.objectDistance = Math.max(220, Math.min(440, newDist));
  }

  handlePointerUp() {
    this.isDragging = false;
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
    this.time += 0.025;
    this.draw();
    this.animId = requestAnimationFrame(() => this.loop());
  }

  drawUprightCandleOrTree(ctx, x, baseY, height, inverted = false) {
    ctx.save();
    ctx.translate(x, baseY);
    if (inverted) ctx.scale(1, -1);

    // Stem / Trunk
    ctx.strokeStyle = '#172B42';
    ctx.lineWidth = Math.max(2.5, Math.abs(height) * 0.045);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -Math.abs(height) * 0.72);
    ctx.stroke();

    // Distinct bright top (flower/flame) so inversion is 100% obvious!
    ctx.beginPath();
    ctx.arc(0, -Math.abs(height) * 0.85, Math.max(6, Math.abs(height) * 0.16), 0, Math.PI * 2);
    ctx.fillStyle = '#E07A5F';
    ctx.fill();
    ctx.strokeStyle = '#172B42';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cy = h * 0.50;
    const opticalCenterX = w * 0.48;

    const do_val = this.objectDistance;
    const f_val = this.focalLength;
    const di_val = (f_val * do_val) / (do_val - f_val);
    const mag = -di_val / do_val;
    const hi_val = this.objectHeight * mag;

    const objX = opticalCenterX - do_val;
    const imgX = opticalCenterX + di_val;

    // Optical Center Line
    ctx.save();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(w * 0.04, cy);
    ctx.lineTo(w * 0.96, cy);
    ctx.stroke();
    ctx.restore();

    // Optional Eye Silhouette Overlay
    if (this.viewMode === 'anatomy') {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(opticalCenterX + 100, cy, 185, 155, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#F7F9FB';
      ctx.fill();
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // Retina Screen
    ctx.save();
    ctx.strokeStyle = '#E07A5F';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(imgX + 170, cy, 200, Math.PI * 0.80, Math.PI * 1.20);
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#E07A5F';
    ctx.textAlign = 'center';
    ctx.fillText('RETINA', imgX, cy - 125);
    ctx.restore();

    // Eye's Lens System
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(opticalCenterX, cy - 130);
    ctx.quadraticCurveTo(opticalCenterX - 24, cy, opticalCenterX, cy + 130);
    ctx.quadraticCurveTo(opticalCenterX + 24, cy, opticalCenterX, cy - 130);
    ctx.closePath();
    ctx.fillStyle = 'rgba(86, 133, 172, 0.25)';
    ctx.fill();
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#5685AC';
    ctx.textAlign = 'center';
    ctx.fillText('EYE LENS', opticalCenterX, cy - 142);
    ctx.restore();

    // Upright Object (Top is coral circle)
    const objTopY = cy - this.objectHeight;
    this.drawUprightCandleOrTree(ctx, objX, cy, this.objectHeight, false);

    ctx.save();
    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText('UPRIGHT OBJECT', objX, cy + 24);
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = '#687789';
    ctx.fillText('(Drag left/right)', objX, cy + 40);
    ctx.restore();

    // Inverted Smaller Image on Retina (Top is now at the BOTTOM)
    const imgTipY = cy - hi_val;
    this.drawUprightCandleOrTree(ctx, imgX, cy, hi_val, true);

    ctx.save();
    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#E07A5F';
    ctx.textAlign = 'center';
    ctx.fillText('SMALLER &', imgX, cy - 26);
    ctx.fillText('UPSIDE DOWN', imgX, cy - 11);
    ctx.restore();

    // Light Rays Crossing Through Lens
    ctx.save();
    // Top Ray (from top of object -> bends -> hits bottom of inverted image)
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(objX, objTopY);
    ctx.lineTo(opticalCenterX, objTopY);
    ctx.lineTo(imgX, imgTipY);
    ctx.stroke();

    // Center Ray (straight through lens center -> hits bottom of inverted image)
    ctx.strokeStyle = '#70A99E';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(objX, objTopY);
    ctx.lineTo(opticalCenterX, cy);
    ctx.lineTo(imgX, imgTipY);
    ctx.stroke();

    // Base Ray (from base along axis)
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(objX, cy);
    ctx.lineTo(imgX, cy);
    ctx.stroke();
    ctx.restore();

    // Animated light pulse
    ctx.save();
    const pProg = (this.time * 0.45) % 1;
    const p2x = objX + (imgX - objX) * pProg;
    const p2y = objTopY + (imgTipY - objTopY) * pProg;
    ctx.beginPath();
    ctx.arc(p2x, p2y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#E07A5F';
    ctx.fill();
    ctx.restore();
  }
}

window.scene06 = new Scene06();
