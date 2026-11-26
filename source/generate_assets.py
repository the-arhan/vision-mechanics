"""
generate_assets.py
Generates the complete suite of 10 high-precision, cinematic scientific SVG illustrations
for 'Vision Mechanics: The Science of Sight'.
Renders each asset to high-resolution PNG using Chromium headless.
"""

import os
import math
import subprocess

OUTPUT_DIR = "source/assets"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Common SVG Defs for glowing effects and futuristic dark scientific aesthetics
COMMON_DEFS = """
  <defs>
    <radialGradient id="cardGrad" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#1E293B" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.95"/>
    </radialGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
    <filter id="strongGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="14" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
    <filter id="rayGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
    <linearGradient id="cyanRay" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00F2FE" stop-opacity="0.1"/>
      <stop offset="60%" stop-color="#38BDF8" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="amberRay" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.2"/>
      <stop offset="70%" stop-color="#FBBF24" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="lensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.7"/>
      <stop offset="50%" stop-color="#0284C7" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#00F2FE" stop-opacity="0.7"/>
    </linearGradient>
    <linearGradient id="retinaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.9"/>
      <stop offset="50%" stop-color="#EA580C" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.9"/>
    </linearGradient>
  </defs>
"""

# ==============================================================================
# SLIDE 01: Hero Eye
# ==============================================================================
def create_slide_01_hero():
    # Intricate iris lines
    lines = []
    for a in range(0, 360, 2):
        rad = math.radians(a)
        c = "#00F2FE" if a % 15 == 0 else ("#38BDF8" if a % 5 == 0 else "#0284C7")
        w = 1.6 if a % 15 == 0 else 0.8
        op = 0.9 if a % 10 == 0 else 0.4
        x2 = 680 + 175 * math.cos(rad)
        y2 = 360 + 175 * math.sin(rad)
        lines.append(f'<line x1="680" y1="360" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}" opacity="{op}"/>')

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" width="1000" height="700">
  {COMMON_DEFS}
  <rect width="1000" height="700" fill="#07090E" opacity="0"/>
  
  <!-- Subtle Orbital Rings -->
  <g opacity="0.15" stroke="#38BDF8" fill="none">
    <circle cx="680" cy="360" r="320" stroke-width="1" stroke-dasharray="3 6"/>
    <circle cx="680" cy="360" r="260" stroke-width="1"/>
    <circle cx="680" cy="360" r="210" stroke-width="1.5" stroke-dasharray="8 8"/>
  </g>

  <!-- Sclera Contour -->
  <path d="M 360 360 Q 680 150 990 360 Q 680 570 360 360 Z" fill="#0C1425" stroke="#1E293B" stroke-width="2"/>
  
  <!-- Limbus Border -->
  <circle cx="680" cy="360" r="185" fill="#021424" stroke="#0369A1" stroke-width="3" filter="url(#glow)"/>

  <!-- Iris Fibers -->
  <g opacity="0.8">
    {''.join(lines)}
  </g>

  <!-- Collarette & Furrows -->
  <circle cx="680" cy="360" r="115" fill="none" stroke="#00F2FE" stroke-width="1.8" stroke-dasharray="4 4" opacity="0.8" filter="url(#glow)"/>
  <circle cx="680" cy="360" r="125" fill="none" stroke="#38BDF8" stroke-width="1.2" opacity="0.6"/>

  <!-- Pupil Aperture -->
  <circle cx="680" cy="360" r="66" fill="#010409" stroke="#0284C7" stroke-width="2.5"/>
  <circle cx="680" cy="360" r="66" fill="#000000" opacity="0.96"/>

  <!-- Sphincter Ring -->
  <circle cx="680" cy="360" r="74" fill="none" stroke="#0284C7" stroke-width="1.2" stroke-dasharray="2 3" opacity="0.7"/>

  <!-- Corneal Glass Reflex Highlights -->
  <path d="M 520 220 C 620 205, 760 205, 860 220 C 760 340, 620 340, 520 220 Z" fill="#38BDF8" opacity="0.25" filter="url(#glow)"/>
  <ellipse cx="650" cy="310" rx="30" ry="14" fill="#FFFFFF" opacity="0.5" transform="rotate(-25 650 310)" filter="url(#glow)"/>
  <circle cx="710" cy="390" r="6" fill="#FFFFFF" opacity="0.35"/>

  <!-- Laser Light Rays Entering Pupil -->
  <g filter="url(#rayGlow)">
    <line x1="50" y1="230" x2="680" y2="360" stroke="url(#cyanRay)" stroke-width="2.5" opacity="0.85"/>
    <line x1="30" y1="295" x2="680" y2="360" stroke="url(#cyanRay)" stroke-width="3.5" opacity="0.95"/>
    <line x1="10" y1="360" x2="680" y2="360" stroke="url(#cyanRay)" stroke-width="4.5" opacity="1.0"/>
    <line x1="30" y1="425" x2="680" y2="360" stroke="url(#cyanRay)" stroke-width="3.5" opacity="0.95"/>
    <line x1="50" y1="490" x2="680" y2="360" stroke="url(#cyanRay)" stroke-width="2.5" opacity="0.85"/>

    <!-- Additional Wavefronts -->
    <path d="M 180 250 A 300 300 0 0 1 180 470" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.5"/>
    <path d="M 320 280 A 200 200 0 0 1 320 440" fill="none" stroke="#00F2FE" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.6"/>
    <path d="M 460 310 A 100 100 0 0 1 460 410" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0.7"/>
  </g>

  <!-- Focal Point Spark -->
  <circle cx="680" cy="360" r="12" fill="#FFFFFF" filter="url(#glow)" opacity="0.95"/>
  <circle cx="680" cy="360" r="28" fill="#00F2FE" filter="url(#strongGlow)" opacity="0.6"/>

  <!-- High-Tech Axis Marks -->
  <g stroke="#00F2FE" stroke-width="1.5" opacity="0.7">
    <line x1="465" y1="360" x2="495" y2="360"/>
    <line x1="865" y1="360" x2="895" y2="360"/>
    <line x1="680" y1="145" x2="680" y2="175"/>
    <line x1="680" y1="545" x2="680" y2="575"/>
  </g>
</svg>"""

# ==============================================================================
# SLIDE 02: Everything Begins With Light - Pathway Diagram
# ==============================================================================
def create_slide_02_pathway():
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1050 620" width="1050" height="620">
  {COMMON_DEFS}
  
  <!-- Background Grid -->
  <g opacity="0.06" stroke="#38BDF8" stroke-width="1">
    <line x1="0" y1="150" x2="1050" y2="150"/>
    <line x1="0" y1="310" x2="1050" y2="310"/>
    <line x1="0" y1="470" x2="1050" y2="470"/>
    <line x1="260" y1="0" x2="260" y2="620"/>
    <line x1="520" y1="0" x2="520" y2="620"/>
    <line x1="780" y1="0" x2="780" y2="620"/>
  </g>

  <!-- 1. LIGHT SOURCE (Sun / Photon Emitter) -->
  <g transform="translate(130, 200)">
    <circle cx="0" cy="0" r="45" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3 5" opacity="0.6" filter="url(#glow)"/>
    <circle cx="0" cy="0" r="32" fill="#F59E0B" opacity="0.3" filter="url(#strongGlow)"/>
    <circle cx="0" cy="0" r="22" fill="#FBBF24" filter="url(#glow)"/>
    <circle cx="0" cy="0" r="12" fill="#FFFFFF"/>
    
    <!-- Radiating Wavefronts -->
    <path d="M 40 -30 A 50 50 0 0 1 50 25" fill="none" stroke="#F59E0B" stroke-width="2" opacity="0.8"/>
    <path d="M 60 -45 A 75 75 0 0 1 75 40" fill="none" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7"/>
    <path d="M 80 -60 A 100 100 0 0 1 100 55" fill="none" stroke="#F59E0B" stroke-width="1" opacity="0.5"/>
    <text x="0" y="70" fill="#FBBF24" font-family="Inter, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">1. LIGHT SOURCE</text>
    <text x="0" y="88" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Photons emitted</text>
  </g>

  <!-- Incident Rays from Source to Object -->
  <g filter="url(#rayGlow)">
    <line x1="160" y1="215" x2="330" y2="340" stroke="url(#amberRay)" stroke-width="3" stroke-dasharray="8 4"/>
    <line x1="150" y1="235" x2="320" y2="365" stroke="url(#amberRay)" stroke-width="2" stroke-dasharray="6 4"/>
    <line x1="170" y1="200" x2="340" y2="320" stroke="url(#amberRay)" stroke-width="2" stroke-dasharray="6 4"/>
  </g>

  <!-- 2. PHYSICAL OBJECT (Target / Reflector) -->
  <g transform="translate(350, 350)">
    <!-- 3D Geometric Prism Object -->
    <polygon points="0,-60 45,-30 45,40 0,70 -45,40 -45,-30" fill="#1E293B" stroke="#00F2FE" stroke-width="2.5" filter="url(#glow)"/>
    <polygon points="0,-60 45,-30 0,-5 -45,-30" fill="#334155" opacity="0.9"/>
    <polygon points="0,-5 45,-30 45,40 0,65" fill="#0F172A" opacity="0.95"/>
    <polygon points="0,-5 -45,-30 -45,40 0,65" fill="#1E293B" opacity="0.9"/>
    <circle cx="0" cy="5" r="4" fill="#00F2FE" filter="url(#glow)"/>
    
    <text x="0" y="95" fill="#00F2FE" font-family="Inter, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">2. OBJECT REFLECTION</text>
    <text x="0" y="113" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Scattered photon waves</text>
  </g>

  <!-- Reflected Rays Traveling from Object to Eye -->
  <g filter="url(#rayGlow)">
    <line x1="395" y1="330" x2="620" y2="280" stroke="url(#cyanRay)" stroke-width="3"/>
    <line x1="395" y1="350" x2="620" y2="300" stroke="url(#cyanRay)" stroke-width="3.5"/>
    <line x1="395" y1="370" x2="620" y2="320" stroke="url(#cyanRay)" stroke-width="3"/>
    
    <!-- Directional photon pulse chevrons -->
    <polygon points="500,298 490,293 490,303" fill="#00F2FE"/>
    <polygon points="510,318 500,313 500,323" fill="#00F2FE"/>
  </g>

  <!-- 3. HUMAN EYE OPTICAL SYSTEM -->
  <g transform="translate(670, 300)">
    <!-- Eye silhouette outline -->
    <ellipse cx="40" cy="0" rx="65" ry="60" fill="#0A101D" stroke="#1E293B" stroke-width="2"/>
    <!-- Cornea dome -->
    <path d="M -20 -35 A 42 42 0 0 1 -20 35" fill="none" stroke="#00F2FE" stroke-width="3.5" filter="url(#glow)"/>
    <!-- Crystalline Lens -->
    <path d="M 0 -22 Q 10 0 0 22 Q -10 0 0 -22 Z" fill="url(#lensGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <!-- Retina surface -->
    <path d="M 90 -45 A 60 60 0 0 1 90 45" fill="none" stroke="#F59E0B" stroke-width="4" filter="url(#glow)"/>
    
    <!-- Internal Ray Focus -->
    <line x1="-20" y1="-20" x2="0" y2="-12" stroke="#00F2FE" stroke-width="2"/>
    <line x1="-20" y1="20" x2="0" y2="12" stroke="#00F2FE" stroke-width="2"/>
    <line x1="0" y1="-12" x2="95" y2="0" stroke="#FFFFFF" stroke-width="2.5" filter="url(#glow)"/>
    <line x1="0" y1="12" x2="95" y2="0" stroke="#FFFFFF" stroke-width="2.5" filter="url(#glow)"/>
    <circle cx="95" cy="0" r="5" fill="#F59E0B" filter="url(#glow)"/>

    <text x="35" y="85" fill="#38BDF8" font-family="Inter, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">3. OCULAR REFRACTION</text>
    <text x="35" y="103" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Cornea + Lens focus (~60 D)</text>
  </g>

  <!-- Action Potential Nerve Impulses to Brain -->
  <g filter="url(#rayGlow)">
    <path d="M 770 300 C 810 300, 830 250, 870 250" fill="none" stroke="#A855F7" stroke-width="3.5" stroke-dasharray="8 6"/>
    <circle cx="820" cy="285" r="4" fill="#00F2FE" filter="url(#glow)"/>
    <circle cx="850" cy="260" r="4" fill="#A855F7" filter="url(#glow)"/>
  </g>

  <!-- 4. VISUAL CORTEX / BRAIN PERCEPTION -->
  <g transform="translate(930, 240)">
    <!-- Stylized brain contour -->
    <path d="M -35 0 C -35 -30, 0 -45, 30 -35 C 50 -30, 55 -10, 45 15 C 35 35, 10 40, -15 35 C -30 30, -35 15, -35 0 Z" fill="#1E1B4B" stroke="#A855F7" stroke-width="2" filter="url(#glow)"/>
    <!-- Neural network node points -->
    <circle cx="-10" cy="-10" r="3" fill="#00F2FE"/>
    <circle cx="15" cy="-15" r="3" fill="#A855F7"/>
    <circle cx="20" cy="10" r="3" fill="#00F2FE"/>
    <circle cx="-5" cy="15" r="3" fill="#FFFFFF"/>
    <line x1="-10" y1="-10" x2="15" y2="-15" stroke="#A855F7" stroke-width="1.2"/>
    <line x1="15" y1="-15" x2="20" y2="10" stroke="#00F2FE" stroke-width="1.2"/>
    <line x1="-10" y1="-10" x2="-5" y2="15" stroke="#FFFFFF" stroke-width="1.2"/>

    <text x="10" y="65" fill="#A855F7" font-family="Inter, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">4. PERCEPTION</text>
    <text x="10" y="83" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Cortical reconstruction</text>
  </g>
</svg>"""

