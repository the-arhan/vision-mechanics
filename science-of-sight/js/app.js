/**
 * app.js
 * Main application orchestrator for The Science of Sight.
 * Initializes the ambient background, scene lifecycle, and presentation engine.
 */

class AmbientParticleField {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.animId = null;
  }

  init() {
    this.canvas = document.getElementById('ambient-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', () => this.resize());
    this.createParticles();
    this.loop();
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    const count = Math.min(35, Math.floor(window.innerWidth / 50));
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        size: 1.0 + Math.random() * 1.5,
        alpha: 0.05 + Math.random() * 0.12,
        color: Math.random() > 0.5 ? '86, 133, 172' : '112, 169, 158'
      });
    }
  }

  loop() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();
    });

    this.animId = requestAnimationFrame(() => this.loop());
  }
}

// Master Application Initialization
document.addEventListener('DOMContentLoaded', () => {
  console.log('Initializing The Science of Sight — Human Vision Presentation...');

  // 1. Initialize Ambient Canvas
  const ambient = new AmbientParticleField();
  ambient.init();

  // 2. Initialize Presenter Mode Engine
  if (window.presenterManager) {
    window.presenterManager.init();
  }

  // 3. Initialize all Scene Engines
  for (let i = 1; i <= 10; i++) {
    const sName = i < 10 ? `scene0${i}` : `scene${i}`;
    if (window[sName] && typeof window[sName].init === 'function') {
      window[sName].init();
    }
  }

  // 4. Initialize Navigation Engine
  if (window.navigationEngine) {
    window.navigationEngine.init();
  }

  console.log('The Science of Sight is active and ready for touch presentation!');
});
