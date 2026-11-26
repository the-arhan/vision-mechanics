"""
generate_editorial_assets.py
Generates clean, textbook-quality, academic educational SVG illustrations
for the new 'Beautiful Simplicity' warm ivory theme.
"""

import os

OUTPUT_DIR = "science-of-sight/assets/illustrations"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# -------------------------------------------------------------
# Asset 1: Clean Editorial Hero Eye (Slide 1)
# Warm ivory/white friendly aesthetic, soft shading, deep navy & muted blue lines
# -------------------------------------------------------------
def get_svg_editorial_hero():
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="900" height="600">
  <defs>
    <radialGradient id="irisGradWarm" cx="45%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#3A6B94"/>
      <stop offset="45%" stop-color="#5685AC"/>
      <stop offset="80%" stop-color="#70A99E"/>
      <stop offset="100%" stop-color="#2D4A66"/>
    </radialGradient>
    <radialGradient id="pupilGradWarm" cx="40%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#2A3B4C"/>
      <stop offset="100%" stop-color="#121D28"/>
    </radialGradient>
    <linearGradient id="rayGradWarm" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#5685AC" stop-opacity="0.1"/>
      <stop offset="70%" stop-color="#5685AC" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#FFB76B" stop-opacity="1"/>
    </linearGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#172B42" flood-opacity="0.08"/>
    </filter>
  </defs>

  <!-- Eye Contour Outer Sclera Card -->
  <g filter="url(#softShadow)">
    <path d="M 180 300 Q 450 120 720 300 Q 450 480 180 300 Z" fill="#FFFFFF" stroke="#D1D8E0" stroke-width="3"/>
  </g>

  <!-- Limbus (Iris Border) -->
  <circle cx="450" cy="300" r="145" fill="url(#irisGradWarm)" stroke="#2D4A66" stroke-width="3"/>

  <!-- Subtle Radial Iris Texture -->
  <g opacity="0.4" stroke="#FFFFFF" stroke-width="1.2">
""" + "".join([f'    <line x1="450" y1="300" x2="{450 + 140 * __import__("math").cos(__import__("math").radians(a)):.1f}" y2="{300 + 140 * __import__("math").sin(__import__("math").radians(a)):.1f}" stroke-dasharray="2 4"/>\n' for a in range(0, 360, 6)]) + """
  </g>

  <!-- Collarette Ring -->
  <circle cx="450" cy="300" r="88" fill="none" stroke="#E7F0F6" stroke-width="1.8" stroke-dasharray="4 4" opacity="0.7"/>

  <!-- Pupil -->
  <circle cx="450" cy="300" r="54" fill="url(#pupilGradWarm)" stroke="#172B42" stroke-width="2"/>

  <!-- Soft Glint / Corneal Light Reflection -->
  <circle cx="426" cy="276" r="14" fill="#FFFFFF" opacity="0.85"/>
  <circle cx="452" cy="312" r="5" fill="#FFFFFF" opacity="0.6"/>

  <!-- Eyelid Margins (Clean Minimalist Lines) -->
  <path d="M 160 300 Q 450 100 740 300" fill="none" stroke="#5685AC" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M 170 300 Q 450 490 730 300" fill="none" stroke="#9AA8B8" stroke-width="2" stroke-linecap="round"/>

  <!-- Clean Converging Light Rays -->
  <g opacity="0.85">
    <line x1="40" y1="210" x2="450" y2="300" stroke="url(#rayGradWarm)" stroke-width="2.5" stroke-dasharray="6 4"/>
    <line x1="30" y1="300" x2="450" y2="300" stroke="url(#rayGradWarm)" stroke-width="3.5"/>
    <line x1="40" y1="390" x2="450" y2="300" stroke="url(#rayGradWarm)" stroke-width="2.5" stroke-dasharray="6 4"/>
  </g>

  <!-- Focal Center Highlight -->
  <circle cx="450" cy="300" r="6" fill="#FFB76B"/>
