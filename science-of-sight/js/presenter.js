/**
 * presenter.js
 * Presenter Mode Engine, 5-Minute Speech Clock, and Spoken Script Store.
 * Written for natural introductory college-level presentation delivery (~120 wpm).
 */

const PRESENTATION_DATA = [
  {
    num: 1,
    tag: "THE SCIENCE OF SIGHT // 01",
    title: "THE SCIENCE OF SIGHT",
    targetSec: 30,
    script: `Hello everyone. Right now, as you look at this screen, trillions of light particles called photons are bouncing off surfaces, entering your eyes, and being turned into the vivid images you see.<br><br>We usually take seeing for granted. It feels instant and effortless. But behind that effortless view is one of nature's greatest biological marvels: a precision optical system working in perfect harmony with your brain.<br><br>Today, we're going to explore the journey of sight: how the human eye captures light and transforms it into the visual world.`,
    transition: "To understand how this happens, let's start at the very beginning—with light itself."
  },
  {
    num: 2,
    tag: "LIGHT & VISION // 02",
    title: "HOW VISION BEGINS",
    targetSec: 30,
    script: `Everything begins with light. Most objects in this room don't produce light on their own—they reflect it.<br><br>When light leaves a source like the sun or an overhead lamp, it travels across space and bounces off objects in every direction. Our eyes capture a tiny fraction of that reflected light.<br><br>The eye gathers these scattered rays, focuses them cleanly, and converts them into electrical signals that travel straight to the brain.`,
    transition: "So what kind of optical instrument does our body use to catch and focus this light? Let's look inside the eye."
  },
  {
    num: 3,
    tag: "OCULAR ANATOMY // 03",
    title: "MEET THE HUMAN EYE",
    targetSec: 35,
    script: `Here is a cross-section of the human eye. It works remarkably like a miniature, living camera.<br><br>Light first enters through the <strong>cornea</strong>, the clear outer dome that provides most of the eye's focusing power.<br><br>Next, it passes through the <strong>pupil</strong>, the dark opening in the center of the coloured <strong>iris</strong>.<br><br>Directly behind the pupil sits the flexible crystalline <strong>lens</strong>, which fine-tunes the focus.<br><br>The light then travels across the eye to strike the <strong>retina</strong>, a delicate sensory screen that sends over a million signals along the <strong>optic nerve</strong> to the brain.`,
    transition: "Let's zoom into the front of the eye to see how it automatically controls how much light gets in."
  },
  {
    num: 4,
    tag: "APERTURE CONTROL // 04",
    title: "CONTROLLING THE LIGHT",
    targetSec: 30,
    script: `The iris acts as the eye's automatic light regulator.<br><br>When you step outside on a sunny afternoon, tiny muscles in the iris contract, shrinking the pupil down to about two millimeters. This protects our sensitive light detectors and sharpens our view.<br><br>In a dark room or at night, the iris pulls outward, widening the pupil up to eight millimeters so it can gather every available photon.<br><br>This reflex happens automatically in fractions of a second, without you ever having to think about it.`,
    transition: "Once the right amount of light enters, the eye has to focus it. Here's how our natural lens pulls that off."
  },
  {
    num: 5,
    tag: "ACCOMMODATION // 05",
    title: "FOCUSING THE WORLD",
    targetSec: 35,
    script: `Think about a camera lens: when you zoom or focus, the glass physically moves forward and backward. But inside the human eye, there's no room for parts to slide around.<br><br>Instead, nature came up with a brilliant solution called <strong>accommodation</strong>: the lens changes its actual shape.<br><br>When you look at distant mountains, the surrounding ciliary muscle relaxes, pulling the lens flat for distance vision.<br><br>When you glance down at your phone, that muscle contracts, allowing the elastic lens to thicken into a rounder shape that brings nearby text into razor-sharp focus.`,
    transition: "Now that we know how light is focused, what kind of image does the eye actually form?"
  },
  {
    num: 6,
    tag: "IMAGE FORMATION // 06",
    title: "HOW AN IMAGE IS FORMED",
    targetSec: 35,
    script: `Here is one of the most surprising facts about human vision: the image formed on the back of your eye is completely upside down.<br><br>Because the cornea and lens bend light rays inward, rays coming from the top of an object cross paths with rays from the bottom.<br><br>By the time they hit the retina, they project a real, inverted, miniature image. Right now, an upside-down version of me is cast on the back of your eyes.<br><br>So why doesn't the world look upside down? Because your brain takes that sensory data and seamlessly constructs an upright picture.`,
    transition: "To capture that upside-down image, the back of the eye relies on millions of microscopic sensors."
  },
  {
    num: 7,
    tag: "LIGHT SENSORS // 07",
    title: "RODS VS. CONES — NIGHT & COLOR VISION",
    targetSec: 35,
    script: `Have you ever noticed that when you turn off the lights at night, everything in your bedroom looks completely black and white? That's not your imagination—it's how the human eye is designed.<br><br>The back of your eye has two completely different teams of light sensors: <strong>Rods</strong> and <strong>Cones</strong>.<br><br>Over one hundred and twenty million <strong>Rods</strong> act like built-in night vision goggles. They can detect a single photon of light, but they are completely colorblind.<br><br>Meanwhile, six million <strong>Cones</strong> act like your eye's 4K color camera. Clustered in the center of your eye, they give you sharp detail and vivid color in daylight.<br><br>When the lights go down, your cones go to sleep—and your colorblind rods take over.`,
    transition: "Once these sensors absorb light, how does that information travel to the brain? Let's trace the signal pathway."
  },
  {
    num: 8,
    tag: "VISUAL PATHWAY // 08",
    title: "FROM EYE TO BRAIN",
    targetSec: 35,
    script: `Seeing isn't finished at the eye—in many ways, that's just where it begins.<br><br>First, the retina converts incoming light into electrical pulses.<br><br>Second, the <strong>optic nerve</strong> acts like a high-speed data cable, transmitting over one million electrical signals every second.<br><br>Third, those signals arrive at the <strong>visual cortex</strong> at the very back of your brain. The brain breaks the signal down into color, movement, and shape, and instantly reassembles them into what you perceive as conscious sight.`,
    transition: "Because this system is so precise, even minor variations in eye shape can affect our vision."
  },
  {
    num: 9,
    tag: "REFRACTIVE OPTICS // 09",
    title: "COMMON VISION PROBLEMS",
    targetSec: 35,
    script: `When the eye's shape doesn't match its focusing power perfectly, we experience common vision conditions.<br><br>In <strong>nearsightedness (myopia)</strong>, the eyeball is slightly too long, so light focuses just short of the retina. A concave lens spreads the light rays outward, moving the focus back onto the retina.<br><br>In <strong>farsightedness (hyperopia)</strong>, light focuses behind the retina, which is fixed with a convex lens.<br><br>And in color deficiency, variations in cone pigments shift how we distinguish certain hues. In all these cases, understanding the physics of light allows us to restore clear vision.`,
    transition: "To wrap up our presentation, let's bring the entire story together."
  },
  {
    num: 10,
    tag: "GRAND SYNTHESIS // 10",
    title: "THE FINAL CONNECTION",
    targetSec: 30,
    script: `<strong>Light enters. The eye translates. The brain perceives.</strong><br><br>Vision isn't just about taking pictures like a camera. It is an extraordinary, continuous collaboration between the physics of optics, biological sensors, and brain computing power.<br><br>In less than a tenth of a second, an invisible stream of photons becomes the rich, colourful world you see all around you.<br><br>Thank you very much, and I would love to answer any questions!`,
    transition: "Presentation complete."
  }
];

