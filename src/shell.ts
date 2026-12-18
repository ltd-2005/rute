import { gsap, ScrollTrigger, env, lenis, stopScroll, startScroll, S } from './motion';
import { qs, qsa } from './lib';
import { LOGO } from './chrome';
import { menu } from './data';

const html = document.documentElement;

/* ------------------------------------------------------------------ */
/* Preloader (first visit in a session) and page-to-page panel          */
/* ------------------------------------------------------------------ */
/** resolves when the hero room and couch have been drawn (pages without a hero: at once) */
function heroReady(): Promise<void> {
  if (!document.querySelector('.hero__couch') || (window as unknown as { __heroReady?: boolean }).__heroReady) return Promise.resolve();
  return new Promise((r) => window.addEventListener('hero:ready', () => r(), { once: true }));
}

export function runIntro(onReveal: () => void) {
  const rail = qs('.rail');
  const pre = qs('.pre');
  const panel = qs('.panel');
  const rects = qsa('.rail .logo b');

  if (env.reduced) {
    rail.classList.remove('is-full');
    pre.style.display = 'none';
    panel.style.visibility = 'hidden';
    html.classList.remove('first', 'tx');
    sessionStorage.setItem('rute-seen', '1');
    sessionStorage.removeItem('rute-tx');
    onReveal();
    return;
  }

  if (html.classList.contains('first')) {
    // Logotype assembles like a sliding puzzle, then collapses into the rail.
    sessionStorage.setItem('rute-seen', '1');
    stopScroll();
    const tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        html.classList.remove('first', 'pre-go');
        pre.style.display = 'none';
        startScroll();
      },
    });
    tl.from(rects, {
      xPercent: () => gsap.utils.random(-260, 260, 20),
      yPercent: () => gsap.utils.random(-180, 180, 20),
      scaleX: () => gsap.utils.random(0.2, 1.8),
      scaleY: () => gsap.utils.random(0.2, 1.6),
      duration: 1.5,
      ease: 'power3.inOut',
      stagger: { each: 0.035, from: 'random' },
    })
      .to('.pre__bar', { scaleX: 0.8, duration: 1.7, ease: 'power2.inOut' }, 0)
      .to(rects, { yPercent: (i) => (i % 2 ? 6 : -6), duration: 0.35, ease: 'power2.inOut', yoyo: true, repeat: 1 }, 1.55);
    // hold the finished logo until the hero is fully prepared (shaders, textures, first frames), 9 s at most, then fill the bar and leave
    const HOLD = 2.3;
    tl.addPause(HOLD, () => {
      Promise.race([heroReady(), new Promise((r) => setTimeout(r, 9000))]).then(() => {
        gsap.to('.pre__bar', { scaleX: 1, duration: 0.5, ease: 'power2.out', onComplete: () => { tl.play(); } });
      });
    });
    if (env.desktop) {
      tl.add(() => rail.classList.remove('is-full'), 2.9)
        .fromTo(rail, { width: '100vw' }, { width: () => `${110 * S()}px`, duration: 1.15, ease: 'expo.inOut', clearProps: 'width' }, 2.9);
    } else {
      tl.to(rail, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onComplete: () => { rail.classList.remove('is-full'); gsap.set(rail, { clearProps: 'clipPath' }); } }, 2.9);
    }
    tl.to(pre, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.05, ease: 'expo.inOut' }, 3.0).add(onReveal, 3.35);
    // stay black until the RUTE logo and the fonts are ready, then fade the black away and start
    const fontsIn = Promise.all([
      Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]),
      // a short black beat first, so nothing half-built is ever seen
      new Promise((r) => setTimeout(r, Math.max(0, 700 - performance.now()))),
    ]);
    fontsIn.then(() => requestAnimationFrame(() => {
      html.classList.add('pre-go');
      gsap.delayedCall(0.35, () => tl.play());
    }));
    return;
  }

  rail.classList.remove('is-full');
  pre.style.display = 'none';
  if (html.classList.contains('tx')) {
    // Arriving from another page: the warm grey panel lifts away.
    const word = sessionStorage.getItem('rute-tx') || '';
    qs('.panel__word span').textContent = word;
    sessionStorage.removeItem('rute-tx');
    gsap.set(panel, { visibility: 'visible', clipPath: 'inset(0% 0% 0% 0%)' });
    gsap
      .timeline({ onComplete: () => { html.classList.remove('tx'); gsap.set(panel, { visibility: 'hidden' }); } })
      .to('.panel__word span', { yPercent: -105, duration: 0.5, ease: 'power3.in' }, 0.05)
      .to(panel, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.75, ease: 'power3.inOut' }, 0.25)
      .add(onReveal, 0.45);
    return;
  }
  onReveal();
}

