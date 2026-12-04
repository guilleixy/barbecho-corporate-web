import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText)

const initFadeUp = () => {
  gsap.utils.toArray('.js-split-up').forEach((element) => {
    let split = SplitText.create(element, {type: "chars"});

    gsap.from(split.chars, {
      // autoAlpha: 0,
      y: 200,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.05,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
      }
    })
  })
}

const STOP_MOTION_FRAMES = [
  { rotation: [-10, -4], scale: [0.62, 0.78] },
  { rotation: [4, 10], scale: [0.8, 0.92] },
  { rotation: 0, scale: 1 },
];
const STOP_MOTION_FRAME_TIME = [0.18, 0.28];
const STOP_MOTION_CHAR_DELAY = 0.08;

const pick = (value) => (Array.isArray(value) ? gsap.utils.random(value[0], value[1]) : value);

const initStopMotion = () => {
  gsap.utils.toArray('.js-stop-motion').forEach((element) => {
    const split = SplitText.create(element, { type: 'chars' });
    const speed = parseFloat(element.dataset.stopMotionSpeed) || 1;

    gsap.set(split.chars, { display: 'inline-block', autoAlpha: 0 });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        once: true,
      },
    });

    split.chars.forEach((char, index) => {
      let time = (index * STOP_MOTION_CHAR_DELAY) / speed;

      STOP_MOTION_FRAMES.forEach((frame) => {
        timeline.set(
          char,
          { rotation: pick(frame.rotation), scale: pick(frame.scale), autoAlpha: 1 },
          time
        );
        time += pick(STOP_MOTION_FRAME_TIME) / speed;
      });
    });
  });
}

export const initAnimations = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  initFadeUp()
  initStopMotion()
}
