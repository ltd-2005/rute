import { marquee } from '../fx';
import { collections, products, rooms, stories, showrooms, quotes } from '../data';
import { ph, btn, link, barRow, qs, qsa } from '../lib';
import { gsap, ScrollTrigger, Flip, env, SplitText, padMasks } from '../motion';
import { fitText, openStatus, scrubWords, accordion, productCards, filterCards, journalPreview, initAccordions, initJournalPreview } from './shared';
import type { Page } from './types';
import { mountHeroSwitch } from '../hero-switch';

const base = import.meta.env.BASE_URL;

const showcase = [
  { name: 'Joint', img: 2, text: 'Dovetailed by hand and checked against the bench before it leaves Kaivegen.' },
  { name: 'Cloth', img: 6, text: 'Wool from one flock, woven in one mill and tight enough to outlast the frame.' },
  { name: 'Light', img: 7, text: 'Pleated paper shades and warm bulbs, made for the six hours of winter daylight.' },
  { name: 'Grain', img: 48, text: 'Boards are picked by eye, so the grain runs the same way across the whole table.' },
  { name: 'Shelf', img: 15, text: 'Ash uprights and loose shelves you can move. Nothing is glued that you may want to change.' },
];

const shwTile = (t: (typeof showcase)[number], def: boolean) => `<article class="shw__t${def ? ' is-def is-on' : ''}" tabindex="0">
  <div class="shw__m">${ph(t.img, { cls: 'ph--fill', r: 'none', par: 0, ripple: false })}</div>
  <div class="shw__cap"><h3 class="shw__n">${t.name}</h3><p class="shw__d small">${t.text}</p></div>
</article>`;

/** Bento rows: the tile under the pointer grows, the others in its row give way; leaving restores the row's default. */
function showcaseRows(root: HTMLElement) {
  qsa('[data-shw]', root).forEach((row) => {
    const tiles = qsa('.shw__t', row);
    const on = (t: HTMLElement | null) => tiles.forEach((o) => o.classList.toggle('is-on', o === t));
    const def = () => on(tiles.find((o) => o.classList.contains('is-def')) ?? null);
    tiles.forEach((t) => {
      t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(t); });
      t.addEventListener('focus', () => on(t));
      t.addEventListener('click', () => on(t));
    });
    row.addEventListener('pointerleave', (e) => { if ((e as PointerEvent).pointerType === 'mouse') def(); });
    row.addEventListener('focusout', (e) => { if (!row.contains((e as FocusEvent).relatedTarget as Node)) def(); });
  });
}

const layout = [
  // bar span, title column, image column, image options
  { span: 'c34', img: 'c4', ratio: '3/2', r: 'inset' as const, w: '' },
  { span: 'c14', img: 'c34', ratio: '3/2', r: 'inset' as const, w: '' },
  { span: 'c12', img: 'c2', ratio: '4/5', r: 'up' as const, w: '' },
  { span: 'c34', img: 'c34', ratio: '21/9', r: 'left' as const, w: 'inset-x' },
  { span: 'c14', img: 'c4', ratio: '4/5', r: 'inset' as const, w: '' },
  { span: 'c12', img: 'c23', ratio: '3/2', r: 'circle' as const, w: 'inset-x', grow: true },
];

