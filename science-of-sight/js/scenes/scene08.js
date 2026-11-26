/**
 * scene08.js
 * Scene 08: From Eye to Brain (Major Overhaul)
 * Visualizes the 3 essential stages of visual processing inside a natural human profile:
 * 1. Eye (Retina) -> 2. Signal (Optic Nerve) -> 3. Brain (Visual Cortex)
 * Features two-way stage highlighting and an automated "Play Process" sequence.
 */

const BRAIN_SVG_CONTENT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 560" width="100%" height="100%">
  <defs>
    <filter id="headShadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#172B42" flood-opacity="0.05"/>
    </filter>
  </defs>

  <!-- Background White Card -->
  <rect x="10" y="10" width="830" height="540" rx="16" fill="#FFFFFF" stroke="#E2E5E8" stroke-width="1.5" filter="url(#headShadow)"/>

  <!-- Realistic Human Head Profile (Side View Facing Left) -->
  <g transform="translate(150, 40)">
    
    <!-- Realistic Anatomical Human Profile Outline -->
    <path id="svg-head-profile" d="M 145 440 
             C 145 375, 135 340, 115 320 
             C 95 320, 75 308, 68 290 
             C 66 280, 72 274, 76 268 
             C 80 262, 74 254, 64 254 
             C 56 254, 68 244, 75 238 
             C 78 230, 68 222, 54 212 
             C 42 202, 40 190, 52 182 
             C 66 174, 82 168, 85 152 
             C 88 136, 82 115, 92 85 
             C 108 40, 160 5, 240 5 
             C 330 5, 415 40, 445 115 
             C 475 180, 465 265, 430 325 
             C 395 375, 370 405, 360 440 Z" 
          fill="#F7F9FB" stroke="#CBD5E1" stroke-width="2.5" stroke-linejoin="round"/>
    
    <!-- Subtle Human Ear Contour -->
    <path d="M 265 200 C 278 185, 298 185, 305 200 C 312 215, 310 240, 298 255 C 288 268, 275 265, 270 250" 
          fill="none" stroke="#D1D8E0" stroke-width="2" stroke-linecap="round"/>
    
    <!-- Anatomical Brain Contour -->
    <path id="svg-brain-contour" d="M 125 140 
             C 115 95, 155 35, 235 25 
             C 315 15, 395 35, 420 115 
             C 440 170, 430 235, 400 265 
             C 370 295, 305 310, 245 300 
             C 200 290, 180 255, 160 245 
             C 135 230, 128 185, 125 140 Z" 
          fill="#EEF3F8" stroke="#CBD5E1" stroke-width="2"/>

    <!-- Brain Sulci / Convolutions -->
    <path d="M 160 120 Q 200 135, 240 100 Q 280 125, 330 90 Q 380 110, 400 150" fill="none" stroke="#CBD5E1" stroke-width="1.5" opacity="0.6"/>
    <path d="M 180 170 Q 230 180, 270 150 Q 320 170, 360 140 Q 390 175, 395 210" fill="none" stroke="#CBD5E1" stroke-width="1.5" opacity="0.6"/>
    <path d="M 210 220 Q 255 210, 290 230 Q 330 215, 360 235" fill="none" stroke="#CBD5E1" stroke-width="1.5" opacity="0.6"/>

    <!-- Cerebellum -->
    <path d="M 335 250 C 365 245, 390 260, 385 285 C 380 305, 350 310, 325 295 Z" 
          fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/>

    <!-- 1. Eye Naturally Placed in Socket -->
    <g id="svg-head-eye" transform="translate(85, 165)">
      <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#5685AC" stroke-width="2.5"/>
      <!-- Cornea -->
      <path d="M -15 -19 A 24 24 0 0 0 -15 19" fill="none" stroke="#5685AC" stroke-width="3"/>
      <!-- Lens -->
      <ellipse cx="-6" cy="0" rx="3.5" ry="10" fill="#5685AC"/>
      <!-- Retina -->
      <path id="svg-head-retina" d="M 9 -19 A 22 22 0 0 1 9 19" fill="none" stroke="#E07A5F" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- 2. The Optic Nerve (Signal Pathway) -->
    <path id="svg-head-nerve" d="M 109 165 C 160 165, 200 200, 270 205 C 330 210, 365 235, 390 235" 
          fill="none" stroke="#70A99E" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="8 6"/>

    <!-- 3. The Visual Cortex (Occipital Lobe at Back of Head) -->
    <path id="svg-head-cortex" d="M 380 180 C 420 200, 430 235, 415 265 C 390 285, 360 275, 355 245 C 355 215, 368 192, 380 180 Z" 
          fill="rgba(86, 133, 172, 0.25)" stroke="#5685AC" stroke-width="3"/>

    <!-- Animated Signal Pulse along Optic Nerve -->
    <circle id="svg-head-signal-pulse" cx="109" cy="165" r="6.5" fill="#E07A5F">
      <animate attributeName="cx" values="109; 270; 390" dur="2s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="165; 205; 235" dur="2s" repeatCount="indefinite"/>
    </circle>
  </g>

  <!-- Clean Visual Labels at Bottom -->
  <g transform="translate(60, 480)">
    <g transform="translate(100, 0)">
      <circle cx="0" cy="0" r="14" fill="#E07A5F"/>
      <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text>
      <text x="25" y="4" font-family="'Inter', sans-serif" font-size="13" font-weight="bold" fill="#172B42">EYE (RETINA)</text>
      <text x="25" y="20" font-family="'Inter', sans-serif" font-size="11" fill="#687789">Converts light to signals</text>
    </g>

    <g transform="translate(320, 0)">
      <circle cx="0" cy="0" r="14" fill="#70A99E"/>
      <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">2</text>
      <text x="25" y="4" font-family="'Inter', sans-serif" font-size="13" font-weight="bold" fill="#172B42">OPTIC NERVE</text>
      <text x="25" y="20" font-family="'Inter', sans-serif" font-size="11" fill="#687789">Carries signal to brain</text>
    </g>

    <g transform="translate(540, 0)">
      <circle cx="0" cy="0" r="14" fill="#5685AC"/>
      <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">3</text>
      <text x="25" y="4" font-family="'Inter', sans-serif" font-size="13" font-weight="bold" fill="#172B42">VISUAL CORTEX</text>
      <text x="25" y="20" font-family="'Inter', sans-serif" font-size="11" fill="#687789">Processes what we see</text>
    </g>
  </g>
