import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText)

const initClaimSectionEnd = () => {
  gsap.to(".claim-section-end", {
    clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    scrollTrigger: {
      trigger: ".claim-section-end",
      start: "top 50%",
      end: "top -30%",
      scrub: true
    }
  });
}

const animateProjectShowcase = (project) => {
  const title = project.querySelector('.project-showcase__title');
  const thumbnail = project.querySelector('.project-showcase__thumbnail__wrapper');
  const more = project.querySelector('.project-showcase__more');

  if (!title || !thumbnail) {
    return;
  }

  const reducedScale = 0.9;

  gsap.set(thumbnail, { scale: reducedScale, transformOrigin: "center center" });
  gsap.set(title, { xPercent: -105 });
  if (more) gsap.set(more, { xPercent: 105 });

  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: project,
      start: 'center center',
      end: '+=100%',
      pin: true,
      scrub: 1,
    },
  });

  timeline.to(thumbnail, { scale: 1, duration: 0.3, ease: 'power2.out' }, 0);
  timeline.to(title, { xPercent: 0, duration: 0.4, ease: 'power2.out' }, 0);
  if (more) timeline.to(more, { xPercent: 0, duration: 0.4, ease: 'power2.out' }, 0);

  timeline.to(title, { xPercent: -105, duration: 0.2, ease: 'power2.in' }, 0.8);
  if (more) timeline.to(more, { xPercent: 105, duration: 0.2, ease: 'power2.in' }, 0.8);
  timeline.to(thumbnail, { scale: reducedScale, duration: 0.3, ease: 'power2.in' }, 0.7);
}

export const initHome = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  initClaimSectionEnd()
  gsap.utils.toArray('.project-showcase').forEach(animateProjectShowcase);
}
