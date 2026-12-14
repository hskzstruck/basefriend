gsap.registerPlugin(ScrollTrigger);

const promotionHeroStage = document.querySelector('.promotion-hero-stage');
const promotionHeroLine = document.querySelector('.promotion-hero__line');
const promotionHeroFaces = [...document.querySelectorAll('.promotion-hero__face')];
const promotionIntroCopy = document.querySelector('.promotion-intro__copy');
const promotionIntroMemoji = document.querySelector('.promotion-intro__memoji');
const promotionIntroGlow = document.querySelector('.promotion-intro__glow');
const promotionIntroCards = document.querySelector('.promotion-intro__cards');
const promotionProcessStage = document.querySelector('.promotion-process-stage');
const promotionProcess = document.querySelector('.promotion-process');
const promotionContactFaces = [...document.querySelectorAll('.promotion-contact__face')];
const promotionReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!promotionReducedMotion.matches) {
  gsap.matchMedia().add('(min-width: 601px)', () => {
    promotionContactFaces.forEach((face, index) => {
      gsap.to(face, {
        y: [-20, 17, -23][index],
        duration: [2.4, 2.8, 2.6][index],
        delay: [0, 0.35, 0.7][index],
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    });
  });

  const floatingTweens = [];
  let faceTimeline;

  function revealHeroFaces() {
    faceTimeline?.kill();
    floatingTweens.forEach((tween) => tween.kill());
    floatingTweens.length = 0;
    gsap.set(promotionHeroFaces, { autoAlpha: 0, scale: 0, y: 0, transformOrigin: 'center center' });

    const randomOrder = gsap.utils.shuffle([...promotionHeroFaces]);
    faceTimeline = gsap.timeline({ delay: 0.2 });
    randomOrder.forEach((face, index) => {
      faceTimeline.to(face, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.44,
        ease: 'back.out(2.5)',
        onComplete() {
          floatingTweens.push(gsap.to(face, {
            y: (index % 2 ? -1 : 1) * (18 + index * 2),
            duration: 2.1 + index * 0.24,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          }));
        },
      }, index * 0.44);
    });
  }

  gsap.set(promotionHeroLine, { clipPath: 'inset(0 100% 0 0)' });
  gsap.to(promotionHeroLine, {
    clipPath: 'inset(0 0% 0 0)',
    ease: 'none',
    scrollTrigger: {
      trigger: promotionHeroStage,
      start: 'top 61px',
      end: '+=520',
      scrub: 0.18,
    },
  });

  revealHeroFaces();
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) revealHeroFaces();
  });

  gsap.set([promotionIntroCopy, promotionIntroGlow, promotionIntroCards, promotionIntroMemoji], { autoAlpha: 0 });
  gsap.set([promotionIntroCopy, promotionIntroCards, promotionIntroMemoji], { y: -12 });
  const promotionIntroReveal = gsap.timeline({ paused: true })
    .to([promotionIntroCopy, promotionIntroGlow, promotionIntroCards], {
      autoAlpha: 1,
      duration: 0.55,
      ease: 'power1.out',
    }, 0)
    .to([promotionIntroCopy, promotionIntroCards, promotionIntroMemoji], {
      y: 0,
      duration: 0.55,
      ease: 'power1.out',
    }, 0)
    .to(promotionIntroMemoji, {
      autoAlpha: 0.2,
      duration: 0.55,
      ease: 'power1.out',
    }, 0);

  ScrollTrigger.create({
    trigger: promotionIntroCopy,
    start: 'top 75%',
    onEnter() {
      promotionIntroReveal.play();
    },
    onLeaveBack() {
      promotionIntroReveal.reverse();
    },
  });

  const processSteps = promotionProcess.querySelector('.promotion-process__steps');
  const processChart = promotionProcess.querySelector('.promotion-process__chart');
  const processBeforeBar = promotionProcess.querySelector('.promotion-process__bar--before');
  const processAfterBar = promotionProcess.querySelector('.promotion-process__bar--after');
  const processGrowthLine = promotionProcess.querySelector('.promotion-process__growth-line');
  const processGrowthLabel = promotionProcess.querySelector('.promotion-process__chart-label--growth');
  const processCopy = promotionProcess.querySelector('.promotion-process__copy');
  const processGlow = promotionProcess.querySelector('.promotion-process__glow');

  gsap.set(processSteps, { clipPath: 'inset(0 0 100% 0)' });
  gsap.set(processChart, { autoAlpha: 0 });
  gsap.set([processBeforeBar, processAfterBar], { scaleY: 0, transformOrigin: 'center bottom' });
  gsap.set(processGrowthLine, { clipPath: 'inset(0 100% 0 0)' });
  gsap.set(processGrowthLabel, { autoAlpha: 0, y: 8 });
  gsap.set(processCopy, { autoAlpha: 0, y: -12 });
  gsap.set(processGlow, { autoAlpha: 0 });

  const processReveal = gsap.timeline({ paused: true })
    .to(processSteps, { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power2.inOut' }, 0)
    .to(processGlow, { autoAlpha: 1, duration: 0.55, ease: 'power1.out' }, 0)
    .to(processCopy, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power1.out' }, 0)
    .to(processChart, { autoAlpha: 1, duration: 0.3, ease: 'power1.out' }, 0.7)
    .to(processBeforeBar, { scaleY: 1, duration: 0.38, ease: 'power2.out' }, 1)
    .to(processAfterBar, { scaleY: 1, duration: 0.38, ease: 'power2.out' }, 1.38)
    .to(processGrowthLine, { clipPath: 'inset(0 0% 0 0)', duration: 0.38, ease: 'none' }, 1.38)
    .to(processGrowthLabel, { autoAlpha: 1, y: 0, duration: 0.26, ease: 'power2.out' }, 1.76);

  ScrollTrigger.create({
    trigger: promotionProcessStage,
    start: () => window.innerWidth > 800 ? 'top top' : 'top 60%',
    onEnter() {
      processReveal.timeScale(1).play();
    },
    onLeaveBack() {
      processReveal.timeScale(2).reverse();
    },
  });

  if (window.matchMedia('(min-width: 801px) and (hover: hover)').matches) {
    const frontCard = promotionIntroCards.querySelector('.promotion-card--cafe');
    const backCard = promotionIntroCards.querySelector('.promotion-card--hotel');
    let backCardActive = false;

    frontCard.addEventListener('pointerenter', () => {
      if (backCardActive) return;
      gsap.to(frontCard, { scale: 1.1, duration: 0.22, ease: 'power2.out', overwrite: 'auto' });
    });
    frontCard.addEventListener('pointerleave', () => {
      if (backCardActive) return;
      gsap.to(frontCard, { scale: 1, duration: 0.22, ease: 'power2.out', overwrite: 'auto' });
    });

    const cardSwap = { progress: 0 };
    const cubic = (start, controlA, controlB, end, progress) => {
      const remaining = 1 - progress;
      return remaining ** 3 * start
        + 3 * remaining ** 2 * progress * controlA
        + 3 * remaining * progress ** 2 * controlB
        + progress ** 3 * end;
    };
    const smooth = (start, end, progress) => {
      const amount = Math.max(0, Math.min(1, (progress - start) / (end - start)));
      return amount * amount * (3 - 2 * amount);
    };
    const renderCardSwap = () => {
      const progress = cardSwap.progress;
      gsap.set(backCard, {
        x: cubic(0, -120, -150, 189, progress),
        y: cubic(0, -75, -140, -51, progress),
        rotation: -13.12 * (1 - smooth(0, 0.45, progress)),
        scale: 1 + 0.195 * smooth(0, 0.45, progress),
        zIndex: progress >= 0.5 ? 3 : 1,
        force3D: true,
      });
      gsap.set(frontCard, {
        x: cubic(0, 140, 180, -189, progress),
        y: cubic(0, -50, -50, 51, progress),
        rotation: -13.12 * smooth(0.5, 1, progress),
        scale: 1,
        zIndex: progress >= 0.5 ? 1 : 2,
        force3D: true,
      });
    };
    const backCardReveal = gsap.to(cardSwap, {
      progress: 1,
      duration: 0.34,
      ease: 'sine.inOut',
      paused: true,
      onUpdate: renderCardSwap,
      onReverseComplete() {
        backCardActive = false;
        promotionIntroCards.style.pointerEvents = '';
        renderCardSwap();
      },
    });

    backCard.addEventListener('pointerenter', () => {
      if (backCardActive) return;
      backCardActive = true;
      promotionIntroCards.style.pointerEvents = 'auto';
      gsap.killTweensOf(frontCard, 'scale');
      gsap.set(frontCard, { scale: 1 });
      backCardReveal.play();
    });
    promotionIntroCards.addEventListener('pointerleave', () => {
      if (backCardActive) backCardReveal.reverse();
    });
  }
}
