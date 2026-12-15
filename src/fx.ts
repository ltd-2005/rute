// Round 2 effects: textures and halftone, the always-on scrollbar, dark sections,
// marquees, cursor and scroll parallax, kinetic type and the footer stage.
import { gsap, ScrollTrigger, env, lenis } from './motion';
import { BASE, qs, qsa, picture } from './lib';

const root = document.documentElement;

/* ------------------------------------------------------------------ */
/* Halftone and grain, drawn once into data URLs and used as masks     */
/* ------------------------------------------------------------------ */
function halftone(w: number, h: number, cell: number, fn: (x: number, y: number) => number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d')!;
  x.fillStyle = '#000';
  for (let j = 0, row = 0; j < h + cell; j += cell * 0.866, row++) {
    for (let i = row % 2 ? cell / 2 : 0; i < w + cell; i += cell) {
      const v = Math.max(0, Math.min(1, fn(i / w, j / h)));
      if (v < 0.02) continue;
      x.beginPath();
      x.arc(i, j, (cell / 2) * Math.sqrt(v) * 1.08, 0, Math.PI * 2);
      x.fill();
    }
  }
  return c.toDataURL('image/png');
}

export function initTextures() {
  const sphere = halftone(420, 420, 12, (u, v) => {
    const dx = u - 0.5, dy = v - 0.5;
    const r = Math.hypot(dx, dy) * 2;
    if (r > 1) return 0;
    // lit from the top left: darker toward the bottom right
    return 0.12 + 0.88 * Math.min(1, (1 - r * 0.25) * (0.35 + (dx + dy + 0.7) * 0.7));
  });
  const ramp = halftone(240, 600, 8, (_u, v) => Math.pow(v, 1.6));
  const dots = halftone(48, 48, 6, () => 0.55);
  root.style.setProperty('--ht-sphere', `url(${sphere})`);
  root.style.setProperty('--ht-ramp', `url(${ramp})`);
  root.style.setProperty('--ht-dots', `url(${dots})`);
  root.style.setProperty('--dither', `url(${bayer()})`);
}

/** An 8x8 ordered-dither (Bayer) screen: one grey per threshold, laid over every photo. */
function bayer() {
  const m = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
    3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
  const c = document.createElement('canvas');
  c.width = c.height = 8;
  const x = c.getContext('2d')!;
  const d = x.createImageData(8, 8);
  m.forEach((t, i) => {
    const v = Math.round(255 * (t + 0.5) / 64);
    d.data.set([v, v, v, 255], i * 4);
  });
  x.putImageData(d, 0, 0);
  return c.toDataURL('image/png');
}

/* ------------------------------------------------------------------ */
/* Scrollbar: drawn by us, so it never disappears and nothing shifts   */
/* ------------------------------------------------------------------ */
export function initScrollbar() {
  const bar = document.createElement('div');
  bar.className = 'sbar';
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<i class="sbar__t"></i>';
  document.body.appendChild(bar);
  const thumb = qs<HTMLElement>('.sbar__t', bar);
  let H = 0, vh = 0, th = 0;
  const measure = () => {
    H = document.documentElement.scrollHeight;
    vh = innerHeight;
    th = Math.max(48, (vh / H) * vh);
    thumb.style.height = `${th}px`;
    update();
  };
  const update = () => {
    const max = Math.max(1, H - vh);
    const y = Math.min(1, Math.max(0, scrollY / max)) * (vh - th);
    thumb.style.transform = `translate3d(0,${y}px,0)`;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', measure);
  new ResizeObserver(measure).observe(document.body);
  measure();

  const go = (y: number) => {
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  };
  let drag = false, offset = 0;
  thumb.addEventListener('pointerdown', (e) => {
    drag = true;
    offset = e.clientY - thumb.getBoundingClientRect().top;
    thumb.setPointerCapture(e.pointerId);
    bar.classList.add('is-drag');
    e.preventDefault();
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!drag) return;
    go(((e.clientY - offset) / (vh - th)) * (H - vh));
  });
  const end = () => { drag = false; bar.classList.remove('is-drag'); };
  thumb.addEventListener('pointerup', end);
  thumb.addEventListener('pointercancel', end);
  bar.addEventListener('pointerdown', (e) => {
    if (e.target === thumb) return;
    go(((e.clientY - th / 2) / (vh - th)) * (H - vh));
  });
}