</svg>"""

# -------------------------------------------------------------
# Asset 3: Meet the Human Eye - Anatomical Sagittal Cross-Section (Slide 3)
# Clean, academic, textbook illustration on soft white background
# -------------------------------------------------------------
def get_svg_editorial_anatomy():
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 560" width="850" height="560">
  <defs>
    <filter id="panelShadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#172B42" flood-opacity="0.06"/>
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
  <g transform="translate(410, 280)">
    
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
          fill="none" stroke="#E07A5F" stroke-width="6" stroke-linecap="round"/>

    <!-- Fovea Centralis (Peak Acuity Dip) -->
    <ellipse cx="164" cy="0" rx="4" ry="10" fill="#D97706"/>

    <!-- 6. OPTIC NERVE (Exiting Posteriorly) -->
    <g id="svg-part-optic-nerve" class="anatomy-svg-layer" transform="translate(138, 65) rotate(25)">
      <path d="M 0 -20 L 130 -25 L 130 25 L 0 20 Z" fill="#E2E8F0" stroke="#5685AC" stroke-width="2"/>
      <line x1="20" y1="-10" x2="130" y2="-10" stroke="#70A99E" stroke-width="2" stroke-dasharray="4 4"/>
      <line x1="20" y1="0" x2="130" y2="0" stroke="#5685AC" stroke-width="2" stroke-dasharray="4 4"/>
      <line x1="20" y1="10" x2="130" y2="10" stroke="#70A99E" stroke-width="2" stroke-dasharray="4 4"/>
    </g>

    <!-- 1. CORNEA (Anterior Transparent Dome) -->
    <path id="svg-part-cornea" class="anatomy-svg-layer" 
          d="M -115 -140 C -225 -100, -250 -35, -250 0 C -250 35, -225 100, -115 140 C -128 95, -140 35, -140 0 C -140 -35, -128 -95, -115 -140 Z" 
          fill="url(#corneaGradClean)" stroke="#5685AC" stroke-width="3"/>

    <!-- Anterior Chamber (Aqueous Humor) -->
    <path d="M -140 0 C -140 -50, -125 -100, -115 -125 L -110 -90 C -120 -50, -125 0, -110 90 L -115 125 C -125 100, -140 50, -140 0 Z" fill="#E7F0F6" opacity="0.6"/>

    <!-- 2. IRIS (Top and Bottom Coloured Leaves) -->
    <g id="svg-part-iris" class="anatomy-svg-layer">
      <!-- Upper Iris -->
      <path d="M -115 -125 L -90 -40 L -98 -40 L -120 -120 Z" fill="#5685AC" stroke="#2D4A66" stroke-width="2"/>
      <!-- Lower Iris -->
      <path d="M -115 125 L -90 40 L -98 40 L -120 120 Z" fill="#5685AC" stroke="#2D4A66" stroke-width="2"/>
    </g>

    <!-- 3. PUPIL (Aperture opening between iris leaves) -->
    <g id="svg-part-pupil" class="anatomy-svg-layer">
      <line x1="-90" y1="-38" x2="-90" y2="38" stroke="#172B42" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="-90" cy="0" r="5" fill="#172B42"/>
    </g>

    <!-- 4. CRYSTALLINE LENS (Biconvex Transparent Element) -->
    <g id="svg-part-lens" class="anatomy-svg-layer">
      <path d="M -75 -65 Q -45 0 -75 65 Q -105 0 -75 -65 Z" fill="url(#lensGradClean)" stroke="#5685AC" stroke-width="2.5"/>
      <path d="M -75 -38 Q -58 0 -75 38 Q -92 0 -75 -38 Z" fill="none" stroke="#70A99E" stroke-width="1" opacity="0.6"/>
    </g>

    <!-- Ciliary Body & Zonules -->
    <path d="M -115 -125 L -95 -100 L -80 -110 Z" fill="#CBD5E1" stroke="#687789" stroke-width="1.5"/>
    <line x1="-95" y1="-100" x2="-75" y2="-65" stroke="#9AA8B8" stroke-width="1.2" stroke-dasharray="2 3"/>

    <path d="M -115 125 L -95 100 L -80 110 Z" fill="#CBD5E1" stroke="#687789" stroke-width="1.5"/>
    <line x1="-95" y1="100" x2="-75" y2="65" stroke="#9AA8B8" stroke-width="1.2" stroke-dasharray="2 3"/>

    <!-- Incoming Demonstrative Light Ray -->
    <g opacity="0.65">
      <line x1="-300" y1="-30" x2="-230" y2="-10" stroke="#5685AC" stroke-width="2"/>
      <line x1="-230" y1="-10" x2="-75" y2="0" stroke="#5685AC" stroke-width="2"/>
      <line x1="-75" y1="0" x2="164" y2="0" stroke="#E07A5F" stroke-width="2"/>
    </g>
  </g>

  <!-- Interactive Callout Pins with Generous Touch Hit Areas -->
  <!-- 1. Cornea Pin -->
  <g class="anatomy-pin-group" data-target="cornea" transform="translate(190, 280)">
    <circle cx="0" cy="0" r="24" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="10" fill="#5685AC" stroke="#FFFFFF" stroke-width="2"/>
    <text x="0" y="4" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text>
  </g>

  <!-- 2. Iris Pin -->
  <g class="anatomy-pin-group" data-target="iris" transform="translate(305, 185)">
    <circle cx="0" cy="0" r="24" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="10" fill="#5685AC" stroke="#FFFFFF" stroke-width="2"/>
    <text x="0" y="4" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">2</text>
  </g>

  <!-- 3. Pupil Pin -->
  <g class="anatomy-pin-group" data-target="pupil" transform="translate(315, 335)">
    <circle cx="0" cy="0" r="24" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="10" fill="#172B42" stroke="#FFFFFF" stroke-width="2"/>
    <text x="0" y="4" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">3</text>
  </g>

  <!-- 4. Lens Pin -->
  <g class="anatomy-pin-group" data-target="lens" transform="translate(355, 230)">
    <circle cx="0" cy="0" r="24" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="10" fill="#5685AC" stroke="#FFFFFF" stroke-width="2"/>
    <text x="0" y="4" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">4</text>
  </g>

  <!-- 5. Retina Pin -->
  <g class="anatomy-pin-group" data-target="retina" transform="translate(565, 210)">
    <circle cx="0" cy="0" r="24" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="10" fill="#E07A5F" stroke="#FFFFFF" stroke-width="2"/>
    <text x="0" y="4" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">5</text>
  </g>

  <!-- 6. Optic Nerve Pin -->
  <g class="anatomy-pin-group" data-target="optic_nerve" transform="translate(620, 395)">
    <circle cx="0" cy="0" r="24" fill="transparent" class="touch-hitbox"/>
    <circle cx="0" cy="0" r="10" fill="#70A99E" stroke="#FFFFFF" stroke-width="2"/>
    <text x="0" y="4" font-family="'Inter', sans-serif" font-size="11" font-weight="bold" fill="#FFFFFF" text-anchor="middle">6</text>
  </g>
</svg>"""

