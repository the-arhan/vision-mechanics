/**
 * scene03.js
 * Scene 03: Meet the Human Eye (Major Overhaul)
 * 2-Column interactive explorer connecting the textbook sagittal SVG diagram
 * to the 6 anatomical structure cards with two-way touch highlighting and reset.
 */

const ANATOMY_SVG_CONTENT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 560" width="100%" height="100%">
  <defs>
    <filter id="panelShadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#172B42" flood-opacity="0.05"/>
    </filter>
    <linearGradient id="corneaGradClean" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#70A99E" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#5685AC" stop-opacity="0.15"/>
    </linearGradient>
    <linearGradient id="lensGradClean" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#5685AC" stop-opacity="0.3"/>
      <stop offset="50%" stop-color="#E7F0F6" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#5685AC" stop-opacity="0.3"/>
    </linearGradient>
  </defs>

  <!-- Background Canvas Container -->
  <rect x="10" y="10" width="830" height="540" rx="16" fill="#FFFFFF" stroke="#E2E5E8" stroke-width="1.5" filter="url(#panelShadow)"/>

  <!-- Centered Cross Section Eye at (410, 280) -->
  <g id="svg-eye-assembly" transform="translate(410, 280)">
    
    <!-- Vitreous Chamber (Inner Gel Body) -->
    <circle cx="0" cy="0" r="180" fill="#F7F9FB" stroke="#D1D8E0" stroke-width="2"/>

    <!-- Sclera (Outer White Coat) -->
    <path d="M -115 -140 A 184 184 0 1 1 -115 140 L -110 130 A 172 172 0 1 0 -110 -130 Z" 
          fill="#ECEFF2" stroke="#CBD5E1" stroke-width="2"/>

    <!-- Choroid (Middle Vascular Layer) -->
    <path d="M -110 -130 A 172 172 0 1 1 -110 130 L -106 122 A 164 164 0 1 0 -106 -122 Z" 
          fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>

    <!-- 5. RETINA (Inner Light-Sensitive Surface - Soft Warm Amber) -->
    <path id="svg-part-retina" class="anatomy-svg-layer" 
          d="M -106 -122 A 164 164 0 1 1 -106 122" 
          fill="none" stroke="#E07A5F" stroke-width="7" stroke-linecap="round"/>

    <!-- Fovea Centralis (Peak Acuity Dip) -->
    <ellipse cx="164" cy="0" rx="4" ry="10" fill="#D97706"/>

    <!-- 6. OPTIC NERVE (Exiting Posteriorly) -->
    <g id="svg-part-optic-nerve" class="anatomy-svg-layer" transform="translate(138, 65) rotate(25)">
      <path d="M 0 -20 L 130 -25 L 130 25 L 0 20 Z" fill="#E2E8F0" stroke="#5685AC" stroke-width="2"/>
      <line x1="20" y1="-10" x2="130" y2="-10" stroke="#70A99E" stroke-width="2.5" stroke-dasharray="4 4"/>
      <line x1="20" y1="0" x2="130" y2="0" stroke="#5685AC" stroke-width="2.5" stroke-dasharray="4 4"/>
      <line x1="20" y1="10" x2="130" y2="10" stroke="#70A99E" stroke-width="2.5" stroke-dasharray="4 4"/>
    </g>

    <!-- 1. CORNEA (Anterior Transparent Dome) -->
    <path id="svg-part-cornea" class="anatomy-svg-layer" 
          d="M -115 -140 C -225 -100, -250 -35, -250 0 C -250 35, -225 100, -115 140 C -128 95, -140 35, -140 0 C -140 -35, -128 -95, -115 -140 Z" 
          fill="url(#corneaGradClean)" stroke="#5685AC" stroke-width="3"/>

    <!-- Anterior Chamber (Aqueous Humor) -->
    <path d="M -140 0 C -140 -50, -125 -100, -115 -125 L -110 -90 C -120 -50, -125 0, -110 90 L -115 125 C -125 100, -140 50, -140 0 Z" fill="#E7F0F6" opacity="0.6"/>

    <!-- 2. IRIS (Top and Bottom Coloured Leaves) -->
    <g id="svg-part-iris" class="anatomy-svg-layer">
      <path d="M -115 -125 L -90 -40 L -98 -40 L -120 -120 Z" fill="#5685AC" stroke="#2D4A66" stroke-width="2.5"/>
      <path d="M -115 125 L -90 40 L -98 40 L -120 120 Z" fill="#5685AC" stroke="#2D4A66" stroke-width="2.5"/>
    </g>

    <!-- 3. PUPIL (Aperture opening between iris leaves) -->
    <g id="svg-part-pupil" class="anatomy-svg-layer">
      <line x1="-90" y1="-38" x2="-90" y2="38" stroke="#172B42" stroke-width="3" stroke-dasharray="3 3"/>
      <circle cx="-90" cy="0" r="6" fill="#172B42"/>
    </g>

    <!-- 4. CRYSTALLINE LENS (Biconvex Transparent Element) -->
    <g id="svg-part-lens" class="anatomy-svg-layer">
      <path d="M -75 -65 Q -45 0 -75 65 Q -105 0 -75 -65 Z" fill="url(#lensGradClean)" stroke="#5685AC" stroke-width="3"/>
      <path d="M -75 -38 Q -58 0 -75 38 Q -92 0 -75 -38 Z" fill="none" stroke="#70A99E" stroke-width="1.5" opacity="0.6"/>
    </g>

    <!-- Ciliary Body & Zonules -->
    <path d="M -115 -125 L -95 -100 L -80 -110 Z" fill="#CBD5E1" stroke="#687789" stroke-width="1.5"/>
    <line x1="-95" y1="-100" x2="-75" y2="-65" stroke="#9AA8B8" stroke-width="1.5" stroke-dasharray="2 3"/>

    <path d="M -115 125 L -95 100 L -80 110 Z" fill="#CBD5E1" stroke="#687789" stroke-width="1.5"/>
    <line x1="-95" y1="100" x2="-75" y2="65" stroke="#9AA8B8" stroke-width="1.5" stroke-dasharray="2 3"/>

    <!-- Incoming Light Ray Demonstration -->
    <g opacity="0.7">
      <line x1="-300" y1="-30" x2="-230" y2="-10" stroke="#5685AC" stroke-width="2.5"/>
      <line x1="-230" y1="-10" x2="-75" y2="0" stroke="#5685AC" stroke-width="2.5"/>
      <line x1="-75" y1="0" x2="164" y2="0" stroke="#E07A5F" stroke-width="2.5"/>
    </g>
  </g>

  <!-- Interactive Callout Pins with Large Touch Hitboxes (>= 48px) -->
  <!-- 1. Cornea Pin -->
  <g class="anatomy-pin-group" data-target="cornea" transform="translate(190, 280)" style="cursor:pointer;">
    <circle cx="0" cy="0" r="28" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="14" fill="#5685AC" stroke="#FFFFFF" stroke-width="2.5"/>
    <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text>
  </g>

  <!-- 2. Iris Pin -->
  <g class="anatomy-pin-group" data-target="iris" transform="translate(305, 185)" style="cursor:pointer;">
    <circle cx="0" cy="0" r="28" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="14" fill="#5685AC" stroke="#FFFFFF" stroke-width="2.5"/>
    <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">2</text>
  </g>

  <!-- 3. Pupil Pin -->
  <g class="anatomy-pin-group" data-target="pupil" transform="translate(315, 335)" style="cursor:pointer;">
    <circle cx="0" cy="0" r="28" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="14" fill="#172B42" stroke="#FFFFFF" stroke-width="2.5"/>
    <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">3</text>
  </g>

  <!-- 4. Lens Pin -->
  <g class="anatomy-pin-group" data-target="lens" transform="translate(355, 230)" style="cursor:pointer;">
    <circle cx="0" cy="0" r="28" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="14" fill="#5685AC" stroke="#FFFFFF" stroke-width="2.5"/>
    <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">4</text>
  </g>

  <!-- 5. Retina Pin -->
  <g class="anatomy-pin-group" data-target="retina" transform="translate(565, 210)" style="cursor:pointer;">
    <circle cx="0" cy="0" r="28" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="14" fill="#E07A5F" stroke="#FFFFFF" stroke-width="2.5"/>
    <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">5</text>
  </g>

  <!-- 6. Optic Nerve Pin -->
  <g class="anatomy-pin-group" data-target="optic_nerve" transform="translate(620, 395)" style="cursor:pointer;">
    <circle cx="0" cy="0" r="28" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="14" fill="#70A99E" stroke="#FFFFFF" stroke-width="2.5"/>
    <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">6</text>
  </g>
