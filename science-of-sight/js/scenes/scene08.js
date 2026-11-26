/**
 * scene08.js
 * Scene 08: From Eye to Brain
 * Clean visual explanation of the 3 numbered stages inside a natural human profile:
 * 1. Retina -> 2. Optic Nerve & Visual Pathway (with central relay & directional arrows) -> 3. Visual Cortex
 */

const BRAIN_SVG_CONTENT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 560" width="100%" height="100%">
  <defs>
    <filter id="headShadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#172B42" flood-opacity="0.05"/>
    </filter>
    <linearGradient id="skinToneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F6ECE1"/>
      <stop offset="65%" stop-color="#EFE1D3"/>
      <stop offset="100%" stop-color="#E6D5C3"/>
    </linearGradient>
    <linearGradient id="brainWarmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F7F4EF"/>
      <stop offset="100%" stop-color="#EAE4DC"/>
    </linearGradient>
    <marker id="pathwayArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#70A99E"/>
    </marker>
    <marker id="pathwayArrowActive" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#5685AC"/>
    </marker>
  </defs>

  <!-- Background White Card -->
  <rect x="10" y="10" width="830" height="540" rx="16" fill="#FFFFFF" stroke="#E2E5E8" stroke-width="1.5" filter="url(#headShadow)"/>

  <!-- Clean, Natural Human Head Profile (Side View Facing Left) -->
  <g transform="translate(155, 34)">

    <!-- Human Head & Neck Silhouette (Natural Proportions & Warm Minimalist Skin Tone) -->
    <path id="svg-head-profile" d="M 162 432
             C 162 390, 158 355, 148 334
             C 138 328, 122 325, 108 320
             C 94 316, 86 306, 85 294
             C 84 286, 90 280, 93 274
             C 96 268, 92 262, 84 260
             C 78 258, 78 252, 85 247
             C 92 242, 92 235, 86 227
             C 76 224, 62 220, 58 212
             C 54 204, 64 190, 74 176
             C 82 164, 86 154, 86 144
             C 86 135, 82 128, 84 116
             C 88 85, 108 46, 154 24
             C 202 2, 272 0, 336 22
             C 396 42, 442 92, 454 156
             C 464 210, 452 268, 422 310
             C 396 346, 376 376, 372 432 Z"
          fill="url(#skinToneGrad)" stroke="#9C8E80" stroke-width="2" stroke-linejoin="round"/>

    <!-- Subtle Jawline & Neck Contour -->
    <path d="M 148 334 C 178 334, 214 322, 240 296"
          fill="none" stroke="#C9B7A5" stroke-width="1.6" stroke-linecap="round"/>

    <!-- Natural Human Ear -->
    <path d="M 264 202
             C 272 184, 294 182, 302 198
             C 308 212, 304 242, 290 256
             C 280 266, 266 262, 264 248"
          fill="#E8D8C8" stroke="#A8998B" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M 274 208 C 282 198, 294 202, 294 216 C 294 228, 286 242, 276 242"
          fill="none" stroke="#B9A99A" stroke-width="1.4" stroke-linecap="round"/>

    <!-- Subtle Brow & Eyelid Framing (Recesses the eye naturally into the face) -->
    <path d="M 88 138 C 98 134, 114 136, 126 142"
          fill="none" stroke="#9C8E80" stroke-width="2" stroke-linecap="round"/>
    <path d="M 88 155 C 94 146, 108 144, 120 148"
          fill="none" stroke="#B9A99A" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M 92 174 C 100 179, 112 178, 122 174"
          fill="none" stroke="#B9A99A" stroke-width="1.5" stroke-linecap="round"/>

    <!-- Brainstem (Descending gently behind the jaw into the neck) -->
    <path d="M 272 252 C 280 278, 286 312, 290 356 L 318 356 C 314 314, 310 278, 304 250 Z"
          fill="#E7DFD5" stroke="#A69B8E" stroke-width="1.5"/>

    <!-- Cerebellum (Tucked cleanly beneath the posterior cerebrum) -->
    <path d="M 308 232 C 344 226, 386 240, 392 268 C 396 292, 366 308, 326 296 C 310 290, 302 266, 308 232 Z"
          fill="#E4DDD3" stroke="#A69B8E" stroke-width="1.6"/>
    <path d="M 322 256 Q 354 252, 382 264 M 320 274 Q 352 272, 378 282"
          fill="none" stroke="#C2B7A9" stroke-width="1.2" stroke-linecap="round"/>

    <!-- Anatomical Brain (Cerebrum inside the cranial cavity) -->
    <path id="svg-brain-contour" d="M 128 130
             C 122 86, 158 38, 224 26
             C 298 12, 384 32, 418 92
             C 442 136, 444 198, 420 232
             C 398 256, 356 254, 316 240
             C 292 232, 272 236, 250 246
             C 224 258, 188 252, 166 232
             C 142 210, 132 168, 128 130 Z"
          fill="url(#brainWarmGrad)" stroke="#9D9285" stroke-width="2" stroke-linejoin="round"/>

    <!-- Gentle, Restrained Brain Sulci/Gyri Curves (Not exaggerated) -->
    <path d="M 158 106 Q 194 92, 226 108 Q 262 88, 302 102" fill="none" stroke="#C7BCB0" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M 192 64 Q 238 50, 282 68 Q 326 54, 368 74" fill="none" stroke="#C7BCB0" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M 164 156 Q 208 142, 248 158 Q 292 140, 338 154" fill="none" stroke="#C7BCB0" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M 194 204 Q 236 188, 276 202 Q 312 186, 344 196" fill="none" stroke="#C7BCB0" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M 270 112 Q 282 148, 266 184" fill="none" stroke="#C7BCB0" stroke-width="1.4" stroke-linecap="round"/>

    <!-- 3. VISUAL CORTEX (Occipital Lobe Highlighted at Back of Brain) -->
    <g id="svg-head-cortex-group">
      <path id="svg-head-cortex" d="M 380 144 C 414 148, 434 182, 422 222 C 406 246, 376 244, 362 224 C 354 194, 362 162, 380 144 Z"
            fill="rgba(86, 133, 172, 0.30)" stroke="#5685AC" stroke-width="2.5" stroke-linejoin="round"/>
    </g>

    <!-- 1. THE EYE & RETINA (Naturally Recessed Under the Brow & Behind Nose Bridge) -->
    <g id="svg-head-eye" transform="translate(109, 161)">
      <circle cx="0" cy="0" r="21" fill="#FFFFFF" stroke="#5685AC" stroke-width="2.2"/>
      <!-- Cornea -->
      <path d="M -13 -16 A 21 21 0 0 0 -13 16" fill="none" stroke="#5685AC" stroke-width="2.8"/>
      <!-- Lens -->
      <ellipse cx="-6" cy="0" rx="3" ry="8.5" fill="#5685AC"/>
      <!-- Retina (Stage 1 Highlight at Back of Eyeball) -->
      <path id="svg-head-retina" d="M 8 -16 A 19 19 0 0 1 8 16" fill="none" stroke="#E07A5F" stroke-width="5" stroke-linecap="round"/>
    </g>

    <!-- 2. OPTIC NERVE & INTERMEDIATE VISUAL PATHWAY (Preserved Flow, Arrows & Relay) -->
    <g id="svg-head-pathway-group">
      <!-- Optic Nerve leaving back of eye to central relay region -->
      <path id="svg-head-nerve" d="M 130 162 C 165 166, 200 184, 240 194"
            fill="none" stroke="#70A99E" stroke-width="4.5" stroke-linecap="round" marker-end="url(#pathwayArrow)"/>

      <!-- Central Brain Relay Hub (Intermediate pathway before Visual Cortex) -->
      <ellipse cx="250" cy="196" rx="13" ry="9.5" fill="#FFFFFF" stroke="#70A99E" stroke-width="2.5"/>
      <circle cx="250" cy="196" r="4" fill="#70A99E"/>

      <!-- Continuing Visual Pathway curving back toward the Visual Cortex -->
      <path id="svg-head-tract" d="M 264 197 C 300 198, 336 198, 368 196"
            fill="none" stroke="#70A99E" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="7 5" marker-end="url(#pathwayArrow)"/>
      <!-- Secondary fanning fibers -->
      <path d="M 263 191 C 300 182, 336 178, 372 178" fill="none" stroke="#70A99E" stroke-width="2.2" opacity="0.65" marker-end="url(#pathwayArrow)"/>
      <path d="M 262 203 C 300 212, 336 216, 370 214" fill="none" stroke="#70A99E" stroke-width="2.2" opacity="0.65" marker-end="url(#pathwayArrow)"/>
    </g>

    <!-- Animated Signal Pulse traveling Retina -> Optic Nerve -> Relay -> Visual Cortex -->
    <circle id="svg-head-signal-pulse" cx="130" cy="162" r="6" fill="#E07A5F">
      <animate attributeName="cx" values="130; 188; 250; 312; 374" dur="2.4s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="162; 178; 196; 197; 196" dur="2.4s" repeatCount="indefinite"/>
    </circle>

    <!-- Diagram Callout Badges pointing directly to the 3 stages -->
    <g transform="translate(109, 122)">
      <circle cx="0" cy="0" r="12" fill="#E07A5F"/>
      <text x="0" y="4" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text>
    </g>
    <g transform="translate(250, 165)">
      <circle cx="0" cy="0" r="12" fill="#70A99E"/>
      <text x="0" y="4" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">2</text>
    </g>
    <g transform="translate(394, 126)">
      <circle cx="0" cy="0" r="12" fill="#5685AC"/>
      <text x="0" y="4" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">3</text>
    </g>
  </g>

  <!-- Clean Visual Legend at Bottom -->
  <g transform="translate(45, 480)">
    <g transform="translate(30, 0)">
      <circle cx="0" cy="0" r="13" fill="#E07A5F"/>
      <text x="0" y="4.5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text>
      <text x="22" y="4" font-family="'Manrope', 'Inter', sans-serif" font-size="13" font-weight="800" fill="#172B42">RETINA</text>
      <text x="22" y="20" font-family="'Inter', sans-serif" font-size="11" fill="#687789">Detects light &amp; makes signals</text>
    </g>

    <g transform="translate(275, 0)">
      <circle cx="0" cy="0" r="13" fill="#70A99E"/>
      <text x="0" y="4.5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">2</text>
      <text x="22" y="4" font-family="'Manrope', 'Inter', sans-serif" font-size="13" font-weight="800" fill="#172B42">OPTIC NERVE &amp; PATHWAY</text>
      <text x="22" y="20" font-family="'Inter', sans-serif" font-size="11" fill="#687789">Carries signals into the brain</text>
    </g>

    <g transform="translate(555, 0)">
      <circle cx="0" cy="0" r="13" fill="#5685AC"/>
      <text x="0" y="4.5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">3</text>
      <text x="22" y="4" font-family="'Manrope', 'Inter', sans-serif" font-size="13" font-weight="800" fill="#172B42">VISUAL CORTEX</text>
      <text x="22" y="20" font-family="'Inter', sans-serif" font-size="11" fill="#687789">Processes what we see</text>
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

    const cards = document.querySelectorAll('.brain-stage-touch-card');
    cards.forEach(c => {
      const sNum = parseInt(c.getAttribute('data-stage'), 10);
      c.classList.toggle('active', sNum === stageNum);
    });

    const eye = document.getElementById('svg-head-eye');
    const retina = document.getElementById('svg-head-retina');
    const pathway = document.getElementById('svg-head-pathway-group');
    const cortex = document.getElementById('svg-head-cortex');
    const pulse = document.getElementById('svg-head-signal-pulse');

    if (eye && retina && pathway && cortex && pulse) {
      eye.style.opacity = '0.5';
      retina.style.strokeWidth = '5';
      retina.style.filter = 'none';
      pathway.style.opacity = '0.35';
      cortex.style.opacity = '0.35';
      cortex.style.fill = 'rgba(86, 133, 172, 0.2)';
      cortex.style.filter = 'none';
      pulse.style.opacity = '0.45';

      if (stageNum === 1) {
        eye.style.opacity = '1';
        retina.style.strokeWidth = '8';
        retina.style.filter = 'drop-shadow(0 0 6px rgba(224, 122, 95, 0.7))';
      } else if (stageNum === 2) {
        eye.style.opacity = '0.85';
        pathway.style.opacity = '1';
        pulse.style.opacity = '1';
      } else if (stageNum === 3) {
        eye.style.opacity = '0.75';
        pathway.style.opacity = '0.8';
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
      btnPlay.innerHTML = `<span>⏳</span> PLAYING SEQUENCE...`;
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
    const pathway = document.getElementById('svg-head-pathway-group');
    const cortex = document.getElementById('svg-head-cortex');
    const pulse = document.getElementById('svg-head-signal-pulse');

    if (eye && retina && pathway && cortex && pulse) {
      eye.style.opacity = '1';
      retina.style.strokeWidth = '6';
      pathway.style.opacity = '1';
      cortex.style.opacity = '1';
      cortex.style.fill = 'rgba(86, 133, 172, 0.45)';
      pulse.style.opacity = '1';
    }

    const cards = document.querySelectorAll('.brain-stage-touch-card');
    cards.forEach(c => c.classList.add('active'));

    const btnPlay = document.getElementById('btn-play-process');
    if (btnPlay) {
      btnPlay.innerHTML = `<span>↺</span> REPLAY SEQUENCE`;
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
      btnPlay.innerHTML = `<span>▶</span> PLAY PROCESS`;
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
