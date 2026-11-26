/**
 * navigation.js
 * Touchscreen-First Navigation Engine for The Science of Sight.
 * Controls slide transitions, persistent bottom dock, slide overview modal,
 * and presentation progress state.
 */

const SCENE_TITLES = [
  "THE SCIENCE OF SIGHT",
  "HOW VISION BEGINS",
  "MEET THE HUMAN EYE",
  "CONTROLLING THE LIGHT",
  "FOCUSING THE WORLD",
  "HOW AN IMAGE IS FORMED",
  "RODS VS. CONES — NIGHT & COLOR VISION",
  "FROM EYE TO BRAIN",
  "COMMON VISION PROBLEMS",
  "THE FINAL CONNECTION"
];

const SCENE_TOPIC_TAGS = [
  "THE SCIENCE OF SIGHT // 01",
  "LIGHT & VISION // 02",
  "OCULAR ANATOMY // 03",
  "APERTURE CONTROL // 04",
  "ACCOMMODATION // 05",
  "IMAGE FORMATION // 06",
  "PHOTORECEPTORS // 07",
  "VISUAL PATHWAY // 08",
  "REFRACTIVE OPTICS // 09",
  "GRAND SYNTHESIS // 10"
];

class NavigationEngine {
  constructor() {
    this.currentScene = 1;
    this.totalScenes = 10;
    this.isOverviewOpen = false;
    this.touchStartX = 0;
    this.touchStartY = 0;
  }

  init() {
    this.bindTouchNavButtons();
    this.bindOverviewModal();
    this.bindSwipeGestures();
    this.bindKeyboardFallback();

    // Support URL Hash (e.g. index.html#3 or index.html#slide-3)
    const hashVal = parseInt(window.location.hash.replace('#slide-', '').replace('#', ''), 10);
    const startScene = (!isNaN(hashVal) && hashVal >= 1 && hashVal <= this.totalScenes) ? hashVal : 1;

    window.addEventListener('hashchange', () => {
      const hVal = parseInt(window.location.hash.replace('#slide-', '').replace('#', ''), 10);
      if (!isNaN(hVal) && hVal >= 1 && hVal <= this.totalScenes && hVal !== this.currentScene) {
        this.goToScene(hVal);
      }
    });

    this.goToScene(startScene, false);
  }