</svg>`;

class Scene03 {
  constructor() {
    this.selectedStructure = 'cornea';
    this.isShowingAll = false;
  }

  init() {
    const container = document.getElementById('scene-03-svg-container');
    if (container) {
      container.innerHTML = ANATOMY_SVG_CONTENT;
    }

    this.bindStructureCards();
    this.bindSvgPins();
    this.bindControlButtons();
    this.selectStructure('cornea', false);
  }

  bindStructureCards() {
    const cards = document.querySelectorAll('.anatomy-structure-item');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = card.getAttribute('data-structure');
        if (key) this.selectStructure(key);
      });
    });
  }

  bindSvgPins() {
    const pins = document.querySelectorAll('.anatomy-pin-group');
    pins.forEach(pin => {
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = pin.getAttribute('data-target');
        if (key) this.selectStructure(key);
      });
    });
  }

  bindControlButtons() {
    const btnReset = document.getElementById('btn-reset-anatomy');
    if (btnReset) {
      btnReset.addEventListener('click', (e) => {
        e.stopPropagation();
        this.resetAll();
      });
    }

    const btnShowAll = document.getElementById('btn-show-all-labels');
    if (btnShowAll) {
      btnShowAll.addEventListener('click', (e) => {
        e.stopPropagation();
        this.showAllLabels();
      });
    }
  }

  selectStructure(key, playSound = true) {
    this.selectedStructure = key;
    this.isShowingAll = false;

    // Update structure cards on right column
    const cards = document.querySelectorAll('.anatomy-structure-item');
    cards.forEach(c => {
      c.classList.toggle('active', c.getAttribute('data-structure') === key);
    });

    // Update SVG Pins
    const pins = document.querySelectorAll('.anatomy-pin-group');
    pins.forEach(p => {
      const match = p.getAttribute('data-target') === key;
      p.style.opacity = match ? '1' : '0.45';
      const c = p.querySelector('circle:nth-child(2)');
      if (c) {
        c.setAttribute('stroke-width', match ? '4' : '2.5');
        c.setAttribute('transform', match ? 'scale(1.25)' : 'scale(1)');
      }
    });

    // Highlight corresponding SVG Layer
    const partMap = {
      cornea: 'svg-part-cornea',
      iris: 'svg-part-iris',
      pupil: 'svg-part-pupil',
      lens: 'svg-part-lens',
      retina: 'svg-part-retina',
      optic_nerve: 'svg-part-optic-nerve'
    };

    Object.entries(partMap).forEach(([k, id]) => {
      const el = document.getElementById(id);
      if (el) {
        if (k === key) {
          el.style.filter = 'drop-shadow(0 0 8px rgba(86, 133, 172, 0.7))';
          el.style.opacity = '1';
        } else {
          el.style.filter = 'none';
          el.style.opacity = '0.55';
        }
      }
    });

    if (playSound && window.soundEngine) {
      window.soundEngine.playClick();
    }
  }

  resetAll() {
    this.selectedStructure = 'cornea';
    this.isShowingAll = false;

    const cards = document.querySelectorAll('.anatomy-structure-item');
    cards.forEach((c, idx) => {
      c.classList.toggle('active', idx === 0);
    });

    const pins = document.querySelectorAll('.anatomy-pin-group');
    pins.forEach(p => {
      p.style.opacity = '1';
      const c = p.querySelector('circle:nth-child(2)');
      if (c) {
        c.setAttribute('stroke-width', '2.5');
        c.setAttribute('transform', 'scale(1)');
      }
    });

    const allParts = [
      'svg-part-cornea',
      'svg-part-iris',
      'svg-part-pupil',
      'svg-part-lens',
      'svg-part-retina',
      'svg-part-optic-nerve'
    ];
    allParts.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.style.filter = 'none';
        el.style.opacity = '1';
      }
    });

    if (window.soundEngine) window.soundEngine.playClick();
  }

  showAllLabels() {
    this.isShowingAll = true;

    const pins = document.querySelectorAll('.anatomy-pin-group');
    pins.forEach(p => {
      p.style.opacity = '1';
      const c = p.querySelector('circle:nth-child(2)');
      if (c) {
        c.setAttribute('stroke-width', '3');
        c.setAttribute('transform', 'scale(1.15)');
      }
    });

    const allParts = [
      'svg-part-cornea',
      'svg-part-iris',
      'svg-part-pupil',
      'svg-part-lens',
      'svg-part-retina',
      'svg-part-optic-nerve'
    ];
    allParts.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.style.filter = 'drop-shadow(0 0 4px rgba(86, 133, 172, 0.4))';
        el.style.opacity = '1';
      }
    });

    if (window.soundEngine) window.soundEngine.playClick();
  }

  onEnter() {
    this.selectStructure(this.selectedStructure || 'cornea', false);
  }

  onLeave() {}
}

window.scene03 = new Scene03();
