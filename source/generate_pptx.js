/**
 * generate_pptx.js
 * Generates 'The_Science_of_Sight.pptx'
 * A master-grade 10-slide PowerPoint presentation on Vision Mechanics.
 * Uses PptxGenJS + OpenXML post-processing for transitions, native shapes,
 * interactive hyperlinks, and full speaker notes.
 */

const pptxgen = require('pptxgenjs');
const jszip = require('jszip');
const fs = require('fs');
const path = require('path');

const OUTPUT_PPTX = path.join(__dirname, '..', 'The_Science_of_Sight.pptx');
const ASSETS_DIR = path.join(__dirname, 'assets');

// Presentation Color Palette
const COLORS = {
  bg: '07090E',          // Obsidian black canvas
  cardBg: '0F172A',      // Midnight slate card container
  cardBorder: '1E293B',  // Subtle slate border
  cardGlow: '0284C7',    // Cyan glow highlight
  textWhite: 'F8FAFC',   // Clean crisp white
  textMuted: '94A3B8',   // Slate secondary text
  cyan: '00F2FE',        // Electric cyan accent
  cyanDark: '0284C7',    // Deep cyan
  blue: '38BDF8',        // Technical blue
  amber: 'F59E0B',       // Photons / Cones amber
  amberLight: 'FBBF24',  // Bright amber
  purple: 'A855F7',      // Visual cortex / Thalamus violet
  green: '10B981',       // Corrective lens emerald
  coral: 'EF4444'        // Optical aberration / blur
};

// Speaker Notes for each slide (matching speaker_notes.md exactly)
const SPEAKER_NOTES = {
  slide1: `Good morning, everyone. Right now, as you look at this screen, trillions of photons are bouncing off surfaces, entering your eyes at the speed of light, and being converted into the vivid conscious image you experience as reality.

We often treat seeing as an effortless, passive window into the world. But beneath the surface lies one of nature's most sophisticated engineering marvels: an intricate fusion of precision optical physics, photochemical sensors, and high-speed neural computation.

Today, let's explore how the human eye transforms raw light into vision.

[Transition: To understand this journey, we have to trace light from its very origin.]`,

  slide2: `Everything begins with light. Outside luminous sources like the sun or lightbulbs, the objects around us don't emit light—they scatter and reflect it.

When reflected photons radiate toward us, our eyes capture a tiny fraction of that scattered wave. The eye gathers these chaotic rays, bends them into orderly converging cones, and projects them onto a photosensitive biological screen.

There, light dies as a wave and is reborn as an electrical code, flashing straight to the brain.

[Transition: So what kind of optical instrument can perform such precision engineering? Let's look inside.]`,

  slide3: `Here is our optical system in cross-section.

Light first encounters the cornea, the transparent outer dome providing over seventy percent of the eye's total bending power.

Next, it passes through the pupil, an aperture dynamically sized by the pigmented iris.

Directly behind sits the crystalline lens, our dynamic autofocus element.

Once focused, light traverses the vitreous chamber to strike the retina—a dense neurosensory lining that feeds over a million nerve fibers into the optic nerve.

[Transition: Let's zoom into the front gate to see how the eye protects itself and adapts to changing light.]`,

  slide4: `The cornea and iris act as the eye's intelligent gatekeepers.

In bright sunlight, circular sphincter muscles contract, narrowing the pupil down to about two millimeters—a state called miosis. This shields sensitive photoreceptors from bleaching and sharpens our depth of field.

In dim twilight, radial dilator muscles pull outward, opening the pupil up to eight millimeters—mydriasis—maximizing every stray photon.

It is an involuntary, biological aperture control operating in milliseconds.

[Transition: Once light passes the aperture, it meets the master of fine focus: the crystalline lens.]`,

  slide5: `Unlike a glass camera lens, which must physically move forward and backward to focus, the human crystalline lens shifts its optical power by changing its physical shape. This is accommodation.

For distant horizons, the ring-like ciliary muscle relaxes, pulling suspensory zonular fibers taut and flattening the lens into a low-power twenty-diopter profile.

But when you glance down at your phone, the ciliary muscle contracts, zonular tension slackens, and the elastic lens rebounds into a steep, rounded shape—adding thirteen diopters of focusing power almost instantly.

[Transition: Now, what image does this combined optical system actually create?]`,

  slide6: `Here is the moment of image formation.

Working together, the cornea and lens provide roughly sixty diopters of refractive power. Because incoming rays from the top and bottom of an object cross at the nodal center, the image cast across the curved retina is physically real, inverted, and reduced.

Every person in this room is currently projecting an upside-down, miniature version of me onto the back of their eyes.

But our visual journey doesn't end as an image—it must become data.

[Transition: To capture this image, nature built the ultimate biological sensor.]`,

  slide7: `The retina houses one hundred and twenty-six million photoreceptors divided into two distinct classes.

Over a hundred and twenty million rods operate in scotopic dim light; they cannot distinguish color, but can detect a single photon.

Clustered tightly at the central fovea are six million cones, operating in daylight and tuned across red, green, and blue wavelengths to deliver high-resolution color.

When photons strike these pigments, they trigger a molecular cascade, passing through bipolar interneurons to retinal ganglion cells, firing action potentials toward the brain.

[Transition: Where does this electrical stream travel? Straight into the visual cortex.]`,

  slide8: `Signals exit along the optic nerves and meet at the optic chiasm, where nasal fibers cross over so that each brain hemisphere processes the opposite half of your visual field.

After relaying through the thalamus, signals sweep back to the primary visual cortex in the occipital lobe.

Notice a critical scientific insight: the brain doesn't just mechanically flip an image right-side up. It deconstructs the electrical impulses into orientation, motion, color, and depth, actively reconstructing our visual experience.

[Transition: When this delicate optical balance shifts even slightly, our sight changes.]`,

  slide9: `In myopia, or nearsightedness, an elongated eye causes light to focus in front of the retina; concave diverging lenses push the focal point back.

In hyperopia, light focuses behind the retina; convex converging lenses restore sharp focus.

And in color deficiency, genetic variations alter cone photopigments, shifting how wavelengths overlap.

Fortunately, modern optics allows us to correct and restore clear sight with pinpoint precision.

[Transition: This brings us to our final connection.]`,

  slide10: `Light enters. The eye translates. The brain perceives.

Vision is not simply a camera snapping pictures. It is a seamless, real-time collaboration between the laws of optics, cellular photochemistry, and cortical neurobiology.

In less than a tenth of a second, an ocean of invisible light becomes the conscious, colorful universe you experience right now.

Thank you very much, and I welcome any questions.`
};

