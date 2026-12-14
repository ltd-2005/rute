import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { CustomEase } from 'gsap/CustomEase';
import Lenis from 'lenis';
import { qs, qsa } from './lib';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase);
gsap.config({ force3D: true });
ScrollTrigger.config({ ignoreMobileResize: true });

// Timings measured from the reference (see the study doc).
export const T = {
  imgReveal: 2.2, // clip inset 22% -> 0
  imgEase: 'expo.out',
  imgStart: 'top 97%',
  line: 0.7, // text climbing out of its mask
  lineEase: 'power3.out',
  stagger: 0.035,
  par: 0.6, // parallax scrub smoothing
};

const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
export const env = {
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  fine: matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches,
  desktop: matchMedia('(min-width: 1024px)').matches,
  lowPower: (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || !!nav.connection?.saveData,
};
export const S = () => Math.min(window.innerWidth, 2400) / 1440;

export let lenis: Lenis | null = null;

export function initScroll() {
  if (env.reduced) return;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

/* ------------------------------------------------------------------ */
/* Declarative reveals, run once per page on the page root            */
/* ------------------------------------------------------------------ */
const CLIP: Record<string, [string, string]> = {
  inset: ['inset(22% 22% 22% 22%)', 'inset(0% 0% 0% 0%)'],
  up: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
  down: ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
  left: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'],
  right: ['inset(0% 0% 0% 100%)', 'inset(0% 0% 0% 0%)'],
  circle: ['circle(0% at 50% 60%)', 'circle(80% at 50% 50%)'],
};

/** Give split-text masks room above and below so cap overshoot, accents and descenders never get cut. */
export function padMasks(self: { masks?: Element[] }) {
  self.masks?.forEach((m) => {
    const el = m as HTMLElement;
    el.style.paddingTop = '0.22em';
    el.style.paddingBottom = '0.22em';
    el.style.marginTop = '-0.22em';
    el.style.marginBottom = '-0.22em';
  });
}

export function reveals(root: ParentNode = document) {
  // Text lines climbing out of masks
  qsa('[data-lines]:not([data-manual])', root).forEach((el) => {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    if (env.reduced) return;
    const delay = parseFloat(el.dataset.delay || '0');
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'ln',
      autoSplit: true,
      onSplit: (self) => {
        padMasks(self);
        return gsap.from(self.lines, {
          yPercent: 105,
          duration: el.dataset.slow ? 1.2 : T.line + 0.2,
          ease: el.dataset.slow ? 'expo.out' : T.lineEase,
          stagger: 0.08,
          delay,
          scrollTrigger: el.hasAttribute('data-manual') ? undefined : { trigger: el, start: 'top 92%', once: true },
          paused: el.hasAttribute('data-manual'),
          onComplete: () => self.masks?.forEach((m) => ((m as HTMLElement).style.overflow = 'visible')),
        });
      },
    });
  });

  // Big words: letters climb one by one (35 ms apart, as in the reference header)
  qsa('[data-chars]:not([data-manual])', root).forEach((el) => {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    if (env.reduced) return;
    SplitText.create(el, {
      type: 'lines,chars',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) => {
        padMasks(self);
        return gsap.from(self.chars, {
          yPercent: 110,
          duration: 1.1,
          ease: 'expo.out',
          stagger: T.stagger,
          scrollTrigger: el.hasAttribute('data-manual') ? undefined : { trigger: el, start: 'top 90%', once: true },
          paused: el.hasAttribute('data-manual'),
          onComplete: () => self.masks?.forEach((m) => ((m as HTMLElement).style.overflow = 'visible')),
        });
      },
    });
  });

  // Image frames: open from the centre, settle, then drift with scroll
  qsa('[data-img]', root).forEach((fig) => {
    if (fig.dataset.done) return;
    fig.dataset.done = '1';
    const im = qs<HTMLImageElement>('img', fig);
    const kind = fig.dataset.img || 'inset';
    const p = parseFloat(fig.dataset.par || '0');
    if (env.reduced) return;
    if (kind !== 'none' && CLIP[kind]) {
      const st = { trigger: fig, start: T.imgStart, once: true };
      gsap.fromTo(fig, { clipPath: CLIP[kind][0] }, { clipPath: CLIP[kind][1], duration: T.imgReveal, ease: T.imgEase, scrollTrigger: st });
      gsap.fromTo(im, { scale: 1.32 }, { scale: 1, duration: T.imgReveal + 0.3, ease: T.imgEase, scrollTrigger: st });
      gsap.fromTo(fig, { '--hto': 0.9 }, { '--hto': 0, duration: 1.6, ease: 'power2.out', scrollTrigger: st });
    }
    if (p && im) {
      gsap.fromTo(
        im,
        { yPercent: -p * 45 },
        { yPercent: p * 45, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: T.par } },
      );
    }
  });

  // Section bars
  qsa('[data-bar]', root).forEach((bar) => {
    if (bar.dataset.done) return;
    bar.dataset.done = '1';
    if (env.reduced) return gsap.set(bar, { scaleX: 1 });
    if (bar.dataset.bar === 'grow') {
      gsap.fromTo(bar, { scaleX: 0.5 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: bar, start: 'top bottom', end: 'top 45%', scrub: 0.6 } });
    } else {
      gsap.to(bar, { scaleX: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: bar, start: 'top 95%', toggleActions: 'play none none reverse' } });
    }
  });

  // Hairlines that draw
  qsa('[data-rule]', root).forEach((r) => {
    if (env.reduced) return;
    gsap.from(r, { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: r, start: 'top 95%' } });
  });

  // Blocks that rise in groups
  const up = qsa('[data-up]', root).filter((e) => !e.dataset.done);
  up.forEach((e) => (e.dataset.done = '1'));
  if (env.reduced) gsap.set(up, { opacity: 1, y: 0 });
  else
    ScrollTrigger.batch(up, {
      start: 'top 92%',
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.09, overwrite: true }),
    });

  // Soft-focus fades
  const fades = qsa('[data-fade]', root).filter((e) => !e.dataset.done);
  fades.forEach((e) => (e.dataset.done = '1'));
  if (env.reduced) gsap.set(fades, { opacity: 1, filter: 'blur(0px)' });
  else
    ScrollTrigger.batch(fades, {
      start: 'top 90%',
      onEnter: (b) => gsap.to(b, { opacity: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power2.out', stagger: 0.12 }),
    });

  // Count-ups (final value stays in the HTML)
  qsa('[data-count]', root).forEach((el) => {
    const end = parseFloat(el.dataset.count || '0');
    if (env.reduced) return;
    const o = { v: 0 };
    gsap.to(o, {
      v: end,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('nb-NO')),
    });
  });

  // SVG paths that draw themselves
  qsa<SVGPathElement>('[data-draw]', root).forEach((p) => {
    if (env.reduced) return;
    const len = p.getTotalLength?.() || 1000;
    gsap.fromTo(
      p,
      { strokeDasharray: len, strokeDashoffset: len },
      { strokeDashoffset: 0, duration: parseFloat(p.dataset.draw || '2'), ease: 'power2.inOut', scrollTrigger: { trigger: p.ownerSVGElement || p, start: 'top 85%' } },
    );
  });
}

