gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const appHero = document.querySelector('.app-hero');
const appContent = document.querySelector('.app-content');
const routeSection = document.querySelector('.app-detail--route');
const mateSection = document.querySelector('.app-detail--mate');
const partnerSection = document.querySelector('.app-detail--partner');

// The desktop sections share one positioned canvas; smaller screens use normal flow.
const sectionY = (section, desktopOffset) => {
  if (window.matchMedia('(max-width: 1080px)').matches) {
    return section.getBoundingClientRect().top + window.scrollY;
  }
  return appContent.getBoundingClientRect().top + window.scrollY + desktopOffset;
};
const revealStart = (section, desktopOffset) =>
  sectionY(section, desktopOffset) - window.innerHeight * 0.55;

if (appHero && !reducedMotion) {
  const centerPhone = appHero.querySelector('.app-hero__phone--center');
  const leftPhone = appHero.querySelector('.app-hero__phone--left');
  const rightPhone = appHero.querySelector('.app-hero__phone--right');
  const header = document.querySelector('.site-header');
  const centeredOffset = (phone) =>
    centerPhone.offsetLeft + (centerPhone.offsetWidth - phone.offsetWidth) / 2 - phone.offsetLeft;

  if (window.matchMedia('(max-width: 600px)').matches) {
    gsap.timeline()
      .fromTo(centerPhone, { y: 80, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out',
      }, 0)
      .fromTo(leftPhone, { x: () => centeredOffset(leftPhone), autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 0.7, ease: 'power2.out',
      }, 0.55)
      .fromTo(rightPhone, { x: () => centeredOffset(rightPhone), autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 0.7, ease: 'power2.out',
      }, 0.55);
  } else {
    gsap.fromTo(centerPhone, { y: 80, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out',
    });

    gsap.timeline({
      scrollTrigger: {
        trigger: appHero,
        start: () => `top top+=${header.offsetHeight}`,
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    })
      .fromTo(leftPhone, { x: () => centeredOffset(leftPhone), autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 1, ease: 'none',
      }, 0)
      .fromTo(rightPhone, { x: () => centeredOffset(rightPhone), autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 1, ease: 'none',
      }, 0);
  }
}

const routeQuestion = document.querySelector('.app-route__question');
const routeEmoji = document.querySelector('.app-route__emoji');
const routePhone = document.querySelector('.app-detail__phone--route');
const routeMap = document.querySelector('.app-route__map');
const routeCopy = document.querySelector('.app-detail__copy--route');
const routePath = document.querySelector('.app-route__path');

if (appContent && routeSection && mateSection && routeQuestion && routeEmoji &&
    routePhone && routeMap && routeCopy && routePath && !reducedMotion) {
  gsap.set(routeQuestion, { scale: 0, autoAlpha: 0, transformOrigin: '100% 50%' });
  gsap.set(routeEmoji, { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' });
  gsap.set([routePhone, routeMap], { y: 20, autoAlpha: 0 });
  gsap.set(routeCopy, { y: 16, autoAlpha: 0 });
  gsap.set(routePath, { clipPath: 'inset(0 100% 0 0)' });

  const routeReveal = gsap.timeline({ paused: true })
    .to([routeQuestion, routeEmoji], { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0)
    .to(routePhone, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.4)
    .to(routeMap, { y: 0, autoAlpha: 0.4, duration: 0.4, ease: 'power2.out' }, 0.4)
    .to(routeCopy, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.8)
    .to(routePath, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power2.out' }, 1.2);

  ScrollTrigger.create({
    start: () => revealStart(routeSection, 0),
    once: true,
    onEnter: () => routeReveal.play(),
  });

  const pathProgress = routePath.querySelector('.app-route__path-progress');
  const pathStops = Array.from(routePath.querySelectorAll('.app-route__path-line span'));
  const pathLabels = Array.from(routePath.querySelectorAll('.app-route__path-labels span'));
  const pathTimeline = gsap.timeline({
    scrollTrigger: {
      start: () => revealStart(routeSection, 0),
      end: () => revealStart(mateSection, 781),
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  pathTimeline.to(pathProgress, { scaleX: 1, duration: 1, ease: 'none' }, 0);
  [0.16, 0.37, 0.58, 0.79].forEach((at, index) => {
    pathTimeline
      .to(pathStops[index], { backgroundColor: '#aa2222', duration: 0.05 }, at)
      .to(pathStops[index].querySelector('i'), { backgroundColor: '#26344a', duration: 0.05 }, at)
      .to(pathLabels[index], { color: '#3f3f3f', duration: 0.05 }, at);
  });
}

const mateGlow = document.querySelector('.app-mate__glow');
const mateFace = document.querySelector('.app-mate__face');
const matePhone = document.querySelector('.app-detail__phone--mate');
const mateCopy = document.querySelector('.app-detail__copy--mate');
const mateNotification = document.querySelector('.app-mate__notification');
const matePlan = document.querySelector('.app-mate__plan');
const mateChat = document.querySelector('.app-mate__chat');

if (appContent && mateSection && mateGlow && mateFace && matePhone && mateCopy &&
    mateNotification && matePlan && mateChat && !reducedMotion) {
  const mateStatus = mateChat.querySelector('p');
  const mateSent = mateChat.querySelector('.app-mate__chat-out');
  const mateReceived = mateChat.querySelector('.app-mate__chat-in');

  gsap.set(mateGlow, { autoAlpha: 0 });
  gsap.set(mateFace, { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' });
  gsap.set(matePhone, { y: 20, autoAlpha: 0 });
  gsap.set(mateCopy, { y: 16, autoAlpha: 0 });
  gsap.set(mateNotification, { y: -20, autoAlpha: 0 });
  gsap.set(matePlan, { y: 20, autoAlpha: 0 });
  gsap.set(mateStatus, { autoAlpha: 0 });
  gsap.set(mateSent.querySelector('i'), { scale: 0, autoAlpha: 0, transformOrigin: '100% 0%' });
  gsap.set(mateReceived.querySelector('i'), { scale: 0, autoAlpha: 0, transformOrigin: '0% 0%' });
  gsap.set([mateSent.querySelector('span'), mateReceived.querySelector('span')], { autoAlpha: 0 });

  const mateReveal = gsap.timeline({ paused: true })
    .to(mateGlow, { autoAlpha: 0.2, duration: 0.4, ease: 'power2.out' }, 0)
    .to(mateFace, { scale: 1, autoAlpha: 0.4, duration: 0.4, ease: 'power2.out' }, 0)
    .to(matePhone, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.4)
    .to(mateCopy, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.8);

  const mateFlow = gsap.timeline({ paused: true })
    .to(mateNotification, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0)
    .to(matePlan, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.4)
    .to(mateStatus, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, 0.8)
    .to(mateSent.querySelector('i'), { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, 1.1)
    .to(mateSent.querySelector('span'), { autoAlpha: 1, duration: 0.16, ease: 'none' }, 1.33)
    .to(mateReceived.querySelector('i'), { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, 1.49)
    .to(mateReceived.querySelector('span'), { autoAlpha: 1, duration: 0.16, ease: 'none' }, 1.72);

  ScrollTrigger.create({
    start: () => revealStart(mateSection, 781),
    once: true,
    onEnter: () => mateReveal.play(),
  });

  ScrollTrigger.create({
    trigger: mateNotification,
    start: 'top 80%',
    once: true,
    onEnter: () => mateFlow.play(),
  });
}

const partnerGlow = document.querySelector('.app-partner__glow');
const partnerCoupon = document.querySelector('.app-partner__coupon');
const partnerPhone = document.querySelector('.app-detail__phone--partner');
const partnerCopy = document.querySelector('.app-detail__copy--partner');
const partnerStores = document.querySelector('.app-partner__stores-mask');

if (appContent && partnerSection && partnerGlow && partnerCoupon && partnerPhone &&
    partnerCopy && partnerStores && !reducedMotion) {
  ScrollTrigger.create({
    trigger: partnerCopy,
    start: 'top bottom+=200',
    once: true,
    onEnter: () => {
      gsap.timeline()
        .fromTo(partnerGlow, { autoAlpha: 0 }, { autoAlpha: 0.2, duration: 0.4, ease: 'power2.out' }, 0)
        .fromTo(partnerCoupon, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 0.65, duration: 0.4, ease: 'power2.out' }, 0)
        .fromTo(partnerPhone, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.4)
        .fromTo(partnerCopy, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.8)
        .fromTo(partnerStores, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 1.2);
    },
  });
}
