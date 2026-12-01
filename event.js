gsap.registerPlugin(ScrollTrigger);

const eventHeroStage = document.querySelector('.event-hero-scroll');
const eventHeroMedia = document.querySelector('.event-hero__media');
const eventHeroTitle = document.querySelector('.event-hero h1');
const eventHeroVideo = document.querySelector('.event-hero__video');
const eventHeroReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const eventHeroMobile = window.matchMedia('(max-width: 800px)');
const eventHeroVideoClock = { time: 0 };
let eventHeroScrollTrigger;

function eventHeroMotionLength() {
  return Math.max(window.innerHeight * 1.3, 1200);
}

function eventHeroScrollLength() {
  return eventHeroMotionLength() + Math.max(window.innerHeight * 0.8, 700);
}

function eventHeroInitialRect() {
  const viewportWidth = document.documentElement.clientWidth;
  return {
    left: (1920 - viewportWidth) / 2,
    top: 0,
    width: viewportWidth,
    height: window.innerHeight,
    borderRadius: 0,
  };
}

function renderEventHeroVideoTime() {
  if (eventHeroVideo.readyState < 1 || eventHeroVideo.seeking) return;
  if (Math.abs(eventHeroVideo.currentTime - eventHeroVideoClock.time) < 1 / 60) return;
  eventHeroVideo.currentTime = eventHeroVideoClock.time;
}

const easeEventHeroVideoTo = gsap.quickTo(eventHeroVideoClock, 'time', {
  duration: 0.22,
  ease: 'power1.out',
  onUpdate: renderEventHeroVideoTime,
});

function syncEventHeroVideo(progress, immediate = false) {
  const duration = eventHeroVideo.duration;
  if (!Number.isFinite(duration) || duration <= 0) return;
  const time = Math.min(duration - 0.001, Math.max(0, progress) * duration);
  if (immediate) {
    eventHeroVideoClock.time = time;
    renderEventHeroVideoTime();
  } else {
    easeEventHeroVideoTo(time);
  }
}

eventHeroVideo.addEventListener('loadedmetadata', () => {
  eventHeroVideo.pause();
  syncEventHeroVideo(eventHeroScrollTrigger?.progress ?? 0, true);
});
eventHeroVideo.addEventListener('seeked', renderEventHeroVideoTime);

if (!eventHeroReducedMotion.matches && !eventHeroMobile.matches) {
  gsap.set(eventHeroMedia, eventHeroInitialRect());
  gsap.set(eventHeroTitle, { autoAlpha: 0, y: -32 });

  const eventHeroTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: eventHeroStage,
      start: 'top top',
      end: () => '+=' + eventHeroMotionLength(),
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  eventHeroTimeline.fromTo(eventHeroMedia, {
    left: () => eventHeroInitialRect().left,
    top: 0,
    width: () => eventHeroInitialRect().width,
    height: () => eventHeroInitialRect().height,
    borderRadius: () => eventHeroInitialRect().borderRadius,
  }, {
    left: 434,
    top: 297,
    width: 1052,
    height: 592,
    borderRadius: 100,
    duration: 1,
    ease: 'none',
  }, 0);
  eventHeroTimeline.fromTo(eventHeroTitle, {
    autoAlpha: 0,
    y: -32,
  }, {
    autoAlpha: 1,
    y: 0,
    duration: 0.18,
    ease: 'none',
  }, 0.82);
  eventHeroScrollTrigger = ScrollTrigger.create({
    trigger: eventHeroStage,
    start: 'top top',
    end: () => '+=' + eventHeroScrollLength(),
    invalidateOnRefresh: true,
    onUpdate(self) {
      syncEventHeroVideo(self.progress);
    },
    onRefresh(self) {
      syncEventHeroVideo(self.progress, true);
    },
  });
  if (eventHeroVideo.readyState >= 1) {
    syncEventHeroVideo(eventHeroScrollTrigger.progress, true);
  }
} else {
  gsap.set(eventHeroTitle, { autoAlpha: 1, y: 0 });
}

const eventIntroStage = document.querySelector('.event-intro-scroll');
const eventIntro = document.querySelector('.event-intro');
const eventIntroSpeech = [...eventIntro.querySelectorAll('.event-intro__speech')];
const eventIntroSpeechInner = eventIntroSpeech.map((speech) =>
  speech.querySelector('.event-intro__speech-inner'));
const eventIntroSpeechText = eventIntroSpeech.map((speech) =>
  speech.querySelector('.event-intro__bubble-text'));
const eventIntroMemojiFloat = eventIntro.querySelector('.event-intro__memoji-float');
const eventIntroMemoji = eventIntro.querySelector('.event-intro__memoji');
const eventIntroPhotos = [
  eventIntro.querySelector('.event-intro__merch'),
  eventIntro.querySelector('.event-intro__exterior'),
];
const eventIntroCopy = eventIntro.querySelector('.event-intro__copy');