# ==============================================================================
# SLIDE 03: Anatomy of the Human Eye - Full Cross Section
# ==============================================================================
def create_slide_03_anatomy():
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 680" width="1100" height="680">
  {COMMON_DEFS}
  
  <!-- Center Eye at (520, 340) -->
  <g transform="translate(520, 340)">
    <!-- Vitreous Chamber Body -->
    <circle cx="0" cy="0" r="210" fill="#090E1A" stroke="#1E293B" stroke-width="4"/>

    <!-- Sclera (Outer White Protective Coat) -->
    <path d="M -135 -165 A 214 214 0 1 1 -135 165 L -130 155 A 202 202 0 1 0 -130 -155 Z" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>

    <!-- Choroid (Vascular Layer) -->
    <path d="M -130 -155 A 204 204 0 1 1 -130 155 L -125 145 A 194 194 0 1 0 -125 -145 Z" fill="#1C1917" stroke="#991B1B" stroke-width="1"/>

    <!-- Retina (Neurosensory Photosensitive Inner Layer) -->
    <path d="M -125 -145 A 195 195 0 1 1 -125 145" fill="none" stroke="url(#retinaGrad)" stroke-width="5" filter="url(#glow)"/>

    <!-- Fovea Centralis (Tiny depression of peak visual acuity) -->
    <ellipse cx="195" cy="0" rx="4" ry="12" fill="#FBBF24" filter="url(#glow)"/>

    <!-- Optic Disc & Optic Nerve Pathway (Exiting posteriorly at angle) -->
    <g transform="translate(165, 80) rotate(25)">
      <path d="M 0 -22 L 140 -28 L 140 28 L 0 22 Z" fill="#0F172A" stroke="#A855F7" stroke-width="2"/>
      <line x1="20" y1="-12" x2="140" y2="-12" stroke="#00F2FE" stroke-width="1.5" stroke-dasharray="6 4"/>
      <line x1="20" y1="0" x2="140" y2="0" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="6 4"/>
      <line x1="20" y1="12" x2="140" y2="12" stroke="#00F2FE" stroke-width="1.5" stroke-dasharray="6 4"/>
    </g>

    <!-- Cornea (Anterior Steep Transparent Dome, 43D Power) -->
    <path d="M -135 -165 C -260 -120, -290 -40, -290 0 C -290 40, -260 120, -135 165 C -150 110, -165 40, -165 0 C -165 -40, -150 -110, -135 -165 Z" 
          fill="url(#lensGrad)" stroke="#00F2FE" stroke-width="3" filter="url(#glow)" opacity="0.85"/>

    <!-- Anterior Chamber Aqueous Humor -->
    <path d="M -165 0 C -165 -60, -145 -120, -135 -150 L -130 -110 C -140 -60, -145 0, -130 110 L -135 150 C -145 120, -165 60, -165 0 Z" fill="#0284C7" opacity="0.15"/>

    <!-- Iris & Pupil (Aperture Diaphragm) -->
    <!-- Top Iris leaf -->
    <path d="M -135 -145 L -105 -50 L -115 -50 L -140 -140 Z" fill="#0284C7" stroke="#38BDF8" stroke-width="1.5"/>
    <circle cx="-105" cy="-50" r="3" fill="#00F2FE" filter="url(#glow)"/>
    <!-- Bottom Iris leaf -->
    <path d="M -135 145 L -105 50 L -115 50 L -140 140 Z" fill="#0284C7" stroke="#38BDF8" stroke-width="1.5"/>
    <circle cx="-105" cy="50" r="3" fill="#00F2FE" filter="url(#glow)"/>

    <!-- Pupil Void between -50 and +50 on y -->
    <line x1="-105" y1="-48" x2="-105" y2="48" stroke="#00F2FE" stroke-width="1" stroke-dasharray="3 4" opacity="0.4"/>

    <!-- Crystalline Lens (Biconvex Elastic Focus Element, 17D Power) -->
    <path d="M -90 -75 Q -55 0 -90 75 Q -125 0 -90 -75 Z" fill="url(#lensGrad)" stroke="#00F2FE" stroke-width="2.5" filter="url(#glow)" opacity="0.9"/>
    <!-- Internal nucleus ring -->
    <path d="M -90 -45 Q -70 0 -90 45 Q -110 0 -90 -45 Z" fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.4"/>

    <!-- Ciliary Body & Zonular Fibers -->
    <!-- Upper ciliary complex -->
    <path d="M -135 -145 L -110 -115 L -90 -125 Z" fill="#1E293B" stroke="#00F2FE" stroke-width="1.5"/>
    <line x1="-110" y1="-115" x2="-90" y2="-75" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="2 3"/>
    <line x1="-100" y1="-120" x2="-85" y2="-70" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="2 3"/>
    <!-- Lower ciliary complex -->
    <path d="M -135 145 L -110 115 L -90 125 Z" fill="#1E293B" stroke="#00F2FE" stroke-width="1.5"/>
    <line x1="-110" y1="115" x2="-90" y2="75" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="2 3"/>
    <line x1="-100" y1="120" x2="-85" y2="70" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="2 3"/>
  </g>

  <!-- ================= ANATOMICAL CALLOUT LABELS ================= -->
  <!-- 1. CORNEA -->
  <g transform="translate(180, 160)">
    <line x1="160" y1="130" x2="60" y2="20" stroke="#00F2FE" stroke-width="1.5"/>
    <circle cx="270" cy="340" r="5" fill="#00F2FE" filter="url(#glow)"/>
    <circle cx="60" cy="20" r="3" fill="#FFFFFF"/>
    <rect x="-140" y="-15" width="200" height="60" rx="6" fill="#0F172A" stroke="#00F2FE" stroke-width="1.5"/>
    <text x="-125" y="10" fill="#00F2FE" font-family="Inter, sans-serif" font-size="14" font-weight="bold">1. CORNEA</text>
    <text x="-125" y="28" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">~70% of optical power (43 D)</text>
  </g>

  <!-- 2. IRIS -->
  <g transform="translate(320, 90)">
    <line x1="90" y1="170" x2="30" y2="40" stroke="#38BDF8" stroke-width="1.5"/>
    <circle cx="410" cy="260" r="5" fill="#38BDF8" filter="url(#glow)"/>
    <circle cx="30" cy="40" r="3" fill="#FFFFFF"/>
    <rect x="-110" y="-15" width="170" height="55" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="-95" y="10" fill="#38BDF8" font-family="Inter, sans-serif" font-size="14" font-weight="bold">2. IRIS</text>
    <text x="-95" y="27" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">Controls pupil aperture</text>
  </g>

  <!-- 3. PUPIL -->
  <g transform="translate(220, 480)">
    <line x1="190" y1="-140" x2="40" y2="0" stroke="#00F2FE" stroke-width="1.5"/>
    <circle cx="415" cy="340" r="5" fill="#00F2FE" filter="url(#glow)"/>
    <circle cx="40" cy="0" r="3" fill="#FFFFFF"/>
    <rect x="-130" y="-15" width="170" height="55" rx="6" fill="#0F172A" stroke="#00F2FE" stroke-width="1.5"/>
    <text x="-115" y="10" fill="#00F2FE" font-family="Inter, sans-serif" font-size="14" font-weight="bold">3. PUPIL</text>
    <text x="-115" y="27" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">Regulates photon intake</text>
  </g>

  <!-- 4. CRYSTALLINE LENS -->
  <g transform="translate(430, 560)">
    <line x1="0" y1="-145" x2="-40" y2="-40" stroke="#00F2FE" stroke-width="1.5"/>
    <circle cx="430" cy="415" r="5" fill="#00F2FE" filter="url(#glow)"/>
    <circle cx="-40" cy="-40" r="3" fill="#FFFFFF"/>
    <rect x="-160" y="-25" width="200" height="60" rx="6" fill="#0F172A" stroke="#00F2FE" stroke-width="1.5"/>
    <text x="-145" y="0" fill="#00F2FE" font-family="Inter, sans-serif" font-size="14" font-weight="bold">4. LENS</text>
    <text x="-145" y="18" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">Dynamic accommodation (17 D)</text>
  </g>

  <!-- 5. RETINA -->
  <g transform="translate(850, 150)">
    <line x1="-160" y1="90" x2="-40" y2="10" stroke="#F59E0B" stroke-width="1.5"/>
    <circle cx="690" cy="240" r="5" fill="#F59E0B" filter="url(#glow)"/>
    <circle cx="-40" cy="10" r="3" fill="#FFFFFF"/>
    <rect x="-20" y="-15" width="200" height="60" rx="6" fill="#0F172A" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="-5" y="10" fill="#F59E0B" font-family="Inter, sans-serif" font-size="14" font-weight="bold">5. RETINA</text>
    <text x="-5" y="28" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">126M Rods &amp; Cones sensor</text>
  </g>

  <!-- 6. OPTIC NERVE -->
  <g transform="translate(880, 480)">
    <line x1="-150" y1="-60" x2="-40" y2="0" stroke="#A855F7" stroke-width="1.5"/>
    <circle cx="730" cy="420" r="5" fill="#A855F7" filter="url(#glow)"/>
    <circle cx="-40" cy="0" r="3" fill="#FFFFFF"/>
    <rect x="-20" y="-15" width="200" height="60" rx="6" fill="#0F172A" stroke="#A855F7" stroke-width="1.5"/>
    <text x="-5" y="10" fill="#A855F7" font-family="Inter, sans-serif" font-size="14" font-weight="bold">6. OPTIC NERVE</text>
    <text x="-5" y="28" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">1.2M ganglion axons to brain</text>
  </g>
