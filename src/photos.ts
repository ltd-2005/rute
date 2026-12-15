// Photo loading: the first screen first, then everything else before you scroll to it.
// - every photo's `sizes` comes from its real frame width (2x cap, 10% upscale allowed)
// - photos on screen now load at high priority; the rest are held until those are in
// - then anything within two screens loads, and after `load` the rest, nearest first, 3 at a time
// - a photo fades in only once it is decoded, so nothing pops in half-drawn
const HOLD = 'data-hold-srcset';
const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
const saveData = !!conn?.saveData || /2g/.test(conn?.effectiveType || '');
const dpr = () => Math.min(devicePixelRatio || 1, 2);

const frameOf = (img: HTMLImageElement) => (img.closest('.ph, .mq__p, .fst__img') as HTMLElement) || img;
function widthFor(img: HTMLImageElement) {
  const f = frameOf(img);
  if (f.dataset.sw === 'acc') {
    const acc = f.closest('.acc') as HTMLElement | null;
    if (acc && innerWidth > 767) return acc.getBoundingClientRect().width * 0.6;
  }
  return Math.max(f.getBoundingClientRect().width, img.getBoundingClientRect().width, 120);
}
function setSizes(img: HTMLImageElement) {
  if (img.hasAttribute('data-fixed') || img.dataset.sized) return;
  img.dataset.sized = '1';
  const css = Math.round(widthFor(img) * 0.9 * (dpr() / (devicePixelRatio || 1)));
  const v = `${css}px`;
  img.parentElement?.querySelectorAll('source').forEach((s) => (s.sizes = v)); // sources before the img
  img.sizes = v;
}
const els = (img: HTMLImageElement) => [...(img.parentElement?.querySelectorAll('source') ?? []), img] as (HTMLImageElement | HTMLSourceElement)[];
function hold(img: HTMLImageElement) {
  els(img).forEach((el) => {
    if (el.hasAttribute('srcset')) { el.setAttribute(HOLD, el.getAttribute('srcset')!); el.removeAttribute('srcset'); }
  });
  img.dataset.src = img.getAttribute('src') || '';
  img.removeAttribute('src');
}
function release(img: HTMLImageElement) {
  els(img).forEach((el) => {
    if (el.hasAttribute(HOLD)) { el.setAttribute('srcset', el.getAttribute(HOLD)!); el.removeAttribute(HOLD); }
  });
  if (img.dataset.src && !img.getAttribute('src')) img.setAttribute('src', img.dataset.src);
}
const settle = (img: HTMLImageElement) =>
  new Promise<void>((res) => {
    const done = () => (img.naturalWidth && img.decode ? img.decode().then(() => res(), () => res()) : res());
    if (img.complete && img.getAttribute('src')) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', () => res(), { once: true }); }
  });
const jobs = new WeakMap<HTMLImageElement, Promise<void>>();
function fetchNow(img: HTMLImageElement, high = false) {
  let j = jobs.get(img);
  if (j) return j;
  setSizes(img);
  img.fetchPriority = high ? 'high' : 'low';
  img.loading = 'eager';
  release(img);
  j = settle(img);
  jobs.set(img, j);
  return j;
}
const onScreen = (img: HTMLImageElement) => {
  const r = frameOf(img).getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
};

// fade in on load, for every photo, including ones added later (lightbox, product wipes)
// decode first: a photo that shows before it is decoded paints blank for a frame, which reads as a flicker
// the first time its section opens. decode() also keeps it ready for when it scrolls in.
document.addEventListener('load', (e) => {
  const t = e.target as HTMLImageElement;
  if (t.tagName !== 'IMG') return;
  const show = () => t.classList.add('is-in');
  t.decode ? t.decode().then(show, show) : show();
}, true);
document.addEventListener('error', (e) => { const t = e.target as HTMLElement; if (t.tagName === 'IMG') t.classList.add('is-in'); }, true);

/** Call right after the page HTML is inserted, before the browser has laid it out. */
export function primePhotos(root: ParentNode = document) {
  const imgs = [...root.querySelectorAll<HTMLImageElement>('img[data-pic]')];
  imgs.forEach((img) => img.complete && img.naturalWidth && img.classList.add('is-in'));
  const now = imgs.filter(onScreen);
  const rest = imgs.filter((i) => !now.includes(i));
  rest.forEach(hold);
  const first = Promise.race([Promise.all(now.map((i) => fetchNow(i, true))), new Promise((r) => setTimeout(r, 2500))]);
  const near = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      near.unobserve(e.target);
      const img = e.target as HTMLImageElement;
      if (onScreen(img)) fetchNow(img, true); // already in view: no waiting
      else first.then(() => fetchNow(img));
    }),
    { rootMargin: '200% 200% 200% 200%' },
  );
  rest.forEach((i) => near.observe(i));
  if (saveData) return;
  const go = () => {
    const mid = innerHeight / 2;
    const q = rest
      .filter((i) => !jobs.has(i))
      .map((i) => { const r = frameOf(i).getBoundingClientRect(); return { i, d: Math.abs(r.top + r.height / 2 - mid) }; })
      .sort((a, b) => a.d - b.d);
    const next = (): void => { const j = q.shift(); if (j) void fetchNow(j.i).then(() => setTimeout(next, 30)); };
    for (let k = 0; k < 3; k++) next();
  };
  const idle = (f: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(f, { timeout: 600 }) : setTimeout(f, 60));
  first.then(() => (document.readyState === 'complete' ? idle(go) : addEventListener('load', () => idle(go), { once: true })));
}