/* ------------------------------------------------------------------ */
/* Dark sections: the whole page eases into the dark palette           */
/* ------------------------------------------------------------------ */
export function initDark(scope: ParentNode) {
  let on = 0;
  qsa('[data-dark]', scope).forEach((sec) =>
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 55%',
      end: 'bottom 45%',
      onToggle: (self) => {
        on += self.isActive ? 1 : -1;
        root.classList.toggle('is-dark', on > 0);
      },
    }),
  );
}

/* ------------------------------------------------------------------ */
/* Halftone discs behind sections: scroll parallax and cursor parallax */
/* ------------------------------------------------------------------ */
const SKIP = '.hero, .measure, .fall, .growimg, .next, .mq-s, .phead, .gal, [data-dark]';
export function initDecos(scope: HTMLElement) {
  const secs = qsa<HTMLElement>(':scope > section, :scope > article > section', scope).filter((s) => !s.matches(SKIP));
  secs.forEach((sec, i) => {
    if (i % 2) return;
    if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
    const d = document.createElement('div');
    const big = i % 4 === 0;
    d.className = `deco ${i % 4 === 0 ? 'deco--r' : 'deco--l'}`;
    d.setAttribute('aria-hidden', 'true');
    d.style.setProperty('--ds', big ? '36vw' : '24vw');
    d.style.top = `${10 + ((i * 37) % 50)}%`;
    d.innerHTML = '<i></i>';
    sec.prepend(d);
    if (env.reduced) return;
    const sp = (i % 3) - 1 || 0.6;
    gsap.fromTo(d, { y: -sp * 160 }, { y: sp * 160, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    (qs('i', d) as HTMLElement).dataset.px = String(big ? 26 : -18);
  });
}

/* Anything with data-px follows the pointer by that many pixels. */
export function initCursorParallax() {
  if (env.reduced || !env.fine) return;
  const items = qsa<HTMLElement>('[data-px]').map((el) => ({
    d: parseFloat(el.dataset.px || '0'),
    x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' }),
    y: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3.out' }),
  }));
  window.addEventListener(
    'pointermove',
    (e) => {
      const px = e.clientX / innerWidth - 0.5;
      const py = e.clientY / innerHeight - 0.5;
      for (const it of items) {
        it.x(px * it.d * 2);
        it.y(py * it.d * 2);
      }
    },
    { passive: true },
  );
}

/* ------------------------------------------------------------------ */
/* Marquees: words and photo pills; hovered words grow heavier and     */
/* push their neighbours away; scroll speed thickens the type          */
/* ------------------------------------------------------------------ */
export type MqItem = string | number;
export function marquee(items: MqItem[], opts: { dark?: boolean; label: string; dir?: 1 | -1; cls?: string } = { label: '' }) {
  const group = items
    .map((it) =>
      typeof it === 'number'
        ? `<span class="mq__p">${picture(it, { sizes: '160px', attrs: 'data-fixed' })}</span>`
        : `<span class="mq__w">${it}</span>`,
    )
    .join('');
  return `<section class="mq-s${opts.cls ? ` ${opts.cls}` : ''}"${opts.dark ? ' data-dark' : ''} aria-label="${opts.label}">
    <div class="mq" data-mq data-dir="${opts.dir ?? -1}">
      <div class="mq__track"><div class="mq__g">${group}</div><div class="mq__g" aria-hidden="true">${group}</div><div class="mq__g" aria-hidden="true">${group}</div></div>
    </div>
  </section>`;
}

export function initMarquees(scope: ParentNode) {
  qsa<HTMLElement>('[data-mq]', scope).forEach((mq) => {
    const track = qs<HTMLElement>('.mq__track', mq);
    const g = qs<HTMLElement>('.mq__g', mq);
    const base = parseFloat(mq.dataset.dir || '-1');
    let x = 0, dir = base, hover = 0, slow = 1, kw = 0, lastKw = 400, visible = false;
    let w = g.offsetWidth;
    new ResizeObserver(() => (w = g.offsetWidth)).observe(g);
    new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '100px' }).observe(mq);
    mq.addEventListener('pointerenter', () => (hover = 1));
    mq.addEventListener('pointerleave', () => (hover = 0));
    if (env.reduced) return;
    gsap.ticker.add((_t, dt) => {
      if (!visible) return;
      const v = lenis?.velocity ?? 0;
      if (Math.abs(v) > 0.4) dir = Math.sign(v) * base;
      slow += ((hover ? 0.22 : 1) - slow) * 0.08;
      const speed = (70 + Math.min(Math.abs(v) * 40, 900)) * slow;
      x += dir * speed * (dt / 1000);
      if (x <= -w) x += w;
      if (x > 0) x -= w;
      track.style.transform = `translate3d(${x}px,0,0)`;
      // kinetic weight: faster scrolling, heavier letters
      // stepped so the weight is written a few times per gesture, and CSS eases between steps
      const target = Math.min(Math.abs(v) * 28, 360);
      kw += (target - kw) * 0.12;
      const step = 400 + Math.round(kw / 60) * 60;
      if (step !== lastKw) mq.style.setProperty('--kw', String((lastKw = step)));
    });
  });
}