</svg>"""

# ==============================================================================
# SLIDE 04: The First Gate: Pupil Dilation (Dark) vs Constriction (Bright)
# ==============================================================================
def create_slide_04_pupil_states():
    # Left: DARK (Dilated 7.5mm)
    dark_lines = []
    for a in range(0, 360, 4):
        rad = math.radians(a)
        x2 = 270 + 130 * math.cos(rad)
        y2 = 300 + 130 * math.sin(rad)
        c = "#38BDF8" if a % 20 == 0 else "#0284C7"
        dark_lines.append(f'<line x1="270" y1="300" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="1.2" opacity="0.6"/>')

    # Right: BRIGHT (Constricted 2.5mm)
    bright_lines = []
    for a in range(0, 360, 3):
        rad = math.radians(a)
        x2 = 780 + 130 * math.cos(rad)
        y2 = 300 + 130 * math.sin(rad)
        c = "#00F2FE" if a % 15 == 0 else "#0369A1"
        bright_lines.append(f'<line x1="780" y1="300" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="1.4" opacity="0.7"/>')

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1050 620" width="1050" height="620">
  {COMMON_DEFS}

  <!-- LEFT PANEL: DARK ENVIRONMENT (MYDRIASIS) -->
  <g>
    <!-- Background Card Frame -->
    <rect x="50" y="40" width="440" height="540" rx="12" fill="#0C1322" stroke="#1E293B" stroke-width="1.5"/>
    <rect x="70" y="60" width="120" height="28" rx="14" fill="#0284C7" opacity="0.2"/>
    <text x="130" y="79" fill="#38BDF8" font-family="Inter, sans-serif" font-size="12" font-weight="bold" text-anchor="middle" letter-spacing="1">DIM LIGHT / NIGHT</text>

    <!-- Star / Moon Icon -->
    <circle cx="430" cy="74" r="14" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
    <path d="M 434 66 A 10 10 0 1 0 434 82 A 7 7 0 0 1 434 66 Z" fill="#38BDF8"/>

    <!-- Eye Contour -->
    <circle cx="270" cy="270" r="145" fill="#080D1A" stroke="#1E293B" stroke-width="2"/>
    <circle cx="270" cy="270" r="130" fill="#021424" stroke="#0369A1" stroke-width="2"/>
    
    <!-- Iris Fibers (Stretched thin radially) -->
    <g opacity="0.65">
      {''.join(dark_lines)}
    </g>

    <!-- Dilated Pupil (Diameter ~7.5 mm) -->
    <circle cx="270" cy="270" r="76" fill="#000000" stroke="#0284C7" stroke-width="2.5" filter="url(#glow)"/>
    <circle cx="270" cy="270" r="76" fill="#000000"/>

    <!-- Radial Muscle Vectors (Dilator Pupillae) -->
    <g stroke="#38BDF8" stroke-width="1.5" opacity="0.8">
      <line x1="270" y1="180" x2="270" y2="150"/>
      <polygon points="270,145 266,155 274,155" fill="#38BDF8"/>
      <line x1="270" y1="360" x2="270" y2="390"/>
      <polygon points="270,395 266,385 274,385" fill="#38BDF8"/>
      <line x1="180" y1="270" x2="150" y2="270"/>
      <polygon points="145,270 155,266 155,274" fill="#38BDF8"/>
      <line x1="360" y1="270" x2="390" y2="270"/>
      <polygon points="395,270 385,266 385,274" fill="#38BDF8"/>
    </g>

    <!-- Metric Callouts -->
    <rect x="80" y="440" width="380" height="115" rx="8" fill="#0F172A" stroke="#0284C7" stroke-width="1"/>
    <text x="100" y="470" fill="#38BDF8" font-family="Inter, sans-serif" font-size="15" font-weight="bold">MYDRIASIS (PUPIL DILATION)</text>
    <text x="100" y="495" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="13">• Diameter: <tspan fill="#00F2FE" font-weight="bold">~7.0 to 8.0 mm</tspan></text>
    <text x="100" y="515" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="13">• Effector: <tspan fill="#38BDF8">Radial Dilator Pupillae</tspan> contracts</text>
    <text x="100" y="535" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">• Objective: Maximizes photon capture for rods in scotopic vision</text>
  </g>

  <!-- RIGHT PANEL: BRIGHT ENVIRONMENT (MIOSIS) -->
  <g>
    <!-- Background Card Frame -->
    <rect x="560" y="40" width="440" height="540" rx="12" fill="#0C1322" stroke="#1E293B" stroke-width="1.5"/>
    <rect x="580" y="60" width="130" height="28" rx="14" fill="#F59E0B" opacity="0.2"/>
    <text x="645" y="79" fill="#FBBF24" font-family="Inter, sans-serif" font-size="12" font-weight="bold" text-anchor="middle" letter-spacing="1">BRIGHT DAYLIGHT</text>

    <!-- Sun Icon -->
    <circle cx="940" cy="74" r="14" fill="#0F172A" stroke="#FBBF24" stroke-width="1.5"/>
    <circle cx="940" cy="74" r="6" fill="#FBBF24"/>
    <g stroke="#FBBF24" stroke-width="1.5">
      <line x1="940" y1="54" x2="940" y2="58"/>
      <line x1="940" y1="90" x2="940" y2="94"/>
      <line x1="920" y1="74" x2="924" y2="74"/>
      <line x1="956" y1="74" x2="960" y2="74"/>
    </g>

    <!-- Eye Contour -->
    <circle cx="780" cy="270" r="145" fill="#080D1A" stroke="#1E293B" stroke-width="2"/>
    <circle cx="780" cy="270" r="130" fill="#021424" stroke="#00F2FE" stroke-width="2"/>

    <!-- Iris Fibers (Dense contracted pattern) -->
    <g opacity="0.8">
      {''.join(bright_lines)}
    </g>

    <!-- Constricted Pupil (Diameter ~2.5 mm) -->
    <circle cx="780" cy="270" r="28" fill="#000000" stroke="#00F2FE" stroke-width="2.5" filter="url(#glow)"/>
    <circle cx="780" cy="270" r="28" fill="#000000"/>

    <!-- Concentric Sphincter Muscle Vectors (Sphincter Pupillae) -->
    <circle cx="780" cy="270" r="42" fill="none" stroke="#00F2FE" stroke-width="2" stroke-dasharray="4 4" filter="url(#glow)"/>
    <g stroke="#00F2FE" stroke-width="1.5">
      <line x1="745" y1="270" x2="760" y2="270"/>
      <polygon points="765,270 757,266 757,274" fill="#00F2FE"/>
      <line x1="815" y1="270" x2="800" y2="270"/>
      <polygon points="795,270 803,266 803,274" fill="#00F2FE"/>
      <line x1="780" y1="235" x2="780" y2="250"/>
      <polygon points="780,255 776,247 784,247" fill="#00F2FE"/>
      <line x1="780" y1="305" x2="780" y2="290"/>
      <polygon points="780,285 776,293 784,293" fill="#00F2FE"/>
    </g>

    <!-- Metric Callouts -->
    <rect x="590" y="440" width="380" height="115" rx="8" fill="#0F172A" stroke="#00F2FE" stroke-width="1"/>
    <text x="610" y="470" fill="#00F2FE" font-family="Inter, sans-serif" font-size="15" font-weight="bold">MIOSIS (PUPIL CONSTRICTION)</text>
    <text x="610" y="495" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="13">• Diameter: <tspan fill="#00F2FE" font-weight="bold">~2.0 to 3.0 mm</tspan></text>
    <text x="610" y="515" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="13">• Effector: <tspan fill="#38BDF8">Circular Sphincter Pupillae</tspan> contracts</text>
    <text x="610" y="535" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">• Objective: Sharper optical depth of field; protects retinal pigments</text>
  </g>
</svg>"""

