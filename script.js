gsap.registerPlugin(ScrollTrigger);

const header = document.querySelector('.site-header');
const stage = document.querySelector('.hero-stage');
const hero = document.querySelector('.hero');
const video = document.querySelector('.hero__video');
const heroVeil = document.querySelector('.hero__veil');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroTitle = document.querySelector('.hero__title');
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
  const compact = window.innerWidth <= 1024;          // 태블릿 이하 기준

  const finalWidth = compact
    ? stage.clientWidth
    : Math.min(stage.clientWidth, stage.clientHeight * heroRatio);
  const finalHeight = compact
    ? stage.clientHeight
    : finalWidth / heroRatio;

  // 태블릿 이하: 최종 크기(화면 80%)의 일정 비율로 시작해서 스크롤하면 커짐
  // 0.8 / 0.62 숫자를 조절하면 시작 크기가 바뀜 (작을수록 더 작게 시작)
  const initialWidth = compact
    ? finalWidth * 0.8
    : Math.min(1040, finalWidth, stage.clientHeight * (1040 / 533));
  const initialHeight = compact
    ? finalHeight * 0.62
    : initialWidth * 533 / 1040;
  const finalRadius = window.innerWidth <= 800 ? 48 : 100;

  return {
    initialWidth,
    initialHeight,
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

const heroTitleLines = [...heroTitle.querySelectorAll('.hero__title-line')];
const hangulInitials = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const hangulVowelSteps = {
  9: [8, 9], 10: [8, 9, 10], 11: [8, 11],
  14: [13, 14], 15: [13, 14, 15], 16: [13, 16], 19: [18, 19],
};

function hangulTypingStates(character) {
  const code = character.codePointAt(0) - 0xac00;
  if (code < 0 || code > 11171) return [character];
  const initial = Math.floor(code / 588);
  const vowel = Math.floor(code % 588 / 28);
  const final = code % 28;
  const states = [hangulInitials[initial]];
  (hangulVowelSteps[vowel] ?? [vowel]).forEach((step) => {
    states.push(String.fromCodePoint(0xac00 + (initial * 21 + step) * 28));
  });
  if (final) states.push(character);
  return states;
}

if (reducedMotion.matches) {
  hero.classList.remove('hero--intro');
  heroTitle.classList.remove('is-typing');
} else {
  const typingSteps = [];
  heroTitleLines.forEach((line, lineIndex) => {
    let completed = '';
    const fullText = line.querySelector('.hero__title-reference').textContent;
    for (const character of fullText) {
      hangulTypingStates(character).forEach((state) => {
        typingSteps.push({ lineIndex, text: completed + state });
      });
      completed += character;
    }
  });

  gsap.set([video, heroVeil], { autoAlpha: 0 });
  gsap.set(heroTitle, { color: '#121212' });
  const typing = gsap.timeline({ delay: 0.2 });
  typingSteps.forEach((step, index) => {
    typing.call(() => {
      heroTitleLines.forEach((line, lineIndex) => {
        line.classList.toggle('is-active', lineIndex === step.lineIndex);
      });
      heroTitleLines[step.lineIndex].querySelector('.hero__title-typing').textContent = step.text;
    }, null, index * 0.06);
  });

  const revealAt = typingSteps.length * 0.06 + 0.12;
  typing.to(heroTitle, { color: '#fff', duration: 0.55, ease: 'power1.inOut' }, revealAt)
    .to([video, heroVeil], { autoAlpha: 1, duration: 0.55, ease: 'power1.inOut' }, revealAt)
    .call(() => {
      heroTitleLines.forEach((line) => { line.querySelector('.hero__title-typing').textContent = ''; });
      heroTitleLines.forEach((line) => line.classList.remove('is-active'));
      heroTitle.classList.remove('is-typing');
      hero.classList.remove('hero--intro');
    });
}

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

let resizeTimer;
window.addEventListener('resize', () => {
  if (reducedMotion.matches) {
    const next = heroSizes();
    gsap.set(hero, { width: next.finalWidth, height: next.finalHeight, borderRadius: next.finalRadius });
  }
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => ScrollTrigger.refresh(true), 250);
});

const concerns = document.querySelector('.concerns');
const concernBubbles = gsap.utils.toArray('.concerns__bubble');
const concernBubbleContents = gsap.utils.toArray('.concerns__bubble-inner');
const concernGlow = document.querySelector('.concerns__glow');
const concernMemoji = document.querySelector('.concerns__memoji');
const questionReply = document.querySelector('.concerns__reply--question');
const answerReply = document.querySelector('.concerns__reply--answer');

