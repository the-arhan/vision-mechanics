/**
 * scene10.js
 * Scene 10: The Final Connection (Redesigned Visual Conclusion)
 * Brings the entire presentation together into one continuous, restrained animated visual story:
 * OBJECT -> REFLECTED LIGHT -> EYE -> RETINA -> VISUAL PATHWAY -> BRAIN
 */

const CONCLUSION_SVG_CONTENT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 300" width="100%" height="100%">
  <defs>
    <filter id="cardSoftShadow" x="-3%" y="-5%" width="106%" height="112%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#172B42" flood-opacity="0.05"/>
    </filter>
    <marker id="flowArrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#5685AC"/>
    </marker>
    <marker id="flowArrowTeal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#70A99E"/>
    </marker>
    <linearGradient id="brainSoftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E7F0F6"/>
      <stop offset="100%" stop-color="#DCE8F2"/>
    </linearGradient>
  </defs>

  <!-- Clean White Editorial Frame -->
  <rect x="10" y="10" width="1080" height="280" rx="18" fill="#FFFFFF" stroke="#E2E5E8" stroke-width="1.5" filter="url(#cardSoftShadow)"/>

  <!-- 1. OBJECT (Clean Stylized Botanical Leaf/Flower on Left) -->
  <g id="flow-stage-1" transform="translate(105, 130)">
    <circle cx="0" cy="0" r="46" fill="#F7F7F2" stroke="#E2E5E8" stroke-width="1.5"/>
    <!-- Stem & Leaf -->
    <path d="M 0 28 C 0 10, 0 -5, 0 -18" fill="none" stroke="#70A99E" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 0 14 C 14 12, 22 2, 16 -6 C 8 -4, 2 4, 0 14 Z" fill="#70A99E"/>
    <!-- Warm Blossom -->
    <circle cx="0" cy="-20" r="14" fill="#E07A5F"/>
    <circle cx="0" cy="-20" r="5" fill="#FFFFFF" opacity="0.85"/>
    <text x="0" y="88" font-family="'Manrope', 'Inter', sans-serif" font-size="12" font-weight="800" fill="#172B42" text-anchor="middle" letter-spacing="0.8">OBJECT</text>
  </g>

  <!-- 2. REFLECTED LIGHT (Rays Traveling Object -> Eye) -->
  <g id="flow-stage-2">
    <line x1="160" y1="112" x2="328" y2="122" stroke="#E07A5F" stroke-width="2" opacity="0.6" marker-end="url(#flowArrowBlue)"/>
    <line x1="160" y1="130" x2="325" y2="130" stroke="#5685AC" stroke-width="2.5" marker-end="url(#flowArrowBlue)"/>
    <line x1="160" y1="148" x2="328" y2="138" stroke="#E07A5F" stroke-width="2" opacity="0.6" marker-end="url(#flowArrowBlue)"/>

    <!-- Restrained Animated Photon -->
    <circle cx="160" cy="130" r="4.5" fill="#E07A5F">
      <animate attributeName="cx" values="160; 335" dur="1.8s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0; 1; 1; 0" dur="1.8s" repeatCount="indefinite"/>
    </circle>

    <text x="245" y="218" font-family="'Manrope', 'Inter', sans-serif" font-size="12" font-weight="800" fill="#5685AC" text-anchor="middle" letter-spacing="0.8">REFLECTED LIGHT</text>
  </g>

  <!-- 3. EYE & 4. RETINA (Clean Cross-Section) -->
  <g id="flow-stage-3" transform="translate(415, 130)">
    <!-- Eyeball Outer -->
    <circle cx="0" cy="0" r="58" fill="#F7F9FB" stroke="#94A3B8" stroke-width="2.5"/>
    <!-- Bulging Cornea -->
    <path d="M -42 -40 C -72 -26, -78 -10, -78 0 C -78 10, -72 26, -42 40" fill="rgba(112, 169, 158, 0.2)" stroke="#5685AC" stroke-width="3"/>
    <!-- Iris -->
    <line x1="-42" y1="-34" x2="-40" y2="-13" stroke="#5685AC" stroke-width="5" stroke-linecap="round"/>
    <line x1="-42" y1="34" x2="-40" y2="13" stroke="#5685AC" stroke-width="5" stroke-linecap="round"/>
    <!-- Biconvex Lens -->
    <ellipse cx="-24" cy="0" rx="8" ry="22" fill="#E7F0F6" stroke="#5685AC" stroke-width="2"/>
    <!-- Focused Rays Inside Eye -->
    <line x1="-74" y1="-8" x2="-24" y2="-6" stroke="#5685AC" stroke-width="1.5" opacity="0.6"/>
    <line x1="-24" y1="-6" x2="50" y2="0" stroke="#E07A5F" stroke-width="1.8" opacity="0.8"/>
    <line x1="-74" y1="8" x2="-24" y2="6" stroke="#5685AC" stroke-width="1.5" opacity="0.6"/>
    <line x1="-24" y1="6" x2="50" y2="0" stroke="#E07A5F" stroke-width="1.8" opacity="0.8"/>

    <!-- 4. RETINA (Back Inner Wall) -->
    <path d="M -25 -46 A 52 52 0 1 1 -25 46" fill="none" stroke="#E07A5F" stroke-width="5" stroke-linecap="round"/>

    <text x="-28" y="88" font-family="'Manrope', 'Inter', sans-serif" font-size="12" font-weight="800" fill="#172B42" text-anchor="middle" letter-spacing="0.8">EYE</text>
    <text x="42" y="88" font-family="'Manrope', 'Inter', sans-serif" font-size="12" font-weight="800" fill="#E07A5F" text-anchor="middle" letter-spacing="0.8">RETINA</text>
  </g>

  <!-- 5. VISUAL PATHWAY (Optic Nerve -> Central Relay -> Visual Cortex) -->
  <g id="flow-stage-5">
    <path d="M 472 130 C 540 130, 580 130, 630 130" fill="none" stroke="#70A99E" stroke-width="5" stroke-linecap="round" marker-end="url(#flowArrowTeal)"/>
    <!-- Relay Node -->
    <circle cx="645" cy="130" r="8" fill="#FFFFFF" stroke="#70A99E" stroke-width="3"/>
    <!-- Continuing Pathway into Brain -->
    <path d="M 654 130 C 710 130, 760 130, 822 130" fill="none" stroke="#70A99E" stroke-width="5" stroke-dasharray="7 5" stroke-linecap="round" marker-end="url(#flowArrowTeal)"/>

    <!-- Restrained Electrical Signal Pulse -->
    <circle cx="475" cy="130" r="5" fill="#70A99E">
      <animate attributeName="cx" values="475; 645; 825" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0; 1; 1; 0" dur="2.2s" repeatCount="indefinite"/>
    </circle>

    <text x="645" y="218" font-family="'Manrope', 'Inter', sans-serif" font-size="12" font-weight="800" fill="#70A99E" text-anchor="middle" letter-spacing="0.8">VISUAL PATHWAY</text>
  </g>

  <!-- 6. BRAIN (Clean Editorial Brain Illustration with Illuminated Visual Cortex) -->
  <g id="flow-stage-6" transform="translate(925, 130)">
    <!-- Brain Silhouette (Facing Left) -->
    <path d="M -95 5 C -100 -35, -65 -68, -10 -70 C 45 -72, 92 -42, 98 4 C 102 36, 82 62, 52 66 C 28 70, 5 55, -18 52 C -45 48, -68 58, -85 40 C -95 28, -93 18, -95 5 Z"
          fill="url(#brainSoftGrad)" stroke="#5685AC" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Subtle Cerebellum -->
    <path d="M 28 54 C 48 52, 66 60, 62 76 C 56 88, 34 88, 18 76 Z" fill="#DDE8F2" stroke="#94A3B8" stroke-width="1.8"/>
    <!-- Brain Folds -->
    <path d="M -62 -22 Q -35 -10, -10 -32 Q 20 -18, 52 -35" fill="none" stroke="#94A3B8" stroke-width="1.6" opacity="0.65" stroke-linecap="round"/>
    <path d="M -68 12 Q -35 22, -5 2 Q 25 18, 56 4" fill="none" stroke="#94A3B8" stroke-width="1.6" opacity="0.65" stroke-linecap="round"/>
    <!-- Visual Cortex Glow Region at Back of Brain -->
    <path d="M 55 -28 C 86 -12, 94 22, 74 48 C 56 60, 38 50, 38 24 C 38 -4, 45 -18, 55 -28 Z"
          fill="rgba(86, 133, 172, 0.35)" stroke="#5685AC" stroke-width="2.5">
      <animate attributeName="fill-opacity" values="0.25; 0.65; 0.25" dur="2.2s" repeatCount="indefinite"/>
    </path>

    <text x="0" y="102" font-family="'Manrope', 'Inter', sans-serif" font-size="12" font-weight="800" fill="#172B42" text-anchor="middle" letter-spacing="0.8">BRAIN</text>
  </g>
</svg>`;

class Scene10 {
  constructor() {
    this.isActive = false;
  }

  init() {
    const container = document.getElementById('scene-10-svg-container');
    if (container) {
      container.innerHTML = CONCLUSION_SVG_CONTENT;
    }

    const btnRestart = document.getElementById('btn-restart-presentation');
    if (btnRestart) {
      btnRestart.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.soundEngine) window.soundEngine.playChime(523.25, 0.2);
        if (window.navigationEngine) window.navigationEngine.goToScene(1);
      });
    }
  }

  onEnter() {
    this.isActive = true;
    this.animateFlow();
  }

  onLeave() {
    this.isActive = false;
  }

  animateFlow() {
    const stages = [
      'flow-stage-1',
      'flow-stage-2',
      'flow-stage-3',
      'flow-stage-5',
      'flow-stage-6'
    ];
    stages.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.style.opacity = '1';
      }
    });
  }
}

window.scene10 = new Scene10();