# ==============================================================================
# SLIDE 05: The Eye's Natural Lens - Helmholtz Accommodation
# ==============================================================================
def create_slide_05_accommodation():
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 620" width="1080" height="620">
  {COMMON_DEFS}

  <!-- TOP PANEL: DISTANT VISION (>6 METERS) -->
  <g transform="translate(40, 30)">
    <rect width="1000" height="260" rx="10" fill="#0C1322" stroke="#1E293B" stroke-width="1.5"/>
    <text x="30" y="35" fill="#38BDF8" font-family="Inter, sans-serif" font-size="14" font-weight="bold" letter-spacing="1">DISTANT VISION (OBJECT AT INFINITY &gt; 6m)</text>
    
    <!-- Incoming Parallel Rays -->
    <g filter="url(#rayGlow)">
      <line x1="40" y1="100" x2="360" y2="100" stroke="url(#cyanRay)" stroke-width="2.5"/>
      <line x1="40" y1="140" x2="360" y2="140" stroke="url(#cyanRay)" stroke-width="3"/>
      <line x1="40" y1="180" x2="360" y2="180" stroke="url(#cyanRay)" stroke-width="2.5"/>
    </g>

    <!-- Flattened Lens System at x=400, y=140 -->
    <!-- Ciliary Muscle relaxed (wide ring) -->
    <path d="M 370 50 L 430 50 L 410 75 L 390 75 Z" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5"/>
    <path d="M 370 230 L 430 230 L 410 205 L 390 205 Z" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5"/>
    
    <!-- Taut Zonular Fibers (High Tension) -->
    <line x1="400" y1="75" x2="400" y2="95" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="390" y1="75" x2="395" y2="97" stroke="#38BDF8" stroke-width="1.5"/>
    <line x1="410" y1="75" x2="405" y2="97" stroke="#38BDF8" stroke-width="1.5"/>

    <line x1="400" y1="205" x2="400" y2="185" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="390" y1="205" x2="395" y2="183" stroke="#38BDF8" stroke-width="1.5"/>
    <line x1="410" y1="205" x2="405" y2="183" stroke="#38BDF8" stroke-width="1.5"/>

    <!-- Flattened, thin biconvex crystalline lens -->
    <path d="M 400 95 Q 418 140 400 185 Q 382 140 400 95 Z" fill="url(#lensGrad)" stroke="#00F2FE" stroke-width="2.5" filter="url(#glow)"/>

    <!-- Refracted Converging Rays -->
    <g filter="url(#rayGlow)">
      <line x1="408" y1="108" x2="680" y2="140" stroke="url(#cyanRay)" stroke-width="2.5"/>
      <line x1="412" y1="140" x2="680" y2="140" stroke="url(#cyanRay)" stroke-width="3"/>
      <line x1="408" y1="172" x2="680" y2="140" stroke="url(#cyanRay)" stroke-width="2.5"/>
    </g>

    <!-- Retina Plane -->
    <path d="M 680 80 A 100 100 0 0 1 680 200" fill="none" stroke="#F59E0B" stroke-width="4" filter="url(#glow)"/>
    <circle cx="680" cy="140" r="5" fill="#FFFFFF" filter="url(#glow)"/>

    <!-- Metrics Column -->
    <rect x="730" y="40" width="240" height="180" rx="6" fill="#0F172A" stroke="#1E293B" stroke-width="1"/>
    <text x="750" y="70" fill="#38BDF8" font-family="Inter, sans-serif" font-size="13" font-weight="bold">DYNAMIC METRICS</text>
    <text x="750" y="98" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Ciliary Muscle: <tspan fill="#38BDF8" font-weight="bold">RELAXED</tspan></text>
    <text x="750" y="123" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Zonular Fibers: <tspan fill="#FFFFFF" font-weight="bold">TAUT / TENSE</tspan></text>
    <text x="750" y="148" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Lens Geometry: <tspan fill="#00F2FE">FLAT / THIN</tspan></text>
    <text x="750" y="173" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Curvature Radius: <tspan fill="#FBBF24">~10.0 mm</tspan></text>
    <text x="750" y="198" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Optical Power: <tspan fill="#00F2FE" font-weight="bold">~20 Diopters</tspan></text>
  </g>

  <!-- BOTTOM PANEL: NEAR VISION (<1 METER) -->
  <g transform="translate(40, 310)">
    <rect width="1000" height="270" rx="10" fill="#0C1322" stroke="#1E293B" stroke-width="1.5"/>
    <text x="30" y="35" fill="#00F2FE" font-family="Inter, sans-serif" font-size="14" font-weight="bold" letter-spacing="1">NEAR VISION (READING / CLOSE OBJECT &lt; 1m)</text>
    
    <!-- Incoming Divergent Rays from point at (60, 140) -->
    <circle cx="60" cy="140" r="5" fill="#00F2FE" filter="url(#glow)"/>
    <g filter="url(#rayGlow)">
      <line x1="60" y1="140" x2="360" y2="85" stroke="url(#cyanRay)" stroke-width="2.5"/>
      <line x1="60" y1="140" x2="360" y2="140" stroke="url(#cyanRay)" stroke-width="3"/>
      <line x1="60" y1="140" x2="360" y2="195" stroke="url(#cyanRay)" stroke-width="2.5"/>
    </g>

    <!-- Thickened Rounded Lens System at x=400, y=140 -->
    <!-- Ciliary Muscle contracted (constricts inward toward equator) -->
    <path d="M 370 65 L 430 65 L 410 88 L 390 88 Z" fill="#0284C7" stroke="#00F2FE" stroke-width="2" filter="url(#glow)"/>
    <path d="M 370 215 L 430 215 L 410 192 L 390 192 Z" fill="#0284C7" stroke="#00F2FE" stroke-width="2" filter="url(#glow)"/>

    <!-- Slackened Zonular Fibers (Wavy / Low Tension) -->
    <path d="M 400 88 Q 396 95 400 102" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="2 2"/>
    <path d="M 400 192 Q 404 185 400 178" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="2 2"/>

    <!-- Thickened, highly curved rounded biconvex crystalline lens -->
    <path d="M 400 102 Q 436 140 400 178 Q 364 140 400 102 Z" fill="url(#lensGrad)" stroke="#00F2FE" stroke-width="3" filter="url(#glow)"/>

    <!-- Strongly Refracted Rays converging on Retina -->
    <g filter="url(#rayGlow)">
      <line x1="416" y1="115" x2="680" y2="140" stroke="url(#cyanRay)" stroke-width="2.5"/>
      <line x1="424" y1="140" x2="680" y2="140" stroke="url(#cyanRay)" stroke-width="3"/>
      <line x1="416" y1="165" x2="680" y2="140" stroke="url(#cyanRay)" stroke-width="2.5"/>
    </g>

    <!-- Retina Plane -->
    <path d="M 680 80 A 100 100 0 0 1 680 200" fill="none" stroke="#F59E0B" stroke-width="4" filter="url(#glow)"/>
    <circle cx="680" cy="140" r="5" fill="#FFFFFF" filter="url(#glow)"/>

    <!-- Metrics Column -->
    <rect x="730" y="40" width="240" height="190" rx="6" fill="#0F172A" stroke="#00F2FE" stroke-width="1"/>
    <text x="750" y="70" fill="#00F2FE" font-family="Inter, sans-serif" font-size="13" font-weight="bold">DYNAMIC METRICS</text>
    <text x="750" y="98" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Ciliary Muscle: <tspan fill="#00F2FE" font-weight="bold">CONTRACTED</tspan></text>
    <text x="750" y="123" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Zonular Fibers: <tspan fill="#94A3B8">RELAXED / SLACK</tspan></text>
    <text x="750" y="148" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Lens Geometry: <tspan fill="#00F2FE" font-weight="bold">ROUNDED / THICK</tspan></text>
    <text x="750" y="173" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Curvature Radius: <tspan fill="#FBBF24">~5.5 mm</tspan></text>
    <text x="750" y="198" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">Optical Power: <tspan fill="#00F2FE" font-weight="bold">~33 Diopters (+13D)</tspan></text>
  </g>