# -------------------------------------------------------------
# Asset 8: From Eye to Brain - Simplified 3-Stage Visual (Slide 8)
# Clean educational side profile of human head showing Eye -> Optic Nerve -> Visual Cortex
# -------------------------------------------------------------
def get_svg_editorial_brain():
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 560" width="850" height="560">
  <defs>
    <filter id="headShadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#172B42" flood-opacity="0.06"/>
    </filter>
  </defs>

  <!-- Background White Card -->
  <rect x="10" y="10" width="830" height="540" rx="16" fill="#FFFFFF" stroke="#E2E5E8" stroke-width="1.5" filter="url(#headShadow)"/>

  <!-- Head Profile Silhouette (Side View Facing Left) -->
  <g transform="translate(140, 40)">
    <!-- Head Outline in Muted Slate -->
    <path d="M 120 440 L 120 370 C 120 370, 70 360, 40 320 C 20 290, 20 270, 35 250 C 45 235, 55 240, 50 215 C 45 190, 15 190, 10 180 C 5 170, 25 160, 35 155 C 50 150, 40 120, 50 80 C 65 30, 140 -10, 260 -10 C 380 -10, 450 60, 470 160 C 490 260, 440 350, 360 410 L 360 440 Z" 
          fill="#F7F9FB" stroke="#D1D8E0" stroke-width="2.5" stroke-linejoin="round"/>

    <!-- Brain Mass Contour -->
    <path id="svg-brain-contour" d="M 100 130 C 90 90, 130 30, 220 20 C 310 10, 400 30, 430 110 C 455 170, 440 240, 410 270 C 380 300, 310 320, 250 310 C 200 300, 180 260, 160 250 C 130 235, 110 180, 100 130 Z" 
          fill="#EEF3F8" stroke="#CBD5E1" stroke-width="2"/>

    <!-- 1. THE EYE (Profile) -->
    <g id="svg-head-eye" transform="translate(50, 160)">
      <circle cx="0" cy="0" r="26" fill="#FFFFFF" stroke="#5685AC" stroke-width="2.5"/>
      <!-- Cornea -->
      <path d="M -16 -20 A 26 26 0 0 0 -16 20" fill="none" stroke="#5685AC" stroke-width="3"/>
      <!-- Lens -->
      <ellipse cx="-8" cy="0" rx="3" ry="10" fill="#5685AC"/>
      <!-- Retina (Posterior Inner Surface) -->
      <path id="svg-head-retina" d="M 8 -20 A 24 24 0 0 1 8 20" fill="none" stroke="#E07A5F" stroke-width="4.5"/>
    </g>

    <!-- 2. THE OPTIC NERVE (Signal Pathway) -->
    <path id="svg-head-nerve" d="M 76 160 C 130 160, 170 200, 250 200 C 330 200, 370 230, 400 230" 
          fill="none" stroke="#70A99E" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 6"/>

    <!-- 3. THE VISUAL CORTEX (Occipital Lobe at Back of Head) -->
    <path id="svg-head-cortex" d="M 390 170 C 430 190, 445 230, 430 270 C 400 295, 360 280, 360 250 C 360 210, 375 185, 390 170 Z" 
          fill="rgba(86, 133, 172, 0.2)" stroke="#5685AC" stroke-width="3"/>

    <!-- Animated Signal Pulse along Optic Nerve -->
    <circle id="svg-head-signal-pulse" cx="76" cy="160" r="6" fill="#FFB76B">
      <animate attributeName="cx" values="76; 250; 405" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="160; 200; 230" dur="2.2s" repeatCount="indefinite"/>
    </circle>
  </g>

  <!-- Clean Visual Labels -->
  <g transform="translate(60, 470)">
    <g transform="translate(100, 0)">
      <circle cx="0" cy="0" r="14" fill="#E07A5F"/>
      <text x="0" y="5" font-family="'Inter', sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1</text>
      <text x="25" y="4" font-family="'Inter', sans-serif" font-size="13" font-weight="bold" fill="#172B42">RETINA (EYE)</text>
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
</svg>"""

with open(os.path.join(OUTPUT_DIR, "editorial_hero_eye.svg"), "w") as f:
    f.write(get_svg_editorial_hero())

with open(os.path.join(OUTPUT_DIR, "editorial_anatomy.svg"), "w") as f:
    f.write(get_svg_editorial_anatomy())

with open(os.path.join(OUTPUT_DIR, "editorial_brain.svg"), "w") as f:
    f.write(get_svg_editorial_brain())

print("Editorial SVGs generated successfully.")

