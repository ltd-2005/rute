import { marquee } from '../fx';
import type { Product, Room, Story } from '../data';
import { ph, btn, link, qs, qsa, arrow } from '../lib';
import { gsap, ScrollTrigger, Flip, SplitText, env } from '../motion';

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Grow or shrink a single-line word until it fills the width. */
export function fitText(el: HTMLElement, width: () => number) {
  const fit = () => {
    el.style.fontSize = '100px';
    const w = textWidth(el);
    if (!w) return;
    el.style.fontSize = `${(100 * width() * 0.995) / w}px`;
  };
  fit();
  document.fonts?.ready.then(() => {
    fit();
    ScrollTrigger.refresh();
  });
  window.addEventListener('resize', fit);
}

/** Nested page head: huge title climbing in letter by letter, intro text, optional image. */
export function pageHead(o: { title: string; intro: string; side?: string; img?: number; ratio?: string }) {
  return `<section class="phead wrap" data-phead>
    <h1 class="phead__title" data-chars data-manual>${o.title}</h1>
    <div class="g4 phead__row">
      <p class="c12 lead" data-lines data-manual>${o.intro}</p>
      <p class="c4 small" data-lines data-manual>${o.side ?? ''}</p>
    </div>
    ${o.img ? `<div class="phead__img">${ph(o.img, { ratio: o.ratio ?? '21/9', r: 'inset', par: 0.12, eager: true })}</div>` : ''}
  </section>`;
}

/** A giant link to the next page, the bar fills as you hover. */
const MQ_WORDS = ['Ask', 'Made in Lysvik', 'Furu', 'Oiled by hand', 'Eik', 'Repaired for ten years', 'Bjørk', 'Sit on everything', 'Ull', 'Since 2009', 'Lys', '26 people'];
const MQ_PILLS = [2, 5, 13, 16, 19, 21, 23, 33, 49, 36, 43, 46];
/** A marquee of words and photo pills, different for every page. */
export function pageMarquee(seed: string, dark = true) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 997;
  const items: (string | number)[] = [];
  for (let i = 0; i < 6; i++) {
    items.push(MQ_WORDS[(h + i * 2) % MQ_WORDS.length]);
    items.push(MQ_PILLS[(h + i * 5) % MQ_PILLS.length]);
  }
  return marquee(items, { dark, label: 'RUTE in short', dir: h % 2 ? 1 : -1 });
}

export function nextPage(label: string, href: string) {
  return `${pageMarquee(label)}<section class="next wrap" aria-label="Next page">
    <a class="next__a" href="${href}" data-cursor="Go">
      <span class="bar next__bar" data-bar="in"></span>
      <span class="sr">Next page:</span>
      <span class="next__t h-xl" data-chars>${label}</span>
      <span class="next__arrow">${arrow}</span>
    </a>
  </section>`;
}

/* ---------------- Room accordion: panels that expand in and out ---------------- */
export function accordion(rooms: Room[]) {
  return `<div class="acc" data-acc>
    ${rooms
      .map(
        (r, i) => `<div class="acc__item${i === 0 ? ' is-open' : ''}" data-acc-item>
      <button class="acc__btn" aria-expanded="${i === 0}" aria-controls="acc-${i}">
        <span class="mono acc__n">0${i + 1}</span><span class="acc__v">${r.name}</span>
      </button>
      <div class="acc__media">${ph(r.img, { cls: 'ph--fill', r: 'none', par: 0, soft: true, ripple: false, sw: 'acc' })}</div>
      <div class="acc__body" id="acc-${i}">
        <h3 class="h-l">${r.name}</h3>
        <p class="small mute">${r.en}</p>
        <p class="acc__text">${r.text}</p>
        <ul class="small acc__items">${r.items.map((it) => `<li>${it}</li>`).join('')}</ul>
        ${link('See the room', 'rooms.html', 'small')}
      </div>
    </div>`,
      )
      .join('')}
  </div>`;
}