function labelFor(href: string): string {
  const file = href.split('/').pop()?.split('#')[0] || 'index.html';
  if (file === 'index.html' || file === '') return 'RUTE';
  return menu.find((m) => m.href === file)?.label || 'RUTE';
}

export function initTransitions() {
  const panel = qs('.panel');
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const href = a.getAttribute('href') || '';
    if (!/\.html(#.*)?$/.test(href) || href.startsWith('http')) return;
    e.preventDefault();
    const label = labelFor(href);
    if (env.reduced) {
      location.href = href;
      return;
    }
    sessionStorage.setItem('rute-tx', label);
    closeMenu(true);
    stopScroll();
    qs('.panel__word span').textContent = label;
    gsap
      .timeline({ onComplete: () => (location.href = href) })
      .set(panel, { visibility: 'visible', clipPath: 'inset(100% 0% 0% 0%)' })
      .set('.panel__word span', { yPercent: 105 })
      .to(panel, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.inOut' })
      .to('.panel__word span', { yPercent: 0, duration: 0.6, ease: 'power3.out' }, 0.3)
      .to(qsa('.rail .logo b'), { yPercent: (i) => (i % 2 ? 30 : -30), duration: 0.5, ease: 'power2.inOut', stagger: 0.01 }, 0);
  });
  // Back/forward cache: never come back to a covered page
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      gsap.set(panel, { visibility: 'hidden' });
      gsap.set(qsa('.rail .logo b'), { yPercent: 0 });
      startScroll();
    }
  });
}

/* ------------------------------------------------------------------ */
/* Rail: stripes slide with scroll speed; logotype grows back at the end */
/* ------------------------------------------------------------------ */
export function initRail() {
  const rail = qs('.rail');
  const rects = qsa('.rail .logo b');
  if (env.reduced) return;
  const setters = rects.map((r) => gsap.quickTo(r, 'yPercent', { duration: 0.8, ease: 'power3.out' }));
  const dir = LOGO.map((_, i) => ((i * 7) % 5) - 2);
  let lastV = 0;
  lenis?.on('scroll', ({ velocity }: { velocity: number }) => {
    const v = Math.round(gsap.utils.clamp(-40, 40, velocity));
    if (v === lastV) return; // nothing new to tell the stripes
    lastV = v;
    setters.forEach((set, i) => set(v * dir[i] * 0.9));
  });

  const end = qs('[data-foot-end]');
  if (end && env.desktop) {
    gsap.fromTo(
      rail,
      { width: () => `${110 * S()}px` },
      {
        width: () => `${innerWidth}px`,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { trigger: end, start: 'top bottom', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, refreshPriority: -10 },
      },
    );
  }
}