</svg>"""

# ==============================================================================
# SLIDE 06: The Moment of Image Formation - Scientifically Accurate Optical Ray Diagram
# ==============================================================================
def create_slide_06_ray_diagram():
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 640" width="1100" height="640">
  {COMMON_DEFS}

  <!-- OPTICAL AXIS (Horizontal Datum Line) -->
  <line x1="50" y1="320" x2="1050" y2="320" stroke="#334155" stroke-width="1.5" stroke-dasharray="6 6"/>
  <text x="70" y="310" fill="#64748B" font-family="Inter, sans-serif" font-size="11" letter-spacing="1">PRINCIPAL OPTICAL AXIS</text>

  <!-- UPRIGHT OBJECT (Luminous Arrow at Distance do) -->
  <g transform="translate(140, 320)">
    <!-- Upright Arrow from y=0 to y=-150 -->
    <line x1="0" y1="0" x2="0" y2="-150" stroke="#00F2FE" stroke-width="4.5" filter="url(#glow)"/>
    <polygon points="0,-165 -12,-145 12,-145" fill="#00F2FE" filter="url(#glow)"/>
    <circle cx="0" cy="0" r="4" fill="#00F2FE"/>
    
    <text x="0" y="30" fill="#00F2FE" font-family="Inter, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">OBJECT</text>
    <text x="0" y="48" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Upright (h)</text>
  </g>

  <!-- EYE OPTICAL SYSTEM SILHOUETTE (Cornea + Lens) -->
  <!-- Cornea at x=520 -->
  <path d="M 520 180 C 470 240, 470 400, 520 460" fill="none" stroke="#00F2FE" stroke-width="3" filter="url(#glow)"/>
  <text x="500" y="160" fill="#00F2FE" font-family="Inter, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">CORNEA (~43 D)</text>

  <!-- Equivalent Principal Refraction Plane at x=560 -->
  <line x1="560" y1="170" x2="560" y2="470" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.5"/>
  
  <!-- Crystalline Biconvex Lens at x=560 -->
  <path d="M 560 200 Q 580 320 560 440 Q 540 320 560 200 Z" fill="url(#lensGrad)" stroke="#38BDF8" stroke-width="2" filter="url(#glow)"/>
  <text x="560" y="490" fill="#38BDF8" font-family="Inter, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">LENS (~17 D)</text>

  <!-- Nodal Point (Optical Center N) at (560, 320) -->
  <circle cx="560" cy="320" r="5" fill="#FFFFFF" filter="url(#glow)"/>
  <text x="575" y="315" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="11" font-weight="bold">N (Nodal Center)</text>

  <!-- Posterior Focal Point F' at x=780, y=320 -->
  <circle cx="780" cy="320" r="4" fill="#FBBF24" filter="url(#glow)"/>
  <text x="780" y="340" fill="#FBBF24" font-family="Inter, sans-serif" font-size="11" font-weight="bold" text-anchor="middle">F' (Focal Point)</text>

  <!-- RETINA SURFACE at x=940 -->
  <path d="M 940 180 A 180 180 0 0 1 940 460" fill="none" stroke="#F59E0B" stroke-width="5" filter="url(#glow)"/>
  <text x="960" y="170" fill="#F59E0B" font-family="Inter, sans-serif" font-size="13" font-weight="bold">RETINA</text>

  <!-- INVERTED REAL IMAGE FORMED ON RETINA at x=940, from y=320 to y=405 -->
  <g transform="translate(930, 320)">
    <line x1="0" y1="0" x2="0" y2="85" stroke="#F59E0B" stroke-width="4" filter="url(#glow)"/>
    <polygon points="0,95 -8,80 8,80" fill="#F59E0B" filter="url(#glow)"/>
    
    <text x="25" y="60" fill="#F59E0B" font-family="Inter, sans-serif" font-size="13" font-weight="bold">IMAGE</text>
    <text x="25" y="78" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11">• Real</text>
    <text x="25" y="93" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11">• Inverted</text>
    <text x="25" y="108" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11">• Reduced</text>
  </g>

  <!-- ================= ACCURATE CARDINAL RAYS ================= -->
  <g filter="url(#rayGlow)">
    <!-- RAY 1 (CYAN): Parallel Ray from Arrow Tip (140, 160) -> hits Principal Plane at (560, 160) -> refracts through F' (780, 320) -> reaches Retina at (930, 415) -->
    <line x1="140" y1="160" x2="560" y2="160" stroke="#00F2FE" stroke-width="2.5"/>
    <line x1="560" y1="160" x2="930" y2="415" stroke="#00F2FE" stroke-width="2.5"/>

    <!-- RAY 2 (AMBER): Chief / Nodal Ray through Optical Center N (560, 320) without deviation -->
    <line x1="140" y1="160" x2="930" y2="415" stroke="#FBBF24" stroke-width="2.5"/>

    <!-- Marginal Ray from arrow base along axis -->
    <line x1="140" y1="320" x2="930" y2="320" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="4 4"/>
  </g>

  <!-- Ray Labels -->
  <text x="320" y="150" fill="#00F2FE" font-family="Inter, sans-serif" font-size="11" font-weight="bold">Ray 1: Parallel to Axis → Refracts through Focal Point F'</text>
  <text x="330" y="240" fill="#FBBF24" font-family="Inter, sans-serif" font-size="11" font-weight="bold" transform="rotate(18 330 240)">Ray 2: Chief Ray through Nodal Center (Undeviated)</text>

  <!-- Scientific Summary Box at Bottom Left -->
  <rect x="50" y="470" width="400" height="130" rx="8" fill="#0F172A" stroke="#1E293B" stroke-width="1.5"/>
  <text x="70" y="495" fill="#00F2FE" font-family="Inter, sans-serif" font-size="13" font-weight="bold">REFRACTIVE OPTICS PRINCIPLES</text>
  <text x="70" y="520" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">1. Total Dioptric Power: <tspan fill="#00F2FE" font-weight="bold">P_total ≈ 60 Diopters</tspan></text>
  <text x="70" y="540" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">   • Cornea: ~43 D (fixed) | Lens: ~17 D to 30 D (variable)</text>
  <text x="70" y="562" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">2. Eye Axial Length: <tspan fill="#FBBF24" font-weight="bold">~24 mm</tspan> matches focal length</text>
  <text x="70" y="584" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">3. Forms an optical real, upside-down, minified retinal image</text>
</svg>"""

# ==============================================================================
# SLIDE 07: The Retina: Biological Sensor - Rods vs Cones & Circuitry
# ==============================================================================
def create_slide_07_retina_circuit():
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 640" width="1100" height="640">
  {COMMON_DEFS}

  <!-- LEFT PANEL: ROD VS CONE ULTRASTRUCTURE -->
  <g transform="translate(40, 40)">
    <rect width="480" height="560" rx="10" fill="#0C1322" stroke="#1E293B" stroke-width="1.5"/>
    <text x="30" y="35" fill="#38BDF8" font-family="Inter, sans-serif" font-size="15" font-weight="bold" letter-spacing="1">PHOTORECEPTOR SPECIALIZATION</text>

    <!-- ROD DIAGRAM (Scotopic / Monochromatic) at x=130 -->
    <g transform="translate(130, 80)">
      <!-- Outer Segment (Cylindrical with stacked discs) -->
      <rect x="-18" y="0" width="36" height="150" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
      <!-- Stacked Rhodopsin Disc Membranes -->
      {''.join([f'<line x1="-12" y1="{y}" x2="12" y2="{y}" stroke="#38BDF8" stroke-width="1.2" opacity="0.7"/>' for y in range(15, 145, 8)])}
      <!-- Inner Segment & Mitochondria -->
      <path d="M -16 150 L -12 210 L 12 210 L 16 150 Z" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5"/>
      <!-- Nucleus -->
      <circle cx="0" cy="235" r="14" fill="#0369A1" stroke="#38BDF8" stroke-width="1.5"/>
      <!-- Synaptic Spherule -->
      <path d="M 0 250 L 0 280 L -8 290 L 8 290 Z" fill="#38BDF8"/>

      <text x="0" y="320" fill="#38BDF8" font-family="Inter, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">ROD CELL</text>
      <text x="0" y="340" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" text-anchor="middle">~120 Million</text>
      <text x="0" y="360" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Single-photon sensitivity</text>
      <text x="0" y="378" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Scotopic / Night vision</text>
      <text x="0" y="396" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">No colour discrimination</text>
    </g>

    <!-- CONE DIAGRAM (Photopic / Trichromatic) at x=340 -->
    <g transform="translate(340, 80)">
      <!-- Outer Segment (Tapered Conical with invaginations) -->
      <polygon points="0,0 -22,150 22,150" fill="#0F172A" stroke="#F59E0B" stroke-width="2"/>
      <!-- Folded Photopsin Membranes (S, M, L) -->
      {''.join([f'<line x1="{-y*0.14}" y1="{y}" x2="{y*0.14}" y2="{y}" stroke="#FBBF24" stroke-width="1.2" opacity="0.8"/>' for y in range(25, 145, 8)])}
      <!-- Inner Segment -->
      <path d="M -20 150 L -14 210 L 14 210 L 20 150 Z" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
      <!-- Nucleus -->
      <circle cx="0" cy="235" r="14" fill="#B45309" stroke="#FBBF24" stroke-width="1.5"/>
      <!-- Synaptic Pedicle -->
      <path d="M 0 250 L 0 280 L -15 292 L 15 292 Z" fill="#F59E0B"/>

      <text x="0" y="320" fill="#FBBF24" font-family="Inter, sans-serif" font-size="14" font-weight="bold" text-anchor="middle">CONE CELL</text>
      <text x="0" y="340" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12" text-anchor="middle">~6 Million (Fovea)</text>
      <text x="0" y="360" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Photopic / Daylight vision</text>
      <text x="0" y="378" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">RGB Colour (S, M, L Opsin)</text>
      <text x="0" y="396" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">High spatial acuity</text>
    </g>

    <!-- Pigment Epithelium Base -->
    <rect x="30" y="490" width="420" height="45" rx="6" fill="#020617" stroke="#334155" stroke-width="1"/>
    <text x="240" y="518" fill="#64748B" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Retinal Pigment Epithelium (RPE) — Absorbs stray photons</text>
  </g>

  <!-- RIGHT PANEL: 3-LAYER RETINAL NEURAL CIRCUITRY -->
  <g transform="translate(560, 40)">
    <rect width="500" height="560" rx="10" fill="#0C1322" stroke="#1E293B" stroke-width="1.5"/>
    <text x="30" y="35" fill="#00F2FE" font-family="Inter, sans-serif" font-size="15" font-weight="bold" letter-spacing="1">SIMPLIFIED NEURAL SIGNAL PATHWAY</text>

    <!-- Incoming Light Direction (Photons traverse layers before reaching outer segments!) -->
    <g transform="translate(450, 60)">
      <text x="0" y="0" fill="#00F2FE" font-family="Inter, sans-serif" font-size="10" font-weight="bold" text-anchor="middle">LIGHT</text>
      <line x1="0" y1="10" x2="0" y2="440" stroke="#00F2FE" stroke-width="2" stroke-dasharray="4 4" opacity="0.6"/>
      <polygon points="0,450 -5,440 5,440" fill="#00F2FE"/>
    </g>

    <!-- LAYER 1: PHOTORECEPTORS (Rods & Cones) -->
    <g transform="translate(50, 420)">
      <rect x="0" y="0" width="360" height="70" rx="6" fill="#0F172A" stroke="#F59E0B" stroke-width="1.5"/>
      <text x="20" y="28" fill="#FBBF24" font-family="Inter, sans-serif" font-size="13" font-weight="bold">1. PHOTORECEPTOR LAYER</text>
      <text x="20" y="48" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">Rhodopsin/Photopsin isomerizes → Hyperpolarization</text>
    </g>

    <!-- Vertical Synapse Connectors -->
    <line x1="150" y1="420" x2="150" y2="350" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 4"/>
    <line x1="270" y1="420" x2="270" y2="350" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 4"/>

    <!-- LAYER 2: INTERNEURONS (Bipolar & Horizontal Cells) -->
    <g transform="translate(50, 270)">
      <rect x="0" y="0" width="360" height="80" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
      <text x="20" y="28" fill="#38BDF8" font-family="Inter, sans-serif" font-size="13" font-weight="bold">2. BIPOLAR &amp; HORIZONTAL CELLS</text>
      <text x="20" y="48" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">Process graded potentials &amp; lateral inhibition</text>
      <text x="20" y="65" fill="#64748B" font-family="Inter, sans-serif" font-size="11">First stage of spatial edge enhancement</text>
    </g>

    <!-- Vertical Synapse Connectors -->
    <line x1="150" y1="270" x2="150" y2="200" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 4"/>
    <line x1="270" y1="270" x2="270" y2="200" stroke="#00F2FE" stroke-width="2" stroke-dasharray="4 4"/>

    <!-- LAYER 3: GANGLION CELLS (Retinal Ganglion Cells - RGCs) -->
    <g transform="translate(50, 120)">
      <rect x="0" y="0" width="360" height="80" rx="6" fill="#0F172A" stroke="#00F2FE" stroke-width="2" filter="url(#glow)"/>
      <text x="20" y="28" fill="#00F2FE" font-family="Inter, sans-serif" font-size="13" font-weight="bold">3. RETINAL GANGLION CELLS (RGCs)</text>
      <text x="20" y="48" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">Generate all-or-none ACTION POTENTIALS</text>
      <text x="20" y="65" fill="#38BDF8" font-family="Inter, sans-serif" font-size="11">Axons converge to form the OPTIC NERVE</text>
    </g>

    <!-- OPTIC NERVE FIBER CONVERGENCE -->
    <g transform="translate(50, 60)">
      <path d="M 120 60 C 80 30, 40 20, 0 10" fill="none" stroke="#A855F7" stroke-width="3" filter="url(#glow)"/>
      <text x="130" y="35" fill="#A855F7" font-family="Inter, sans-serif" font-size="12" font-weight="bold">→ Toward Brain via Optic Nerve</text>
    </g>
  </g>