export function initAccordions(root: ParentNode) {
  qsa('[data-acc]', root).forEach((acc) => {
    const items = qsa('[data-acc-item]', acc);
    const open = (it: HTMLElement) => {
      if (it.classList.contains('is-open')) return;
      items.forEach((o) => {
        o.classList.toggle('is-open', o === it);
        qs('.acc__btn', o).setAttribute('aria-expanded', String(o === it));
      });
      if (!env.reduced) {
        const body = qs('.acc__body', it);
        gsap.fromTo(body.children, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05, delay: 0.25 });
      }
    };
    items.forEach((it) => {
      qs('.acc__btn', it).addEventListener('click', () => open(it));
      if (env.fine) it.addEventListener('pointerenter', () => open(it));
    });
  });
}

/* ---------------- Product cards ---------------- */
export function productCards(list: Product[], max = 8) {
  return list
    .slice(0, max)
    .map(
      (p) => `<article class="card keep-half" data-kind="${p.kind}" data-up>
      <a class="card__media" href="product.html" data-cursor="View" aria-label="${p.name}, ${p.price} kr">
        ${ph(p.img, { ratio: '4/5', r: 'up', par: 0, ripple: false })}
        <span class="card__alt" aria-hidden="true">${ph(p.alt, { ratio: '4/5', r: 'none', par: 0, ripple: false })}</span>
      </a>
      <div class="card__meta small"><a class="u" href="product.html">${p.name}</a><span>${p.price} kr</span></div>
      <p class="card__more mono"><span>${p.dims}</span><span>${p.material}</span></p>
      ${btn('Add to basket', { decoy: 'add', cls: 'card__add' })}
    </article>`,
    )
    .join('');
}

export function filterCards(root: ParentNode) {
  qsa('.chips', root).forEach((group) => {
    const scope = group.closest('section')!;
    const cards = qsa('[data-kind]', scope);
    qsa<HTMLButtonElement>('[data-filter]', group).forEach((b) =>
      b.addEventListener('click', () => {
        const k = b.dataset.filter!;
        qsa('[data-filter]', group).forEach((o) => {
          o.classList.toggle('is-on', o === b);
          o.setAttribute('aria-pressed', String(o === b));
        });
        const state = Flip.getState(cards);
        cards.forEach((c) => (c.style.display = k === 'All' || c.dataset.kind === k ? '' : 'none'));
        Flip.from(state, {
          duration: env.reduced ? 0 : 0.8,
          ease: 'expo.out',
          stagger: 0.03,
          absolute: true,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out' }),
          onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.4 }),
          onComplete: () => ScrollTrigger.refresh(),
        });
      }),
    );
  });
}

/* ---------------- Journal list with sticky preview ---------------- */
export function journalPreview(list: Story[]) {
  return `<div class="g4 jp" data-jp>
    <div class="c12 jp__stick" aria-hidden="true">
      <div class="jp__frame">${list.map((s, i) => `<div class="jp__pic${i === 0 ? ' is-on' : ''}">${ph(s.img, { cls: 'ph--fill', r: 'none', par: 0, ripple: false })}</div>`).join('')}</div>
      <p class="mono jp__cap"><span>${list[0].date}</span><span>${list[0].read}</span></p>
    </div>
    <ol class="c34 jp__list dim">
      ${list
        .map(
          (s, i) => `<li data-up><a class="jp__row" href="article.html" data-i="${i}">
        <span class="small">${s.n}</span>
        <span class="jp__t lead">${s.title}</span>
        <span class="small mute jp__d">${s.dek}</span>
        <span class="mono jp__m">${s.date} · ${s.read}</span>
      </a></li>`,
        )
        .join('')}
    </ol>
  </div>`;
}

