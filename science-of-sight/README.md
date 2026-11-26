# THE SCIENCE OF SIGHT — AN IMMERSIVE WEB PRESENTATION
## Interactive Keynote Experience & Scientific Simulation Suite

> **Subject:** Vision Mechanics — How the Human Eye Converts Light into Vision  
> **Format:** Cinematic Full-Screen Web Keynote (16:9 Widescreen 1920 × 1080)  
> **Duration:** 5-Minute Oral Classroom Presentation (~618 words)  
> **Architecture:** Vanilla ES6+, Canvas API, SVG, CSS Grid/Flexbox, Web Audio API, Zero External CDN Dependencies (100% Offline Capable)  

---

## 1. Quick Start Guide

### Launching the Presentation Server:
The project is completely self-contained and requires no installation of heavy web frameworks. It runs directly via standard Python 3:

```bash
# From the project directory:
cd science-of-sight
python3 python/server.py
```

Or from the workspace root:
```bash
python3 science-of-sight/python/server.py
```

Then open your browser to:
```
http://localhost:8000/
```

### Automated Quality Assurance Validation:
To run the automated verification suite checking all 10 scenes, stylesheets, JavaScript modules, assets, and interactive hooks:
```bash
python3 science-of-sight/python/validate.py
```

---

## 2. Keyboard & Presenter Controls

| Key | Action | Description |
|:---:|:---|:---|
| **`→`** or **`Space`** | **Next Scene** | Advances to the next scene with cinematic transition. |
| **`←`** | **Previous Scene** | Moves back to the previous scene. |
| **`P`** | **Presenter Mode** | Opens/closes the floating Presenter Drawer containing the live 5:00 presentation timer, speech pacing metrics, spoken script, and transition cues. |
| **`A`** | **Cinema / Audience Mode** | Toggles all HUD and dock chrome off for an unobstructed theatrical projection. |
| **`F`** | **Fullscreen** | Toggles native browser fullscreen mode (1920×1080). |
| **`M`** | **Audio Soundscape** | Toggles procedural Web Audio API ambient drone and transition chimes (muted by default). |
| **`1` – `9`, `0`** | **Direct Scene Jump** | Instantly navigates to scenes 1 through 10. |
| **`Home` / `End`** | **Start / Finish** | Jumps directly to Scene 01 or Scene 10. |
| **`Esc`** | **Exit Mode** | Closes presenter drawer or exits cinema mode. |

---

## 3. The 10 Presentation Scenes & Interactive Features

### SCENE 01 — THE SCIENCE OF SIGHT
* **Theme:** Cinematic emergence of the human eye from total darkness.
* **Interactive Engine (`scene01.js`):** Procedural canvas rendering layered iris crypts, radial collarette trabeculae, crystalline pupil depth, and dynamic photon beam convergence that responds to mouse coordinates.
* **Controls:** `INITIALIZE PRESENTATION ▶` button launching the keynote with audio chime.

### SCENE 02 — EVERYTHING BEGINS WITH LIGHT
* **Theme:** The fundamental journey of scattered photon waves.
* **Interactive Engine (`scene02.js`):** Real-time canvas simulation showing a luminous source $\rightarrow$ 3D object scatter $\rightarrow$ ocular aperture $\rightarrow$ retinal transduction $\rightarrow$ cortical perception.
* **Controls:** Clickable stages (`01` through `04`) pausing and highlighting each phase with detailed telemetry.

### SCENE 03 — ANATOMY OF THE HUMAN EYE
* **Theme:** Sagittal cross-section of the ocular optical system.
* **Interactive Engine (`scene03.js`):** High-resolution cross-sectional anatomy viewer with interactive structure quick-pills:
  - **Cornea:** ~43.0 Diopters, fixed curvature dome.
  - **Iris:** Smooth muscle diaphragm.
  - **Pupil:** Variable aperture.
  - **Crystalline Lens:** Biconvex dynamic element (+17 D to +33 D).
  - **Retina:** 126M photoreceptor neurosensory lining.
  - **Optic Nerve:** 1.2M axons exiting to thalamus.
* **Controls:** `SHOW ALL LABELS` and `↺ RESET OVERVIEW` buttons.

