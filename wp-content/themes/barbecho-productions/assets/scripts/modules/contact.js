import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const initContact = () => {
  const stage = document.querySelector('.js-contact-stage');
  const clapper = document.querySelector('.js-clapper');
  const stick = document.querySelector('.js-clapper-stick');

  if (!stage || !clapper || !stick || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const styles = window.getComputedStyle(stage);
  const tiltAngle = parseFloat(styles.getPropertyValue('--clapper-tilt')) || -10;
  const openAngle = parseFloat(styles.getPropertyValue('--clapper-open')) || -14;

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: 'top 55%',
      end: 'top 20%',
      scrub: 0.2,
    },
  });

  timeline.fromTo(clapper, { rotation: 0 }, { rotation: tiltAngle, ease: 'power2.out' }, 0);
  timeline.fromTo(stick, { rotation: 0 }, { rotation: openAngle, ease: 'power4.out' }, 0);
}