/* ------------------------------------------------------------------ */
/* Pointer: cursor dot, labelled disc, button fill origin, glow patch  */
/* ------------------------------------------------------------------ */
export function initPointer() {
  // Fill origin for pill buttons works on every pointer type
  document.addEventListener('pointerover', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('.btn');
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--x', `${e.clientX - r.left}px`);
    b.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
  document.addEventListener('pointermove', (e) => {
    const g = (e.target as Element).closest<HTMLElement>('.glow-host');
    if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty('--gx', `${e.clientX - r.left}px`);
    g.style.setProperty('--gy', `${e.clientY - r.top}px`);
  });

  if (!env.fine || env.reduced) return;
  document.documentElement.classList.add('has-cursor');
  const c = document.createElement('div');
  c.className = 'cursor';
  c.innerHTML = '<div class="cursor__dot"></div><span class="cursor__label"></span>';
  document.body.appendChild(c);
  const label = qs('.cursor__label', c);
  // follows the pointer exactly, no easing or lag
  const xTo = gsap.quickSetter(c, 'x', 'px') as (v: number) => void;
  const yTo = gsap.quickSetter(c, 'y', 'px') as (v: number) => void;
  gsap.set(c, { x: innerWidth / 2, y: innerHeight / 2, opacity: 0 });
  window.addEventListener('pointermove', (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
    gsap.to(c, { opacity: 1, duration: 0.3, overwrite: 'auto' });
  });
  document.addEventListener('pointerleave', () => gsap.to(c, { opacity: 0, duration: 0.3 }));
  document.addEventListener('pointerover', (e) => {
    const t = e.target as Element;
    const lab = t.closest<HTMLElement>('[data-cursor]');
    c.classList.toggle('is-label', !!lab);
    if (lab) label.textContent = lab.dataset.cursor || '';
    c.classList.toggle('is-link', !lab && !!t.closest('a, button, [role="button"], label, select'));
  });
}

/* ------------------------------------------------------------------ */
/* Ripple: ink drops along the pointer path that reveal a 20px grid    */
/* inside photos. A 2D rebuild of the reference's WebGL effect:        */
/* drop every 10px of travel, 96px drops, 1.15s fade.                  */
/* ------------------------------------------------------------------ */
export function initRipple() {
  const cv = qs<HTMLCanvasElement>('.ripple');
  if (!cv) return;
  if (!env.fine || env.reduced) {
    cv.remove();
    return;
  }
  const ctx = cv.getContext('2d')!;
  const mask = document.createElement('canvas');
  const mctx = mask.getContext('2d')!;
  let dpr = 1;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, env.lowPower ? 1 : 1.5);
    for (const c of [cv, mask]) {
      c.width = innerWidth * dpr;
      c.height = innerHeight * dpr;
    }
  };
  size();
  window.addEventListener('resize', size);

  type Drop = { x: number; y: number; t: number };
  let drops: Drop[] = [];
  let host: HTMLElement | null = null;
  let last: { x: number; y: number } | null = null;
  let running = false;
  const LIFE = 1150;

  document.addEventListener('pointerover', (e) => {
    const h = (e.target as Element).closest<HTMLElement>('[data-ripple]');
    if (h !== host) last = null;
    host = h;
  });
  window.addEventListener('pointermove', (e) => {
    if (!host) return;
    const p = { x: e.clientX, y: e.clientY };
    if (!last) {
      last = p;
      return;
    }
    if (Math.hypot(p.x - last.x, p.y - last.y) < 10 * S()) return;
    last = p;
    drops.push({ ...p, t: performance.now() });
    if (drops.length > 90) drops.shift();
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  });

  const ease = (a: number) => (a < 0.22 ? 1 - Math.pow(1 - a / 0.22, 3) : 1 - Math.pow((a - 0.22) / 0.78, 2));

  function loop(now: number) {
    drops = drops.filter((d) => now - d.t < LIFE);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (!drops.length || !host) {
      running = false;
      drops = [];
      return;
    }
    const r = host.getBoundingClientRect();
    const s = S();
    // 1. union of hard circles into the mask
    mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mctx.clearRect(0, 0, innerWidth, innerHeight);
    mctx.fillStyle = '#000';
    for (const d of drops) {
      const a = (now - d.t) / LIFE;
      const rad = 48 * s * Math.max(0, ease(a));
      if (rad < 0.5) continue;
      mctx.beginPath();
      mctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
      mctx.fill();
    }
    // 2. paint ground + graph-paper grid inside the photo rect
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(r.left, r.top, r.width, r.height);
    ctx.clip();
    ctx.fillStyle = 'rgba(222,223,217,0.94)';
    ctx.fillRect(r.left, r.top, r.width, r.height);
    ctx.strokeStyle = 'rgba(28,28,26,0.16)';
    ctx.lineWidth = 1;
    const cell = 20 * s;
    ctx.beginPath();
    for (let x = r.left; x < r.right; x += cell) {
      ctx.moveTo(Math.round(x) + 0.5, r.top);
      ctx.lineTo(Math.round(x) + 0.5, r.bottom);
    }
    for (let y = r.top; y < r.bottom; y += cell) {
      ctx.moveTo(r.left, Math.round(y) + 0.5);
      ctx.lineTo(r.right, Math.round(y) + 0.5);
    }
    ctx.stroke();
    ctx.restore();
    // 3. keep only what is inside the drops
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(loop);
  }
}

/* ------------------------------------------------------------------ */
/* Decoy buttons: every action button reacts and goes nowhere          */
/* ------------------------------------------------------------------ */
export function initDecoys() {
  let count = parseInt(sessionStorage.getItem('rute-basket') || '0', 10);
  const paint = () => qsa('[data-basket]').forEach((b) => (b.textContent = String(count)));
  paint();
  document.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-decoy]');
    if (!b) return;
    e.preventDefault();
    b.classList.remove('is-pressed');
    void b.offsetWidth;
    b.classList.add('is-pressed');
    if (b.dataset.decoy === 'add') {
      count++;
      sessionStorage.setItem('rute-basket', String(count));
      paint();
      qsa('[data-basket]').forEach((el) =>
        gsap.fromTo(el, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'expo.out' }),
      );
    }
  });
}

export { gsap, ScrollTrigger, SplitText, Flip };
