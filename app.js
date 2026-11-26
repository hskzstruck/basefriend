gsap.registerPlugin(ScrollTrigger);

const appHero = document.querySelector('.app-hero');

if (appHero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const centerPhone = appHero.querySelector('.app-hero__phone--center');
  const leftPhone = appHero.querySelector('.app-hero__phone--left');
  const rightPhone = appHero.querySelector('.app-hero__phone--right');
  const header = document.querySelector('.site-header');
  const revealScroll = () => Math.max(window.innerHeight, 700);
  const hold = { progress: 0 };

  const centeredOffset = (phone) =>
    centerPhone.offsetLeft + (centerPhone.offsetWidth - phone.offsetWidth) / 2 - phone.offsetLeft;

  gsap.fromTo(centerPhone, { y: 80, autoAlpha: 0 }, {
    y: 0,
    autoAlpha: 1,
    duration: 0.8,
    ease: 'power3.out',
  });

  gsap.timeline({
    scrollTrigger: {
      trigger: appHero,
      start: () => `top top+=${header.offsetHeight}`,
      end: () => `+=${Math.round(revealScroll() * 1.15)}`,
      scrub: true,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
    .fromTo(leftPhone, { x: () => centeredOffset(leftPhone), autoAlpha: 0 }, {
      x: 0,
      autoAlpha: 1,
      duration: 1,
      ease: 'none',
    }, 0)
    .fromTo(rightPhone, { x: () => centeredOffset(rightPhone), autoAlpha: 0 }, {
      x: 0,
      autoAlpha: 1,
      duration: 1,
      ease: 'none',
    }, 0)
    .to(hold, { progress: 1, duration: 0.15, ease: 'none' }, 1);
}
