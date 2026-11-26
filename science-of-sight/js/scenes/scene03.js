/**
 * scene03.js
 * Scene 03: Meet the Human Eye
 * Textbook-accurate anatomical side-view cross-section SVG with clear leader lines,
 * non-overlapping labels, and interactive 6-structure exploration.
 */

const ANATOMY_SVG_CONTENT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 560" width="100%" height="100%">
  <defs>
    <filter id="eyeCardShadow" x="-4%" y="-4%" width="108%" height="108%">
      <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#172B42" flood-opacity="0.04"/>
    </filter>
    <linearGradient id="corneaDomeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#70A99E" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#E7F0F6" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="lensBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#5685AC" stop-opacity="0.25"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#5685AC" stop-opacity="0.25"/>
    </linearGradient>
    <radialGradient id="vitreousGrad" cx="45%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F2F6FA"/>
    </radialGradient>
  </defs>

  <!-- Subtle White Card Backdrop -->
  <rect x="8" y="8" width="884" height="544" rx="16" fill="#FFFFFF" stroke="#E2E5E8" stroke-width="1.5" filter="url(#eyeCardShadow)"/>

  <!-- Anatomical Cross-Section centered around (455, 285) -->
  <g id="svg-eye-assembly" transform="translate(455, 285)">

    <!-- 6. OPTIC NERVE (Posterior Exit - drawn behind sclera rim for clean attachment) -->
    <g id="svg-part-optic_nerve" class="anatomy-svg-layer">
      <!-- Outer Nerve Sheath -->
      <path d="M 142 22 C 185 32, 225 46, 268 62 L 254 102 C 212 85, 174 72, 130 62 Z"
            fill="#E7F0F6" stroke="#5685AC" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Internal Nerve Fiber Bundles -->
      <path d="M 148 34 C 185 43, 222 56, 262 72" fill="none" stroke="#70A99E" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M 142 44 C 180 54, 218 66, 258 82" fill="none" stroke="#5685AC" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M 136 53 C 175 63, 214 75, 254 92" fill="none" stroke="#70A99E" stroke-width="2" stroke-dasharray="5 4"/>
    </g>

    <!-- Vitreous Chamber (Main Eyeball Interior) -->
    <circle cx="0" cy="0" r="154" fill="url(#vitreousGrad)"/>

    <!-- Sclera (Outer White Protective Coat, opening anteriorly at x=-112, y=±112) -->
    <path d="M -112 -112 A 164 164 0 1 1 -112 112 L -104 102 A 151 151 0 1 0 -104 -102 Z"
          fill="#EEF2F6" stroke="#94A3B8" stroke-width="2"/>

    <!-- Choroid (Middle Supporting Layer) -->
    <path d="M -104 -102 A 151 151 0 1 1 -104 102 L -99 95 A 144 144 0 1 0 -99 -95 Z"
          fill="#DDE5ED" stroke="#94A3B8" stroke-width="1"/>

    <!-- 5. RETINA (Inner Light-Sensitive Layer lining the back wall) -->
    <path id="svg-part-retina" class="anatomy-svg-layer"
          d="M -88 -114 A 144 144 0 1 1 -88 114"
          fill="none" stroke="#E07A5F" stroke-width="6.5" stroke-linecap="round"/>

    <!-- 1. CORNEA (Visibly Bulging Transparent Front Dome) -->
    <path id="svg-part-cornea" class="anatomy-svg-layer"
          d="M -112 -112 C -185 -85, -216 -38, -216 0 C -216 38, -185 85, -112 112 C -126 80, -135 38, -135 0 C -135 -38, -126 -80, -112 -112 Z"
          fill="url(#corneaDomeGrad)" stroke="#5685AC" stroke-width="3" stroke-linejoin="round"/>

    <!-- Anterior Chamber Fluid Fill -->
    <path d="M -135 0 C -135 -38, -126 -80, -112 -104 L -102 -88 C -112 -55, -116 0, -102 88 L -112 104 C -126 80, -135 38, -135 0 Z"
          fill="#E7F0F6" opacity="0.45"/>

    <!-- Ciliary Body & Suspensory Ligaments (Subtle anatomical support for lens) -->
    <path d="M -104 -102 L -86 -80 L -74 -92 Z" fill="#CBD5E1" stroke="#687789" stroke-width="1.2"/>
    <path d="M -104 102 L -86 80 L -74 92 Z" fill="#CBD5E1" stroke="#687789" stroke-width="1.2"/>
    <line x1="-84" y1="-82" x2="-74" y2="-56" stroke="#94A3B8" stroke-width="1.2"/>
    <line x1="-78" y1="-85" x2="-70" y2="-56" stroke="#94A3B8" stroke-width="1.2"/>
    <line x1="-84" y1="82" x2="-74" y2="56" stroke="#94A3B8" stroke-width="1.2"/>
    <line x1="-78" y1="85" x2="-70" y2="56" stroke="#94A3B8" stroke-width="1.2"/>

    <!-- 2. IRIS (Coloured Ring Cross-Section: Upper & Lower Leaves) -->
    <g id="svg-part-iris" class="anatomy-svg-layer">
      <!-- Upper Iris -->
      <path d="M -108 -96 C -106 -72, -103 -48, -102 -30 L -112 -30 C -114 -50, -116 -74, -116 -96 Z"
            fill="#5685AC" stroke="#172B42" stroke-width="2" stroke-linejoin="round"/>
      <!-- Lower Iris -->
      <path d="M -108 96 C -106 72, -103 48, -102 30 L -112 30 C -114 50, -116 74, -116 96 Z"
            fill="#5685AC" stroke="#172B42" stroke-width="2" stroke-linejoin="round"/>
    </g>

    <!-- 3. PUPIL (The Open Aperture Gap Between Upper and Lower Iris — NOT a solid object) -->
    <g id="svg-part-pupil" class="anatomy-svg-layer">
      <!-- Subtle aperture bracket & light path showing it is an opening -->
      <rect x="-118" y="-28" width="22" height="56" rx="4" fill="rgba(23, 43, 66, 0.08)" stroke="none"/>
      <line x1="-107" y1="-26" x2="-107" y2="26" stroke="#172B42" stroke-width="1.8" stroke-dasharray="3 3" opacity="0.65"/>
    </g>

    <!-- 4. LENS (Visibly Biconvex Transparent Element Behind Iris & Pupil) -->
    <g id="svg-part-lens" class="anatomy-svg-layer">
      <path d="M -72 -58 C -42 -28, -42 28, -72 58 C -98 28, -98 -28, -72 -58 Z"
            fill="url(#lensBodyGrad)" stroke="#5685AC" stroke-width="2.5"/>
      <path d="M -72 -38 C -56 -16, -56 16, -72 38" fill="none" stroke="#70A99E" stroke-width="1.4" opacity="0.65"/>
    </g>

    <!-- Subtle Incoming Light Ray Arrows Showing Path Through Pupil & Lens to Retina -->
    <g opacity="0.55">
      <line x1="-260" y1="-22" x2="-212" y2="-16" stroke="#5685AC" stroke-width="2"/>
      <line x1="-212" y1="-16" x2="-72" y2="-10" stroke="#5685AC" stroke-width="2"/>
      <line x1="-72" y1="-10" x2="142" y2="0" stroke="#E07A5F" stroke-width="2"/>

      <line x1="-260" y1="22" x2="-212" y2="16" stroke="#5685AC" stroke-width="2"/>
      <line x1="-212" y1="16" x2="-72" y2="10" stroke="#5685AC" stroke-width="2"/>
      <line x1="-72" y1="10" x2="142" y2="0" stroke="#E07A5F" stroke-width="2"/>
    </g>

  </g>

  <!-- =========================================================================
       CLEAN, NON-OVERLAPPING LABELS & LEADER LINES (ALL OUTSIDE ANATOMY)
       ========================================================================= -->

  <!-- 1. CORNEA -->
  <g class="anatomy-label-group" data-target="cornea" style="cursor:pointer;">
    <polyline points="256,238 195,188 158,188" fill="none" stroke="#5685AC" stroke-width="2" class="leader-line"/>
    <circle cx="256" cy="238" r="4" fill="#5685AC"/>
    <rect x="24" y="164" width="134" height="48" rx="8" fill="transparent" class="label-hitbox"/>
    <circle cx="42" cy="188" r="12" fill="#5685AC" class="pin-circle"/>
    <text x="42" y="192" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text>
    <text x="62" y="193" font-family="'Manrope', 'Inter', sans-serif" font-size="15" font-weight="800" fill="#172B42" class="label-title">Cornea</text>
  </g>

  <!-- 2. IRIS -->
  <g class="anatomy-label-group" data-target="iris" style="cursor:pointer;">
    <polyline points="346,214 240,104 176,104" fill="none" stroke="#5685AC" stroke-width="2" class="leader-line"/>
    <circle cx="346" cy="214" r="4" fill="#5685AC"/>
    <rect x="44" y="80" width="132" height="48" rx="8" fill="transparent" class="label-hitbox"/>
    <circle cx="62" cy="104" r="12" fill="#5685AC" class="pin-circle"/>
    <text x="62" y="108" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">2</text>
    <text x="82" y="109" font-family="'Manrope', 'Inter', sans-serif" font-size="15" font-weight="800" fill="#172B42" class="label-title">Iris</text>
  </g>

  <!-- 3. PUPIL -->
  <g class="anatomy-label-group" data-target="pupil" style="cursor:pointer;">
    <polyline points="348,285 205,368 158,368" fill="none" stroke="#172B42" stroke-width="2" class="leader-line"/>
    <circle cx="348" cy="285" r="4" fill="#172B42"/>
    <rect x="24" y="344" width="134" height="48" rx="8" fill="transparent" class="label-hitbox"/>
    <circle cx="42" cy="368" r="12" fill="#172B42" class="pin-circle"/>
    <text x="42" y="372" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">3</text>
    <text x="62" y="373" font-family="'Manrope', 'Inter', sans-serif" font-size="15" font-weight="800" fill="#172B42" class="label-title">Pupil</text>
  </g>

  <!-- 4. LENS -->
  <g class="anatomy-label-group" data-target="lens" style="cursor:pointer;">
    <polyline points="383,234 383,74 345,74" fill="none" stroke="#5685AC" stroke-width="2" class="leader-line"/>
    <circle cx="383" cy="234" r="4" fill="#5685AC"/>
    <rect x="220" y="50" width="125" height="48" rx="8" fill="transparent" class="label-hitbox"/>
    <circle cx="242" cy="74" r="12" fill="#5685AC" class="pin-circle"/>
    <text x="242" y="78" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">4</text>
    <text x="262" y="79" font-family="'Manrope', 'Inter', sans-serif" font-size="15" font-weight="800" fill="#172B42" class="label-title">Lens</text>
  </g>

  <!-- 5. RETINA -->
  <g class="anatomy-label-group" data-target="retina" style="cursor:pointer;">
    <polyline points="562,188 640,118 688,118" fill="none" stroke="#E07A5F" stroke-width="2" class="leader-line"/>
    <circle cx="562" cy="188" r="4" fill="#E07A5F"/>
    <rect x="688" y="94" width="150" height="48" rx="8" fill="transparent" class="label-hitbox"/>
    <circle cx="708" cy="118" r="12" fill="#E07A5F" class="pin-circle"/>
    <text x="708" y="122" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">5</text>
    <text x="728" y="123" font-family="'Manrope', 'Inter', sans-serif" font-size="15" font-weight="800" fill="#172B42" class="label-title">Retina</text>
  </g>

  <!-- 6. OPTIC NERVE -->
  <g class="anatomy-label-group" data-target="optic_nerve" style="cursor:pointer;">
    <polyline points="668,358 680,432 706,432" fill="none" stroke="#70A99E" stroke-width="2" class="leader-line"/>
    <circle cx="668" cy="358" r="4" fill="#70A99E"/>
    <rect x="706" y="408" width="174" height="48" rx="8" fill="transparent" class="label-hitbox"/>
    <circle cx="724" cy="432" r="12" fill="#70A99E" class="pin-circle"/>
    <text x="724" y="436" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">6</text>
    <text x="744" y="437" font-family="'Manrope', 'Inter', sans-serif" font-size="15" font-weight="800" fill="#172B42" class="label-title">Optic nerve</text>
  </g>