if (!eventHeroReducedMotion.matches) {
  gsap.set(eventIntroSpeechInner, { scale: 0, autoAlpha: 0, transformOrigin: 'left bottom' });
  gsap.set(eventIntroSpeechText, { autoAlpha: 0 });
  gsap.set(eventIntroMemoji, { scale: 0, autoAlpha: 0, transformOrigin: 'center center' });
  gsap.set(eventIntroPhotos, { y: -24, autoAlpha: 0 });
  gsap.set(eventIntroCopy, { autoAlpha: 0 });

  const eventIntroFloatTweens = [
    ...eventIntroSpeech.map((speech, index) => gsap.to(speech, {
      y: index === 0 ? -5 : 5,
      duration: 2.2 + index * 0.2,
      delay: index * 0.12,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
    })),
    gsap.to(eventIntroMemojiFloat, {
      y: -5,
      duration: 2.6,
      delay: 0.24,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
    }),
  ];
  let eventIntroFloating = false;

  const eventIntroReveal = gsap.timeline({ paused: true });
  eventIntroReveal
    .fromTo(eventIntroMemoji, { scale: 0, autoAlpha: 0 }, {
      scale: 1,
      autoAlpha: 1,
      duration: 0.7,
      ease: 'back.out(2)',
    }, 0)
    .fromTo(eventIntroSpeechInner, { scale: 0, autoAlpha: 0 }, {
      scale: 1,
      autoAlpha: 1,
      duration: 0.3,
      stagger: 0.12,
      ease: 'power2.out',
    }, 0.7)
    .set(eventIntroSpeechText[0], { autoAlpha: 1 }, 1)
    .set(eventIntroSpeechText[1], { autoAlpha: 1 }, 1.12)
    .call(() => {
      if (eventIntroFloating) return;
      eventIntroFloating = true;
      eventIntroFloatTweens.forEach((tween) => tween.play());
    }, null, 1.12)
    .fromTo(eventIntroPhotos, { y: -24, autoAlpha: 0 }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.35,
      stagger: 0.35,
      ease: 'power2.out',
    }, 1.15)
    .fromTo(eventIntroCopy, { autoAlpha: 0 }, {
      autoAlpha: 1,
      duration: 0.4,
      ease: 'none',
    }, 1.85);

  ScrollTrigger.create({
    trigger: eventIntroStage,
    start: () => eventHeroMobile.matches ? 'top 72%' : 'top top',
    onEnter() {
      eventIntroReveal.timeScale(1).play();
    },
    onLeaveBack() {
      eventIntroReveal.timeScale(5).reverse();
    },
  });
}

const eventPanels = [...document.querySelectorAll('[data-event-panel]')];

function selectEventTab(name) {
  eventPanels.forEach((panel) => {
    const active = panel.dataset.eventPanel === name;
    panel.classList.toggle('is-active', active);
    panel.setAttribute('aria-hidden', String(!active));
    panel.inert = !active;
  });
}

document.querySelectorAll('[data-event-tab]').forEach((tab) => {
  tab.addEventListener('click', () => selectEventTab(tab.dataset.eventTab));
  tab.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const nextName = tab.dataset.eventTab === 'popup' ? 'photozone' : 'popup';
    selectEventTab(nextName);
    eventPanels.find((panel) => panel.dataset.eventPanel === nextName)
      ?.querySelector('[aria-selected="true"]')?.focus();
  });
});

const eventOutroGallery = document.querySelector('.event-outro__gallery');
const eventOutroGalleryTrack = eventOutroGallery.querySelector('.event-outro__gallery-track');
const eventOutroGallerySet = eventOutroGallery.querySelector('.event-outro__gallery-set');
const eventOutroGalleryCopy = eventOutroGallerySet.cloneNode(true);
eventOutroGalleryCopy.setAttribute('aria-hidden', 'true');
eventOutroGalleryCopy.querySelectorAll('img').forEach((photo) => { photo.alt = ''; });
eventOutroGalleryTrack.append(eventOutroGalleryCopy);

if (!eventHeroReducedMotion.matches) {
  gsap.set(eventOutroGallery, { autoAlpha: 0 });
  const eventOutroGalleryReveal = gsap.to(eventOutroGallery, {
    autoAlpha: 1,
    duration: 0.45,
    ease: 'power1.out',
    paused: true,
    onComplete() {
      eventOutroGallery.classList.add('is-moving');
    },
  });

  ScrollTrigger.create({
    trigger: eventOutroGallery,
    start: 'top 70%',
    onEnter() {
      eventOutroGalleryReveal.play();
    },
    onLeaveBack() {
      eventOutroGallery.classList.remove('is-moving');
      eventOutroGalleryReveal.reverse();
    },
  });

  const eventOutroTexts = document.querySelectorAll('.event-outro__description, .event-outro__closing');
  gsap.set(eventOutroTexts, { autoAlpha: 0, y: 24 });
  const eventOutroTextsReveal = gsap.to(eventOutroTexts, {
    autoAlpha: 1,
    y: 0,
    duration: 0.3,
    ease: 'power1.out',
    paused: true,
  });

  ScrollTrigger.create({
    trigger: '.event-outro__scene',
    start: 'top top',
    onEnter() {
      eventOutroTextsReveal.play();
    },
    onLeaveBack() {
      eventOutroTextsReveal.reverse();
    },
  });
}