</svg>"""

# ==============================================================================
# SLIDE 08: From Eye to Brain - Anatomical Visual Pathway
# ==============================================================================
def create_slide_08_brain_pathway():
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 640" width="1100" height="640">
  {COMMON_DEFS}

  <!-- Superior Transverse Section of Head/Brain Silhouette -->
  <g transform="translate(550, 360)">
    <!-- Skull / Brain Hemisphere Outlines -->
    <path d="M -260 160 C -360 80, -380 -80, -320 -180 C -260 -280, -140 -320, 0 -320 C 140 -320, 260 -280, 320 -180 C 380 -80, 360 80, 260 160 C 180 230, -180 230, -260 160 Z" 
          fill="#0A101D" stroke="#1E293B" stroke-width="2"/>
    
    <!-- Cerebral Hemispheres Divider -->
    <line x1="0" y1="-320" x2="0" y2="200" stroke="#1E293B" stroke-width="1.5" stroke-dasharray="4 6"/>

    <!-- VISUAL FIELDS (Top of schematic) -->
    <!-- Left Visual Field (Cyan) -->
    <path d="M -160 -360 L -60 -260 L -160 -180 Z" fill="#00F2FE" opacity="0.15"/>
    <text x="-140" y="-330" fill="#00F2FE" font-family="Inter, sans-serif" font-size="11" font-weight="bold">LEFT FIELD</text>
    <!-- Right Visual Field (Amber) -->
    <path d="M 160 -360 L 60 -260 L 160 -180 Z" fill="#F59E0B" opacity="0.15"/>
    <text x="140" y="-330" fill="#FBBF24" font-family="Inter, sans-serif" font-size="11" font-weight="bold">RIGHT FIELD</text>

    <!-- EYES (Left Eye at -130, -200; Right Eye at 130, -200) -->
    <!-- Left Eye -->
    <circle cx="-130" cy="-200" r="38" fill="#0F172A" stroke="#00F2FE" stroke-width="2"/>
    <circle cx="-130" cy="-228" r="8" fill="#000000" stroke="#00F2FE" stroke-width="1.5"/>
    <!-- Right Eye -->
    <circle cx="130" cy="-200" r="38" fill="#0F172A" stroke="#F59E0B" stroke-width="2"/>
    <circle cx="130" cy="-228" r="8" fill="#000000" stroke="#F59E0B" stroke-width="1.5"/>

    <!-- 1. OPTIC NERVES -->
    <!-- Nasal fibers cross; Temporal fibers stay ipsilateral -->
    <!-- Left Eye Temporal (Cyan) -->
    <path d="M -155 -180 C -155 -140, -130 -110, -60 -70" fill="none" stroke="#00F2FE" stroke-width="2.5"/>
    <!-- Left Eye Nasal (Amber, crosses) -->
    <path d="M -115 -180 C -115 -130, -40 -90, 0 -60 L 40 -40" fill="none" stroke="#FBBF24" stroke-width="2.5"/>
    
    <!-- Right Eye Nasal (Cyan, crosses) -->
    <path d="M 115 -180 C 115 -130, 40 -90, 0 -60 L -40 -40" fill="none" stroke="#00F2FE" stroke-width="2.5"/>
    <!-- Right Eye Temporal (Amber) -->
    <path d="M 155 -180 C 155 -140, 130 -110, 60 -70" fill="none" stroke="#FBBF24" stroke-width="2.5"/>

    <!-- 2. OPTIC CHIASM at (0, -60) -->
    <ellipse cx="0" cy="-60" rx="35" ry="18" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" opacity="0.6"/>
    <text x="0" y="-85" fill="#38BDF8" font-family="Inter, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">OPTIC CHIASM</text>
    <text x="0" y="-70" fill="#94A3B8" font-family="Inter, sans-serif" font-size="10" text-anchor="middle">Partial Decussation (Hemifield crossover)</text>

    <!-- 3. OPTIC TRACTS (Heading to LGN) -->
    <!-- Left Optic Tract carries Right Field (Amber + Cyan) -->
    <path d="M -50 -50 C -100 -20, -130 20, -140 60" fill="none" stroke="#00F2FE" stroke-width="3"/>
    <!-- Right Optic Tract carries Left Field -->
    <path d="M 50 -50 C 100 -20, 130 20, 140 60" fill="none" stroke="#FBBF24" stroke-width="3"/>

    <!-- 4. LATERAL GENICULATE NUCLEUS (LGN) OF THALAMUS -->
    <!-- Left LGN at (-140, 65) -->
    <ellipse cx="-140" cy="65" rx="20" ry="14" fill="#1E1B4B" stroke="#A855F7" stroke-width="2" filter="url(#glow)"/>
    <text x="-175" y="70" fill="#A855F7" font-family="Inter, sans-serif" font-size="12" font-weight="bold" text-anchor="end">LEFT LGN</text>
    <!-- Right LGN at (140, 65) -->
    <ellipse cx="140" cy="65" rx="20" ry="14" fill="#1E1B4B" stroke="#A855F7" stroke-width="2" filter="url(#glow)"/>
    <text x="175" y="70" fill="#A855F7" font-family="Inter, sans-serif" font-size="12" font-weight="bold" text-anchor="start">RIGHT LGN</text>

    <!-- 5. OPTIC RADIATIONS (Sweeping geniculocalcarine fibers) -->
    <path d="M -140 75 C -170 120, -120 160, -60 185" fill="none" stroke="#A855F7" stroke-width="2.5" stroke-dasharray="6 4" filter="url(#glow)"/>
    <path d="M -135 75 C -150 120, -100 155, -40 185" fill="none" stroke="#00F2FE" stroke-width="2" stroke-dasharray="6 4"/>

    <path d="M 140 75 C 170 120, 120 160, 60 185" fill="none" stroke="#A855F7" stroke-width="2.5" stroke-dasharray="6 4" filter="url(#glow)"/>
    <path d="M 135 75 C 150 120, 100 155, 40 185" fill="none" stroke="#FBBF24" stroke-width="2" stroke-dasharray="6 4"/>

    <!-- 6. PRIMARY VISUAL CORTEX (V1 / Brodmann Area 17 in Occipital Pole) -->
    <path d="M -90 190 C -50 215, 50 215, 90 190 L 0 170 Z" fill="#3B0764" stroke="#A855F7" stroke-width="2.5" filter="url(#strongGlow)"/>
    <text x="0" y="200" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="13" font-weight="bold" text-anchor="middle">PRIMARY VISUAL CORTEX (V1)</text>
    <text x="0" y="218" fill="#C084FC" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Occipital Lobe • Striate Cortex (Area 17)</text>
  </g>

  <!-- Scientific Distinction Callout Box at Left -->
  <rect x="40" y="470" width="380" height="135" rx="8" fill="#0F172A" stroke="#A855F7" stroke-width="1.5"/>
  <text x="60" y="495" fill="#A855F7" font-family="Inter, sans-serif" font-size="13" font-weight="bold">KEY NEUROLOGICAL INSIGHT</text>
  <text x="60" y="520" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">• Does the brain "mechanically flip" the image?</text>
  <text x="60" y="540" fill="#00F2FE" font-family="Inter, sans-serif" font-size="12" font-weight="bold">  NO. Vision is a computational reconstruction.</text>
  <text x="60" y="562" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">• Signals are decomposed into orientation, frequency, motion,</text>
  <text x="60" y="580" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">  color, and binocular disparity across ventral and dorsal streams.</text>
</svg>"""