/* ------------------------------------------------------------------ */
/* Kinetic type: big titles stretch as you scroll away from them,      */
/* the next-page word squashes into place as it arrives                */
/* ------------------------------------------------------------------ */
export function initKinetic(scope: ParentNode) {
  if (env.reduced) return;
  qsa<HTMLElement>('.phead__title, .hero__fit, .hero__fit2', scope).forEach((t) => {
    gsap.fromTo(
      t,
      { scaleY: 1 },
      { scaleY: 1.45, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: t, start: 'top 20%', end: 'bottom -40%', scrub: 0.6 } },
    );
  });
  qsa<HTMLElement>('.next__t', scope).forEach((t) => {
    gsap.fromTo(
      t,
      { scaleY: 1.9, transformOrigin: '50% 100%' },
      { scaleY: 1, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'top 55%', scrub: 0.6 } },
    );
  });
}

/* ------------------------------------------------------------------ */
/* Footer stage: a shop shutter rolls up over a slowly moving picture  */
/* ------------------------------------------------------------------ */
export function initFooterStage() {
  const st = qs<HTMLElement>('[data-fst]');
  if (!st) return;
  const img = qs<HTMLElement>('.fst__img img', st);
  const slats = qsa<HTMLElement>('.fst__slats i', st);
  const words = qsa<HTMLElement>('.fst__w', st);
  if (env.reduced) {
    gsap.set(slats, { scaleY: 0 });
    return;
  }
  // continuous slow drift, never still
  gsap.fromTo(img, { scale: 1.12, xPercent: -2.5 }, { scale: 1.22, xPercent: 2.5, duration: 16, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.to(qs('.fst__ht', st), { backgroundPositionX: '240px', duration: 30, ease: 'none', repeat: -1 });
  const tl = gsap.timeline({ scrollTrigger: { trigger: st, start: 'top 85%', end: 'top 5%', scrub: 0.8 } });
  tl.fromTo(slats, { scaleY: 1 }, { scaleY: 0, ease: 'power2.in', stagger: { each: 0.06, from: 'end' }, duration: 0.6 }, 0)
    .fromTo(words[0], { xPercent: -30, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'power3.out', duration: 0.6 }, 0.2)
    .fromTo(words[1], { xPercent: 30, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'power3.out', duration: 0.6 }, 0.3)
    .fromTo(qsa('.fst__info > *', st), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.05, duration: 0.4 }, 0.5);
}
