/**
 * presenter.js
 * Presenter Mode Engine, 5-Minute Speech Clock, and Spoken Script Store.
 * Natural, conversational spoken notes (~500 words total) for a 5-minute college presentation.
 */

const PRESENTATION_DATA = [
  {
    num: 1,
    tag: "INTRODUCTION // 01",
    title: "THE SCIENCE OF SIGHT",
    targetSec: 25,
    script: `Hello everyone. Take a quick look around the room. Seeing feels completely effortless, like opening a window. But how do we actually see the world around us? Vision begins with light, and it depends on a close partnership between our eyes and our brain.`,
    transition: "To understand how this works, let's start with light itself."
  },
  {
    num: 2,
    tag: "LIGHT & VISION // 02",
    title: "HOW VISION BEGINS",
    targetSec: 25,
    script: `Most objects around us do not make their own light. Instead, light travels from a source—like the sun or a lamp—and bounces off objects in all directions. We only see an object when some of that reflected light enters our eyes.`,
    transition: "So once light reaches our eyes, what happens inside? Let's take a look."
  },
  {
    num: 3,
    tag: "EYE ANATOMY // 03",
    title: "MEET THE HUMAN EYE",
    targetSec: 40,
    script: `Here is a side view of the human eye. Light first passes through the cornea, the clear curved front surface that bends light inward. Next, it travels through the pupil—the opening controlled by the coloured iris. Behind the pupil sits the lens, which adjusts to focus the light onto the retina at the back. Finally, the optic nerve carries those signals toward the brain.`,
    transition: "Let's look closer at how the eye controls how much light gets in."
  },
  {
    num: 4,
    tag: "LIGHT CONTROL // 04",
    title: "CONTROLLING THE LIGHT",
    targetSec: 30,
    script: `Notice what happens when you walk from a dark room into bright sunlight. Your iris automatically changes the size of your pupil. In bright light, the pupil shrinks to keep out excess glare. In dim light, the pupil opens wider to let in as much light as possible.`,
    transition: "Once the right amount of light enters, the eye needs to focus it clearly."
  },
  {
    num: 5,
    tag: "FOCUSING // 05",
    title: "FOCUSING THE WORLD",
    targetSec: 30,
    script: `Think about looking up at something far away, then looking down at your phone. Your eye adjusts automatically by changing the shape of its lens. For distant objects, the lens flattens out. For nearby objects, the lens becomes rounder so close-up details stay sharp.`,
    transition: "Now, what kind of image does this focusing system create inside the eye?"
  },
  {
    num: 6,
    tag: "IMAGE FORMATION // 06",
    title: "HOW AN IMAGE IS FORMED",
    targetSec: 30,
    script: `As light rays pass through the cornea and lens, they bend and cross paths before meeting on the retina. Because the rays cross, the image formed on the back of your eye is smaller and upside down. Your brain then processes these signals to help you understand the world right-side up.`,
    transition: "To turn this focused light into signals, the retina relies on two types of sensors."
  },
  {
    num: 7,
    tag: "RETINA SENSORS // 07",
    title: "RODS VS. CONES",
    targetSec: 35,
    script: `The retina contains two main types of light-sensitive cells: rods and cones. Rods work best in dim light, helping us notice shapes and movement without colour. Cones need brighter light and allow us to see rich colours and fine details. That is why colours fade in a dark room.`,
    transition: "Once the retina detects light, how does that message reach the brain?"
  },
  {
    num: 8,
    tag: "EYE TO BRAIN // 08",
    title: "FROM EYE TO BRAIN",
    targetSec: 35,
    script: `Vision happens in three clear steps. First, cells in the retina convert light into electrical signals. Second, those signals travel along the optic nerve and visual pathway deep into the brain. Third, the visual cortex at the back of the brain processes the signals so we recognise what we see.`,
    transition: "Because focusing light requires such precision, small differences in eye shape can affect how clearly we see."
  },
  {
    num: 9,
    tag: "VISION CONDITIONS // 09",
    title: "COMMON VISION PROBLEMS",
    targetSec: 35,
    script: `Here are three common vision differences. In nearsightedness, light focuses in front of the retina, making distant objects blurry. In farsightedness, light focuses behind the retina, making nearby objects harder to focus on. Corrective lenses redirect that light back onto the retina. In colour vision deficiency, certain colours can be harder to tell apart.`,
    transition: "Let's bring the entire journey together."
  },
  {
    num: 10,
    tag: "CONCLUSION // 10",
    title: "THE FINAL CONNECTION",
    targetSec: 25,
    script: `Every time you look at something, light reflects off the object, enters your eye, reaches your retina, and travels along the visual pathway to your brain. We don't just see with our eyes—we see with our brain. Thank you.`,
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
      elTransition.innerHTML = `<strong>Next:</strong> "${data.transition}"`;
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