### SCENE 04 — CONTROLLING THE LIGHT (PUPIL SIMULATOR)
* **Theme:** Dynamic aperture regulation via pupillary light reflex.
* **Interactive Engine (`scene04.js`):** Real-time procedural iris and pupil simulator:
  - **`🌙 DARK ENVIRONMENT (MYDRIASIS)`:** Dilates pupil smoothly to ~7.5 mm via radial dilator pupillae contraction, maximizing photon gathering for scotopic rod sensitivity.
  - **`☀️ BRIGHT ENVIRONMENT (MIOSIS)`:** Constricts pupil smoothly to ~2.5 mm via circular sphincter pupillae contraction, sharpening depth of field and preventing retinal glare.
  - **Continuous Lux Slider (0.1 lux to 10,000 lux):** Live logarithmic illuminance control with real-time millimetric readout.

### SCENE 05 — THE EYE'S NATURAL LENS (HELMHOLTZ ACCOMMODATION)
* **Theme:** Dynamic crystalline lens curvature alteration without axial translation.
* **Interactive Engine (`scene05.js`):** Live Helmholtz biophysical engine:
  - **Interactive Focus Slider (Near `<1m` $\leftrightarrow$ Distant `>6m`):**
    - Dragging to Near contracts the ciliary muscle ring, slackens zonular fiber tension, and allows the elastic lens capsule to rebound into a steep, rounded biconvex profile ($r \approx 5.5\text{ mm}$, power surges to +33 D with +13 D accommodation boost), bringing divergent rays to a sharp focus on the retina.
    - Dragging to Distant relaxes the ciliary ring, pulls zonules taut, and flattens the lens (+20 D).
* **Controls:** `🏔️ DISTANT FOCUS` and `📱 NEAR FOCUS` preset buttons.

### SCENE 06 — WHERE LIGHT BECOMES AN IMAGE (RAY TRACING ENGINE)
* **Theme:** Visual centerpiece: Geometric ray optics simulation.
* **Interactive Engine (`scene06.js`):** Mathematically rigorous Gaussian lens ray tracing:
  - Upright object arrow at distance $d_o$.
  - Three cardinal rays: parallel ray bending through focal point $F'$, chief ray through nodal center $N$, and marginal ray along the optical axis.
  - Projecting a **real, inverted, and reduced** image at $d_i \approx 24\text{ mm}$.
* **Controls:**
  - **Interactive Drag:** Drag the object arrow left/right to change distance and watch rays and image height recalculate in real time according to $\frac{1}{f} = \frac{1}{d_o} + \frac{1}{d_i}$.
  - **`RAY DIAGRAM` $\leftrightarrow$ `ANATOMY OVERLAY`** view toggle.
  - **`↺ REPLAY`** ray propagation animation.

### SCENE 07 — THE RETINA (BIOLOGICAL SENSOR & CIRCUIT)
* **Theme:** Photoreceptor specialization and the 3-layer neural circuit.
* **Interactive Engine (`scene07.js`):** Microscopic photoreceptor cross-section:
  - **`🌙 RODS (SCOTOPIC)`:** ~120M cells, cylindrical outer segment, stacked rhodopsin discs, single-photon detection, achromatic.
  - **`☀️ CONES (PHOTOPIC)`:** ~6M cells, tapered outer segment, S/M/L photopsins, color discrimination, foveal density.
  - **`⚡ TRIGGER PHOTON TRANSDUCTION PULSE`:** Triggers a visible electro-chemical wave traveling from the outer segment through bipolar interneurons and retinal ganglion cells (RGCs) into the optic nerve.

### SCENE 08 — FROM EYE TO BRAIN (VISUAL PATHWAY)
* **Theme:** Retinogeniculo-striate transmission to the visual cortex.
* **Interactive Engine (`scene08.js`):** Superior anatomical view of the visual pathway:
  - Interactive clickable stations: Retina $\rightarrow$ Optic Chiasm (hemidecussation) $\rightarrow$ Optic Tracts $\rightarrow$ LGN (Thalamus) $\rightarrow$ Primary Visual Cortex (V1, Brodmann Area 17).
  - **Scientific Mythbuster:** Refutes the claim that the brain merely "flips" the upside-down image; explains active cortical feature extraction (spatial frequency, orientation, binocular disparity, motion vectors).