# ==============================================================================
# SLIDE 09: Refractive Conditions & Optical Corrections (3 Panels)
# ==============================================================================
def create_slide_09_conditions():
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 640" width="1100" height="640">
  {COMMON_DEFS}

  <!-- PANEL 1: MYOPIA (Nearsightedness) -->
  <g transform="translate(30, 40)">
    <rect width="330" height="560" rx="10" fill="#0C1322" stroke="#1E293B" stroke-width="1.5"/>
    <text x="25" y="35" fill="#38BDF8" font-family="Inter, sans-serif" font-size="15" font-weight="bold">1. MYOPIA</text>
    <text x="25" y="55" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Nearsightedness • Focal Point in Front</text>

    <!-- Ray Diagram: Uncorrected Myopia -->
    <g transform="translate(15, 80)">
      <text x="10" y="20" fill="#EF4444" font-family="Inter, sans-serif" font-size="11" font-weight="bold">UNCORRECTED (Elongated Eyeball)</text>
      <!-- Eyeball silhouette (elongated axially) -->
      <ellipse cx="200" cy="80" rx="75" ry="60" fill="#0F172A" stroke="#1E293B" stroke-width="1.5"/>
      <!-- Retina -->
      <path d="M 260 40 A 60 60 0 0 1 260 120" fill="none" stroke="#F59E0B" stroke-width="3"/>
      <!-- Cornea -->
      <path d="M 140 40 A 50 50 0 0 1 140 120" fill="none" stroke="#00F2FE" stroke-width="2"/>
      <!-- Rays focusing prematurely at x=220 (in front of retina at 260) -->
      <line x1="20" y1="65" x2="140" y2="65" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="20" y1="95" x2="140" y2="95" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="140" y1="65" x2="215" y2="80" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="140" y1="95" x2="215" y2="80" stroke="#00F2FE" stroke-width="1.5"/>
      <!-- Blur circle on retina -->
      <line x1="215" y1="80" x2="260" y2="68" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="2 2"/>
      <line x1="215" y1="80" x2="260" y2="92" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="2 2"/>
      <circle cx="215" cy="80" r="4" fill="#EF4444" filter="url(#glow)"/>
      <text x="215" y="105" fill="#EF4444" font-family="Inter, sans-serif" font-size="10" text-anchor="middle">Focus in front</text>
    </g>

    <!-- Ray Diagram: Corrected with Concave Lens -->
    <g transform="translate(15, 250)">
      <text x="10" y="20" fill="#10B981" font-family="Inter, sans-serif" font-size="11" font-weight="bold">CORRECTED (Concave / Minus Lens)</text>
      <!-- Eyeball -->
      <ellipse cx="200" cy="80" rx="75" ry="60" fill="#0F172A" stroke="#1E293B" stroke-width="1.5"/>
      <path d="M 260 40 A 60 60 0 0 1 260 120" fill="none" stroke="#F59E0B" stroke-width="3"/>
      <path d="M 140 40 A 50 50 0 0 1 140 120" fill="none" stroke="#00F2FE" stroke-width="2"/>
      <!-- Concave Lens at x=90 -->
      <path d="M 85 45 C 95 65, 95 95, 85 115 L 95 115 C 85 95, 85 65, 95 45 Z" fill="#10B981" stroke="#34D399" stroke-width="1.5" opacity="0.8"/>
      <!-- Rays diverging slightly then focusing exactly at retina (260, 80) -->
      <line x1="20" y1="65" x2="88" y2="65" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="20" y1="95" x2="88" y2="95" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="92" y1="65" x2="140" y2="60" stroke="#34D399" stroke-width="1.5"/>
      <line x1="92" y1="95" x2="140" y2="100" stroke="#34D399" stroke-width="1.5"/>
      <line x1="140" y1="60" x2="260" y2="80" stroke="#34D399" stroke-width="1.5"/>
      <line x1="140" y1="100" x2="260" y2="80" stroke="#34D399" stroke-width="1.5"/>
      <circle cx="260" cy="80" r="4" fill="#10B981" filter="url(#glow)"/>
    </g>

    <!-- Explanatory Box -->
    <rect x="15" y="420" width="300" height="120" rx="6" fill="#0F172A" stroke="#1E293B" stroke-width="1"/>
    <text x="25" y="445" fill="#38BDF8" font-family="Inter, sans-serif" font-size="12" font-weight="bold">CLINICAL PROFILE</text>
    <text x="25" y="470" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11">• Cause: Eyeball too long or steep cornea</text>
    <text x="25" y="490" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11">• Blur: Distant objects blurry; near vision clear</text>
    <text x="25" y="510" fill="#10B981" font-family="Inter, sans-serif" font-size="11">• Fix: Concave (diverging / minus) lens</text>
  </g>

  <!-- PANEL 2: HYPEROPIA (Farsightedness) -->
  <g transform="translate(385, 40)">
    <rect width="330" height="560" rx="10" fill="#0C1322" stroke="#1E293B" stroke-width="1.5"/>
    <text x="25" y="35" fill="#00F2FE" font-family="Inter, sans-serif" font-size="15" font-weight="bold">2. HYPEROPIA</text>
    <text x="25" y="55" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Farsightedness • Focal Point Behind Retina</text>

    <!-- Ray Diagram: Uncorrected Hyperopia -->
    <g transform="translate(15, 80)">
      <text x="10" y="20" fill="#EF4444" font-family="Inter, sans-serif" font-size="11" font-weight="bold">UNCORRECTED (Shortened Eyeball)</text>
      <!-- Eyeball silhouette (shortened axially) -->
      <ellipse cx="190" cy="80" rx="55" ry="60" fill="#0F172A" stroke="#1E293B" stroke-width="1.5"/>
      <!-- Retina at x=235 -->
      <path d="M 235 40 A 55 55 0 0 1 235 120" fill="none" stroke="#F59E0B" stroke-width="3"/>
      <!-- Cornea at x=140 -->
      <path d="M 140 40 A 45 45 0 0 1 140 120" fill="none" stroke="#00F2FE" stroke-width="2"/>
      <!-- Rays converging behind retina at x=275 -->
      <line x1="20" y1="65" x2="140" y2="65" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="20" y1="95" x2="140" y2="95" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="140" y1="65" x2="235" y2="74" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="140" y1="95" x2="235" y2="86" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="235" y1="74" x2="270" y2="80" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="2 2"/>
      <line x1="235" y1="86" x2="270" y2="80" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="2 2"/>
      <circle cx="270" cy="80" r="4" fill="#EF4444" filter="url(#glow)"/>
      <text x="270" y="105" fill="#EF4444" font-family="Inter, sans-serif" font-size="10" text-anchor="middle">Focus behind</text>
    </g>

    <!-- Ray Diagram: Corrected with Convex Lens -->
    <g transform="translate(15, 250)">
      <text x="10" y="20" fill="#10B981" font-family="Inter, sans-serif" font-size="11" font-weight="bold">CORRECTED (Convex / Plus Lens)</text>
      <ellipse cx="190" cy="80" rx="55" ry="60" fill="#0F172A" stroke="#1E293B" stroke-width="1.5"/>
      <path d="M 235 40 A 55 55 0 0 1 235 120" fill="none" stroke="#F59E0B" stroke-width="3"/>
      <path d="M 140 40 A 45 45 0 0 1 140 120" fill="none" stroke="#00F2FE" stroke-width="2"/>
      <!-- Convex Lens at x=90 -->
      <path d="M 90 45 Q 100 80 90 115 Q 80 80 90 45 Z" fill="#10B981" stroke="#34D399" stroke-width="1.5" opacity="0.8"/>
      <!-- Rays converging earlier onto retina (235, 80) -->
      <line x1="20" y1="65" x2="88" y2="65" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="20" y1="95" x2="88" y2="95" stroke="#00F2FE" stroke-width="1.5"/>
      <line x1="94" y1="65" x2="140" y2="68" stroke="#34D399" stroke-width="1.5"/>
      <line x1="94" y1="95" x2="140" y2="92" stroke="#34D399" stroke-width="1.5"/>
      <line x1="140" y1="68" x2="235" y2="80" stroke="#34D399" stroke-width="1.5"/>
      <line x1="140" y1="92" x2="235" y2="80" stroke="#34D399" stroke-width="1.5"/>
      <circle cx="235" cy="80" r="4" fill="#10B981" filter="url(#glow)"/>
    </g>

    <!-- Explanatory Box -->
    <rect x="15" y="420" width="300" height="120" rx="6" fill="#0F172A" stroke="#1E293B" stroke-width="1"/>
    <text x="25" y="445" fill="#00F2FE" font-family="Inter, sans-serif" font-size="12" font-weight="bold">CLINICAL PROFILE</text>
    <text x="25" y="470" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11">• Cause: Eyeball too short or flat cornea</text>
    <text x="25" y="490" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11">• Effect: Unaccommodated rays focus behind retina</text>
    <text x="25" y="510" fill="#10B981" font-family="Inter, sans-serif" font-size="11">• Fix: Convex (converging / plus) lens</text>
  </g>

  <!-- PANEL 3: COLOUR VISION DEFICIENCY -->
  <g transform="translate(740, 40)">
    <rect width="330" height="560" rx="10" fill="#0C1322" stroke="#1E293B" stroke-width="1.5"/>
    <text x="25" y="35" fill="#FBBF24" font-family="Inter, sans-serif" font-size="15" font-weight="bold">3. COLOUR DEFICIENCY</text>
    <text x="25" y="55" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12">Dyschromatopsia • Photopigment Mutation</text>

    <!-- Spectral Cone Curves Diagram -->
    <g transform="translate(20, 80)">
      <text x="10" y="20" fill="#38BDF8" font-family="Inter, sans-serif" font-size="11" font-weight="bold">CONE ABSORPTION SPECTRA</text>
      <!-- Axis -->
      <line x1="20" y1="130" x2="270" y2="130" stroke="#334155" stroke-width="1"/>
      <text x="30" y="145" fill="#64748B" font-family="Inter, sans-serif" font-size="9">400nm</text>
      <text x="140" y="145" fill="#64748B" font-family="Inter, sans-serif" font-size="9">550nm</text>
      <text x="240" y="145" fill="#64748B" font-family="Inter, sans-serif" font-size="9">700nm</text>
      
      <!-- S-Cone Curve (Blue, peak 420nm) -->
      <path d="M 25 130 Q 55 40 85 130" fill="none" stroke="#38BDF8" stroke-width="2.5"/>
      <text x="55" y="35" fill="#38BDF8" font-family="Inter, sans-serif" font-size="10" font-weight="bold">S (420)</text>

      <!-- M-Cone Curve (Green, peak 530nm) -->
      <path d="M 100 130 Q 155 40 210 130" fill="none" stroke="#10B981" stroke-width="2.5"/>
      <text x="145" y="35" fill="#10B981" font-family="Inter, sans-serif" font-size="10" font-weight="bold">M (530)</text>

      <!-- L-Cone Curve (Red, peak 560nm) -->
      <path d="M 125 130 Q 180 40 245 130" fill="none" stroke="#EF4444" stroke-width="2.5"/>
      <text x="195" y="35" fill="#EF4444" font-family="Inter, sans-serif" font-size="10" font-weight="bold">L (560)</text>
    </g>

    <!-- Ishihara Diagnostic Disk Illustration -->
    <g transform="translate(165, 310)">
      <circle cx="0" cy="0" r="60" fill="#0F172A" stroke="#334155" stroke-width="2"/>
      <!-- Scattered dots representing Ishihara test -->
      <circle cx="-25" cy="-20" r="8" fill="#10B981" opacity="0.8"/>
      <circle cx="20" cy="-25" r="9" fill="#10B981" opacity="0.8"/>
      <circle cx="-15" cy="25" r="9" fill="#10B981" opacity="0.8"/>
      <circle cx="25" cy="20" r="8" fill="#10B981" opacity="0.8"/>
      <!-- Number shape in amber/red dots -->
      <circle cx="-5" cy="-35" r="7" fill="#F59E0B"/>
      <circle cx="5" cy="-15" r="7" fill="#F59E0B"/>
      <circle cx="-5" cy="5" r="7" fill="#F59E0B"/>
      <circle cx="-15" cy="20" r="7" fill="#F59E0B"/>
      <circle cx="10" cy="35" r="7" fill="#F59E0B"/>
      <text x="0" y="80" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Pseudoisochromatic Test</text>
    </g>

    <!-- Explanatory Box -->
    <rect x="15" y="420" width="300" height="120" rx="6" fill="#0F172A" stroke="#1E293B" stroke-width="1"/>
    <text x="25" y="445" fill="#FBBF24" font-family="Inter, sans-serif" font-size="12" font-weight="bold">GENETIC MECHANISM</text>
    <text x="25" y="470" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11">• Deuteranopia: Absent M-opsin (green)</text>
    <text x="25" y="490" fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11">• Protanopia: Absent L-opsin (red)</text>
    <text x="25" y="510" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11">• X-linked recessive inheritance (~8% males)</text>
  </g>
