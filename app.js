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

const routeQuestion = document.querySelector('.app-route__question');
const routeEmoji = document.querySelector('.app-route__emoji');
const routePhone = document.querySelector('.app-detail__phone--route');
const routeMap = document.querySelector('.app-route__map');
const routeCopy = document.querySelector('.app-detail__copy--route');
const routePath = document.querySelector('.app-route__path');

if (routeQuestion && routeEmoji && routePhone && routeMap && routeCopy && routePath &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealAt = 2000;
  const root = document.documentElement;
  let hasRevealed = false;

  gsap.set(routeQuestion, { scale: 0, autoAlpha: 0, transformOrigin: '100% 50%' });
  gsap.set(routeEmoji, { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' });
  gsap.set(routePhone, { y: 20, autoAlpha: 0 });
  gsap.set(routeMap, { y: 20, autoAlpha: 0 });
  gsap.set(routeCopy, { y: 16, autoAlpha: 0 });
  gsap.set(routePath, { clipPath: 'inset(0 100% 0 0)' });

  const revealRoute = () => {
    if (hasRevealed || window.scrollY < revealAt) return;
    hasRevealed = true;
    window.removeEventListener('scroll', revealRoute);

    const previousOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousScrollBehavior = root.style.scrollBehavior;
    const previousScrollbarGutter = root.style.scrollbarGutter;
    const holdPosition = () => {
      if (window.scrollY !== revealAt) window.scrollTo(0, revealAt);
    };
    const preventScroll = (event) => event.preventDefault();
    const preventScrollKeys = (event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
        event.preventDefault();
      }
    };

    root.style.scrollBehavior = 'auto';
    root.style.scrollbarGutter = 'stable';
    window.scrollTo(0, revealAt);
    root.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.addEventListener('scroll', holdPosition, { passive: true });
    document.addEventListener('wheel', preventScroll, { passive: false, capture: true });
    document.addEventListener('touchmove', preventScroll, { passive: false, capture: true });
    document.addEventListener('keydown', preventScrollKeys, true);

    gsap.timeline({
      onComplete: () => {
        window.removeEventListener('scroll', holdPosition);
        document.removeEventListener('wheel', preventScroll, true);
        document.removeEventListener('touchmove', preventScroll, true);
        document.removeEventListener('keydown', preventScrollKeys, true);
        root.style.overflow = previousOverflow;
        document.body.style.overflow = previousBodyOverflow;
        root.style.scrollBehavior = previousScrollBehavior;
        root.style.scrollbarGutter = previousScrollbarGutter;
      },
    })
      .to(routeQuestion, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0)
      .to(routeEmoji, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0)
      .to(routePhone, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.4)
      .to(routeMap, { y: 0, autoAlpha: 0.4, duration: 0.4, ease: 'power2.out' }, 0.4)
      .to(routeCopy, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.8)
      .to(routePath, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power2.out' }, 1.2);
  };

  window.addEventListener('scroll', revealRoute, { passive: true });
  revealRoute();
}

const appContent = document.querySelector('.app-content');

if (appContent && routePath && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const pathProgress = routePath.querySelector('.app-route__path-progress');
  const pathStops = Array.from(routePath.querySelectorAll('.app-route__path-line span'));
  const pathLabels = Array.from(routePath.querySelectorAll('.app-route__path-labels span'));
  const pathTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: appContent,
      start: 2000,
      end: '+=800',
      scrub: true,
      pin: appContent,
      pinSpacing: true,
      anticipatePin: 1,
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
const mateStatus = mateChat?.querySelector('p');
const mateSent = mateChat?.querySelector('.app-mate__chat-out');
const mateReceived = mateChat?.querySelector('.app-mate__chat-in');
let mateFlowComplete = false;

if (appContent && mateGlow && mateFace && matePhone && mateCopy && mateNotification && matePlan &&
    mateChat && mateStatus && mateSent && mateReceived &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealAt = 3644;
  const root = document.documentElement;
  const flowShift = mateNotification.offsetTop - mateCopy.offsetTop;
  let hasRevealed = false;

  gsap.set(mateGlow, { autoAlpha: 0 });
  gsap.set(mateFace, { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' });
  gsap.set(matePhone, { y: 20, autoAlpha: 0 });
  gsap.set(mateCopy, { y: 16, autoAlpha: 0 });
  gsap.set(mateNotification, { y: -flowShift - 20, autoAlpha: 0 });
  gsap.set(matePlan, { y: -flowShift + 20, autoAlpha: 0 });
  gsap.set(mateChat, { y: -flowShift });
  gsap.set(mateStatus, { autoAlpha: 0 });
  gsap.set(mateSent.querySelector('i'), { scale: 0, autoAlpha: 0, transformOrigin: '100% 0%' });
  gsap.set(mateReceived.querySelector('i'), { scale: 0, autoAlpha: 0, transformOrigin: '0% 0%' });
  gsap.set([mateSent.querySelector('span'), mateReceived.querySelector('span')], { autoAlpha: 0 });

  const setupMateFlow = () => {
    const noticeAt = flowShift;
    const planAt = matePlan.offsetTop - mateCopy.offsetTop;
    const sentAt = mateChat.offsetTop + mateSent.offsetTop - mateCopy.offsetTop;
    const receivedAt = mateChat.offsetTop + mateReceived.offsetTop - mateCopy.offsetTop;
    const distance = Math.max(950, receivedAt + 180);
    const requested = { text: false, notice: false, plan: false, sent: false, received: false };
    const started = { text: false, notice: false, plan: false, sent: false, received: false };
    let textDone = false;
    let noticeDone = false;
    let planDone = false;
    let sentDone = false;
    let flowDone = false;
    let endHeld = false;
    let previousOverflow;
    let previousBodyOverflow;
    let previousScrollBehavior;
    const blockEndScroll = (event) => event.preventDefault();
    const blockEndKeys = (event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
        event.preventDefault();
      }
    };
    const holdEndPosition = () => {
      if (window.scrollY >= revealAt + distance) window.scrollTo(0, revealAt + distance - 1);
    };
    const releaseEndHold = () => {
      if (!endHeld) return;
      window.removeEventListener('scroll', holdEndPosition);
      document.removeEventListener('wheel', blockEndScroll, true);
      document.removeEventListener('touchmove', blockEndScroll, true);
      document.removeEventListener('keydown', blockEndKeys, true);
      root.style.overflow = previousOverflow;
      document.body.style.overflow = previousBodyOverflow;
      window.scrollTo(0, revealAt + distance);
      root.style.scrollBehavior = previousScrollBehavior;
    };
    const playReceived = () => {
      if (!requested.received || !sentDone || started.received) return;
      started.received = true;
      gsap.timeline({ onComplete: () => {
        flowDone = true;
        releaseEndHold();
        mateFlowComplete = true;
        window.dispatchEvent(new Event('app:mate-flow-complete'));
      } })
        .to(mateReceived.querySelector('i'), { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'power2.out' })
        .to(mateReceived.querySelector('span'), { autoAlpha: 1, duration: 0.16, ease: 'none' }, '-=0.12');
    };
    const playSent = () => {
      if (!requested.sent || !planDone || started.sent) return;
      started.sent = true;
      gsap.timeline({ onComplete: () => { sentDone = true; playReceived(); } })
        .to(mateSent.querySelector('i'), { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'power2.out' })
        .to(mateSent.querySelector('span'), { autoAlpha: 1, duration: 0.16, ease: 'none' }, '-=0.12');
    };
    const playPlan = () => {
      if (!requested.plan || !noticeDone || started.plan) return;
      started.plan = true;
      gsap.timeline({ onComplete: () => { planDone = true; playSent(); } })
        .to(matePlan, { y: -flowShift, autoAlpha: 1, duration: 0.4, ease: 'power2.out' })
        .to(mateStatus, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' });
    };
    const playNotice = () => {
      if (!requested.notice || !textDone || started.notice) return;
      started.notice = true;
      gsap.to(mateNotification, { y: -flowShift, autoAlpha: 1, duration: 0.4, ease: 'power2.out',
        onComplete: () => { noticeDone = true; playPlan(); } });
    };
    const playText = () => {
      if (!requested.text || started.text) return;
      started.text = true;
      gsap.to(mateCopy, { y: -16, autoAlpha: 0, duration: 0.4, ease: 'power2.out',
        onComplete: () => { textDone = true; playNotice(); } });
    };
    const requestSteps = (traveled) => {
      if (traveled > 0) { requested.text = true; playText(); }
      if (traveled >= noticeAt) { requested.notice = true; playNotice(); }
      if (traveled >= planAt) { requested.plan = true; playPlan(); }
      if (traveled >= sentAt) { requested.sent = true; playSent(); }
      if (traveled >= receivedAt) { requested.received = true; playReceived(); }
    };

    ScrollTrigger.create({
      trigger: appContent,
      start: revealAt,
      end: `+=${distance}`,
      pin: appContent,
      pinSpacing: true,
      anticipatePin: 1,
      onUpdate: () => requestSteps(window.scrollY - revealAt),
      onLeave: () => {
        requestSteps(distance);
        if (flowDone || endHeld) return;
        endHeld = true;
        previousOverflow = root.style.overflow;
        previousBodyOverflow = document.body.style.overflow;
        previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        window.scrollTo(0, revealAt + distance - 1);
        root.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        window.addEventListener('scroll', holdEndPosition, { passive: true });
        document.addEventListener('wheel', blockEndScroll, { passive: false, capture: true });
        document.addEventListener('touchmove', blockEndScroll, { passive: false, capture: true });
        document.addEventListener('keydown', blockEndKeys, true);
      },
    });
  };

  const revealMate = () => {
    if (hasRevealed || window.scrollY < revealAt) return;
    hasRevealed = true;
    window.removeEventListener('scroll', revealMate);

    const previousOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousScrollBehavior = root.style.scrollBehavior;
    const previousScrollbarGutter = root.style.scrollbarGutter;
    const holdPosition = () => {
      if (window.scrollY !== revealAt) window.scrollTo(0, revealAt);
    };
    const preventScroll = (event) => event.preventDefault();
    const preventScrollKeys = (event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
        event.preventDefault();
      }
    };

    root.style.scrollBehavior = 'auto';
    root.style.scrollbarGutter = 'stable';
    window.scrollTo(0, revealAt);
    root.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.addEventListener('scroll', holdPosition, { passive: true });
    document.addEventListener('wheel', preventScroll, { passive: false, capture: true });
    document.addEventListener('touchmove', preventScroll, { passive: false, capture: true });
    document.addEventListener('keydown', preventScrollKeys, true);

    gsap.timeline({
      onComplete: () => {
        window.removeEventListener('scroll', holdPosition);
        document.removeEventListener('wheel', preventScroll, true);
        document.removeEventListener('touchmove', preventScroll, true);
        document.removeEventListener('keydown', preventScrollKeys, true);
        root.style.overflow = previousOverflow;
        document.body.style.overflow = previousBodyOverflow;
        root.style.scrollBehavior = previousScrollBehavior;
        root.style.scrollbarGutter = previousScrollbarGutter;
        setupMateFlow();
      },
    })
      .to(mateGlow, { autoAlpha: 0.2, duration: 0.4, ease: 'power2.out' }, 0)
      .to(mateFace, { scale: 1, autoAlpha: 0.4, duration: 0.4, ease: 'power2.out' }, 0)
      .to(matePhone, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.4)
      .to(mateCopy, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.8);
  };

  window.addEventListener('scroll', revealMate, { passive: true });
  revealMate();
}

const partnerGlow = document.querySelector('.app-partner__glow');
const partnerCoupon = document.querySelector('.app-partner__coupon');
const partnerPhone = document.querySelector('.app-detail__phone--partner');
const partnerCopy = document.querySelector('.app-detail__copy--partner');
const partnerStores = document.querySelector('.app-partner__stores-mask');

if (appContent && partnerGlow && partnerCoupon && partnerPhone && partnerCopy && partnerStores &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealAt = 5544;
  const root = document.documentElement;
  let hasRevealed = false;

  gsap.set(partnerGlow, { autoAlpha: 0 });
  gsap.set(partnerCoupon, { y: 20, autoAlpha: 0 });
  gsap.set(partnerPhone, { y: 20, autoAlpha: 0 });
  gsap.set(partnerCopy, { y: 16, autoAlpha: 0 });
  gsap.set(partnerStores, { autoAlpha: 0 });

  const revealPartner = () => {
    if (hasRevealed || !mateFlowComplete || window.scrollY < revealAt) return;
    hasRevealed = true;
    window.removeEventListener('scroll', revealPartner);
    window.removeEventListener('app:mate-flow-complete', revealPartner);

    const previousOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousScrollBehavior = root.style.scrollBehavior;
    const previousScrollbarGutter = root.style.scrollbarGutter;
    const impactTitle = document.querySelector('.app-outro h2');
    const previousWillChange = appContent.style.willChange;
    appContent.style.willChange = 'transform';
    let revealComplete = false;
    let advancing = false;
    let lastWheelAt = -Infinity;
    let touchStartY = 0;
    let touchUsed = false;
    const holdPosition = () => {
      if (window.scrollY !== revealAt) window.scrollTo(0, revealAt);
    };
    const removeHold = () => {
      window.removeEventListener('scroll', holdPosition);
      document.removeEventListener('wheel', handleWheel, true);
      document.removeEventListener('touchstart', handleTouchStart, true);
      document.removeEventListener('touchmove', handleTouchMove, true);
      document.removeEventListener('keydown', handleKeydown, true);
      root.style.overflow = previousOverflow;
      document.body.style.overflow = previousBodyOverflow;
      root.style.scrollbarGutter = previousScrollbarGutter;
    };
    const advanceToImpact = () => {
      if (advancing) return;
      advancing = true;
      const titleTop = impactTitle.getBoundingClientRect().top + window.scrollY;
      const targetY = Math.min(
        document.documentElement.scrollHeight - window.innerHeight,
        Math.max(revealAt, titleTop - (window.innerHeight - impactTitle.offsetHeight) / 2),
      );
      const initialY = Number(gsap.getProperty(appContent, 'y')) || 0;
      gsap.to(appContent, {
        y: initialY - (targetY - revealAt),
        duration: 0.4,
        ease: 'power2.in',
        force3D: true,
        onComplete: () => {
          removeHold();
          root.style.scrollBehavior = 'auto';
          window.scrollTo(0, targetY);
          gsap.set(appContent, { y: initialY });
          ScrollTrigger.update();
          appContent.style.willChange = previousWillChange;
          root.style.scrollBehavior = previousScrollBehavior;
        },
      });
    };
    const countScroll = () => {
      if (!revealComplete || advancing) return;
      advanceToImpact();
    };
    const handleWheel = (event) => {
      event.preventDefault();
      if (event.deltaY <= 0) return;
      const now = performance.now();
      const isNewScroll = now - lastWheelAt >= 240;
      lastWheelAt = now;
      if (isNewScroll) countScroll();
    };
    const handleTouchStart = (event) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
      touchUsed = false;
    };
    const handleTouchMove = (event) => {
      event.preventDefault();
      if (touchUsed || (event.touches[0]?.clientY ?? touchStartY) >= touchStartY) return;
      touchUsed = true;
      countScroll();
    };
    const handleKeydown = (event) => {
      if (!['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat && ['ArrowDown', 'PageDown', 'End', ' '].includes(event.key)) countScroll();
    };

    root.style.scrollBehavior = 'auto';
    root.style.scrollbarGutter = 'stable';
    window.scrollTo(0, revealAt);
    root.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.addEventListener('scroll', holdPosition, { passive: true });
    document.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    document.addEventListener('touchstart', handleTouchStart, { passive: true, capture: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false, capture: true });
    document.addEventListener('keydown', handleKeydown, true);

    gsap.timeline({
      onComplete: () => { revealComplete = true; },
    })
      .to(partnerGlow, { autoAlpha: 0.2, duration: 0.4, ease: 'power2.out' }, 0)
      .to(partnerCoupon, { y: 0, autoAlpha: 0.65, duration: 0.4, ease: 'power2.out' }, 0)
      .to(partnerPhone, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.4)
      .to(partnerCopy, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 0.8)
      .to(partnerStores, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 1.2);
  };

  window.addEventListener('scroll', revealPartner, { passive: true });
  window.addEventListener('app:mate-flow-complete', revealPartner);
  revealPartner();
}