/* ------------------------------------------------------------------ */
/* Page end: everything but the RUTE wordmark slides out to its nearest */
/* screen edge as the last screen arrives (scrubbed, so it comes back)  */
/* ------------------------------------------------------------------ */
export function initEndExit() {
  const end = qs('[data-foot-end]');
  if (!end || env.reduced) return;
  type Edge = 'left' | 'right' | 'top' | 'bottom' | 'up';
  const items: [string, Edge][] = [
    ['.hdr__word--l', 'left'],
    ['.hdr__nav', 'top'],
    ['.hdr__word--r', 'right'],
    ['.hdr__progress', 'top'],
    ['.foot__info .c1', 'left'],
    ['.foot__info .c2', 'left'],
    ['.foot__info .c3', 'right'],
    ['.foot__info .c4', 'right'],
    ['.foot__legal span:first-child', 'bottom'],
    ['.foot__legal span:last-child', 'bottom'],
  ];
  // on phones the footer stage is still on the last screen: it lifts off the top
  if (!env.desktop) items.push(['.fst', 'up']);
  // distance to clear the nearest edge; sideways moves only need the element's x,
  // so footer blocks can be measured wherever the page happens to be scrolled
  const off = (el: Element, edge: Edge) => {
    const r = el.getBoundingClientRect();
    if (edge === 'left') return { x: -(r.right + 40), y: 0 };
    if (edge === 'right') return { x: innerWidth - r.left + 40, y: 0 };
    if (edge === 'top') return { x: 0, y: -(r.bottom + 40) }; // fixed header bars
    if (edge === 'up') return { x: 0, y: -innerHeight * 0.75 }; // a block in the page flow
    return { x: 0, y: r.height + 60 }; // the legal line sits on the bottom edge at the end
  };
  const tl = gsap.timeline({
    defaults: { ease: 'power2.in', duration: 1 },
    scrollTrigger: { trigger: end, start: () => (end.offsetHeight > innerHeight * 0.6 ? 'top 55%' : 'top bottom'), end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, refreshPriority: -11 },
  });
  items.forEach(([sel, edge], i) => {
    qsa(sel).forEach((el) => {
      tl.to(el, { x: () => off(el, edge).x, y: () => off(el, edge).y }, i * 0.04);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Header: reading progress; menu dialog                                */
/* ------------------------------------------------------------------ */
let menuOpen = false;
let lastFocus: HTMLElement | null = null;

export function initHeader() {
  gsap.to('.hdr__progress', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3, refreshPriority: -10 },
  });
  const m = qs('.menu');
  qs('[data-menu-open]').addEventListener('click', openMenu);
  qs('[data-menu-close]').addEventListener('click', () => closeMenu());
  document.addEventListener('keydown', (e) => {
    if (!menuOpen) return;
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'Tab') {
      const f = qsa<HTMLElement>('a, button', m);
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  // Mark the current page in the menu
  const here = location.pathname.split('/').pop() || 'index.html';
  qsa<HTMLAnchorElement>('.menu__list a').forEach((a) => {
    if (a.getAttribute('href') === here) {
      a.setAttribute('aria-current', 'page');
      a.lastElementChild!.textContent = 'You are here';
    }
  });
}

function openMenu() {
  if (menuOpen) return;
  menuOpen = true;
  lastFocus = document.activeElement as HTMLElement;
  stopScroll();
  qs('[data-menu-open]').setAttribute('aria-expanded', 'true');
  const m = qs('.menu');
  gsap.set(m, { visibility: 'visible' });
  gsap
    .timeline()
    .fromTo(m, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: env.reduced ? 0.2 : 0.8, ease: 'expo.inOut' })
    .from(qsa('.menu__list li', m), { yPercent: 60, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.035 }, 0.35)
    .from('.menu__side', { opacity: 0, filter: 'blur(8px)', duration: 0.8 }, 0.5);
  setTimeout(() => qs<HTMLElement>('.menu__close').focus(), 100);
}

export function closeMenu(instant = false) {
  if (!menuOpen) return;
  menuOpen = false;
  qs('[data-menu-open]').setAttribute('aria-expanded', 'false');
  const m = qs('.menu');
  if (instant) {
    gsap.set(m, { visibility: 'hidden' });
    return;
  }
  gsap.to(m, {
    clipPath: 'inset(0% 0% 100% 0%)',
    duration: env.reduced ? 0.2 : 0.7,
    ease: 'expo.inOut',
    onComplete: () => {
      gsap.set(m, { visibility: 'hidden' });
      startScroll();
    },
  });
  lastFocus?.focus();
}

/* Gridlines draw down on load */
export function initGridlines() {
  const lines = qsa('.gridlines i');
  const place = () => {
    const s = S();
    const xs: number[] = [];
    for (let c = 0; c < 4; c++) {
      const l = (110 + c * 330) * s;
      xs.push(l, l + 320 * s);
    }
    lines.forEach((l, i) => (l.style.left = `${Math.round(xs[i])}px`));
  };
  place();
  window.addEventListener('resize', place);
  if (!env.reduced) gsap.from(lines, { scaleY: 0, duration: 1.6, ease: 'expo.inOut', stagger: 0.06, delay: 0.2 });
}

export { ScrollTrigger };