  bindTouchNavButtons() {
    const btnNext = document.getElementById('btn-nav-next');
    if (btnNext) {
      btnNext.addEventListener('click', (e) => {
        e.stopPropagation();
        this.nextScene();
      });
    }

    const btnPrev = document.getElementById('btn-nav-prev');
    if (btnPrev) {
      btnPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        this.prevScene();
      });
    }

    const btnFullscreen = document.getElementById('btn-toggle-fullscreen');
    if (btnFullscreen) {
      btnFullscreen.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleFullscreen();
      });
    }

    const btnSound = document.getElementById('btn-toggle-sound');
    if (btnSound) {
      btnSound.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.soundEngine) {
          const active = window.soundEngine.toggleMute();
          btnSound.classList.toggle('active', active);
        }
      });
    }

    const btnRestart = document.getElementById('btn-restart-presentation');
    if (btnRestart) {
      btnRestart.addEventListener('click', (e) => {
        e.stopPropagation();
        this.goToScene(1);
      });
    }

    const btnStart = document.getElementById('btn-start-keynote');
    if (btnStart) {
      btnStart.addEventListener('click', (e) => {
        e.stopPropagation();
        this.goToScene(2);
      });
    }
  }

  bindOverviewModal() {
    const btnOverview = document.getElementById('btn-slide-overview');
    const modal = document.getElementById('slide-overview-modal');
    const btnClose = document.getElementById('btn-close-overview');

    if (btnOverview && modal) {
      btnOverview.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleOverview(true);
      });
    }

    if (btnClose && modal) {
      btnClose.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleOverview(false);
      });
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.toggleOverview(false);
        }
      });
    }

    // Bind all slide cards inside overview modal
    const cards = document.querySelectorAll('.overview-slide-card');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const slideNum = parseInt(card.getAttribute('data-slide'), 10);
        if (slideNum) {
          this.goToScene(slideNum);
          this.toggleOverview(false);
        }
      });
    });
  }

  toggleOverview(open) {
    const modal = document.getElementById('slide-overview-modal');
    if (!modal) return;
    this.isOverviewOpen = (typeof open === 'boolean') ? open : !this.isOverviewOpen;
    modal.classList.toggle('open', this.isOverviewOpen);
    if (window.soundEngine) window.soundEngine.playClick();
  }

  bindSwipeGestures() {
    const stage = document.getElementById('presentation-stage');
    if (!stage) return;

    stage.addEventListener('touchstart', (e) => {
      // Don't trigger swipe if touch originated inside a canvas or slider
      const tag = e.target.tagName;
      if (tag === 'CANVAS' || tag === 'INPUT' || tag === 'BUTTON') return;
      if (e.target.closest('#scene-03-svg-container') || e.target.closest('#scene-08-svg-container')) return;

      this.touchStartX = e.changedTouches[0].screenX;
      this.touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    stage.addEventListener('touchend', (e) => {
      const tag = e.target.tagName;
      if (tag === 'CANVAS' || tag === 'INPUT' || tag === 'BUTTON') return;
      if (e.target.closest('#scene-03-svg-container') || e.target.closest('#scene-08-svg-container')) return;

      const diffX = e.changedTouches[0].screenX - this.touchStartX;
      const diffY = e.changedTouches[0].screenY - this.touchStartY;

      // Check horizontal swipe with threshold of 60px and minimal vertical drift
      if (Math.abs(diffX) > 60 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
        if (diffX < 0) {
          this.nextScene();
        } else {
          this.prevScene();
        }
      }
    }, { passive: true });
  }

  bindKeyboardFallback() {
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          this.nextScene();
          break;

        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          this.prevScene();
          break;

        case 'Home':
          e.preventDefault();
          this.goToScene(1);
          break;

        case 'End':
          e.preventDefault();
          this.goToScene(this.totalScenes);
          break;

        case 'o':
        case 'O':
          e.preventDefault();
          this.toggleOverview();
          break;

        case 'p':
        case 'P':
          e.preventDefault();
          if (window.presenterManager) window.presenterManager.togglePresenterDrawer();
          break;

        case 'a':
        case 'A':
          e.preventDefault();
          if (window.presenterManager) window.presenterManager.toggleCinemaMode();
          break;

        case 'f':
        case 'F':
          e.preventDefault();
          this.toggleFullscreen();
          break;

        case 'm':
        case 'M':
          e.preventDefault();
          if (window.soundEngine) {
            const active = window.soundEngine.toggleMute();
            const btn = document.getElementById('btn-toggle-sound');
            if (btn) btn.classList.toggle('active', active);
          }
          break;

        case 'Escape':
          if (this.isOverviewOpen) {
            this.toggleOverview(false);
          } else if (window.presenterManager && window.presenterManager.isOpen) {
            window.presenterManager.togglePresenterDrawer();
          } else if (window.presenterManager && window.presenterManager.isCinemaMode) {
            window.presenterManager.toggleCinemaMode();
          }
          break;

        default:
          if (e.key >= '1' && e.key <= '9') {
            this.goToScene(parseInt(e.key, 10));
          } else if (e.key === '0') {
            this.goToScene(10);
          }
          break;
      }
    });
  }

  nextScene() {
    if (this.currentScene < this.totalScenes) {
      this.goToScene(this.currentScene + 1);
    }
  }

  prevScene() {
    if (this.currentScene > 1) {
      this.goToScene(this.currentScene - 1);
    }
  }

  goToScene(targetIndex, playSound = true) {
    if (targetIndex < 1 || targetIndex > this.totalScenes) return;

    const prevIndex = this.currentScene;
    this.currentScene = targetIndex;

    // Call scene leave hook
    const prevSceneObj = window[`scene0${prevIndex}`] || window[`scene${prevIndex}`];
    if (prevSceneObj && typeof prevSceneObj.onLeave === 'function') {
      prevSceneObj.onLeave();
    }

    // Switch active scene DOM classes
    const allScenes = document.querySelectorAll('.scene');
    allScenes.forEach((sc, idx) => {
      const sNum = idx + 1;
      sc.classList.remove('active', 'exit-prev', 'exit-next');

      if (sNum === targetIndex) {
        sc.classList.add('active');
      } else if (sNum < targetIndex) {
        sc.classList.add('exit-prev');
      } else {
        sc.classList.add('exit-next');
      }
    });

    // Update Top HUD
    const numPadded = targetIndex < 10 ? `0${targetIndex}` : `${targetIndex}`;
    const elCounter = document.getElementById('hud-counter-val');
    const elTitle = document.getElementById('hud-title-val');
    const elTopic = document.getElementById('hud-topic-tag');
    const elLine = document.getElementById('progress-line-fill');

    if (elCounter) elCounter.textContent = `Slide ${numPadded} of 10`;
    if (elTitle) elTitle.textContent = SCENE_TITLES[targetIndex - 1];
    if (elTopic) elTopic.textContent = SCENE_TOPIC_TAGS[targetIndex - 1];
    if (elLine) elLine.style.width = `${(targetIndex / this.totalScenes) * 100}%`;

    // Update Overview Cards Active State
    const overviewCards = document.querySelectorAll('.overview-slide-card');
    overviewCards.forEach(c => {
      const sNum = parseInt(c.getAttribute('data-slide'), 10);
      c.classList.toggle('active', sNum === targetIndex);
    });

    // Update Next / Prev button disabled states
    const btnPrev = document.getElementById('btn-nav-prev');
    const btnNext = document.getElementById('btn-nav-next');
    if (btnPrev) btnPrev.disabled = targetIndex === 1;
    if (btnNext) btnNext.disabled = targetIndex === this.totalScenes;

    // Update Presenter Drawer Notes
    if (window.presenterManager) {
      window.presenterManager.updateSceneNotes(targetIndex);
    }

    // Play subtle transition chime
    if (playSound && window.soundEngine) {
      const chimeFreq = 440 + targetIndex * 40;
      window.soundEngine.playChime(chimeFreq, 0.1);
    }

    // Call scene enter hook
    const nextSceneObj = window[`scene0${targetIndex}`] || window[`scene${targetIndex}`];
    if (nextSceneObj && typeof nextSceneObj.onEnter === 'function') {
      nextSceneObj.onEnter();
    }
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }
}

window.navigationEngine = new NavigationEngine();