</svg>"""

# ==============================================================================
# SLIDE 10: The Final Connection - Grand Synthesis & Conclusion
# ==============================================================================
def create_slide_10_synthesis():
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 640" width="1100" height="640">
  {COMMON_DEFS}

  <!-- Grand Continuum Connecting Light -> Eye -> Signals -> Brain -> Perception -->
  <!-- Subtle Background Grid -->
  <g opacity="0.05" stroke="#38BDF8" stroke-width="1">
    <line x1="0" y1="320" x2="1100" y2="320"/>
    <circle cx="200" cy="320" r="180" fill="none"/>
    <circle cx="900" cy="320" r="180" fill="none"/>
  </g>

  <!-- LEFT: MACRO EYE (Slide 1 Echo) -->
  <g transform="translate(200, 320)">
    <circle cx="0" cy="0" r="130" fill="#0C1425" stroke="#1E293B" stroke-width="2"/>
    <circle cx="0" cy="0" r="115" fill="#021424" stroke="#00F2FE" stroke-width="2" filter="url(#glow)"/>
    <circle cx="0" cy="0" r="45" fill="#000000" stroke="#0284C7" stroke-width="2"/>
    <ellipse cx="-20" cy="-20" rx="15" ry="7" fill="#FFFFFF" opacity="0.4" transform="rotate(-25 -20 -20)"/>

    <!-- Incoming Light Beams from left -->
    <line x1="-190" y1="-50" x2="-45" y2="0" stroke="url(#cyanRay)" stroke-width="3" filter="url(#rayGlow)"/>
    <line x1="-210" y1="0" x2="-45" y2="0" stroke="url(#cyanRay)" stroke-width="4" filter="url(#rayGlow)"/>
    <line x1="-190" y1="50" x2="-45" y2="0" stroke="url(#cyanRay)" stroke-width="3" filter="url(#rayGlow)"/>
    <circle cx="-45" cy="0" r="6" fill="#FFFFFF" filter="url(#glow)"/>

    <text x="0" y="165" fill="#00F2FE" font-family="Inter, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" letter-spacing="1">1. OPTICAL TRANSDUCTION</text>
    <text x="0" y="185" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12" text-anchor="middle">Cornea &amp; Lens focus photons</text>
  </g>

  <!-- CENTER: BIOLUMINESCENT FIBER-OPTIC PATHWAY -->
  <g filter="url(#rayGlow)">
    <!-- Multi-strand pulsating neural cables -->
    <path d="M 320 300 C 440 260, 520 380, 640 320 L 760 300" fill="none" stroke="#00F2FE" stroke-width="3.5"/>
    <path d="M 320 320 C 440 340, 540 280, 660 330 L 760 320" fill="none" stroke="#A855F7" stroke-width="4"/>
    <path d="M 320 340 C 420 380, 560 360, 680 310 L 760 340" fill="none" stroke="#F59E0B" stroke-width="3"/>

    <!-- Pulsing Action Potential Spark Nodes -->
    <circle cx="430" cy="285" r="5" fill="#FFFFFF" filter="url(#glow)"/>
    <circle cx="510" cy="350" r="6" fill="#00F2FE" filter="url(#glow)"/>
    <circle cx="610" cy="315" r="6" fill="#A855F7" filter="url(#glow)"/>
    <circle cx="700" cy="330" r="5" fill="#FBBF24" filter="url(#glow)"/>
  </g>

  <!-- Center Stage Card -->
  <rect x="420" y="120" width="260" height="70" rx="8" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5" filter="url(#glow)"/>
  <text x="550" y="148" fill="#38BDF8" font-family="Inter, sans-serif" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">2. NEURAL SIGNALS</text>
  <text x="550" y="168" fill="#94A3B8" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">Action potential spike trains</text>

  <!-- RIGHT: THE PERCEIVING BRAIN -->
  <g transform="translate(890, 320)">
    <!-- Brain Silhouette with illuminated visual cortex -->
    <path d="M -80 0 C -80 -80, 0 -110, 70 -90 C 110 -70, 130 -30, 110 30 C 90 80, 20 100, -40 90 C -70 80, -80 40, -80 0 Z" 
          fill="#1E1B4B" stroke="#A855F7" stroke-width="2.5" filter="url(#strongGlow)"/>

    <!-- Visual Cortex glowing hub at occipital lobe (-60, 20) -->
    <circle cx="-40" cy="25" r="22" fill="#A855F7" opacity="0.6" filter="url(#strongGlow)"/>
    <circle cx="-40" cy="25" r="10" fill="#FFFFFF" filter="url(#glow)"/>

    <!-- Radiating Perception Wavefronts -->
    <path d="M 20 -40 C 50 -20, 60 20, 40 50" fill="none" stroke="#00F2FE" stroke-width="2" stroke-dasharray="3 4"/>
    <path d="M 50 -60 C 90 -30, 100 30, 70 70" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.6"/>

    <text x="0" y="145" fill="#A855F7" font-family="Inter, sans-serif" font-size="14" font-weight="bold" text-anchor="middle" letter-spacing="1">3. CONSCIOUS PERCEPTION</text>
    <text x="0" y="165" fill="#94A3B8" font-family="Inter, sans-serif" font-size="12" text-anchor="middle">Reality constructed in real time</text>
  </g>

  <!-- Bottom Synthesis Banner -->
  <g transform="translate(550, 560)">
    <text x="0" y="0" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" letter-spacing="3">LIGHT ENTERS • THE EYE TRANSLATES • THE BRAIN PERCEIVES</text>
  </g>
</svg>"""

# ==============================================================================
# MAIN ASSET GENERATOR
# ==============================================================================
ASSETS = {
    "slide_01_hero.svg": create_slide_01_hero,
    "slide_02_pathway.svg": create_slide_02_pathway,
    "slide_03_anatomy.svg": create_slide_03_anatomy,
    "slide_04_pupil.svg": create_slide_04_pupil_states,
    "slide_05_accommodation.svg": create_slide_05_accommodation,
    "slide_06_ray_diagram.svg": create_slide_06_ray_diagram,
    "slide_07_retina.svg": create_slide_07_retina_circuit,
    "slide_08_brain.svg": create_slide_08_brain_pathway,
    "slide_09_conditions.svg": create_slide_09_conditions,
    "slide_10_synthesis.svg": create_slide_10_synthesis,
}

def main():
    print("Writing SVG vector files...")
    for filename, func in ASSETS.items():
        filepath = os.path.join(OUTPUT_DIR, filename)
        with open(filepath, "w") as f:
            f.write(func())
        print(f"Generated {filepath}")

    print("\nRendering SVGs to high-resolution PNGs via Chromium headless...")
    for filename in ASSETS.keys():
        svg_path = os.path.join(OUTPUT_DIR, filename)
        png_path = os.path.join(OUTPUT_DIR, filename.replace(".svg", ".png"))
        abs_svg = os.path.abspath(svg_path)
        
        # We render at high resolution (1600x1000 or similar based on viewBox)
        cmd = [
            "chromium",
            "--headless",
            "--disable-gpu",
            f"--screenshot={png_path}",
            "--window-size=1600,1000",
            f"file://{abs_svg}"
        ]
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        if res.returncode == 0:
            print(f"Rendered {png_path}")
        else:
            print(f"Error rendering {png_path}: {res.stderr.decode()}")

    print("\nAll assets successfully generated!")

if __name__ == "__main__":
    main()