### SCENE 09 — WHEN VISION DOESN'T WORK PERFECTLY
* **Theme:** Refractive error and corrective optics laboratory.
* **Interactive Engine (`scene09.js`):** Real-time optical bench:
  - **`1. MYOPIA`:** Elongated eyeball; parallel rays converge in front of retina creating a blur circle. Toggle `APPLY CORRECTIVE LENS` to insert a concave (minus/diverging) lens that spreads incoming rays and shifts the focal point onto the retina!
  - **`2. HYPEROPIA`:** Shortened eyeball; rays focus behind retina. Toggle `APPLY CORRECTIVE LENS` to insert a convex (plus/converging) lens that adds refractive convergence.
  - **`3. COLOUR DEFICIENCY`:** Visualizes cone photopigment absorption curves (S, M, L) and explains spectral overlaps in Deuteranopia/Protanopia.

### SCENE 10 — THE FINAL CONNECTION (GRAND SYNTHESIS)
* **Theme:** Multidisciplinary synthesis & memorable conclusion.
* **Interactive Engine (`scene10.js`):** Progressive reveal of the central thesis:
  > **LIGHT ENTERS.**  
  > **THE EYE TRANSLATES.**  
  > **THE BRAIN PERCEIVES.**  
  > *Vision is an extraordinary collaboration between optics, biology and neuroscience.*
* **Controls:** `↺ RESTART PRESENTATION` button to smoothly rewind to Scene 01.

---

## 4. Technical Architecture

```text
science-of-sight/
│
├── index.html                   # Master presentation markup & stage shell
├── README.md                    # Project documentation & operational manual
│
├── css/
│   ├── main.css                 # Color tokens, typography, HUD, dock, presenter drawer
│   ├── scenes.css               # Scene-specific layouts, glass cards, sliders, gauges
│   ├── animations.css           # Caustics, photon pulses, glowing shaders, transitions
│   └── responsive.css           # 1920x1080 projector layout, 1366x768 laptop, accessibility
│
├── js/
│   ├── app.js                   # Application bootstrap & ambient particle canvas
│   ├── navigation.js            # Keyboard, HUD, pill bar, and scene transition engine
│   ├── presenter.js             # 5-minute timer, speaker script store, pacing analytics
│   ├── audio.js                 # Web Audio API procedural drone, chimes, and UI clicks
│   └── scenes/
│       ├── scene01.js           # Macro eye emergence & photon convergence
│       ├── scene02.js           # Optical pathway & photon wave flow
│       ├── scene03.js           # Anatomical sagittal cross-section inspector
│       ├── scene04.js           # Pupillary light reflex simulator (miosis/mydriasis)
│       ├── scene05.js           # Helmholtz accommodation simulation engine
│       ├── scene06.js           # Optical ray tracing & inverted image projector
│       ├── scene07.js           # Photoreceptor ultrastructure & transduction pulse
│       ├── scene08.js           # Visual pathway & optic chiasm explorer
│       ├── scene09.js           # Refractive optics & corrective lens simulator
│       └── scene10.js           # Synthesis statement reveal & presentation restart
│
├── assets/
│   └── illustrations/           # High-resolution vector diagrams and renders
│
└── python/
    ├── server.py                # Standalone HTTP presentation server (port auto-bind)
    └── validate.py              # Automated QA test suite verifying all 10 scenes
```

---

## 5. Scientific References & Bibliography

1. **Atchison, D. A., & Smith, G. (2000).** *Optics of the Human Eye.* Butterworth-Heinemann. (Used for corneal curvature ~7.8mm, total eye power ~60 D, axial length ~24mm).
2. **Helmholtz, H. von (1855).** *Über die Accommodation des Auges.* Albrecht von Graefes Archiv für Ophthalmologie. (Verified accommodation mechanism via ciliary contraction and zonular relaxation).
3. **Kandel, E. R., Koester, J. D., Mack, S. H., & Siegelbaum, S. A. (2021).** *Principles of Neural Science (6th ed.).* McGraw-Hill. (Referenced for 3-stage retinal circuit, RGC action potentials, and optic chiasm hemidecussation).
4. **Wandell, B. A. (1995).** *Foundations of Vision.* Sinauer Associates. (Referenced for photopic vs scotopic spectral curves and cortical visual area decomposition).

