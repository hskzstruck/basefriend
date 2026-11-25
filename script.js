gsap.registerPlugin(ScrollTrigger);

const header = document.querySelector('.site-header');
const stage = document.querySelector('.hero-stage');
const hero = document.querySelector('.hero');
const video = document.querySelector('.hero__video');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroRatio = 1836 / 874;
let heroScrollTrigger;
const videoPlayhead = { time: 0 };
const easeVideoTo = gsap.quickTo(videoPlayhead, 'time', {
  duration: 0.25,
  ease: 'power1.out',
  onUpdate() {
    if (video.readyState >= 1) video.currentTime = videoPlayhead.time;
  },
});

function syncVideo(progress, immediate = false) {
  if (video.readyState < 1 || !Number.isFinite(video.duration) || video.duration <= 0) return;
  const time = Math.min(video.duration - 0.001, video.duration * progress);
  if (immediate) {
    videoPlayhead.time = time;
    video.currentTime = time;
  } else {
    easeVideoTo(time);
  }
}

video.addEventListener('loadedmetadata', () => {
  video.pause();
  syncVideo(heroScrollTrigger?.progress ?? 0, true);
});

function heroSizes() {
  const finalWidth = Math.min(stage.clientWidth, stage.clientHeight * heroRatio);
  const finalHeight = finalWidth / heroRatio;
  const initialWidth = Math.min(1040, finalWidth, stage.clientHeight * (1040 / 533));
  const finalRadius = window.innerWidth <= 800 ? 48 : 100;
  return {
    initialWidth,
    initialHeight: initialWidth * 533 / 1040,
    initialRadius: finalRadius * initialWidth / finalWidth,
    finalWidth,
    finalHeight,
    finalRadius,
  };
}

function showHeader() {
  gsap.to(header, { yPercent: 0, duration: 0.35, ease: 'power2.out', overwrite: true });
}

function hideHeader() {
  gsap.to(header, { yPercent: -100, duration: 0.35, ease: 'power2.in', overwrite: true });
}

let headerHidden = false;
ScrollTrigger.create({
  start: 0,
  end: 'max',
  onUpdate(self) {
    const shouldHide = self.direction === 1 && self.scroll() > 8;
    if (shouldHide === headerHidden) return;
    headerHidden = shouldHide;
    if (shouldHide) hideHeader();
    else showHeader();
  },
});

const sizes = heroSizes();
gsap.set(hero, {
  width: sizes.initialWidth,
  height: sizes.initialHeight,
  borderRadius: sizes.initialRadius,
});

if (reducedMotion.matches) {
  gsap.set(hero, {
    width: sizes.finalWidth,
    height: sizes.finalHeight,
    borderRadius: sizes.finalRadius,
  });
} else {
  const heroTween = gsap.fromTo(hero, {
    width: () => heroSizes().initialWidth,
    height: () => heroSizes().initialHeight,
    borderRadius: () => heroSizes().initialRadius,
  }, {
    width: () => heroSizes().finalWidth,
    height: () => heroSizes().finalHeight,
    borderRadius: () => heroSizes().finalRadius,
    ease: 'none',
    scrollTrigger: {
      trigger: stage,
      start: () => `top ${getComputedStyle(document.documentElement).getPropertyValue('--stage-top').trim()}`,
      end: () => `+=${Math.max(window.innerHeight, 900)}`,
      scrub: true,
      pin: true,
      pinSpacing: true,
      invalidateOnRefresh: true,
      onUpdate(self) {
        syncVideo(self.progress);
      },
    },
  });
  heroScrollTrigger = heroTween.scrollTrigger;
  if (video.readyState >= 1) syncVideo(heroScrollTrigger.progress, true);
}

window.addEventListener('resize', () => {
  const next = heroSizes();
  if (reducedMotion.matches) {
    gsap.set(hero, { width: next.finalWidth, height: next.finalHeight, borderRadius: next.finalRadius });
  }
  ScrollTrigger.refresh();
});