</svg>`;

class Scene08 {
  constructor() {
    this.currentStage = 1;
    this.isPlaying = false;
    this.playTimer = null;
  }

  init() {
    const container = document.getElementById('scene-08-svg-container');
    if (container) {
      container.innerHTML = BRAIN_SVG_CONTENT;
    }

    this.bindStageCards();
    this.bindPlayButton();
    this.selectStage(1, false);
  }

  bindStageCards() {
    const cards = document.querySelectorAll('.brain-stage-touch-card');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        this.stopAutoPlay();
        const stageNum = parseInt(card.getAttribute('data-stage'), 10);
        if (stageNum) this.selectStage(stageNum);
      });
    });
  }

  bindPlayButton() {
    const btnPlay = document.getElementById('btn-play-process');
    if (btnPlay) {
      btnPlay.addEventListener('click', (e) => {
        e.stopPropagation();
        this.playProcess();
      });
    }
  }

  selectStage(stageNum, playSound = true) {
    this.currentStage = stageNum;

    // Update cards
    const cards = document.querySelectorAll('.brain-stage-touch-card');
    cards.forEach(c => {
      const sNum = parseInt(c.getAttribute('data-stage'), 10);
      c.classList.toggle('active', sNum === stageNum);
    });

    // Update diagram highlighting
    const eye = document.getElementById('svg-head-eye');
    const retina = document.getElementById('svg-head-retina');
    const nerve = document.getElementById('svg-head-nerve');
    const cortex = document.getElementById('svg-head-cortex');
    const pulse = document.getElementById('svg-head-signal-pulse');

    if (eye && retina && nerve && cortex && pulse) {
      eye.style.opacity = '0.5';
      retina.style.stroke = '#E07A5F';
      retina.style.strokeWidth = '5';
      nerve.style.opacity = '0.4';
      nerve.style.strokeWidth = '5.5';
      cortex.style.opacity = '0.3';
      pulse.style.opacity = '0.4';

      if (stageNum === 1) {
        eye.style.opacity = '1';
        retina.style.strokeWidth = '8';
        retina.style.filter = 'drop-shadow(0 0 6px rgba(224, 122, 95, 0.7))';
      } else if (stageNum === 2) {
        eye.style.opacity = '0.8';
        nerve.style.opacity = '1';
        nerve.style.strokeWidth = '8';
        pulse.style.opacity = '1';
        pulse.setAttribute('r', '8.5');
      } else if (stageNum === 3) {
        eye.style.opacity = '0.8';
        nerve.style.opacity = '0.8';
        cortex.style.opacity = '1';
        cortex.style.fill = 'rgba(86, 133, 172, 0.55)';
        cortex.style.filter = 'drop-shadow(0 0 8px rgba(86, 133, 172, 0.6))';
      }
    }

    if (playSound && window.soundEngine) {
      window.soundEngine.playClick();
    }
  }

  playProcess() {
    this.stopAutoPlay();
    this.isPlaying = true;

    const btnPlay = document.getElementById('btn-play-process');
    if (btnPlay) {
      btnPlay.innerHTML = `<span>⏳</span> DEMONSTRATING PROCESS...`;
      btnPlay.style.background = 'var(--accent-primary)';
    }

    let step = 1;
    this.selectStage(step);

    this.playTimer = setInterval(() => {
      step++;
      if (step > 3) {
        this.stopAutoPlay();
        this.highlightAll();
      } else {
        this.selectStage(step);
      }
    }, 1800);
  }

  highlightAll() {
    const eye = document.getElementById('svg-head-eye');
    const retina = document.getElementById('svg-head-retina');
    const nerve = document.getElementById('svg-head-nerve');
    const cortex = document.getElementById('svg-head-cortex');
    const pulse = document.getElementById('svg-head-signal-pulse');

    if (eye && retina && nerve && cortex && pulse) {
      eye.style.opacity = '1';
      retina.style.strokeWidth = '6';
      nerve.style.opacity = '1';
      nerve.style.strokeWidth = '6';
      cortex.style.opacity = '0.8';
      pulse.style.opacity = '1';
    }

    const cards = document.querySelectorAll('.brain-stage-touch-card');
    cards.forEach(c => c.classList.add('active'));

    const btnPlay = document.getElementById('btn-play-process');
    if (btnPlay) {
      btnPlay.innerHTML = `<span>↺</span> REPLAY PROCESS`;
      btnPlay.style.background = 'var(--accent-secondary)';
    }
  }

  stopAutoPlay() {
    if (this.playTimer) {
      clearInterval(this.playTimer);
      this.playTimer = null;
    }
    this.isPlaying = false;
    const btnPlay = document.getElementById('btn-play-process');
    if (btnPlay) {
      btnPlay.innerHTML = `<span>▶</span> PLAY COMPLETE PROCESS`;
      btnPlay.style.background = 'var(--accent-secondary)';
    }
  }

  onEnter() {
    this.selectStage(this.currentStage || 1, false);
  }

  onLeave() {
    this.stopAutoPlay();
  }
}

window.scene08 = new Scene08();