export function initJournalPreview(root: ParentNode, list: Story[]) {
  qsa('[data-jp]', root).forEach((jp) => {
    const pics = qsa('.jp__pic', jp);
    const cap = qs('.jp__cap', jp);
    let cur = 0;
    const show = (i: number) => {
      if (i === cur) return;
      const next = pics[i];
      pics.forEach((p) => p.classList.remove('is-top'));
      next.classList.add('is-on', 'is-top');
      if (!env.reduced) {
        gsap.fromTo(next, { clipPath: i > cur ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.out' });
        gsap.fromTo(qs('img', next), { scale: 1.2 }, { scale: 1, duration: 1.4, ease: 'expo.out' });
      }
      cur = i;
      cap.innerHTML = `<span>${list[i].date}</span><span>${list[i].read}</span>`;
    };
    qsa<HTMLElement>('.jp__row', jp).forEach((r) => {
      const i = Number(r.dataset.i);
      r.addEventListener('pointerenter', () => show(i));
      r.addEventListener('focus', () => show(i));
    });
  });
}

/* ---------------- Opening hours (Norway time) ---------------- */
export function openStatus(root: ParentNode) {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Oslo' }));
  const day = now.getDay();
  const h = now.getHours() + now.getMinutes() / 60;
  qsa('[data-open]', root).forEach((el) => {
    const o = JSON.parse(el.dataset.open!) as { h: [number, number]; s: [number, number] };
    const span = day === 0 ? null : day === 6 ? o.s : o.h;
    if (span && h >= span[0] && h < span[1]) el.textContent = `Open now, until ${span[1]}:00`;
    else if (span && h < span[0]) el.textContent = `Opens today at ${span[0]}:00`;
    else el.textContent = day === 6 || day === 0 ? `Opens Monday at ${o.h[0]}:00` : `Opens tomorrow at ${(day === 5 ? o.s : o.h)[0]}:00`;
  });
}

/* ---------------- Words that light up as you read ---------------- */
export function scrubWords(root: ParentNode) {
  qsa('[data-scrub]', root).forEach((el) => {
    if (env.reduced) return;
    const s = SplitText.create(el, { type: 'words' });
    gsap.fromTo(s.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });
}

/** Tabs or thumbnails that swap a main image with a directional wipe. */
export function wipeTo(frame: HTMLElement, html: string, dir: 1 | -1) {
  const layer = document.createElement('div');
  layer.className = 'wipe-layer';
  layer.innerHTML = html;
  frame.appendChild(layer);
  const done = () => {
    qsa(':scope > .wipe-layer', frame).forEach((l) => l !== layer && l.remove());
  };
  if (env.reduced) return done();
  gsap.fromTo(layer, { clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.out', onComplete: done });
  gsap.fromTo(qs('img', layer), { scale: 1.25, xPercent: dir * 8 }, { scale: 1, xPercent: 0, duration: 1.4, ease: 'expo.out' });
}

/** Keep a huge one-line title inside its box: never break a word, shrink only when it would overflow. */
export function capFit(els: HTMLElement[]) {
  const run = () =>
    els.forEach((el) => {
      el.style.fontSize = '';
      // measure a plain copy: split text clips its own overflow, so scrollWidth lies
      const cs = getComputedStyle(el);
      const w = textWidth(el);
      const avail = el.clientWidth;
      if (w > avail + 1) el.style.fontSize = `${(parseFloat(cs.fontSize) * avail * 0.985) / w}px`;
    });
  run();
  document.fonts?.ready.then(run);
  window.addEventListener('resize', run);
}

/** Width of an element's text on one line, measured on a plain copy (split text can clip or hide itself). */
export function textWidth(el: HTMLElement) {
  const cs = getComputedStyle(el);
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;left:-99999px;top:0;visibility:hidden;white-space:nowrap';
  probe.style.font = cs.font;
  probe.style.letterSpacing = cs.letterSpacing;
  probe.textContent = (el.textContent || '').trim();
  document.body.append(probe);
  const w = probe.getBoundingClientRect().width;
  probe.remove();
  return w;
}