async function buildPresentation() {
  console.log('Initializing PowerPoint Presentation (16:9 Widescreen 1920x1080 canvas)...');
  const pres = new pptxgen();

  // Define standard 16:9 widescreen canvas (13.333" x 7.5")
  pres.defineLayout({ name: 'CANVAS_16x9', width: 13.333, height: 7.5 });
  pres.layout = 'CANVAS_16x9';

  // Helper to add bottom interactive navigation bar
  function addNavBar(slide, activeIndex) {
    // Navigation bar background container
    slide.addShape(pres.ShapeType.rect, {
      x: 0,
      y: 6.95,
      w: 13.333,
      h: 0.55,
      fill: { color: '05070B' },
      line: { color: COLORS.cardBorder, width: 1 }
    });

    // Branding / Topic Tracker
    slide.addText('VISION MECHANICS // 5-MIN KEYNOTE', {
      x: 0.8,
      y: 7.08,
      w: 3.2,
      h: 0.3,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.textMuted,
      bold: true,
      charSpacing: 2
    });

    // Prev Button
    if (activeIndex > 1) {
      slide.addText('◀ PREV', {
        x: 4.4,
        y: 7.08,
        w: 0.8,
        h: 0.3,
        fontSize: 10,
        fontFace: 'Inter',
        color: COLORS.blue,
        bold: true,
        align: 'center',
        hyperlink: { slide: String(activeIndex - 1) }
      });
    }

    // Numbered Slide Jump Pills (01 to 10)
    for (let i = 1; i <= 10; i++) {
      const xPos = 5.3 + (i - 1) * 0.48;
      const isActive = i === activeIndex;
      slide.addShape(pres.ShapeType.roundRect, {
        x: xPos,
        y: 7.06,
        w: 0.42,
        h: 0.32,
        rectRadius: 0.08,
        fill: { color: isActive ? COLORS.cyan : '0D1525' },
        line: { color: isActive ? COLORS.cyan : COLORS.cardBorder, width: 1 },
        hyperlink: { slide: String(i) }
      });
      slide.addText(i < 10 ? `0${i}` : `${i}`, {
        x: xPos,
        y: 7.08,
        w: 0.42,
        h: 0.28,
        fontSize: 9.5,
        fontFace: 'Inter',
        color: isActive ? '000000' : COLORS.textMuted,
        bold: true,
        align: 'center',
        hyperlink: { slide: String(i) }
      });
    }

    // Next Button
    if (activeIndex < 10) {
      slide.addText('NEXT ▶', {
        x: 10.3,
        y: 7.08,
        w: 0.8,
        h: 0.3,
        fontSize: 10,
        fontFace: 'Inter',
        color: COLORS.cyan,
        bold: true,
        align: 'center',
        hyperlink: { slide: String(activeIndex + 1) }
      });
    }

    // Interactive Hint Pill
    slide.addText('INTERACTIVE JUMP BAR', {
      x: 11.2,
      y: 7.08,
      w: 1.6,
      h: 0.3,
      fontSize: 8.5,
      fontFace: 'Inter',
      color: COLORS.textMuted,
      align: 'right'
    });
  }

  // Helper to add standard slide header
  function addHeader(slide, tracker, title, subtitle) {
    slide.addText(tracker.toUpperCase(), {
      x: 0.8,
      y: 0.45,
      w: 8.0,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      charSpacing: 2.5
    });

    slide.addText(title, {
      x: 0.8,
      y: 0.72,
      w: 11.5,
      h: 0.55,
      fontSize: 26,
      fontFace: 'Inter',
      color: COLORS.textWhite,
      bold: true
    });

    slide.addText(subtitle, {
      x: 0.8,
      y: 1.30,
      w: 11.5,
      h: 0.32,
      fontSize: 13,
      fontFace: 'Inter',
      color: COLORS.blue
    });
  }

  // ===========================================================================
  // SLIDE 01: THE SCIENCE OF SIGHT
  // ===========================================================================
  console.log('Building Slide 01: The Science of Sight...');
  {
    const s1 = pres.addSlide();
    s1.background = { color: COLORS.bg };
    s1.addNotes(SPEAKER_NOTES.slide1);

    // Hero Eye Image on right side
    const imgPath = path.join(ASSETS_DIR, 'slide_01_hero.png');
    s1.addImage({ path: imgPath, x: 5.4, y: 0.6, w: 7.4, h: 6.2 });

    // Left Column Content
    s1.addText('SCIENTIFIC VISUALISATION // KEYNOTE', {
      x: 0.8,
      y: 1.2,
      w: 5.0,
      h: 0.3,
      fontSize: 11,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      charSpacing: 3
    });

    s1.addText('THE SCIENCE\nOF SIGHT', {
      x: 0.8,
      y: 1.6,
      w: 5.2,
      h: 1.6,
      fontSize: 38,
      fontFace: 'Inter',
      color: COLORS.textWhite,
      bold: true,
      lineSpacing: 42
    });

    s1.addText('How the human eye transforms light into vision.', {
      x: 0.8,
      y: 3.35,
      w: 4.8,
      h: 0.5,
      fontSize: 16,
      fontFace: 'Inter',
      color: COLORS.blue
    });

    // Technical Metrics Badge Card
    s1.addShape(pres.ShapeType.roundRect, {
      x: 0.8,
      y: 4.0,
      w: 4.4,
      h: 1.35,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cardBorder, width: 1.5 }
    });

    s1.addText('THE OCULAR ENGINE AT A GLANCE', {
      x: 1.0,
      y: 4.15,
      w: 4.0,
      h: 0.25,
      fontSize: 9.5,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      charSpacing: 1.5
    });

    s1.addText('• Refractive Power: ~60 Diopters (Cornea + Lens)\n• Photosensors: 126 Million (120M Rods + 6M Cones)\n• Neural Conduit: 1.2 Million Retinal Ganglion Axons', {
      x: 1.0,
      y: 4.45,
      w: 4.0,
      h: 0.8,
      fontSize: 11,
      fontFace: 'Inter',
      color: COLORS.textMuted,
      lineSpacing: 18
    });

    // Interactive Action Button
    s1.addShape(pres.ShapeType.roundRect, {
      x: 0.8,
      y: 5.6,
      w: 3.2,
      h: 0.55,
      rectRadius: 0.12,
      fill: { color: COLORS.cyan },
      hyperlink: { slide: '2' }
    });

    s1.addText('BEGIN EXPLORATION  ▶', {
      x: 0.8,
      y: 5.72,
      w: 3.2,
      h: 0.35,
      fontSize: 12,
      fontFace: 'Inter',
      color: '000000',
      bold: true,
      align: 'center',
      hyperlink: { slide: '2' }
    });

    addNavBar(s1, 1);
  }

  // ===========================================================================
  // SLIDE 02: EVERYTHING BEGINS WITH LIGHT
  // ===========================================================================
  console.log('Building Slide 02: Everything Begins With Light...');
  {
    const s2 = pres.addSlide();
    s2.background = { color: COLORS.bg };
    s2.addNotes(SPEAKER_NOTES.slide2);

    addHeader(s2, 'OPTICAL PHYSICS // 02', 'EVERYTHING BEGINS WITH LIGHT', 'How do we see the world around us? The complete pathway from source to conscious perception.');

    // Pathway Diagram Visual
    const imgPath = path.join(ASSETS_DIR, 'slide_02_pathway.png');
    s2.addImage({ path: imgPath, x: 0.8, y: 1.8, w: 7.2, h: 4.9 });

    // Right Column: Step Breakdown Cards
    const steps = [
      {
        num: '01',
        title: 'LIGHT EMISSION',
        desc: 'Luminous bodies (sun, lamps) emit electromagnetic photon wavelets.',
        color: COLORS.amberLight
      },
      {
        num: '02',
        title: 'OBJECT REFLECTION',
        desc: 'Non-luminous matter scatters incident light waves into space.',
        color: COLORS.cyan
      },
      {
        num: '03',
        title: 'OCULAR REFRACTION',
        desc: 'Cornea and crystalline lens bend divergent rays into converging cones.',
        color: COLORS.blue
      },
      {
        num: '04',
        title: 'RETINAL TRANSDUCTION',
        desc: 'Photons hit opsin pigments, producing electrochemical signals to the brain.',
        color: COLORS.purple
      }
    ];

    steps.forEach((st, idx) => {
      const yPos = 1.8 + idx * 1.22;
      s2.addShape(pres.ShapeType.roundRect, {
        x: 8.3,
        y: yPos,
        w: 4.2,
        h: 1.1,
        rectRadius: 0.08,
        fill: { color: COLORS.cardBg },
        line: { color: COLORS.cardBorder, width: 1.5 }
      });

      s2.addText(st.num, {
        x: 8.5,
        y: yPos + 0.15,
        w: 0.6,
        h: 0.3,
        fontSize: 16,
        fontFace: 'Inter',
        color: st.color,
        bold: true
      });

      s2.addText(st.title, {
        x: 9.1,
        y: yPos + 0.15,
        w: 3.2,
        h: 0.3,
        fontSize: 12,
        fontFace: 'Inter',
        color: COLORS.textWhite,
        bold: true
      });

      s2.addText(st.desc, {
        x: 9.1,
        y: yPos + 0.45,
        w: 3.2,
        h: 0.55,
        fontSize: 10.5,
        fontFace: 'Inter',
        color: COLORS.textMuted,
        lineSpacing: 15
      });
    });

    addNavBar(s2, 2);
  }

  // ===========================================================================
  // SLIDE 03: ANATOMY OF THE HUMAN EYE
  // ===========================================================================
  console.log('Building Slide 03: Anatomy of the Human Eye...');
  {
    const s3 = pres.addSlide();
    s3.background = { color: COLORS.bg };
    s3.addNotes(SPEAKER_NOTES.slide3);

    addHeader(s3, 'ANATOMICAL ARCHITECTURE // 03', 'A REMARKABLE OPTICAL SYSTEM', 'Cross-sectional mechanics: Six foundational structures orchestrating clear visual acuity.');

    // Eye Cross Section Visual
    const imgPath = path.join(ASSETS_DIR, 'slide_03_anatomy.png');
    s3.addImage({ path: imgPath, x: 0.6, y: 1.7, w: 7.8, h: 5.1 });

    // Right Side: Interactive Anatomical Hotspots List
    const structures = [
      { name: '1. CORNEA', role: 'Transparent outer dome providing ~70% (~43 D) of total refraction.' },
      { name: '2. IRIS', role: 'Pigmented smooth muscle diaphragm regulating pupil diameter.' },
      { name: '3. PUPIL', role: 'Central aperture varying from 2mm to 8mm to govern light entry.' },
      { name: '4. LENS', role: 'Biconvex flexible element providing dynamic accommodation (~17 D).' },
      { name: '5. RETINA', role: 'Light-sensitive neural sensory tunic with 126 million photoreceptors.' },
      { name: '6. OPTIC NERVE', role: '1.2 million myelinated ganglion axons channeling action potentials.' }
    ];

    structures.forEach((item, idx) => {
      const yPos = 1.75 + idx * 0.78;
      s3.addShape(pres.ShapeType.roundRect, {
        x: 8.6,
        y: yPos,
        w: 4.0,
        h: 0.7,
        rectRadius: 0.08,
        fill: { color: COLORS.cardBg },
        line: { color: COLORS.cardBorder, width: 1.2 }
      });

      s3.addText(item.name, {
        x: 8.8,
        y: yPos + 0.08,
        w: 3.6,
        h: 0.25,
        fontSize: 11,
        fontFace: 'Inter',
        color: COLORS.cyan,
        bold: true
      });

      s3.addText(item.role, {
        x: 8.8,
        y: yPos + 0.32,
        w: 3.6,
        h: 0.35,
        fontSize: 9.5,
        fontFace: 'Inter',
        color: COLORS.textMuted
      });
    });

    // Reset / Overview Interactive Button
    s3.addShape(pres.ShapeType.roundRect, {
      x: 8.6,
      y: 6.45,
      w: 4.0,
      h: 0.38,
      rectRadius: 0.08,
      fill: { color: '1E293B' },
      line: { color: COLORS.cyan, width: 1 },
      hyperlink: { slide: '3' }
    });
    s3.addText('↺ RESET / SHOW ALL STRUCTURES', {
      x: 8.6,
      y: 6.52,
      w: 4.0,
      h: 0.25,
      fontSize: 9.5,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      align: 'center',
      hyperlink: { slide: '3' }
    });

    addNavBar(s3, 3);
  }

  // ===========================================================================
  // SLIDE 04: THE FIRST GATE: CORNEA, IRIS AND PUPIL
  // ===========================================================================
  console.log('Building Slide 04: The First Gate...');
  {
    const s4 = pres.addSlide();
    s4.background = { color: COLORS.bg };
    s4.addNotes(SPEAKER_NOTES.slide4);

    addHeader(s4, 'APERTURE DYNAMICS // 04', 'CONTROLLING THE LIGHT', 'Dynamic pupil regulation: The pupillary light reflex balancing optical acuity and retinal safety.');

    // Dual Pupil Image Visual
    const imgPath = path.join(ASSETS_DIR, 'slide_04_pupil.png');
    s4.addImage({ path: imgPath, x: 0.8, y: 1.7, w: 7.4, h: 5.0 });

    // Right Column: Interactive Demonstration Cards & Mechanism
    s4.addShape(pres.ShapeType.roundRect, {
      x: 8.5,
      y: 1.7,
      w: 4.0,
      h: 2.2,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cyanDark, width: 1.5 }
    });

    s4.addText('INTERACTIVE DEMONSTRATION', {
      x: 8.7,
      y: 1.85,
      w: 3.6,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      charSpacing: 1.5
    });

    s4.addText('Select environment to test the pupillary reflex:', {
      x: 8.7,
      y: 2.15,
      w: 3.6,
      h: 0.3,
      fontSize: 10.5,
      fontFace: 'Inter',
      color: COLORS.textMuted
    });

    // Dark Button
    s4.addShape(pres.ShapeType.roundRect, {
      x: 8.7,
      y: 2.55,
      w: 3.6,
      h: 0.55,
      rectRadius: 0.08,
      fill: { color: '0284C7' },
      hyperlink: { slide: '4' }
    });
    s4.addText('🌙  DARK ENVIRONMENT (MYDRIASIS)', {
      x: 8.7,
      y: 2.7,
      w: 3.6,
      h: 0.3,
      fontSize: 11,
      fontFace: 'Inter',
      color: 'FFFFFF',
      bold: true,
      align: 'center',
      hyperlink: { slide: '4' }
    });

    // Bright Button
    s4.addShape(pres.ShapeType.roundRect, {
      x: 8.7,
      y: 3.2,
      w: 3.6,
      h: 0.55,
      rectRadius: 0.08,
      fill: { color: COLORS.amber },
      hyperlink: { slide: '4' }
    });
    s4.addText('☀️  BRIGHT ENVIRONMENT (MIOSIS)', {
      x: 8.7,
      y: 3.35,
      w: 3.6,
      h: 0.3,
      fontSize: 11,
      fontFace: 'Inter',
      color: '000000',
      bold: true,
      align: 'center',
      hyperlink: { slide: '4' }
    });

    // Physiological Explanation Card
    s4.addShape(pres.ShapeType.roundRect, {
      x: 8.5,
      y: 4.1,
      w: 4.0,
      h: 2.6,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cardBorder, width: 1.5 }
    });

    s4.addText('REFLEX BIOPHYSICS', {
      x: 8.7,
      y: 4.25,
      w: 3.6,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.blue,
      bold: true,
      charSpacing: 1.5
    });

    s4.addText('• Cornea: Fixed curvature; provides 43 diopters of static focus.\n• Sphincter Pupillae: Circular parasympathetic fibers constricting pupil to ~2mm to sharpen depth of field and avoid glare.\n• Dilator Pupillae: Radial sympathetic fibers dilating pupil to ~8mm in low lux to gather maximum photons.', {
      x: 8.7,
      y: 4.55,
      w: 3.6,
      h: 1.9,
      fontSize: 10.5,
      fontFace: 'Inter',
      color: COLORS.textMuted,
      lineSpacing: 18
    });

    addNavBar(s4, 4);
  }

  // ===========================================================================
  // SLIDE 05: THE EYE'S NATURAL LENS
  // ===========================================================================
  console.log('Building Slide 05: The Eye\'s Natural Lens...');
  {
    const s5 = pres.addSlide();
    s5.background = { color: COLORS.bg };
    s5.addNotes(SPEAKER_NOTES.slide5);

    addHeader(s5, 'OPTICAL FOCUSING // 05', 'FOCUSING THE WORLD', 'Helmholtz accommodation: Dynamic curvature alteration without axial translation.');

    // Accommodation Visual
    const imgPath = path.join(ASSETS_DIR, 'slide_05_accommodation.png');
    s5.addImage({ path: imgPath, x: 0.8, y: 1.7, w: 7.4, h: 5.0 });

    // Right Column: Scientific Accuracy Callout & Controls
    s5.addShape(pres.ShapeType.roundRect, {
      x: 8.5,
      y: 1.7,
      w: 4.0,
      h: 1.8,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cyan, width: 1.5 }
    });

    s5.addText('SCIENTIFIC PRECISION NOTE', {
      x: 8.7,
      y: 1.85,
      w: 3.6,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      charSpacing: 1.5
    });

    s5.addText('The crystalline lens changes its curvature dynamically—it does NOT translate forward and backward like a mechanical glass camera lens.\n\nAccommodation occurs purely through elastic capsular deformation driven by the ciliary muscle.', {
      x: 8.7,
      y: 2.15,
      w: 3.6,
      h: 1.2,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.textWhite,
      lineSpacing: 16
    });

    // Comparison Metrics Card
    s5.addShape(pres.ShapeType.roundRect, {
      x: 8.5,
      y: 3.65,
      w: 4.0,
      h: 3.05,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cardBorder, width: 1.5 }
    });

    s5.addText('HELMHOLTZ MECHANICS', {
      x: 8.7,
      y: 3.8,
      w: 3.6,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.blue,
      bold: true,
      charSpacing: 1.5
    });

    s5.addText('🏔️ DISTANT OBJECTS (&gt; 6 meters):\n• Ciliary Muscle: RELAXED (expands outward)\n• Zonular Fibers: TAUT / HIGH TENSION\n• Lens Shape: FLATTENED (~20 Diopters)\n\n📱 NEAR OBJECTS (&lt; 1 meter):\n• Ciliary Muscle: CONTRACTED (moves inward)\n• Zonular Fibers: SLACKENED / RELAXED\n• Lens Shape: ROUNDED / STEEP (~33 Diopters)\n• Accommodation Power: Up to +13 to +15 Diopters', {
      x: 8.7,
      y: 4.1,
      w: 3.6,
      h: 2.5,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.textMuted,
      lineSpacing: 16
    });

    addNavBar(s5, 5);
  }

  // ===========================================================================
  // SLIDE 06: THE MOMENT OF IMAGE FORMATION
  // ===========================================================================
  console.log('Building Slide 06: The Moment of Image Formation...');
  {
    const s6 = pres.addSlide();
    s6.background = { color: COLORS.bg };
    s6.addNotes(SPEAKER_NOTES.slide6);

    addHeader(s6, 'GEOMETRIC RAY OPTICS // 06', 'WHERE LIGHT BECOMES AN IMAGE', 'Refractive ray convergence: Forming a real, inverted, and reduced retinal image.');

    // Optical Ray Diagram Visual
    const imgPath = path.join(ASSETS_DIR, 'slide_06_ray_diagram.png');
    s6.addImage({ path: imgPath, x: 0.8, y: 1.7, w: 7.8, h: 5.0 });

    // Right Column: Optical Ray Laws & Properties
    s6.addShape(pres.ShapeType.roundRect, {
      x: 8.8,
      y: 1.7,
      w: 3.7,
      h: 2.3,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cyan, width: 1.5 }
    });

    s6.addText('IMAGE CHARACTERISTICS', {
      x: 9.0,
      y: 1.85,
      w: 3.3,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      charSpacing: 1.5
    });

    s6.addText('1. REAL IMAGE\nFormed by actual converging photon trajectories.\n\n2. INVERTED (UPSIDE DOWN)\nCrossing rays at the nodal point reverse top and bottom.\n\n3. REDUCED IN SCALE\nA towering landscape is minified to a ~5mm patch.', {
      x: 9.0,
      y: 2.15,
      w: 3.3,
      h: 1.7,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.textWhite,
      lineSpacing: 16
    });

    // Optical Formulas & Eye Power
    s6.addShape(pres.ShapeType.roundRect, {
      x: 8.8,
      y: 4.15,
      w: 3.7,
      h: 2.55,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cardBorder, width: 1.5 }
    });

    s6.addText('REFRACTIVE EQUATION', {
      x: 9.0,
      y: 4.3,
      w: 3.3,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.amberLight,
      bold: true,
      charSpacing: 1.5
    });

    s6.addText('• Total Diopters: P_total = P_cornea + P_lens\n  P_total ≈ 43 D + 17 D = 60 Diopters\n\n• Effective Focal Length: f ≈ 16.7 mm\n• Eye Axial Length: ~24.0 mm\n\n• Snell\'s Refraction Law: n₁ sin θ₁ = n₂ sin θ₂\n\nBecause the retina is spherical, image curvature is naturally accommodated with minimal distortion.', {
      x: 9.0,
      y: 4.6,
      w: 3.3,
      h: 2.0,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.textMuted,
      lineSpacing: 16
    });

    addNavBar(s6, 6);
  }

  // ===========================================================================
  // SLIDE 07: THE RETINA: WHERE LIGHT BECOMES SIGNALS
  // ===========================================================================
  console.log('Building Slide 07: The Retina...');
  {
    const s7 = pres.addSlide();
    s7.background = { color: COLORS.bg };
    s7.addNotes(SPEAKER_NOTES.slide7);

    addHeader(s7, 'NEUROSENSORY TRANSDUCTION // 07', 'THE EYE\'S BIOLOGICAL SENSOR', 'Photoreceptor specialization and the three-stage neural processing circuit.');

    // Retina Diagram Visual
    const imgPath = path.join(ASSETS_DIR, 'slide_07_retina.png');
    s7.addImage({ path: imgPath, x: 0.8, y: 1.7, w: 7.6, h: 5.0 });

    // Right Column: Rods vs Cones Summary & Synaptic Circuit
    s7.addShape(pres.ShapeType.roundRect, {
      x: 8.6,
      y: 1.7,
      w: 3.9,
      h: 2.3,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.amber, width: 1.5 }
    });

    s7.addText('RODS VS CONES', {
      x: 8.8,
      y: 1.85,
      w: 3.5,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.amberLight,
      bold: true,
      charSpacing: 1.5
    });

    s7.addText('RODS (~120 Million):\n• Scotopic (night) sensitivity (single photon!)\n• Rhodopsin photopigment; achromatic.\n\nCONES (~6 Million):\n• Photopic (daylight) acuity & high resolution.\n• Trichromatic: S (Blue), M (Green), L (Red).\n• Densely packed in the central fovea.', {
      x: 8.8,
      y: 2.15,
      w: 3.5,
      h: 1.7,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.textWhite,
      lineSpacing: 16
    });

    // 3-Stage Circuit Clarification
    s7.addShape(pres.ShapeType.roundRect, {
      x: 8.6,
      y: 4.15,
      w: 3.9,
      h: 2.55,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cardBorder, width: 1.5 }
    });

    s7.addText('NEURAL CASCADE CLARIFICATION', {
      x: 8.8,
      y: 4.3,
      w: 3.5,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      charSpacing: 1.5
    });

    s7.addText('Rods and cones DO NOT connect directly to the optic nerve.\n\nSignals pass through a 3-layer biological circuit:\n1. Photoreceptors (light hyperpolarizes)\n2. Bipolar & Horizontal Cells (graded signals)\n3. Retinal Ganglion Cells (fire Action Potentials)\n\nAxons converge to build the optic nerve bundle.', {
      x: 8.8,
      y: 4.6,
      w: 3.5,
      h: 2.0,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.textMuted,
      lineSpacing: 16
    });

    addNavBar(s7, 7);
  }

  // ===========================================================================
  // SLIDE 08: FROM EYE TO BRAIN
  // ===========================================================================
  console.log('Building Slide 08: From Eye to Brain...');
  {
    const s8 = pres.addSlide();
    s8.background = { color: COLORS.bg };
    s8.addNotes(SPEAKER_NOTES.slide8);

    addHeader(s8, 'CORTICAL VISUAL PATHWAY // 08', 'THE BRAIN MAKES SENSE OF LIGHT', 'Retinogeniculo-striate transmission: Constructing conscious visual perception.');

    // Brain Pathway Visual
    const imgPath = path.join(ASSETS_DIR, 'slide_08_brain.png');
    s8.addImage({ path: imgPath, x: 0.8, y: 1.7, w: 7.6, h: 5.0 });

    // Right Column: Pathway Stations & Mythbuster
    s8.addShape(pres.ShapeType.roundRect, {
      x: 8.6,
      y: 1.7,
      w: 3.9,
      h: 2.4,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.purple, width: 1.5 }
    });

    s8.addText('THE OPTIC PATHWAY STATIONS', {
      x: 8.8,
      y: 1.85,
      w: 3.5,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.purple,
      bold: true,
      charSpacing: 1.5
    });

    s8.addText('1. OPTIC CHIASM: Partial decussation. Nasal hemiretinal fibers cross so left visual field routes to the right hemisphere.\n\n2. THALAMIC LGN: 6-layered relay nucleus sorting motion, color, and depth streams.\n\n3. VISUAL CORTEX (V1): Brodmann Area 17 in the occipital pole maps visual space.', {
      x: 8.8,
      y: 2.15,
      w: 3.5,
      h: 1.8,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.textWhite,
      lineSpacing: 16
    });

    // Scientific Mythbuster Card
    s8.addShape(pres.ShapeType.roundRect, {
      x: 8.6,
      y: 4.25,
      w: 3.9,
      h: 2.45,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cardBorder, width: 1.5 }
    });

    s8.addText('SCIENTIFIC DISTINCTION', {
      x: 8.8,
      y: 4.4,
      w: 3.5,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      charSpacing: 1.5
    });

    s8.addText('The brain does NOT simply "mechanically flip" the upside-down retinal image like a mirror.\n\nInstead, cortical circuits decompose signals into orientation, spatial frequency, binocular disparity, and motion vectors—actively synthesizing reality in real time.', {
      x: 8.8,
      y: 4.7,
      w: 3.5,
      h: 1.8,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.textMuted,
      lineSpacing: 16
    });

    addNavBar(s8, 8);
  }

  // ===========================================================================
  // SLIDE 09: WHEN VISION DOESN'T WORK PERFECTLY
  // ===========================================================================
  console.log('Building Slide 09: Vision Conditions...');
  {
    const s9 = pres.addSlide();
    s9.background = { color: COLORS.bg };
    s9.addNotes(SPEAKER_NOTES.slide9);

    addHeader(s9, 'CLINICAL REFRACTIVE OPTICS // 09', 'UNDERSTANDING COMMON VISION CONDITIONS', 'Axial length anomalies, refractive mismatches, and corrective ophthalmic lenses.');

    // Conditions Visual (3 Panels)
    const imgPath = path.join(ASSETS_DIR, 'slide_09_conditions.png');
    s9.addImage({ path: imgPath, x: 0.8, y: 1.7, w: 7.8, h: 5.0 });

    // Right Column: Summary Profiles
    const conds = [
      {
        title: 'MYOPIA (NEARSIGHTED)',
        desc: 'Eyeball is too long or cornea too curved. Light focuses in front of retina.\nCorrection: Concave (minus/diverging) lens pushes focus back.',
        color: COLORS.blue
      },
      {
        title: 'HYPEROPIA (FARSIGHTED)',
        desc: 'Eyeball is too short or refractive power weak. Unaccommodated rays focus behind retina.\nCorrection: Convex (plus/converging) lens pulls focus forward.',
        color: COLORS.cyan
      },
      {
        title: 'COLOUR DEFICIENCY',
        desc: 'Genetic alteration in cone photopigment genes (e.g. Deuteranopia / Protanopia).\nOverlapping absorption curves impede hue discrimination.',
        color: COLORS.amberLight
      }
    ];

    conds.forEach((c, idx) => {
      const yPos = 1.7 + idx * 1.65;
      s9.addShape(pres.ShapeType.roundRect, {
        x: 8.8,
        y: yPos,
        w: 3.7,
        h: 1.5,
        rectRadius: 0.08,
        fill: { color: COLORS.cardBg },
        line: { color: COLORS.cardBorder, width: 1.5 }
      });

      s9.addText(c.title, {
        x: 9.0,
        y: yPos + 0.12,
        w: 3.3,
        h: 0.25,
        fontSize: 10.5,
        fontFace: 'Inter',
        color: c.color,
        bold: true
      });

      s9.addText(c.desc, {
        x: 9.0,
        y: yPos + 0.38,
        w: 3.3,
        h: 1.0,
        fontSize: 9.5,
        fontFace: 'Inter',
        color: COLORS.textMuted,
        lineSpacing: 15
      });
    });

    addNavBar(s9, 9);
  }

  // ===========================================================================
  // SLIDE 10: THE FINAL CONNECTION
  // ===========================================================================
  console.log('Building Slide 10: The Final Connection...');
  {
    const s10 = pres.addSlide();
    s10.background = { color: COLORS.bg };
    s10.addNotes(SPEAKER_NOTES.slide10);

    addHeader(s10, 'GRAND SYNTHESIS // 10', 'THE FINAL CONNECTION', 'From raw photon wave to conscious reality: The ultimate multidisciplinary collaboration.');

    // Synthesis Visual
    const imgPath = path.join(ASSETS_DIR, 'slide_10_synthesis.png');
    s10.addImage({ path: imgPath, x: 0.8, y: 1.7, w: 7.4, h: 5.0 });

    // Right Column: The Core Philosophy & Conclusion Card
    s10.addShape(pres.ShapeType.roundRect, {
      x: 8.5,
      y: 1.7,
      w: 4.0,
      h: 2.3,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.cyan, width: 1.8 }
    });

    s10.addText('CORE PRINCIPLE', {
      x: 8.7,
      y: 1.85,
      w: 3.6,
      h: 0.25,
      fontSize: 10,
      fontFace: 'Inter',
      color: COLORS.cyan,
      bold: true,
      charSpacing: 2
    });

    s10.addText('LIGHT ENTERS.\nTHE EYE TRANSLATES.\nTHE BRAIN PERCEIVES.', {
      x: 8.7,
      y: 2.15,
      w: 3.6,
      h: 1.1,
      fontSize: 16,
      fontFace: 'Inter',
      color: COLORS.textWhite,
      bold: true,
      lineSpacing: 22
    });

    s10.addText('Vision is not simply seeing light. It is an extraordinary collaboration between optics, biology and neuroscience.', {
      x: 8.7,
      y: 3.3,
      w: 3.6,
      h: 0.6,
      fontSize: 10.5,
      fontFace: 'Inter',
      color: COLORS.blue
    });

    // Thank You / Discussion Card
    s10.addShape(pres.ShapeType.roundRect, {
      x: 8.5,
      y: 4.15,
      w: 4.0,
      h: 2.55,
      rectRadius: 0.1,
      fill: { color: COLORS.cardBg },
      line: { color: COLORS.purple, width: 1.5 }
    });

    s10.addText('THANK YOU', {
      x: 8.7,
      y: 4.4,
      w: 3.6,
      h: 0.45,
      fontSize: 22,
      fontFace: 'Inter',
      color: COLORS.textWhite,
      bold: true
    });

    s10.addText('Questions & Discussion Welcome\n\nSpeaker: College Student Presenter\nAudience: College Faculty & Peers\nSubject: Biological Mechanics of Vision', {
      x: 8.7,
      y: 4.95,
      w: 3.6,
      h: 1.0,
      fontSize: 10.5,
      fontFace: 'Inter',
      color: COLORS.textMuted,
      lineSpacing: 17
    });

    // Return to Start Button
    s10.addShape(pres.ShapeType.roundRect, {
      x: 8.7,
      y: 6.1,
      w: 3.6,
      h: 0.42,
      rectRadius: 0.08,
      fill: { color: COLORS.cyan },
      hyperlink: { slide: '1' }
    });
    s10.addText('↺  RESTART PRESENTATION (SLIDE 1)', {
      x: 8.7,
      y: 6.18,
      w: 3.6,
      h: 0.28,
      fontSize: 10.5,
      fontFace: 'Inter',
      color: '000000',
      bold: true,
      align: 'center',
      hyperlink: { slide: '1' }
    });

    addNavBar(s10, 10);
  }

  // Save the PPTX file
  console.log(`Writing master presentation to ${OUTPUT_PPTX}...`);
  await pres.writeFile({ fileName: OUTPUT_PPTX });
  console.log('PPTX file generated by PptxGenJS.');

  // Post-process with JSZip to inject native slide transitions into OpenXML
  console.log('Injecting native OpenXML slide transitions (Smooth Fade)...');
  const pptxData = fs.readFileSync(OUTPUT_PPTX);
  const zip = await jszip.loadAsync(pptxData);

  for (let i = 1; i <= 10; i++) {
    const slideXmlPath = `ppt/slides/slide${i}.xml`;
    if (zip.file(slideXmlPath)) {
      let xml = await zip.file(slideXmlPath).async('text');
      const transXml = '<p:transition spd="med" advClick="1"><p:fade/></p:transition>';
      if (!xml.includes('<p:transition')) {
        if (xml.includes('</p:clrMapOvr>')) {
          xml = xml.replace('</p:clrMapOvr>', '</p:clrMapOvr>' + transXml);
        } else {
          xml = xml.replace('</p:sld>', transXml + '</p:sld>');
        }
        zip.file(slideXmlPath, xml);
      }
    }
  }

  const updatedBuf = await zip.generateAsync({ type: 'nodebuffer' });
  fs.writeFileSync(OUTPUT_PPTX, updatedBuf);
  console.log('Successfully injected native transitions into all 10 slides!');
  console.log('Master presentation is ready at: ' + OUTPUT_PPTX);
}

buildPresentation().catch(err => {
  console.error('Error generating presentation:', err);
  process.exit(1);
});

