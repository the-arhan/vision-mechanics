/**
 * render_previews.js
 * Renders high-fidelity, pixel-perfect 1920x1080 preview images for all 10 slides
 * into the preview/ directory using Chromium headless.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PREVIEW_DIR = path.join(__dirname, '..', 'preview');
const ASSETS_DIR = path.join(__dirname, 'assets');
fs.makedirs = fs.mkdirSync;
fs.makedirs(PREVIEW_DIR, { recursive: true });

// Convert images to base64 so HTML can load self-contained
function getBase64Image(filename) {
  const file = path.join(ASSETS_DIR, filename);
  const data = fs.readFileSync(file);
  return `data:image/png;base64,${data.toString('base64')}`;
}

const slideData = [
  {
    num: 1,
    tracker: 'SCIENTIFIC VISUALISATION // KEYNOTE',
    title: 'THE SCIENCE OF SIGHT',
    subtitle: 'How the human eye transforms light into vision.',
    image: 'slide_01_hero.png',
    layout: 'hero',
    content: `
      <div class="hero-left">
        <div class="badge">OPTICAL BIOPHYSICS // 01</div>
        <h1 class="main-title">THE SCIENCE<br><span class="glow-cyan">OF SIGHT</span></h1>
        <p class="main-sub">How the human eye transforms light into vision.</p>
        
        <div class="glass-card mt-30">
          <div class="card-tag">THE OCULAR ENGINE AT A GLANCE</div>
          <div class="stat-row">
            <div class="stat-item"><span class="stat-num">~60 D</span><span class="stat-lbl">Refractive Power</span></div>
            <div class="stat-item"><span class="stat-num">126M</span><span class="stat-lbl">Photoreceptors</span></div>
            <div class="stat-item"><span class="stat-num">1.2M</span><span class="stat-lbl">Optic Axons</span></div>
          </div>
          <p class="card-desc">An extraordinary biological fusion of precision optical physics, retinal photochemistry, and high-speed neural computation.</p>
        </div>

        <div class="action-btn mt-30">
          BEGIN EXPLORATION <span class="arrow">▶</span>
        </div>
      </div>
      <div class="hero-right">
        <img class="hero-img" src="${getBase64Image('slide_01_hero.png')}" alt="Hero Eye"/>
      </div>
    `
  },
  {
    num: 2,
    tracker: 'OPTICAL PHYSICS // 02',
    title: 'EVERYTHING BEGINS WITH LIGHT',
    subtitle: 'How do we see the world around us? The physical journey from photon emission to biological capture.',
    image: 'slide_02_pathway.png',
    layout: 'split',
    cards: [
      { num: '01', title: 'LIGHT EMISSION', desc: 'Luminous sources (sun, filaments) radiate chaotic photon wavelets across space.', col: '#FBBF24' },
      { num: '02', title: 'OBJECT REFLECTION', desc: 'Surfaces absorb specific wavelengths and scatter reflected rays toward the observer.', col: '#00F2FE' },
      { num: '03', title: 'OCULAR REFRACTION', desc: 'Cornea and crystalline lens gather divergent wavefronts, bending them into converging cones.', col: '#38BDF8' },
      { num: '04', title: 'RETINAL TRANSDUCTION', desc: 'Photons strike rhodopsin/photopsin, triggering electrical spikes to the visual cortex.', col: '#A855F7' }
    ]
  },
  {
    num: 3,
    tracker: 'ANATOMICAL ARCHITECTURE // 03',
    title: 'A REMARKABLE OPTICAL SYSTEM',
    subtitle: 'Cross-sectional mechanics: Six foundational structures orchestrating clear visual acuity.',
    image: 'slide_03_anatomy.png',
    layout: 'split',
    structures: [
      { name: '1. CORNEA', role: 'Transparent anterior dome providing ~70% (~43 D) of the eye’s total refractive power.' },
      { name: '2. IRIS', role: 'Pigmented smooth muscle diaphragm dynamically adjusting pupil diameter.' },
      { name: '3. PUPIL', role: 'Variable central aperture (2mm to 8mm) regulating light admission to the retina.' },
      { name: '4. LENS', role: 'Flexible biconvex crystalline structure fine-tuning focus via accommodation (~17 D).' },
      { name: '5. RETINA', role: 'Multilayered neurosensory inner lining housing 126 million photoreceptors.' },
      { name: '6. OPTIC NERVE', role: 'Conduit of 1.2 million myelinated ganglion cell axons transmitting to thalamus.' }
    ]
  },
  {
    num: 4,
    tracker: 'APERTURE DYNAMICS // 04',
    title: 'CONTROLLING THE LIGHT',
    subtitle: 'Dynamic pupil regulation: The pupillary light reflex balancing optical acuity and retinal safety.',
    image: 'slide_04_pupil.png',
    layout: 'interactive-pupil'
  },
  {
    num: 5,
    tracker: 'OPTICAL FOCUSING // 05',
    title: 'FOCUSING THE WORLD',
    subtitle: 'Helmholtz accommodation: Dynamic curvature alteration without axial translation.',
    image: 'slide_05_accommodation.png',
    layout: 'lens-focus'
  },
  {
    num: 6,
    tracker: 'GEOMETRIC RAY OPTICS // 06',
    title: 'WHERE LIGHT BECOMES AN IMAGE',
    subtitle: 'Refractive ray convergence: Forming a real, inverted, and reduced retinal image.',
    image: 'slide_06_ray_diagram.png',
    layout: 'ray-optics'
  },
  {
    num: 7,
    tracker: 'NEUROSENSORY TRANSDUCTION // 07',
    title: "THE EYE'S BIOLOGICAL SENSOR",
    subtitle: 'Photoreceptor specialization and the three-stage retinal neural processing circuit.',
    image: 'slide_07_retina.png',
    layout: 'retina-circuit'
  },
  {
    num: 8,
    tracker: 'CORTICAL VISUAL PATHWAY // 08',
    title: 'THE BRAIN MAKES SENSE OF LIGHT',
    subtitle: 'Retinogeniculo-striate transmission: Constructing conscious visual perception.',
    image: 'slide_08_brain.png',
    layout: 'brain-pathway'
  },
  {
    num: 9,
    tracker: 'CLINICAL REFRACTIVE OPTICS // 09',
    title: 'UNDERSTANDING COMMON VISION CONDITIONS',
    subtitle: 'Axial length anomalies, refractive mismatches, and corrective ophthalmic lenses.',
    image: 'slide_09_conditions.png',
    layout: 'vision-conditions'
  },
  {
    num: 10,
    tracker: 'GRAND SYNTHESIS // 10',
    title: 'THE FINAL CONNECTION',
    subtitle: 'From raw photon wave to conscious reality: The ultimate multidisciplinary collaboration.',
    image: 'slide_10_synthesis.png',
    layout: 'synthesis'
  }
];

function generateSlideHtml(slide) {
  let innerContent = '';

  if (slide.layout === 'hero') {
    innerContent = slide.content;
  } else if (slide.layout === 'split' && slide.cards) {
    innerContent = `
      <div class="split-left">
        <img class="diagram-img" src="${getBase64Image(slide.image)}" alt="${slide.title}"/>
      </div>
      <div class="split-right">
        ${slide.cards.map(c => `
          <div class="step-card">
            <div class="step-num" style="color: ${c.col}">${c.num}</div>
            <div class="step-content">
              <div class="step-title">${c.title}</div>
              <div class="step-desc">${c.desc}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (slide.layout === 'split' && slide.structures) {
    innerContent = `
      <div class="split-left wide">
        <img class="diagram-img" src="${getBase64Image(slide.image)}" alt="${slide.title}"/>
      </div>
      <div class="split-right narrow">
        <div class="section-tag">ANATOMICAL COMPONENTS</div>
        ${slide.structures.map(s => `
          <div class="structure-card">
            <div class="struct-name">${s.name}</div>
            <div class="struct-role">${s.role}</div>
          </div>
        `).join('')}
        <div class="reset-btn">↺ RESET / SHOW ALL STRUCTURES</div>
      </div>
    `;
  } else if (slide.layout === 'interactive-pupil') {
    innerContent = `
      <div class="split-left wide">
        <img class="diagram-img" src="${getBase64Image(slide.image)}" alt="${slide.title}"/>
      </div>
      <div class="split-right narrow">
        <div class="glass-card">
          <div class="card-tag">INTERACTIVE DEMONSTRATION</div>
          <p class="card-sub">Select environment to test the pupillary reflex:</p>
          <div class="demo-btn dark-btn">🌙 DARK ENVIRONMENT (MYDRIASIS)</div>
          <div class="demo-btn bright-btn">☀️ BRIGHT ENVIRONMENT (MIOSIS)</div>
        </div>

        <div class="glass-card mt-20">
          <div class="card-tag cyan">REFLEX BIOPHYSICS</div>
          <div class="info-list">
            <div class="info-item"><strong>Cornea:</strong> Fixed refractive power (~43 D).</div>
            <div class="info-item"><strong>Sphincter Pupillae:</strong> Circular fibers constrict pupil to ~2.5mm in photopic light to sharpen depth of field.</div>
            <div class="info-item"><strong>Dilator Pupillae:</strong> Radial fibers dilate pupil to ~7.5mm in scotopic light to gather maximum photons.</div>
          </div>
        </div>
      </div>
    `;
  } else if (slide.layout === 'lens-focus') {
    innerContent = `
      <div class="split-left wide">
        <img class="diagram-img" src="${getBase64Image(slide.image)}" alt="${slide.title}"/>
      </div>
      <div class="split-right narrow">
        <div class="glass-card highlight-border">
          <div class="card-tag cyan">SCIENTIFIC ACCURACY NOTE</div>
          <p class="highlight-text">The crystalline lens changes its curvature dynamically—it does <strong>NOT</strong> shift forward and backward like a camera lens.</p>
          <p class="card-desc">Accommodation is driven by ciliary muscle contraction altering zonular fiber tension on the elastic lens capsule.</p>
        </div>

        <div class="glass-card mt-20">
          <div class="card-tag">HELMHOLTZ MECHANISMS</div>
          <div class="focus-box distant">
            <div class="focus-title">🏔️ DISTANT OBJECTS (> 6m)</div>
            <div class="focus-desc">Ciliary muscle relaxed • Zonules taut • Lens flattened (~20 D)</div>
          </div>
          <div class="focus-box near">
            <div class="focus-title">📱 NEAR OBJECTS (< 1m)</div>
            <div class="focus-desc">Ciliary muscle contracted • Zonules slack • Lens rounded (~33 D) • +13D boost</div>
          </div>
        </div>
      </div>
    `;
  } else if (slide.layout === 'ray-optics') {
    innerContent = `
      <div class="split-left wide">
        <img class="diagram-img" src="${getBase64Image(slide.image)}" alt="${slide.title}"/>
      </div>
      <div class="split-right narrow">
        <div class="glass-card">
          <div class="card-tag cyan">IMAGE CHARACTERISTICS</div>
          <div class="principle-item">
            <div class="p-num">1. REAL</div>
            <div class="p-desc">Formed by physical convergence of refracted photon rays.</div>
          </div>
          <div class="principle-item">
            <div class="p-num">2. INVERTED</div>
            <div class="p-desc">Rays crossing at the optical nodal center flip upside-down.</div>
          </div>
          <div class="principle-item">
            <div class="p-num">3. REDUCED</div>
            <div class="p-desc">Massive visual scenes are minified to fit the retinal fovea.</div>
          </div>
        </div>

        <div class="glass-card mt-20">
          <div class="card-tag amber">REFRACTIVE FORMULA</div>
          <div class="stat-highlight">P_total ≈ 60 Diopters</div>
          <p class="card-desc">Cornea (~43 D) + Lens (~17 D) = ~60 D total refractive power. Axial length ~24mm perfectly matches focal length.</p>
        </div>
      </div>
    `;
  } else if (slide.layout === 'retina-circuit') {
    innerContent = `
      <div class="split-left wide">
        <img class="diagram-img" src="${getBase64Image(slide.image)}" alt="${slide.title}"/>
      </div>
      <div class="split-right narrow">
        <div class="glass-card">
          <div class="card-tag amber">PHOTORECEPTOR DIVISION</div>
          <div class="rc-item">
            <div class="rc-name">RODS (~120 Million)</div>
            <div class="rc-desc">Scotopic dim vision • Single-photon sensitivity • Rhodopsin pigment • Achromatic</div>
          </div>
          <div class="rc-item">
            <div class="rc-name">CONES (~6 Million)</div>
            <div class="rc-desc">Photopic daylight acuity • RGB Color (S, M, L Photopsins) • Clustered at Fovea</div>
          </div>
        </div>

        <div class="glass-card mt-20">
          <div class="card-tag cyan">NEURAL CASCADE CLARIFICATION</div>
          <p class="card-desc">Rods and cones <strong>do not</strong> connect directly to the optic nerve. Signals traverse a 3-layer biological circuit:</p>
          <div class="circuit-steps">
            <div class="cs-step">1. Photoreceptors (Hyperpolarization)</div>
            <div class="cs-arrow">↓</div>
            <div class="cs-step">2. Bipolar & Horizontal Interneurons</div>
            <div class="cs-arrow">↓</div>
            <div class="cs-step">3. Retinal Ganglion Cells (Action Potentials)</div>
          </div>
        </div>
      </div>
    `;
  } else if (slide.layout === 'brain-pathway') {
    innerContent = `
      <div class="split-left wide">
        <img class="diagram-img" src="${getBase64Image(slide.image)}" alt="${slide.title}"/>
      </div>
      <div class="split-right narrow">
        <div class="glass-card">
          <div class="card-tag purple">THE VISUAL PATHWAY STATIONS</div>
          <div class="station-item">
            <strong>1. Optic Chiasm:</strong> Partial decussation: nasal hemiretinal fibers cross; temporal remain ipsilateral.
          </div>
          <div class="station-item">
            <strong>2. Thalamic LGN:</strong> 6-layer relay sorting color, spatial detail, and fast motion streams.
          </div>
          <div class="station-item">
            <strong>3. Primary Visual Cortex (V1):</strong> Brodmann Area 17 in the occipital pole maps visual coordinates.
          </div>
        </div>

        <div class="glass-card mt-20">
          <div class="card-tag cyan">SCIENTIFIC MYTHBUSTER</div>
          <p class="highlight-text">The brain does NOT merely mechanically "flip" the upside-down image right-side up.</p>
          <p class="card-desc">Cortical circuits decompose signals into orientation, spatial frequency, binocular disparity, and motion vectors—actively synthesizing reality in real time.</p>
        </div>
      </div>
    `;
  } else if (slide.layout === 'vision-conditions') {
    innerContent = `
      <div class="split-left wide">
        <img class="diagram-img" src="${getBase64Image(slide.image)}" alt="${slide.title}"/>
      </div>
      <div class="split-right narrow">
        <div class="glass-card">
          <div class="cond-title blue">1. MYOPIA (NEARSIGHTED)</div>
          <div class="cond-desc">Eyeball too long or steep cornea. Light converges <em>in front</em> of retina.</div>
          <div class="fix-tag green">Fix: Concave (minus / diverging) lens</div>
        </div>

        <div class="glass-card mt-15">
          <div class="cond-title cyan">2. HYPEROPIA (FARSIGHTED)</div>
          <div class="cond-desc">Eyeball too short or weak power. Rays converge <em>behind</em> retina when relaxed.</div>
          <div class="fix-tag green">Fix: Convex (plus / converging) lens</div>
        </div>

        <div class="glass-card mt-15">
          <div class="cond-title amber">3. COLOUR DEFICIENCY</div>
          <div class="cond-desc">Genetic opsin variation (Deuteranopia / Protanopia). Spectral curves overlap.</div>
          <div class="fix-tag gray">X-linked hereditary condition</div>
        </div>
      </div>
    `;
  } else if (slide.layout === 'synthesis') {
    innerContent = `
      <div class="split-left wide">
        <img class="diagram-img" src="${getBase64Image(slide.image)}" alt="${slide.title}"/>
      </div>
      <div class="split-right narrow">
        <div class="glass-card highlight-border">
          <div class="card-tag cyan">THE CORE PHILOSOPHY</div>
          <h2 class="quote-title">LIGHT ENTERS.<br>THE EYE TRANSLATES.<br>THE BRAIN PERCEIVES.</h2>
          <p class="quote-sub">Vision is not simply seeing light. It is an extraordinary collaboration between optics, biology and neuroscience.</p>
        </div>

        <div class="glass-card mt-20 purple-border">
          <div class="thank-you-title">THANK YOU</div>
          <p class="thank-you-sub">Questions &amp; Discussion Welcome</p>
          <div class="metadata-row">
            <span>Speaker: College Presenter</span>
            <span>Duration: 5 Minutes</span>
          </div>
          <div class="action-btn mt-20">↺ RESTART PRESENTATION (SLIDE 1)</div>
        </div>
      </div>
    `;
  }

  // Navigation Bar HTML
  const navPills = Array.from({ length: 10 }, (_, i) => {
    const numStr = (i + 1) < 10 ? `0${i + 1}` : `${i + 1}`;
    const isActive = (i + 1) === slide.num ? 'active' : '';
    return `<div class="nav-pill ${isActive}">${numStr}</div>`;
  }).join('');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1920px;
    height: 1080px;
    background: #07090E;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #F8FAFC;
    overflow: hidden;
    position: relative;
  }

  /* Atmospheric Background Glow */
  .bg-glow {
    position: absolute;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at 75% 30%, rgba(14, 165, 233, 0.08) 0%, transparent 60%),
                radial-gradient(circle at 20% 70%, rgba(168, 85, 247, 0.05) 0%, transparent 50%);
    pointer-events: none;
  }

  /* Header */
  .header {
    position: absolute;
    top: 50px;
    left: 80px;
    right: 80px;
    z-index: 10;
  }
  .tracker {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 3px;
    color: #00F2FE;
    text-transform: uppercase;
    margin-bottom: 8px;
  }
  .title {
    font-size: 38px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: #F8FAFC;
    margin-bottom: 8px;
  }
  .subtitle {
    font-size: 18px;
    color: #38BDF8;
    max-width: 1400px;
  }

  /* Content Container */
  .content {
    position: absolute;
    top: 175px;
    left: 80px;
    right: 80px;
    bottom: 95px;
    display: flex;
    gap: 40px;
    align-items: center;
    z-index: 5;
  }

  /* Split Layouts */
  .split-left {
    flex: 1.4;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .split-left.wide {
    flex: 1.6;
  }
  .split-right {
    flex: 1.0;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 16px;
  }
  .split-right.narrow {
    flex: 0.9;
  }
  .diagram-img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6));
  }

  /* Hero Layout */
  .hero-left {
    flex: 1.0;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .hero-right {
    flex: 1.4;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .hero-img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  .badge {
    display: inline-block;
    padding: 6px 14px;
    background: rgba(0, 242, 254, 0.1);
    border: 1px solid rgba(0, 242, 254, 0.3);
    border-radius: 20px;
    color: #00F2FE;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
    margin-bottom: 24px;
    width: fit-content;
  }
  .main-title {
    font-size: 64px;
    font-weight: 900;
    line-height: 1.08;
    letter-spacing: -1.5px;
    margin-bottom: 16px;
  }
  .glow-cyan {
    color: #00F2FE;
    text-shadow: 0 0 40px rgba(0, 242, 254, 0.4);
  }
  .main-sub {
    font-size: 22px;
    color: #94A3B8;
    line-height: 1.4;
    max-width: 540px;
  }

  /* Glass Cards */
  .glass-card {
    background: rgba(15, 23, 42, 0.75);
    border: 1px solid rgba(30, 41, 59, 0.9);
    border-radius: 14px;
    padding: 22px 26px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(12px);
  }
  .glass-card.highlight-border {
    border-color: rgba(0, 242, 254, 0.4);
    box-shadow: 0 10px 30px rgba(0, 242, 254, 0.08);
  }
  .glass-card.purple-border {
    border-color: rgba(168, 85, 247, 0.4);
  }
  .card-tag {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 2px;
    color: #38BDF8;
    text-transform: uppercase;
    margin-bottom: 12px;
  }
  .card-tag.cyan { color: #00F2FE; }
  .card-tag.amber { color: #F59E0B; }
  .card-tag.purple { color: #A855F7; }
  .card-sub {
    font-size: 14px;
    color: #94A3B8;
    margin-bottom: 16px;
  }
  .card-desc {
    font-size: 14px;
    color: #94A3B8;
    line-height: 1.5;
  }

  /* Stats */
  .stat-row {
    display: flex;
    gap: 30px;
    margin-bottom: 14px;
  }
  .stat-item {
    display: flex;
    flex-direction: column;
  }
  .stat-num {
    font-size: 28px;
    font-weight: 800;
    color: #00F2FE;
  }
  .stat-lbl {
    font-size: 11px;
    color: #94A3B8;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  /* Buttons */
  .action-btn {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: #00F2FE;
    color: #000000;
    font-weight: 800;
    font-size: 14px;
    letter-spacing: 1px;
    padding: 16px 28px;
    border-radius: 10px;
    box-shadow: 0 0 25px rgba(0, 242, 254, 0.35);
    width: fit-content;
  }
  .demo-btn {
    padding: 14px 20px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1px;
    text-align: center;
    margin-bottom: 10px;
  }
  .dark-btn {
    background: #0284C7;
    color: #FFFFFF;
  }
  .bright-btn {
    background: #F59E0B;
    color: #000000;
  }
  .reset-btn {
    padding: 12px;
    background: #1E293B;
    border: 1px solid #00F2FE;
    color: #00F2FE;
    font-size: 12px;
    font-weight: 700;
    text-align: center;
    border-radius: 8px;
    letter-spacing: 1px;
  }

  /* Steps */
  .step-card {
    background: rgba(15, 23, 42, 0.7);
    border: 1px solid rgba(30, 41, 59, 0.8);
    border-radius: 10px;
    padding: 16px 20px;
    display: flex;
    gap: 18px;
    align-items: center;
  }
  .step-num {
    font-size: 24px;
    font-weight: 900;
  }
  .step-title {
    font-size: 15px;
    font-weight: 700;
    color: #F8FAFC;
    margin-bottom: 4px;
  }
  .step-desc {
    font-size: 13px;
    color: #94A3B8;
    line-height: 1.4;
  }

  /* Structures */
  .structure-card {
    background: rgba(15, 23, 42, 0.7);
    border: 1px solid rgba(30, 41, 59, 0.8);
    border-radius: 8px;
    padding: 12px 16px;
  }
  .struct-name {
    font-size: 13px;
    font-weight: 700;
    color: #00F2FE;
    margin-bottom: 2px;
  }
  .struct-role {
    font-size: 12px;
    color: #94A3B8;
    line-height: 1.35;
  }

  /* Focus Box */
  .focus-box {
    padding: 12px 14px;
    border-radius: 8px;
    margin-bottom: 10px;
  }
  .focus-box.distant {
    background: rgba(56, 189, 248, 0.1);
    border-left: 3px solid #38BDF8;
  }
  .focus-box.near {
    background: rgba(0, 242, 254, 0.1);
    border-left: 3px solid #00F2FE;
  }
  .focus-title {
    font-size: 13px;
    font-weight: 700;
    color: #F8FAFC;
    margin-bottom: 3px;
  }
  .focus-desc {
    font-size: 12px;
    color: #94A3B8;
  }

  /* Quotes & Conclusion */
  .quote-title {
    font-size: 22px;
    font-weight: 900;
    line-height: 1.3;
    letter-spacing: 0.5px;
    margin-bottom: 12px;
  }
  .quote-sub {
    font-size: 14px;
    color: #38BDF8;
    line-height: 1.5;
  }
  .thank-you-title {
    font-size: 32px;
    font-weight: 900;
    letter-spacing: -0.5px;
    margin-bottom: 6px;
  }
  .thank-you-sub {
    font-size: 15px;
    color: #A855F7;
    margin-bottom: 16px;
  }
  .metadata-row {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #64748B;
    border-top: 1px solid #1E293B;
    padding-top: 12px;
  }

  /* Utility classes */
  .mt-15 { margin-top: 15px; }
  .mt-20 { margin-top: 20px; }
  .mt-30 { margin-top: 30px; }
  .highlight-text {
    font-size: 15px;
    color: #F8FAFC;
    line-height: 1.45;
    margin-bottom: 8px;
  }
  .info-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13px;
    color: #94A3B8;
    line-height: 1.4;
  }
  .principle-item {
    margin-bottom: 12px;
  }
  .p-num {
    font-size: 12px;
    font-weight: 800;
    color: #00F2FE;
  }
  .p-desc {
    font-size: 13px;
    color: #94A3B8;
  }
  .stat-highlight {
    font-size: 22px;
    font-weight: 800;
    color: #FBBF24;
    margin-bottom: 6px;
  }
  .rc-item {
    margin-bottom: 12px;
  }
  .rc-name {
    font-size: 13px;
    font-weight: 800;
    color: #F8FAFC;
  }
  .rc-desc {
    font-size: 12px;
    color: #94A3B8;
    line-height: 1.35;
  }
  .circuit-steps {
    display: flex;
    flex-direction: column;
    gap: 4px;
    align-items: center;
    margin-top: 10px;
  }
  .cs-step {
    background: #1E293B;
    padding: 8px 14px;
    border-radius: 6px;
    font-size: 12px;
    color: #00F2FE;
    font-weight: 600;
    width: 100%;
    text-align: center;
  }
  .cs-arrow {
    color: #94A3B8;
    font-size: 12px;
  }
  .station-item {
    font-size: 13px;
    color: #94A3B8;
    line-height: 1.4;
    margin-bottom: 10px;
  }
  .cond-title {
    font-size: 14px;
    font-weight: 800;
    margin-bottom: 4px;
  }
  .cond-title.blue { color: #38BDF8; }
  .cond-title.cyan { color: #00F2FE; }
  .cond-title.amber { color: #FBBF24; }
  .cond-desc {
    font-size: 12.5px;
    color: #94A3B8;
    line-height: 1.4;
    margin-bottom: 8px;
  }
  .fix-tag {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 700;
  }
  .fix-tag.green {
    background: rgba(16, 185, 129, 0.15);
    color: #10B981;
  }
  .fix-tag.gray {
    background: rgba(148, 163, 184, 0.15);
    color: #94A3B8;
  }

  /* Bottom Navigation Bar */
  .navbar {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 70px;
    background: #05070B;
    border-top: 1px solid #1E293B;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 80px;
    z-index: 20;
  }
  .nav-branding {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
    color: #64748B;
  }
  .nav-controls {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .nav-arrow {
    font-size: 13px;
    font-weight: 700;
    color: #38BDF8;
    padding: 8px 14px;
    cursor: pointer;
  }
  .nav-arrow.next {
    color: #00F2FE;
  }
  .nav-pill {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background: #0D1525;
    border: 1px solid #1E293B;
    font-size: 12px;
    font-weight: 700;
    color: #64748B;
  }
  .nav-pill.active {
    background: #00F2FE;
    color: #000000;
    border-color: #00F2FE;
    box-shadow: 0 0 15px rgba(0, 242, 254, 0.4);
  }
  .nav-hint {
    font-size: 11px;
    letter-spacing: 1.5px;
    color: #475569;
  }
</style>
</head>
<body>
  <div class="bg-glow"></div>
  
  <div class="header">
    <div class="tracker">${slide.tracker}</div>
    <div class="title">${slide.title}</div>
    <div class="subtitle">${slide.subtitle}</div>
  </div>

  <div class="content">
    ${innerContent}
  </div>

  <div class="navbar">
    <div class="nav-branding">VISION MECHANICS // 5-MIN KEYNOTE</div>
    <div class="nav-controls">
      <div class="nav-arrow prev">◀ PREV</div>
      ${navPills}
      <div class="nav-arrow next">NEXT ▶</div>
    </div>
    <div class="nav-hint">INTERACTIVE SLIDE JUMP BAR</div>
  </div>
</body>
</html>`;
}

async function renderAllPreviews() {
  console.log('Rendering 1920x1080 preview images for all 10 slides...');
  const tempHtmlPath = path.join(PREVIEW_DIR, 'temp_slide.html');

  for (const slide of slideData) {
    const numStr = slide.num < 10 ? `0${slide.num}` : `${slide.num}`;
    const outputPng = path.join(PREVIEW_DIR, `slide_${numStr}.png`);
    const htmlContent = generateSlideHtml(slide);

    fs.writeFileSync(tempHtmlPath, htmlContent);

    const cmd = `chromium --headless --disable-gpu --screenshot="${outputPng}" --window-size=1920,1080 "file://${tempHtmlPath}"`;
    try {
      execSync(cmd, { stdio: 'pipe' });
      console.log(`Rendered preview/slide_${numStr}.png (1920x1080)`);
    } catch (err) {
      console.error(`Error rendering slide ${slide.num}:`, err);
    }
  }

  if (fs.existsSync(tempHtmlPath)) {
    fs.unlinkSync(tempHtmlPath);
  }
  console.log('All 10 slide previews generated successfully in preview/ directory!');
}

renderAllPreviews();