if (concerns) {
  if (reducedMotion.matches) {
    gsap.set([concernGlow, ...concernBubbles, concernMemoji, questionReply, answerReply], {
      autoAlpha: 1,
    });
  } else {
    function animateConcerns(pin) {
      const floatTweens = concernBubbles.map((bubble, index) => gsap.to(bubble, {
        y: index % 2 === 0 ? -5 : 5,
        duration: 2.2 + index * 0.2,
        delay: index * 0.12,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        paused: true,
      }));
      let floating = false;

      const timeline = gsap.timeline({
        paused: true,
        onUpdate() {
          if (floating || this.time() < 0.48) return;
          floating = true;
          floatTweens.forEach((tween) => tween.play());
        },
      });

      timeline
        .fromTo(concernGlow, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.34, ease: 'none' }, 0)
        .fromTo(concernBubbleContents, { y: 4, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.18,
          stagger: 0.06,
          ease: 'power1.out',
        }, 0)
        .fromTo(concernMemoji, { scale: 0, autoAlpha: 0 }, {
          scale: 1,
          autoAlpha: 1,
          duration: 0.7,
          ease: 'back.out(2)',
        }, 0.5)
        .fromTo(questionReply, { y: 16, scale: 0.88, autoAlpha: 0 }, {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.48,
          ease: 'power2.out',
        }, 1.3)
        .fromTo(answerReply, { y: 16, scale: 0.88, autoAlpha: 0 }, {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.48,
          ease: 'power2.out',
        }, 1.9);

      const trigger = ScrollTrigger.create({
        trigger: concerns,
        start: pin ? 'top top' : 'top 70%',
        end: pin ? '+=1400' : 'bottom 25%',
        pin,
        invalidateOnRefresh: true,
        onEnter() {
          timeline.timeScale(1).play();
        },
        onLeaveBack() {
          timeline.timeScale(5).reverse();
        },
      });

      return () => {
        trigger.kill();
        timeline.kill();
        floatTweens.forEach((tween) => tween.kill());
      };
    }

    const concernMedia = gsap.matchMedia();
    concernMedia.add('(min-width: 921px)', () => animateConcerns(true));
    concernMedia.add('(max-width: 920px)', () => animateConcerns(false));
  }
}

const brandValues = document.querySelector('.brand-values');
const brandValueCards = gsap.utils.toArray('.brand-values__card');

if (brandValues && !reducedMotion.matches) {
  function animateBrandValues(pin) {
    const timeline = gsap.timeline({ paused: true });
    timeline.fromTo(brandValueCards, {
      y: 24,
      autoAlpha: 0,
    }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.2,
      stagger: 0.2,
      ease: 'power2.out',
    });

    const trigger = ScrollTrigger.create({
      trigger: brandValues,
      start: pin ? 'top 45px' : 'top 70%',
      end: pin ? '+=900' : 'bottom top',
      pin,
      invalidateOnRefresh: true,
      onEnter() {
        timeline.timeScale(1).play();
      },
      onLeaveBack() {
        timeline.timeScale(3).reverse();
      },
    });

    return () => {
      trigger.kill();
      timeline.kill();
    };
  }

  const brandValueMedia = gsap.matchMedia();
  brandValueMedia.add('(min-width: 921px)', () => animateBrandValues(true));
  brandValueMedia.add('(max-width: 920px)', () => animateBrandValues(false));
}

const serviceIntro = document.querySelector('.service-intro');

if (serviceIntro) {
  const appFeatures = [...serviceIntro.querySelectorAll('.service-app__feature')];
  const appDots = [...serviceIntro.querySelectorAll('.service-app__dots span')];

  appFeatures.forEach((feature, index) => {
    feature.addEventListener('mouseenter', () => {
      appFeatures.forEach((item, itemIndex) => {
        item.classList.toggle('is-active', itemIndex === index);
        appDots[itemIndex].classList.toggle('is-active', itemIndex === index);
      });
    });

    feature.addEventListener('mouseleave', () => {
      feature.classList.remove('is-active');
      appDots[index].classList.remove('is-active');
    });
  });
}

