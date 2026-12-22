import { gsap, env } from './motion';

/**
 * Hero before/after. The switch picks which photo is the base; hovering (or dragging on touch)
 * opens a soft round window onto the other one under the pointer. Pressing the switch swells
 * that window until it fills the screen, then the two layers trade places invisibly.
 */
export function mountHeroSwitch(hero: HTMLElement) {
  const bg = hero.querySelector<HTMLElement>('.hero__bg')!;
  const btns = [...hero.querySelectorAll<HTMLButtonElement>('[data-state-btn]')];
  const thumb = hero.querySelector<HTMLElement>('.hero__thumb')!;
  const hint = hero.querySelector<HTMLElement>('[data-hint]')!;
  const sw = hero.querySelector<HTMLElement>('.hero__switch')!;
  const s = { r: 0 };
  let state: 'before' | 'after' = 'after';
  let busy = false;
  let inside = false;
  const R = () => Math.max(150, Math.min(innerWidth, innerHeight) * 0.3);
  const full = () => Math.hypot(innerWidth, innerHeight) * 1.1;
  const paint = () => bg.style.setProperty('--r', `${s.r}px`);
  const setX = gsap.quickTo(bg, '--x', { duration: 0.35, ease: 'power3.out', unit: 'px' });
  const setY = gsap.quickTo(bg, '--y', { duration: 0.35, ease: 'power3.out', unit: 'px' });
  gsap.set(bg, { '--x': `${innerWidth / 2}px`, '--y': `${innerHeight / 2}px` });

  const open = (to: number, d = 0.7) => {
    if (env.reduced) { s.r = to; paint(); return; }
    gsap.to(s, { r: to, duration: d, ease: 'expo.out', overwrite: true, onUpdate: paint });
  };
  const label = () => {
    hint.textContent = state === 'after' ? 'Hover to see it before' : 'Hover to see it after';
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stateBtn === state)));
    hero.dataset.state = state;
    thumb.style.transform = `translateX(${state === 'before' ? 0 : 100}%)`;
  };
  label();

  const move = (e: PointerEvent) => {
    if (busy || sw.contains(e.target as Node)) return;
    const r = bg.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (!inside) { inside = true; gsap.set(bg, { '--x': `${x}px`, '--y': `${y}px` }); open(R(), 0.9); }
    setX(x); setY(y);
  };
  const leave = () => { inside = false; if (!busy) open(0, 0.6); };
  hero.addEventListener('pointermove', move);
  hero.addEventListener('pointerdown', move);
  hero.addEventListener('pointerleave', leave);
  hero.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') leave(); });
  sw.addEventListener('pointerenter', () => { if (!busy) open(0, 0.5); inside = false; });

  const flip = (to: 'before' | 'after') => {
    if (to === state || busy) return;
    const b = btns.find((x) => x.dataset.stateBtn === to)!.getBoundingClientRect();
    const r = bg.getBoundingClientRect();
    busy = true;
    thumb.style.transform = `translateX(${to === 'before' ? 0 : 100}%)`;
    gsap.set(bg, { '--x': `${b.left + b.width / 2 - r.left}px`, '--y': `${b.top + b.height / 2 - r.top}px` });
    const done = () => {
      state = to; label();
      s.r = 0; paint(); // the old peek layer is now the base, so nothing jumps
      busy = false; inside = false;
    };
    if (env.reduced) return done();
    gsap.to(s, { r: full(), duration: 1.1, ease: 'expo.inOut', overwrite: true, onUpdate: paint, onComplete: done });
  };
  btns.forEach((b) => b.addEventListener('click', () => flip(b.dataset.stateBtn as 'before' | 'after')));
}
