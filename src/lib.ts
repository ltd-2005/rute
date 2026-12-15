import { img, type Img } from './data';
import photos from './photos.json';

export const BASE = import.meta.env.BASE_URL;
export const src = (i: Img) => `${BASE}images/${i.id}.jpg`;

type Photo = { w: number[]; h: number; W: number; lq: string };
const P = photos as Record<string, Photo>;
const set = (n: number, ext: string) =>
  P[n].w.map((w) => `${BASE}images/v/img-${String(n).padStart(2, '0')}-${w}.${ext} ${w}w`).join(', ');
/** <picture> with AVIF and WebP at several widths. `sizes` is set by photos.ts from the real frame width. */
export function picture(n: number, o: { alt?: string; eager?: boolean; sizes?: string; attrs?: string } = {}) {
  const p = P[n];
  const sizes = o.sizes ?? '50vw';
  if (!p) return `<img src="${BASE}images/img-${String(n).padStart(2, '0')}.jpg" alt="${esc(o.alt ?? '')}" loading="lazy" decoding="async">`;
  return `<picture><source type="image/avif" srcset="${set(n, 'avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set(n, 'webp')}" sizes="${sizes}"><img src="${BASE}images/v/img-${String(n).padStart(2, '0')}-${p.w[Math.min(1, p.w.length - 1)]}.webp" sizes="${sizes}" alt="${esc(o.alt ?? '')}" width="${p.W}" height="${p.h}" ${
    o.eager ? 'fetchpriority="high"' : 'loading="lazy"'
  } decoding="async" data-pic${o.attrs ? ' ' + o.attrs : ''}></picture>`;
}

const dims: Record<string, [number, number]> = {
  '16/9': [1920, 1080],
  '3/2': [1500, 1000],
  '4/5': [1200, 1500],
  '1/1': [1000, 1000],
  '21/9': [2100, 900],
};

export interface PhOpts {
  cls?: string;
  ratio?: string; // override frame ratio, image is cropped to fit
  r?: 'inset' | 'up' | 'down' | 'left' | 'right' | 'circle' | 'none';
  par?: number; // parallax strength, 0 to switch off
  cursor?: string; // label shown in the cursor disc
  eager?: boolean;
  ripple?: boolean;
  soft?: boolean; // greyscale until hovered
  sw?: string; // width hint for photos.ts when the frame grows later, e.g. 'acc'
}

/** Image frame. Every image on the site goes through here, so all 50 files are labelled the same way. */
export function ph(n: number, o: PhOpts = {}): string {
  const i = img(n);
  const [w, h] = dims[i.ratio];
  const ratio = o.ratio ?? i.ratio;
  const attrs = [
    `class="ph ${o.soft ? 'ph--soft ' : ''}${o.cls ?? ''}"`,
    `data-img="${o.r ?? 'inset'}"`,
    `data-par="${o.par ?? 0.08}"`,
    o.ripple === false ? '' : 'data-ripple',
    o.cursor ? `data-cursor="${o.cursor}"` : '',
    `style="--r:${ratio};--a:${i.tint[0]};--b:${i.tint[1]}${P[n] ? `;--lq:url(${P[n].lq})` : ''}"`,
    o.sw ? `data-sw="${o.sw}"` : '',
  ].join(' ');
  void w; void h;
  return `<figure ${attrs}>${picture(n, { alt: i.label, eager: o.eager, sizes: o.eager ? '100vw' : undefined })}<i class="ph-dt" aria-hidden="true"></i><figcaption class="ph-cap">${i.id.toUpperCase()} · ${esc(i.label)}</figcaption></figure>`;
}

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const arrow = `<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

/** Pill button with a fill that grows from where the pointer entered and a label that rolls. */
export function btn(label: string, o: { href?: string; cls?: string; decoy?: string } = {}): string {
  const inner = `<span class="roll"><span>${label}</span><span aria-hidden="true">${label}</span></span>${arrow}`;
  const cls = `btn ${o.cls ?? ''}`;
  if (o.href) return `<a class="${cls}" href="${o.href}">${inner}</a>`;
  return `<button type="button" class="${cls}" data-decoy="${o.decoy ?? 'press'}">${inner}</button>`;
}

/** Hairline-underlined text link with the rule sweep from the study. */
export const link = (label: string, href: string, cls = '') => `<a class="u ${cls}" href="${href}">${label}</a>`;

/** Black bar followed by the number / title / meta line. */
export function barRow(o: {
  span: string; // grid column class for the bar, e.g. c14
  n: string;
  title: string[];
  meta: string;
  titleCol?: string;
  grow?: boolean;
  href?: string;
  order?: number;
}): string {
  const title = o.title.map((t) => `<span class="mask-line">${t}</span>`).join('');
  const ttl = o.href ? `<a class="row-link" href="${o.href}"><span class="u">${o.title[0]}</span>${o.title.slice(1).map((t) => `<span class="mask-line">${t}</span>`).join('')}</a>` : title;
  const st = [o.titleCol ? `--tc:${o.titleCol}` : '', o.order !== undefined ? `order:${o.order}` : ''].filter(Boolean).join(';');
  return `<div class="${o.span} barblock"${st ? ` style="${st}"` : ''}>
    <div class="bar" data-bar="${o.grow ? 'grow' : 'in'}"></div>
    <div class="bar-row g4b">
      <span class="num" data-lines>${o.n}</span>
      <span class="ttl" data-lines>${ttl}</span>
      <span class="meta" data-lines>${o.meta}</span>
    </div>
  </div>`;
}

export const qs = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
export const qsa = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  Array.from(r.querySelectorAll(s)) as T[];
