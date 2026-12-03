import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText)

const animateHero = (hero) => {
  const title = hero.querySelector('.js-hero-title');
  const lineVertical = hero.querySelector('.js-hero-line-vertical');
  const lineHorizontal = hero.querySelector('.js-hero-line-horizontal');
  const topRight = hero.querySelector('.js-hero-top-right');
  const bottomLeft = hero.querySelector('.js-hero-bottom-left');
  const bottomRight = hero.querySelector('.js-hero-bottom-right');
  const media = bottomLeft.querySelector('.js-hero-thumbnail');

  if (!title) {
    return
  }

  const split = SplitText.create(title, { type: 'chars' });

  gsap.from(split.chars, {
    y: 200,
    duration: 0.8,
    ease: 'power2.out',
    stagger: 0.05,
  });

  const mainElement = document.querySelector('main');
  const headerOffset = parseFloat(window.getComputedStyle(mainElement).marginTop);
  const headerLogoWidth = window.getComputedStyle(document.querySelector('.header'))
    .getPropertyValue('--header-logo-width')
    .trim();

  const intro = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: `top ${headerOffset}px`,
      end: '+=100%',
      pin:  media ? true : false,
      scrub: true,
    }
  });

  // VERSION 1
//   if (lineHorizontal) {
//     intro.to(lineHorizontal, { scaleX: 0, ease: 'power2.inOut' }, 0);
//     intro.to(lineHorizontal, { y: -100, ease: 'power2.inOut' }, 0);
//   }
//
//   if (lineVertical) {
//     intro.to(lineVertical, { scaleY: 0, ease: 'power2.inOut' }, 0);
//     intro.to(lineVertical, { x: 100, ease: 'power2.inOut' }, 0);
//   }

// VERSION CON IMG
if (lineHorizontal) {
  if (media) {
    intro.to(lineHorizontal, {
      top: '-0.3%',
      ease: 'power2.inOut'
    }, 0.05);
  } else {
    intro.to(lineHorizontal, { scaleX: 0, ease: 'power2.inOut' }, 0);
  }
}

  if (lineVertical) {
    if (media) {
      intro.to(lineVertical, {
        left: `calc(100% - ${headerLogoWidth})`,
        ease: 'power2.inOut'
      }, 0.05);
    } else {
      intro.to(lineVertical, { y: 500, ease: 'power2.inOut' }, 0);
      intro.to(lineVertical, { scaleY: 1.25, ease: 'power2.inOut' }, 0);
    }
  }

  // if (split.chars) {
  //   intro.to(split.chars, {
  //     fontSize: '900px',
  //     ease: 'power2.out',
  //   }, 0);
  // }

  if (split.chars) {
    intro.to(split.chars, {
      fontSize: '2000px',
      //y: 500,
      ease: 'none',
      stagger: { each: 0.01, from: 'start' },
    }, 0)
  }

  if (title) {
    intro.to(title, {
      y: 650,
      // x: -1000,
      ease: 'none',
    }, 0)
  }

  // if (thumbnail) {
  //   intro.to(thumbnail, {
  //     height: '100%',
  //     width: '100%',
  //     ease: 'power2.out',
  //   }, 0.1)
  // }

  intro.to(topRight, {
    y: '-100%',
    x: '100%',
    ease: 'power2.out'
  }, 0.1);

  intro.to(bottomRight, {
    x: '100%',
    ease: 'power2.out'
  }, 0.1);

  intro.to(bottomLeft, {
    left: 0,
    width: `calc(100% - ${headerLogoWidth})`,
    height: '100%',
    ease: 'power2.inOut'
  }, 0.05);
}

const animateClaimSection = () => {
  const section = document.querySelector('.claim-section');

  if (!section) {
    return;
  }

  const pinTarget = section.querySelector('.js-claim-pin');
  const images = Array.from(section.querySelectorAll('.claim-section__image'));

  if (!pinTarget || !images.length) {
    return;
  }

  const lastIndex = images.length - 1;
  const firstFillIndex = Math.max(0, images.findIndex((image) => image.dataset.stage === 'fill'));
  const finalIndex = images.findIndex((image) => image.dataset.stage === 'final');
  const sketchFadeSteps = 4;
  const clamp = (value) => Math.min(1, Math.max(0, value));

  images.forEach((image, index) => {
    image.style.zIndex = index + 1;
  });

  const render = (position) => {
    const finalProgress = finalIndex === -1 ? 0 : clamp(position - (finalIndex - 1));

    images.forEach((image, index) => {
      const appear = clamp(position - (index - 1));
      let opacity = appear;

      if (image.dataset.stage === 'sketch') {
        opacity = appear * (1 - clamp((position - firstFillIndex) / sketchFadeSteps));
      } else if (image.dataset.stage === 'fill' && finalProgress >= 1) {
        opacity = 0;
      }

      if (image.dataset.opacity === String(opacity)) {
        return;
      }

      image.dataset.opacity = opacity;
      image.style.opacity = opacity;
    });
  };

  const state = { position: 0 };

  const texts = Array.from(section.querySelectorAll('.js-claim-text'));
  const textPoints = [0.2, 0.55];

  gsap.set(texts, { autoAlpha: 0, y: 30 });

  const toggleTexts = (progress) => {
    texts.forEach((text, index) => {
      const visible = progress >= (textPoints[index] ?? 1);

      if (text.dataset.visible === String(visible)) {
        return;
      }

      text.dataset.visible = visible;
      gsap.to(text, {
        autoAlpha: visible ? 1 : 0,
        y: visible ? 0 : 30,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: true,
      });
    });
  };

  render(0);

  const headerOffset = parseFloat(window.getComputedStyle(document.querySelector('main')).marginTop) || 0;

  ScrollTrigger.create({
    trigger: pinTarget,
    start: `top ${headerOffset}px`,
    end: '+=300%',
    pin: true,
    onUpdate: (trigger) => {
      toggleTexts(trigger.progress);
      gsap.to(state, {
        position: trigger.progress * lastIndex,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: true,
        onUpdate: () => render(state.position),
      });
    },
  });
}

export const initHero = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  gsap.utils.toArray('.js-hero').forEach(animateHero)
  animateClaimSection();
}