</svg>`;

class Scene03 {
  constructor() {
    this.selectedStructure = 'cornea';
    this.isShowingAll = false;
    this.progressiveTimer = null;
  }

  init() {
    const container = document.getElementById('scene-03-svg-container');
    if (container) {
      container.innerHTML = ANATOMY_SVG_CONTENT;
    }

    this.bindStructureCards();
    this.bindSvgLabels();
    this.bindControlButtons();
    this.showAllOverview(false);
  }

  bindStructureCards() {
    const cards = document.querySelectorAll('.anatomy-structure-item');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        this.stopProgressiveReveal();
        const key = card.getAttribute('data-structure');
        if (key) this.selectStructure(key);
      });
    });
  }

  bindSvgLabels() {
    const labels = document.querySelectorAll('.anatomy-label-group');
    labels.forEach(lbl => {
      lbl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.stopProgressiveReveal();
        const key = lbl.getAttribute('data-target');
        if (key) this.selectStructure(key);
      });
    });
  }

  bindControlButtons() {
    const btnReset = document.getElementById('btn-reset-anatomy');
    if (btnReset) {
      btnReset.addEventListener('click', (e) => {
        e.stopPropagation();
        this.stopProgressiveReveal();
        this.showAllOverview(true);
      });
    }

    const btnShowAll = document.getElementById('btn-show-all-labels');
    if (btnShowAll) {
      btnShowAll.addEventListener('click', (e) => {
        e.stopPropagation();
        this.playProgressiveReveal();
      });
    }
  }

  selectStructure(key, playSound = true) {
    this.selectedStructure = key;
    this.isShowingAll = false;

    const cards = document.querySelectorAll('.anatomy-structure-item');
    cards.forEach(c => {
      c.classList.toggle('active', c.getAttribute('data-structure') === key);
    });

    const labels = document.querySelectorAll('.anatomy-label-group');
    labels.forEach(l => {
      const match = l.getAttribute('data-target') === key;
      l.style.opacity = match ? '1' : '0.35';
      const title = l.querySelector('.label-title');
      if (title) {
        title.setAttribute('fill', match ? '#5685AC' : '#687789');
      }
    });

    const parts = ['cornea', 'iris', 'pupil', 'lens', 'retina', 'optic_nerve'];
    parts.forEach(p => {
      const el = document.getElementById(`svg-part-${p}`);
      if (el) {
        if (p === key) {
          el.style.opacity = '1';
          el.style.filter = 'drop-shadow(0 0 6px rgba(86, 133, 172, 0.55))';
        } else {
          el.style.opacity = '0.35';
          el.style.filter = 'none';
        }
      }
    });

    if (playSound && window.soundEngine) {
      window.soundEngine.playClick();
    }
  }

  showAllOverview(playSound = true) {
    this.isShowingAll = true;

    const cards = document.querySelectorAll('.anatomy-structure-item');
    cards.forEach(c => c.classList.remove('active'));

    const labels = document.querySelectorAll('.anatomy-label-group');
    labels.forEach(l => {
      l.style.opacity = '1';
      const title = l.querySelector('.label-title');
      if (title) title.setAttribute('fill', '#172B42');
    });

    const parts = ['cornea', 'iris', 'pupil', 'lens', 'retina', 'optic_nerve'];
    parts.forEach(p => {
      const el = document.getElementById(`svg-part-${p}`);
      if (el) {
        el.style.opacity = '1';
        el.style.filter = 'none';
      }
    });

    if (playSound && window.soundEngine) {
      window.soundEngine.playClick();
    }
  }

  playProgressiveReveal() {
    this.stopProgressiveReveal();
    const order = ['cornea', 'iris', 'pupil', 'lens', 'retina', 'optic_nerve'];
    let idx = 0;
    this.selectStructure(order[idx], true);

    this.progressiveTimer = setInterval(() => {
      idx++;
      if (idx >= order.length) {
        this.stopProgressiveReveal();
        this.showAllOverview(false);
      } else {
        this.selectStructure(order[idx], true);
      }
    }, 1100);
  }

  stopProgressiveReveal() {
    if (this.progressiveTimer) {
      clearInterval(this.progressiveTimer);
      this.progressiveTimer = null;
    }
  }

  onEnter() {
    this.showAllOverview(false);
  }

  onLeave() {
    this.stopProgressiveReveal();
  }
}

window.scene03 = new Scene03();