class PresenterManager {
  constructor() {
    this.isOpen = false;
    this.isCinemaMode = false;
    this.startTime = null;
    this.timerInterval = null;
    this.elapsedSeconds = 0;
  }

  init() {
    this.bindEvents();
    this.updateSceneNotes(1);
    this.startTimer();
  }

  bindEvents() {
    const btnPresenter = document.getElementById('btn-toggle-presenter');
    if (btnPresenter) {
      btnPresenter.addEventListener('click', (e) => {
        e.stopPropagation();
        this.togglePresenterDrawer();
      });
    }

    const btnCinema = document.getElementById('btn-toggle-cinema');
    if (btnCinema) {
      btnCinema.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleCinemaMode();
      });
    }
  }

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.startTime = Date.now();
    this.timerInterval = setInterval(() => {
      this.elapsedSeconds = Math.floor((Date.now() - this.startTime) / 1000);
      this.renderTimer();
    }, 1000);
  }

  renderTimer() {
    const el = document.getElementById('presenter-timer');
    if (!el) return;
    const mins = Math.floor(this.elapsedSeconds / 60);
    const secs = this.elapsedSeconds % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    el.textContent = `${formatted} / 05:00`;

    if (this.elapsedSeconds > 300) {
      el.style.color = '#E07A5F';
    } else {
      el.style.color = '#5685AC';
    }
  }

  updateSceneNotes(sceneIndex) {
    const data = PRESENTATION_DATA[sceneIndex - 1];
    if (!data) return;

    const elBadge = document.getElementById('presenter-scene-badge');
    const elTitle = document.getElementById('presenter-scene-title');
    const elBody = document.getElementById('presenter-script-body');
    const elTransition = document.getElementById('presenter-transition-note');

    if (elBadge) elBadge.textContent = data.tag;
    if (elTitle) elTitle.textContent = data.title;
    if (elBody) elBody.innerHTML = data.script;
    if (elTransition) {
      elTransition.innerHTML = `<strong>Spoken Transition:</strong> "${data.transition}"`;
    }
  }

  togglePresenterDrawer() {
    const drawer = document.getElementById('presenter-drawer');
    const btn = document.getElementById('btn-toggle-presenter');
    if (!drawer) return;

    this.isOpen = !this.isOpen;
    drawer.classList.toggle('open', this.isOpen);
    if (btn) btn.classList.toggle('active', this.isOpen);
    if (window.soundEngine) window.soundEngine.playClick();
  }

  toggleCinemaMode() {
    const hud = document.getElementById('presentation-hud');
    const dock = document.getElementById('bottom-dock');
    const btn = document.getElementById('btn-toggle-cinema');

    this.isCinemaMode = !this.isCinemaMode;

    if (hud) hud.style.display = this.isCinemaMode ? 'none' : 'flex';
    if (dock) dock.style.display = this.isCinemaMode ? 'none' : 'flex';
    if (btn) btn.classList.toggle('active', this.isCinemaMode);

    if (window.soundEngine) window.soundEngine.playClick();
  }
}

window.presenterManager = new PresenterManager();
