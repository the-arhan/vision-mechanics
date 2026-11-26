/**
 * scene10.js
 * Scene 10: The Final Connection (Grand Synthesis & Conclusion)
 * Progressive reveal of the central thesis statement:
 * "LIGHT ENTERS. THE EYE TRANSLATES. THE BRAIN PERCEIVES."
 * Interactive restart keynote button.
 */

class Scene10 {
  constructor() {
    this.isActive = false;
  }

  init() {
    const btnRestart = document.getElementById('btn-restart-presentation');
    if (btnRestart) {
      btnRestart.addEventListener('click', () => {
        if (window.soundEngine) window.soundEngine.playChime(523.25, 0.2);
        if (window.navigationEngine) window.navigationEngine.goToScene(1);
      });
    }
  }

  onEnter() {
    this.isActive = true;
    this.animateStatements();
  }

  onLeave() {
    this.isActive = false;
  }

  animateStatements() {
    const lines = document.querySelectorAll('.synthesis-statement-line');
    lines.forEach((line, idx) => {
      line.style.opacity = '0';
      line.style.transform = 'translateY(15px)';
      setTimeout(() => {
        if (!this.isActive) return;
        line.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        line.style.opacity = '1';
        line.style.transform = 'translateY(0)';
      }, 250 + idx * 300);
    });
  }
}

window.scene10 = new Scene10();

