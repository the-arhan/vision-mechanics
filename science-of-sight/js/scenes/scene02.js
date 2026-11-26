/**
 * scene02.js
 * Scene 02: How Vision Begins
 * Clean educational ray propagation diagram on canvas:
 * 1. Light Source -> 2. Object Scatter -> 3. Eye Refraction -> 4. Brain Perception
 */

class Scene02 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.activeStage = 1;
    this.time = 0;
    this.particles = [];
  }

  init() {
    this.canvas = document.getElementById('scene-02-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    // Bind step cards
    const stepCards = document.querySelectorAll('.flow-step-card');
    stepCards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const stageNum = parseInt(card.getAttribute('data-stage'), 10);
        if (stageNum) this.selectStage(stageNum);
      });
    });

    this.initParticles();
  }

  initParticles() {
    this.particles = [];
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        progress: Math.random(),
        speed: 0.003 + Math.random() * 0.003,
        offsetY: (Math.random() - 0.5) * 12,
        size: 2 + Math.random() * 1.5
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

  selectStage(num, playSound = true) {
    this.activeStage = num;
    const stepCards = document.querySelectorAll('.flow-step-card');
    stepCards.forEach(c => {
      const sNum = parseInt(c.getAttribute('data-stage'), 10);
      c.classList.toggle('active', sNum === num);
    });
    if (playSound && window.soundEngine) window.soundEngine.playClick();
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

    // 4 Stations Coordinates
    const stations = [
      { id: 1, label: '1. LIGHT SOURCE', sub: 'Sun / Lamp', x: w * 0.12, y: h * 0.35, color: '#E07A5F', icon: '☀️' },
      { id: 2, label: '2. OBJECT', sub: 'Surface Reflection', x: w * 0.38, y: h * 0.65, color: '#70A99E', icon: '🍎' },
      { id: 3, label: '3. THE EYE', sub: 'Cornea & Lens', x: w * 0.65, y: h * 0.45, color: '#5685AC', icon: '👁️' },
      { id: 4, label: '4. THE BRAIN', sub: 'Visual Cortex', x: w * 0.88, y: h * 0.35, color: '#2D4A66', icon: '🧠' }
    ];

    // Connecting Rail Path
    ctx.save();
    ctx.strokeStyle = '#E2E5E8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(stations[0].x, stations[0].y);
    ctx.lineTo(stations[1].x, stations[1].y);
    ctx.lineTo(stations[2].x, stations[2].y);
    ctx.lineTo(stations[3].x, stations[3].y);
    ctx.stroke();
    ctx.restore();

    // Active Highlighted Segment
    const currentIdx = this.activeStage - 1;
    ctx.save();
    ctx.strokeStyle = stations[currentIdx].color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (currentIdx === 0) {
      ctx.moveTo(stations[0].x, stations[0].y);
      ctx.lineTo(stations[1].x, stations[1].y);
    } else if (currentIdx === 1) {
      ctx.moveTo(stations[1].x, stations[1].y);
      ctx.lineTo(stations[2].x, stations[2].y);
    } else if (currentIdx === 2) {
      ctx.moveTo(stations[2].x, stations[2].y);
      ctx.lineTo(stations[3].x, stations[3].y);
    } else {
      ctx.moveTo(stations[0].x, stations[0].y);
      ctx.lineTo(stations[1].x, stations[1].y);
      ctx.lineTo(stations[2].x, stations[2].y);
      ctx.lineTo(stations[3].x, stations[3].y);
    }
    ctx.stroke();
    ctx.restore();

    // Flowing Particles
    ctx.save();
    this.particles.forEach(p => {
      p.progress = (p.progress + p.speed) % 1;

      // Segment interpolation
      let seg = Math.min(2, Math.floor(p.progress * 3));
      let segProgress = (p.progress * 3) - seg;

      let p1 = stations[seg];
      let p2 = stations[seg + 1];

      let px = p1.x + (p2.x - p1.x) * segProgress;
      let py = p1.y + (p2.y - p1.y) * segProgress + p.offsetY;

      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fillStyle = seg === currentIdx ? stations[seg].color : '#5685AC';
      ctx.globalAlpha = 0.75;
      ctx.fill();
    });
    ctx.restore();

    // Draw Stations
    stations.forEach(st => {
      const isSelected = st.id === this.activeStage;

      // Outer Circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(st.x, st.y, isSelected ? 36 : 28, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = isSelected ? st.color : '#CBD5E1';
      ctx.lineWidth = isSelected ? 4 : 2;
      ctx.stroke();

      // Station Icon
      ctx.font = isSelected ? '22px sans-serif' : '18px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.icon, st.x, st.y);

      // Station Labels
      ctx.font = isSelected ? 'bold 13px Manrope, Inter, sans-serif' : '600 12px Manrope, Inter, sans-serif';
      ctx.fillStyle = isSelected ? '#172B42' : '#687789';
      ctx.fillText(st.label, st.x, st.y + (isSelected ? 52 : 44));

      ctx.font = '11px Inter, sans-serif';
      ctx.fillStyle = '#8E9BAA';
      ctx.fillText(st.sub, st.x, st.y + (isSelected ? 68 : 58));

      ctx.restore();
    });
  }
}

window.scene02 = new Scene02();
