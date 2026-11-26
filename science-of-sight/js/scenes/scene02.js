/**
 * scene02.js
 * Scene 02: How Vision Begins
 * Simple 3-step visual sequence with clear directional arrows:
 * 1. Light comes from a source -> 2. Light reflects off objects -> 3. Reflected light enters our eyes
 */

class Scene02 {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.animId = null;
    this.isActive = false;
    this.activeStage = 1;
    this.time = 0;
  }

  init() {
    this.canvas = document.getElementById('scene-02-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());

    const stepCards = document.querySelectorAll('.flow-step-card');
    stepCards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const stageNum = parseInt(card.getAttribute('data-stage'), 10);
        if (stageNum) this.selectStage(stageNum);
      });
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

  drawArrow(ctx, x1, y1, x2, y2, color, width, alpha = 1) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const headLen = 12;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    // 3 Clear Stations: Light Source (top-left) -> Object (bottom-center) -> Eye (right)
    const source = { x: w * 0.18, y: h * 0.28, color: '#E07A5F', label: '1. LIGHT SOURCE', sub: 'Sun or lamp' };
    const object = { x: w * 0.48, y: h * 0.68, color: '#70A99E', label: '2. OBJECT', sub: 'Reflects light' };
    const eye    = { x: w * 0.80, y: h * 0.36, color: '#5685AC', label: '3. HUMAN EYE', sub: 'Receives reflected light' };

    // Arrow 1: Light Source -> Object
    const a1Active = this.activeStage === 1 || this.activeStage === 2;
    this.drawArrow(ctx, source.x + 36, source.y + 30, object.x - 38, object.y - 34, '#E07A5F', a1Active ? 4 : 2.5, a1Active ? 1 : 0.4);

    // Extra scattered rays bouncing off object in other directions (showing only some reaches our eye)
    ctx.save();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(object.x, object.y - 40);
    ctx.lineTo(object.x - 45, object.y - 110);
    ctx.moveTo(object.x + 25, object.y - 35);
    ctx.lineTo(object.x + 70, object.y - 115);
    ctx.stroke();
    ctx.restore();

    // Arrow 2: Object -> Eye
    const a2Active = this.activeStage === 2 || this.activeStage === 3;
    this.drawArrow(ctx, object.x + 38, object.y - 26, eye.x - 46, eye.y + 24, '#5685AC', a2Active ? 4 : 2.5, a2Active ? 1 : 0.4);

    // Traveling light pulse along the active path
    ctx.save();
    const prog = (this.time * 0.45) % 1;
    let px, py, pColor;
    if (prog < 0.5) {
      const t = prog / 0.5;
      px = (source.x + 36) + ((object.x - 38) - (source.x + 36)) * t;
      py = (source.y + 30) + ((object.y - 34) - (source.y + 30)) * t;
      pColor = '#E07A5F';
    } else {
      const t = (prog - 0.5) / 0.5;
      px = (object.x + 38) + ((eye.x - 46) - (object.x + 38)) * t;
      py = (object.y - 26) + ((eye.y + 24) - (object.y - 26)) * t;
      pColor = '#5685AC';
    }
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fillStyle = pColor;
    ctx.fill();
    ctx.restore();

    // Draw Station Nodes
    const stations = [
      { ...source, id: 1, icon: '☀️' },
      { ...object, id: 2, icon: '🍎' },
      { ...eye,    id: 3, icon: '👁️' }
    ];

    stations.forEach(st => {
      const isSelected = st.id === this.activeStage;
      const radius = isSelected ? 42 : 34;

      ctx.save();
      ctx.beginPath();
      ctx.arc(st.x, st.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = isSelected ? st.color : '#CBD5E1';
      ctx.lineWidth = isSelected ? 4 : 2;
      ctx.stroke();

      ctx.font = isSelected ? '28px sans-serif' : '22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.icon, st.x, st.y);

      ctx.font = 'bold 13px Manrope, Inter, sans-serif';
      ctx.fillStyle = isSelected ? '#172B42' : '#687789';
      ctx.fillText(st.label, st.x, st.y + radius + 20);

      ctx.font = '12px Inter, sans-serif';
      ctx.fillStyle = '#8E9BAA';
      ctx.fillText(st.sub, st.x, st.y + radius + 37);
      ctx.restore();
    });
  }
}

window.scene02 = new Scene02();
