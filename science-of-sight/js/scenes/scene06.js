/**
 * scene06.js
 * Scene 06: How an Image is Formed (Ray Tracing Engine)
 * Optical ray tracing simulator showing real, inverted retinal image formation,
 * touch-draggable object distance, and ray diagram vs anatomy overlay toggle.
 */

class Scene06 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.isDragging = false;
    this.viewMode = 'diagram'; // 'diagram' or 'anatomy'
    this.objectDistance = 330; // pixels from optical center (do)
    this.objectHeight = 110;   // pixels (ho)
    this.focalLength = 160;    // pixels (f)
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('ray-tracing-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    // Mouse drag for object distance
    this.canvas.addEventListener('mousedown', (e) => this.handlePointerDown(e));
    window.addEventListener('mousemove', (e) => this.handlePointerMove(e));
    window.addEventListener('mouseup', () => this.handlePointerUp());

    // Touch support for dragging object
    this.canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) this.handlePointerDown(e.touches[0]);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) this.handlePointerMove(e.touches[0]);
    }, { passive: true });
    window.addEventListener('touchend', () => this.handlePointerUp());

    // View Mode Toggle (Diagram vs Anatomy)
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
    const opticalCenterX = this.canvas.width * 0.50;
    const objX = opticalCenterX - this.objectDistance;

    if (Math.abs(mx - objX) < 55) {
      this.isDragging = true;
    }
  }

  handlePointerMove(e) {
    if (!this.isDragging) return;
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const mx = (e.clientX - rect.left) * scaleX;
    const opticalCenterX = this.canvas.width * 0.50;

    const newDist = opticalCenterX - mx;
    this.objectDistance = Math.max(220, Math.min(460, newDist));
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

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cy = h * 0.50;
    const opticalCenterX = w * 0.50;

    // Optical Calculations
    const do_val = this.objectDistance;
    const f_val = this.focalLength;
    const di_val = (f_val * do_val) / (do_val - f_val);
    const mag = -di_val / do_val;
    const hi_val = this.objectHeight * mag;

    const objX = opticalCenterX - do_val;
    const imgX = opticalCenterX + di_val;
    const focalX = opticalCenterX + f_val;

    // Optical Axis
    ctx.save();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(w * 0.04, cy);
    ctx.lineTo(w * 0.96, cy);
    ctx.stroke();

    ctx.font = 'bold 11px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#8E9BAA';
    ctx.fillText('OPTICAL AXIS', w * 0.05, cy - 8);
    ctx.restore();

    // Eye Anatomy Overlay if selected
    if (this.viewMode === 'anatomy') {
      ctx.save();
      // Outer eyeball silhouette
      ctx.beginPath();
      ctx.ellipse(opticalCenterX + 95, cy, 190, 160, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#F7F9FB';
      ctx.fill();
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Cornea Dome
      ctx.beginPath();
      ctx.arc(opticalCenterX - 35, cy, 135, Math.PI * 0.82, Math.PI * 1.18);
      ctx.strokeStyle = '#5685AC';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.font = 'bold 11px Manrope, Inter, sans-serif';
      ctx.fillStyle = '#5685AC';
      ctx.fillText('CORNEA (~43 D)', opticalCenterX - 60, cy - 145);
      ctx.restore();
    }

    // Retina Surface (Screen)
    ctx.save();
    ctx.strokeStyle = '#E07A5F';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(imgX + 180, cy, 220, Math.PI * 0.80, Math.PI * 1.20);
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#E07A5F';
    ctx.textAlign = 'center';
    ctx.fillText('RETINA (SCREEN)', imgX, cy - 130);
    ctx.restore();

    // Equivalent Lens System (~60 Diopters)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(opticalCenterX, cy - 140);
    ctx.quadraticCurveTo(opticalCenterX - 24, cy, opticalCenterX, cy + 140);
    ctx.quadraticCurveTo(opticalCenterX + 24, cy, opticalCenterX, cy - 140);
    ctx.closePath();
    ctx.fillStyle = 'rgba(86, 133, 172, 0.25)';
    ctx.fill();
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Nodal Center
    ctx.beginPath();
    ctx.arc(opticalCenterX, cy, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#172B42';
    ctx.fill();
    ctx.font = 'bold 11px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.fillText('Nodal Center', opticalCenterX + 10, cy - 8);

    // Focal Point F'
    ctx.beginPath();
    ctx.arc(focalX, cy, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#E07A5F';
    ctx.fill();
    ctx.fillStyle = '#E07A5F';
    ctx.fillText("F' (Focal Point)", focalX - 20, cy + 20);
    ctx.restore();

    // Upright Object (Candle / Tree Arrow)
    ctx.save();
    const objTopY = cy - this.objectHeight;

    // Draggable indicator circle
    ctx.beginPath();
    ctx.arc(objX, objTopY - 26, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#E7F0F6';
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#172B42';
    ctx.fillText('↔', objX, objTopY - 26);

    // Object Arrow Body
    ctx.strokeStyle = '#172B42';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(objX, cy);
    ctx.lineTo(objX, objTopY);
    ctx.stroke();

    // Arrowhead
    ctx.beginPath();
    ctx.moveTo(objX - 10, objTopY + 12);
    ctx.lineTo(objX, objTopY);
    ctx.lineTo(objX + 10, objTopY + 12);
    ctx.strokeStyle = '#172B42';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#172B42';
    ctx.textAlign = 'center';
    ctx.fillText('OBJECT', objX, cy + 22);
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = '#687789';
    ctx.fillText('(Drag to test)', objX, cy + 38);
    ctx.restore();

    // Retinal Image (Inverted & Real)
    ctx.save();
    const imgTipY = cy - hi_val; // hi_val is negative => imgTipY is below cy

    ctx.strokeStyle = '#E07A5F';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(imgX, cy);
    ctx.lineTo(imgX, imgTipY);
    ctx.stroke();

    // Inverted Arrowhead pointing downwards
    ctx.beginPath();
    ctx.moveTo(imgX - 8, imgTipY - 12);
    ctx.lineTo(imgX, imgTipY);
    ctx.lineTo(imgX + 8, imgTipY - 12);
    ctx.stroke();

    ctx.font = 'bold 12px Manrope, Inter, sans-serif';
    ctx.fillStyle = '#E07A5F';
    ctx.textAlign = 'center';
    ctx.fillText('INVERTED IMAGE', imgX, cy + 22);
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = '#687789';
    ctx.fillText('(Real & Reduced)', imgX, cy + 38);
    ctx.restore();

    // Light Rays Tracing
    // Ray 1: Parallel from tip to lens, refracts through F' to image tip
    ctx.save();
    ctx.strokeStyle = '#5685AC';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(objX, objTopY);
    ctx.lineTo(opticalCenterX, objTopY);
    ctx.lineTo(imgX, imgTipY);
    ctx.stroke();

    // Ray 2: Chief Ray through Nodal Center straight to image tip
    ctx.strokeStyle = '#70A99E';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(objX, objTopY);
    ctx.lineTo(opticalCenterX, cy);
    ctx.lineTo(imgX, imgTipY);
    ctx.stroke();
    ctx.restore();

    // Traveling photons along rays
    ctx.save();
    const pProg = (this.time * 0.5) % 1;
    // Photon on Ray 1 (before lens)
    const p1x = objX + (opticalCenterX - objX) * pProg;
    ctx.beginPath();
    ctx.arc(p1x, objTopY, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#5685AC';
    ctx.fill();

    // Photon on Ray 2 (through center)
    const p2x = objX + (imgX - objX) * pProg;
    const p2y = objTopY + (imgTipY - objTopY) * pProg;
    ctx.beginPath();
    ctx.arc(p2x, p2y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#70A99E';
    ctx.fill();
    ctx.restore();
  }
}

window.scene06 = new Scene06();