if (serviceIntro && !reducedMotion.matches) {
  const serviceMedia = gsap.matchMedia();
  const animateServiceBlock = (block, triggerElement, pinnedContainer, precedingReveal) => {
    const text = [...block.querySelectorAll('.service-heading, .service-event__description, .service-partnership__description, .service-cta')];
    const art = block.querySelector('.service-event__art, .service-partnership__art');
    const glow = block.querySelector('.service-glow');
    let waiting = false;
    const reveal = gsap.timeline({ paused: true });
    reveal
      .fromTo(text, { y: 24 }, { y: 0, duration: 0.23, ease: 'power2.out' }, 0)
      .fromTo(text, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.23, ease: 'none' }, 0)
      .fromTo(art, { y: 24 }, { y: 0, duration: 0.23, ease: 'power2.out' }, 0.23)
      .fromTo(art, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.23, ease: 'none' }, 0.23)
      .fromTo(glow, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.23, ease: 'none' }, 0.23)
      .call(() => { if (!reveal.reversed()) art.classList.add('is-floating'); }, null, 0.46);

    const trigger = ScrollTrigger.create({
      trigger: triggerElement,
      start: 'top 80%',
      pinnedContainer,
      onEnter() {
        if (precedingReveal && precedingReveal.progress() < 1) {
          waiting = true;
          precedingReveal.eventCallback('onComplete', () => {
            if (waiting) reveal.play();
            waiting = false;
          });
        } else {
          reveal.play();
        }
      },
      onLeaveBack() {
        waiting = false;
        art.classList.remove('is-floating');
        reveal.reverse();
      },
    });

    return {
      reveal,
      cleanup() {
        waiting = false;
        art.classList.remove('is-floating');
        if (precedingReveal) precedingReveal.eventCallback('onComplete', null);
        trigger.kill();
        reveal.kill();
        gsap.set([...text, art, glow], { clearProps: 'transform,opacity,visibility' });
      },
    };
  };

  serviceMedia.add('(min-width: 1309px)', () => {
    const appHeading = serviceIntro.querySelector('.service-app__heading');
    const appFeatures = serviceIntro.querySelector('.service-app__features');
    const appDots = serviceIntro.querySelector('.service-app__dots');
    const appFeatureGroup = [appFeatures, appDots];
    const appPhone = serviceIntro.querySelector('.service-app__phone');
    const appGlow = serviceIntro.querySelector('.service-app__glow');

    const reveal = gsap.timeline({
      paused: true,
      onComplete: () => appPhone.classList.add('is-floating'),
    });
    reveal
      .fromTo(appHeading, { y: 24 }, {
        y: 0,
        duration: 0.23,
        ease: 'power2.out',
      }, 0.3)
      .fromTo(appHeading, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.23, ease: 'none' }, 0.3)
      .fromTo(appFeatureGroup, { y: 24 }, {
        y: 0,
        duration: 0.23,
        ease: 'power2.out',
      }, 0.535)
      .fromTo(appFeatureGroup, { autoAlpha: 0 }, {
        autoAlpha: 1,
        duration: 0.23,
        ease: 'none',
      }, 0.535)
      .fromTo([appGlow, appPhone], { y: 24 }, {
        y: 0,
        duration: 0.23,
        ease: 'power2.out',
      }, 0.77)
      .fromTo([appGlow, appPhone], { autoAlpha: 0 }, {
        autoAlpha: 1,
        duration: 0.23,
        ease: 'none',
      }, 0.77);

    const trigger = ScrollTrigger.create({
      trigger: serviceIntro,
      start: 6167,
      end: () => `+=${window.innerHeight}`,
      pin: serviceIntro,
      pinSpacing: true,
      invalidateOnRefresh: true,
      onEnter() {
        reveal.timeScale(1).play();
      },
      onLeaveBack() {
        appPhone.classList.remove('is-floating');
        reveal.timeScale(4).reverse();
      },
    });
    const eventBlock = animateServiceBlock(
      serviceIntro.querySelector('.service-event'),
      serviceIntro.querySelector('.service-event__heading'),
      serviceIntro,
    );
    const partnershipBlock = animateServiceBlock(
      serviceIntro.querySelector('.service-partnership'),
      serviceIntro.querySelector('.service-partnership__heading'),
      serviceIntro,
      eventBlock.reveal,
    );

    return () => {
      appPhone.classList.remove('is-floating');
      partnershipBlock.cleanup();
      eventBlock.cleanup();
      trigger.kill();
      reveal.kill();
    };
  });

  serviceMedia.add('(max-width: 1308px)', () => {
    const appPhone = serviceIntro.querySelector('.service-app__phone');
    appPhone.classList.add('is-floating');
    const event = serviceIntro.querySelector('.service-event');
    const partnership = serviceIntro.querySelector('.service-partnership');
    const eventBlock = animateServiceBlock(event, event);
    const partnershipBlock = animateServiceBlock(partnership, partnership, undefined, eventBlock.reveal);

    return () => {
      appPhone.classList.remove('is-floating');
      partnershipBlock.cleanup();
      eventBlock.cleanup();
    };
  });
}

const impactCharacter = document.querySelector('.impact__character');
if (impactCharacter && !reducedMotion.matches) {
  gsap.to(impactCharacter, {
    y: -12,
    duration: 2.2,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
  });
}