export const home: Page = {
  word: 'Lysvik',
  render() {
    return `
<section class="hero" data-hero data-state="before" aria-label="Introduction">
  <div class="hero__bg">
    <div class="hero__stage">
      <img class="hero__img hero__img--before" src="${base}images/hero-before.webp" alt="A bare room before renovation: stained walls, a worn floor and almost no furniture" width="2688" height="1512" decoding="async" fetchpriority="high" draggable="false" />
      <img class="hero__img hero__img--after" src="${base}images/hero-after.webp" alt="The same room after renovation: bright, furnished and calm" width="2688" height="1512" decoding="async" fetchpriority="high" draggable="false" />
      <canvas class="hero__canvas" data-mask="${base}images/hero-mask.png" aria-hidden="true"></canvas>
    </div>
    <div class="hero__veil"></div>
  </div>
  <div class="hero__switch" role="group" aria-label="Show the room before or after renovation">
    <i class="hero__thumb" aria-hidden="true"></i>
    <button type="button" class="hero__opt" data-state-btn="before" aria-pressed="true">Before</button>
    <button type="button" class="hero__opt" data-state-btn="after" aria-pressed="false">After</button>
  </div>
  <p class="hero__hint mono" aria-hidden="true"><span data-hint>Hover to see it after</span></p>
  <h1 class="hero__word"><span class="sr">RUTE, everyday furniture from Lysvik</span><span class="hero__fit" data-chars data-manual aria-hidden="true">HVERDAG</span></h1>
  <p class="hero__rute" aria-hidden="true"><span class="hero__fit2" data-chars data-manual>RUTE</span></p>
  <div class="hero__foot wrap g4">
    <p class="c1 small" data-lines data-manual>RUTE Møbelverksted<br>Lysvik, since 2009</p>
    <p class="c23 lead hero__lead" data-lines data-manual>Plain furniture for everyday homes, built by 26 people on the west coast and <strong>repaired free for ten years.</strong></p>
    <div class="c4 hero__cta">${btn('See the collections', { href: 'collections.html', cls: 'btn--light' })}</div>
  </div>
</section>

${marquee(['Plain furniture', 4, 'for', 9, 'everyday homes', 14, 'made', 20, 'in Lysvik', 18, 'since 2009', 47], { label: 'RUTE in short', dir: -1, cls: 'mq-s--home' })}
<section class="section idx wrap g4 cloth" aria-label="Collections index">
  <p class="c1 small" data-lines>RUTE × Lysvik<br>Six collections, 55 pieces</p>
  <p class="c2 small idx__sub" data-lines>Ash, oak, pine and birch,<br>wool from one flock,<br>linen from one mill.</p>
  <ol class="c34 idx__list dim">
    ${collections
      .map(
        (c, i) => `<li class="idx__row" data-up><a class="row-link idx__a" href="collections.html#${c.name.toLowerCase()}">
      <span class="small">${c.n}</span>
      <span class="small idx__t" style="--in:${i % 2 ? 1 : 0}"><span class="u">${c.line[0]}</span><br>${c.line[1]}<br>${c.line[2]}</span>
      <span class="small idx__m">from ${c.from} kr</span></a></li>`,
      )
      .join('')}
  </ol>
  <h2 class="c14 h-l idx__state" data-lines>Things you use every day should be made well enough to forget about. We make tables, chairs, shelves and sofas for that kind of forgetting.</h2>
</section>

<section class="lst wrap" aria-label="Collections">
  ${[[0], [1], [2, 3], [4], [5]]
    .map(
      (row) => `<div class="lst__item g4">
      ${row
        .map((i, k) => {
          const c = collections[i];
          const L = layout[i];
          return barRow({ order: k * 2, span: L.span, n: c.n, title: c.line, meta: `${c.count} pieces`, href: `collections.html#${c.name.toLowerCase()}`, grow: L.grow });
        })
        .join('')}
      ${row
        .map((i, k) => {
          const c = collections[i];
          const L = layout[i];
          return `<a style="order:${k * 2 + 1}" class="${L.img} lst__img ${L.w}" id="c-${c.name.toLowerCase()}" href="collections.html#${c.name.toLowerCase()}" data-cursor="Open ${c.name}" aria-label="${c.name} collection">${ph(c.img, { ratio: L.ratio, r: L.r, par: 0.1 })}</a>`;
        })
        .join('')}
    </div>`,
    )
    .join('')}
</section>

<section class="shw wrap" aria-label="Details we care about">
  <div class="shw__row" data-shw data-up>
    ${showcase.slice(0, 3).map((t, i) => shwTile(t, i === 0)).join('')}
  </div>
  <div class="shw__row shw__row--b" data-shw data-up>
    ${showcase.slice(3).map((t, i) => shwTile(t, i === 1)).join('')}
  </div>
</section>

<section class="fall" data-fall aria-label="Furniture is a tool, and good tools last">
  <div class="fall__pin wrap">
    <p class="fall__row"><i class="sq"></i><span class="fw">FURNITURE</span></p>
    <p class="fall__row fall__row--r"><span class="fw">IS JUST</span><i class="sq"></i></p>
    <p class="fall__row"><i class="sq sq--w"></i><span class="fw">A TOOL</span></p>
    <div class="fall__two g4">
      <div class="c2 fall__paper small" aria-hidden="true">${Array.from({ length: 12 }, () => '<i></i>').join('')}<span class="fp1">…but</span><span class="fp2">good tools</span><span class="fp3">last.</span></div>
      <p class="c34 fall__big"><span class="fw">LAST</span></p>
    </div>
    <p class="sr">Furniture is just a tool, but good tools last.</p>
  </div>
</section>

<section class="section rooms-s wrap" aria-label="Rooms">
  <div class="g4 sec-head">
    <h2 class="c12 h-xl" data-chars>Five rooms</h2>
    <p class="c3 small" data-lines>Every piece is drawn for a real room in a real flat. Open a room to see what goes in it.</p>
    <p class="c4 small sec-head__link" data-lines>${link('All rooms', 'rooms.html')}</p>
  </div>
  ${accordion(rooms)}
</section>

<section class="section prods wrap" aria-label="Products">
  <div class="g4 sec-head">
    <h2 class="c12 h-xl" data-chars>Everyday pieces</h2>
    <div class="c34 chips" role="group" aria-label="Filter products" data-up>
      ${['All', 'Seating', 'Storage', 'Tables', 'Lighting'].map((k, i) => `<button class="chip${i ? '' : ' is-on'}" data-filter="${k}" aria-pressed="${i ? 'false' : 'true'}">${k}</button>`).join('')}
    </div>
  </div>
  <div class="cards g4">${productCards(products)}</div>
</section>

<section class="section jrnl wrap" aria-label="Journal">
  <div class="g4 sec-head">
    <h2 class="c12 h-xl" data-chars>Journal</h2>
    <p class="c3 small" data-lines>Notes from the workshop, the forest and the flats our furniture ends up in.</p>
    <p class="c4 small sec-head__link" data-lines>${link('All stories', 'journal.html')}</p>
  </div>
  ${journalPreview(stories)}
</section>

${marquee(['Lysvik', 37, 'Fjellheim', 38, 'Havøy', 39, 'Free coffee', 42, 'Sit on everything', 45, 'Open six days', 3], { label: 'Our showrooms', dir: 1 })}
<section class="section shows wrap glow-host" aria-label="Showrooms">
  <div class="glow"></div>
  <div class="g4 sec-head">
    <h2 class="c12 h-xl" data-chars>Three showrooms</h2>
    <p class="c34 small" data-lines>Sit on everything before you buy it. Every chair and sofa we make is in all three rooms.</p>
  </div>
  <div class="g4 shows__grid">
    ${showrooms
      .map(
        (s, i) => `<a class="c${i + 2} show keep-half" href="showrooms.html" data-up>
      ${ph(s.img, { ratio: i === 1 ? '4/5' : '3/2', r: (['up', 'inset', 'down'] as const)[i], soft: true, par: 0.06 })}
      <span class="show__name lead">${s.name}</span>
      <span class="small mute">${s.role}<br>${s.address}</span>
      <span class="mono show__status" data-open='${JSON.stringify({ h: s.hours, s: s.sat })}'>Checking hours…</span>
    </a>`,
      )
      .join('')}
  </div>
  <blockquote class="g4 quote">
    <p class="c24 h-l" data-lines data-slow>“${quotes[0].q}”</p>
    <footer class="c24 small mute" data-lines>${quotes[0].who}</footer>
  </blockquote>
</section>`;
  },

  mount(root) {
    // Fit HVERDAG to the content width
    const word = qs('.hero__fit', root);
    fitText(word, () => (innerWidth >= 1024 ? innerWidth * 0.66 : innerWidth - 32));
    fitText(qs('.hero__fit2', root), () => (innerWidth >= 1024 ? innerWidth * 0.44 : innerWidth * 0.62));
    mountHeroSwitch(qs('[data-hero]', root));

    // Hero: image deepens and letters lift as you leave
    if (!env.reduced) {
      const hero = qs('[data-hero]', root);
      gsap.to(qs('.hero__stage', hero), { scale: 1.08, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(qs('.hero__veil', hero), { opacity: 0.75, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(qs('.hero__word', hero), { yPercent: -45, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(qs('.hero__rute', hero), { yPercent: 30, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    }

    showcaseRows(root);
    fallScene(root);
    filterCards(root);
    initAccordions(root);
    initJournalPreview(root, stories);
    openStatus(root);
    scrubWords(root);
  },

  intro(root) {
    const hero = qs('[data-hero]', root);
    const stage = qs('.hero__stage', hero);
    if (!env.reduced) {
      gsap.fromTo(stage, { clipPath: 'inset(22% 22% 22% 22%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 2.2, ease: 'expo.out' });
      gsap.fromTo(qs('.hero__bg', hero), { scale: 1.3 }, { scale: 1, duration: 2.5, ease: 'expo.out' });
      gsap.from(qsa('.hero__switch, .hero__hint', hero), { opacity: 0, y: 20, duration: 1.2, ease: 'expo.out', delay: 0.9, stagger: 0.1 });
    }
    playManual(hero);
    if (!env.reduced) gsap.from(qs('.hero__cta', hero), { opacity: 0, y: 40, duration: 1.4, ease: 'expo.out', delay: 0.7 });
  },
};

/** Play manual SplitText reveals inside a block (used by intros). */
export function playManual(scope: HTMLElement, delay = 0.15) {
  if (env.reduced) return;
  qsa('[data-manual][data-chars], [data-manual][data-lines]', scope).forEach((el, i) => {
    const kind = el.hasAttribute('data-chars') ? 'chars' : 'lines';
    SplitText.create(el, {
      type: kind === 'chars' ? 'lines,chars' : 'lines',
      mask: 'lines',
      onSplit: (self) => {
        padMasks(self);
        return gsap.from(kind === 'chars' ? self.chars : self.lines, {
          yPercent: 110,
          duration: kind === 'chars' ? 1.4 : 1,
          ease: 'expo.out',
          stagger: kind === 'chars' ? 0.035 : 0.08,
          delay: delay + i * 0.12,
          onComplete: () => self.masks?.forEach((m) => ((m as HTMLElement).style.overflow = 'visible')),
        });
      },
    });
  });
}

function fallScene(root: HTMLElement) {
  const sec = qs('[data-fall]', root);
  const pin = qs('.fall__pin', sec);
  const words = qsa('.fall__row .fw', sec);
  const big = qs('.fall__big .fw', sec);
  const squares = qsa('.sq', sec);
  const paper = qsa('.fall__paper span', sec);
  const paperBox = qs('.fall__paper', sec);
  if (env.reduced || !env.desktop) {
    sec.classList.add('is-static');
    return;
  }
  const split = words.map((w) => SplitText.create(w, { type: 'chars' }));
  const bigSplit = SplitText.create(big, { type: 'chars', mask: 'chars' });
  padMasks(bigSplit);
  const chars = split.flatMap((s) => s.chars as HTMLElement[]);
  gsap.set(chars, { yPercent: 110, display: 'inline-block' });
  gsap.set(qsa('.fall__row', sec), { overflow: 'clip' });
  gsap.set(bigSplit.chars, { yPercent: 110 });
  gsap.set(paper, { opacity: 0, y: 10 });
  gsap.set(qsa('i', paperBox), { scaleX: 0, transformOrigin: 'left' });
  gsap.set(squares, { scale: 0 });

  const rnd = gsap.utils.random;
  const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=260%', pin, scrub: 0.9 } });
  tl.to(chars, { yPercent: 0, duration: 0.5, ease: 'power3.out', stagger: 0.03 })
    .to(squares, { scale: 1, duration: 0.4, ease: 'power3.out', stagger: 0.1 }, 0.2)
    .add(() => gsap.set(qsa('.fall__row', sec), { overflow: 'visible' }), 1.2)
    .to(
      [...chars, ...squares],
      {
        y: () => rnd(innerHeight * 1.1, innerHeight * 1.7),
        x: () => rnd(-120, 120),
        rotation: () => rnd(-80, 80),
        duration: 1.2,
        ease: 'power2.in',
        stagger: { each: 0.03, from: 'random' },
      },
      1.25,
    )
    .to(qsa('i', paperBox), { scaleX: 1, duration: 0.5, stagger: 0.02, ease: 'power2.out' }, 2.0)
    .to(paper, { opacity: 1, y: 0, duration: 0.3, stagger: 0.2, ease: 'power2.out' }, 2.2)
    .to(bigSplit.chars, { yPercent: 0, duration: 0.6, ease: 'expo.out', stagger: 0.06 }, 2.6)
    .to({}, { duration: 0.4 });
  void Flip;
  void ScrollTrigger;
}

/** The title letters catch a soft glare that follows the pointer. */
