// Collections, Product, Rooms
import { collections, products, rooms } from '../data';
import { ph, qs, qsa, barRow, btn, link } from '../lib';
import { gsap, env } from '../motion';
import { pageHead, nextPage, productCards, filterCards, wipeTo } from './shared';
import { introHead } from './about';
import type { Page } from './types';

/* ---------------- Collections ---------------- */
export const collectionsPage: Page = {
  word: 'Collections',
  render: () => `
<section class="phead wrap" data-phead>
  <h1 class="phead__title" data-chars data-manual>Collections</h1>
  <div class="g4 phead__row">
    <p class="c12 lead" data-lines data-manual>Six families of furniture, each named after what it is made of. <strong>Mix them; they were drawn to sit together.</strong></p>
    <p class="c4 small" data-lines data-manual>55 pieces in stock or made to order in 6-8 weeks.</p>
  </div>
  <div class="three phead__three phead__three--tall" data-model="shelf" data-manual data-opts='{"rotY":-0.45,"follow":0.5,"zoom":1.25}'></div>
</section>
<nav class="wrap colnav" aria-label="Jump to a collection">
  <ul class="colnav__in dim">${collections.map((c) => `<li><a class="u" href="#${c.name.toLowerCase()}" data-jump>${c.n} ${c.name}</a></li>`).join('')}</ul>
</nav>
${collections
  .map((c, i) => {
    const items = products.filter((p) => p.collection === c.name);
    const left = i % 2 === 0;
    return `<section class="section wrap col" id="${c.name.toLowerCase()}" aria-label="${c.name}">
    <div class="g4">${barRow({ span: 'c14', n: c.n, title: c.line, meta: `${c.count} pieces · from ${c.from} kr` })}</div>
    <div class="g4 col__body">
      <div class="${left ? 'c12' : 'c34'} col__img">${ph(c.img, { ratio: '4/5', r: (['inset', 'up', 'left', 'circle', 'down', 'right'] as const)[i], par: 0.1, cursor: c.wood })}</div>
      <div class="${left ? 'c34' : 'c12'} col__side">
        <h2 class="h-xxl col__name" data-chars>${c.name}</h2>
        <p class="lead col__wood" data-lines>${c.wood}. ${c.line[1]} ${c.line[2]}.</p>
        <div class="col__cards">${productCards(items, 2)}</div>
      </div>
    </div>
  </section>`;
  })
  .join('')}
${nextPage('Ask chair', 'product.html')}`,
  mount(root) {
    qsa<HTMLAnchorElement>('[data-jump]', root).forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const t = qs(a.getAttribute('href')!);
        import('../motion').then(({ lenis }) => (lenis ? lenis.scrollTo(t, { offset: -80, duration: 1.6 }) : t.scrollIntoView()));
      }),
    );
  },
  intro: introHead,
};

/* ---------------- Product ---------------- */
const gallery = [13, 8, 2, 34];
const specs = [
  ['Dimensions', 'Width 46 cm, depth 52 cm, height 79 cm. Seat height 45 cm. Weight 4.2 kg. Stacks four high.'],
  ['Materials', 'Solid ash from Telemark, oiled. Seat woven by hand from 92 metres of Danish paper cord, or upholstered in Havøy wool.'],
  ['Care', 'Wipe with a damp cloth. Re-oil once a year with the tin we send you. Paper cord can be vacuumed.'],
  ['Delivery', 'In stock in Lysvik. Delivered in 5-10 working days from 490 kr, or collect it free from any showroom.'],
];

export const product: Page = {
  word: 'Ask',
  render: () => `
<section class="pdp wrap g4" data-pdp>
  <div class="c12 pdp__gal">
    <div class="pdp__main" data-cursor="Drag the 3D view below">${ph(gallery[0], { cls: 'ph--fill', r: 'up', par: 0, eager: true })}</div>
    <div class="pdp__thumbs" role="tablist" aria-label="Pictures">
      ${gallery.map((n, i) => `<button class="pdp__th${i === 0 ? ' is-on' : ''}" role="tab" aria-selected="${i === 0}" data-n="${n}" data-i="${i}">${ph(n, { ratio: '1/1', r: 'none', par: 0, ripple: false })}</button>`).join('')}
    </div>
  </div>
  <div class="c34 pdp__info">
    <h1 class="h-xl pdp__name" data-chars data-manual>Ask dining chair</h1>
    <p class="lead" data-lines data-manual>2 450 kr</p>
    <p class="small mute" data-lines data-manual>Seating, from the ${link('Ask collection', 'collections.html#ask')}</p>
    <p class="text-col" data-lines data-manual>A light, stackable dining chair with a steam-bent back rail. Drawn by Ingrid Aasheim in 2013, sold since 2017, and <strong>still the thing people come in for.</strong></p>
    <div class="pdp__opt" data-up>
      <p class="small">Wood</p>
      <div class="chips chips--l" role="radiogroup" aria-label="Wood">
        <button class="chip is-on" role="radio" aria-checked="true" data-opt>Ash</button><button class="chip" role="radio" aria-checked="false" data-opt>Oak, +600 kr</button><button class="chip" role="radio" aria-checked="false" data-opt>Black ash, +300 kr</button>
      </div>
    </div>
    <div class="pdp__opt" data-up>
      <p class="small">Seat</p>
      <div class="chips chips--l" role="radiogroup" aria-label="Seat">
        <button class="chip is-on" role="radio" aria-checked="true" data-opt>Paper cord</button><button class="chip" role="radio" aria-checked="false" data-opt>Havøy wool</button>
      </div>
    </div>
    <div class="pdp__buy" data-up>
      ${btn('Add to basket', { decoy: 'add', cls: 'btn--solid' })}
      ${btn('Sit on one in a showroom', { href: 'showrooms.html' })}
    </div>
    <div class="spec" data-spec>
      ${specs
        .map(
          ([k, v], i) => `<div class="spec__i${i === 0 ? ' is-open' : ''}">
        <button class="spec__b small" aria-expanded="${i === 0}"><span>${k}</span><i class="spec__pm" aria-hidden="true"></i></button>
        <div class="spec__p"><p class="small">${v}</p></div>
      </div>`,
        )
        .join('')}
    </div>
  </div>
</section>
<section class="section wrap viewer" aria-label="The Ask chair in 3D">
  <div class="g4 sec-head"><h2 class="c12 h-xl" data-chars>Turn it around</h2><p class="c34 small" data-lines>Drag the chair to look underneath. The drawing shows the sizes that matter at a table.</p></div>
  <div class="viewer__stage glow-host">
    <div class="glow"></div>
    <div class="three viewer__three" data-model="chair" data-opts='{"rotY":-0.6,"follow":0.25,"drag":true,"autoSpin":0.12,"zoom":1.1,"spot":true,"noFloor":true}'></div>
    <svg class="viewer__dims" viewBox="0 0 400 440" fill="none" stroke="currentColor" stroke-width="1" aria-label="Seat height 45 cm, depth 52 cm, height 79 cm">
      <path data-draw="2.2" d="M70 40 V400 M60 40 H80 M60 400 H80"/>
      <path data-draw="1.8" d="M120 230 V400 M110 230 H130 M110 400 H130"/>
      <path data-draw="1.6" d="M160 420 H360 M160 410 V430 M360 410 V430"/>
      <text x="40" y="220" font-size="12" fill="currentColor" stroke="none" font-family="IBM Plex Mono" transform="rotate(-90 40 220)">79 cm</text>
      <text x="138" y="320" font-size="12" fill="currentColor" stroke="none" font-family="IBM Plex Mono">45</text>
      <text x="245" y="415" font-size="12" fill="currentColor" stroke="none" font-family="IBM Plex Mono">52 cm</text>
    </svg>
  </div>
</section>
<section class="section wrap" aria-label="Goes well with">
  <div class="g4 sec-head"><h2 class="c12 h-xl" data-chars>Goes with</h2></div>
  <div class="cards g4">${productCards([products[4], products[1], products[11], products[6]], 4)}</div>
</section>
${nextPage('Rooms', 'rooms.html')}`,
  mount(root) {
    const main = qs('.pdp__main', root);
    let cur = 0;
    qsa<HTMLButtonElement>('.pdp__th', root).forEach((b) =>
      b.addEventListener('click', () => {
        const i = Number(b.dataset.i);
        if (i === cur) return;
        qsa('.pdp__th', root).forEach((o) => {
          o.classList.toggle('is-on', o === b);
          o.setAttribute('aria-selected', String(o === b));
        });
        wipeTo(main, ph(Number(b.dataset.n), { cls: 'ph--fill', r: 'none', par: 0 }), i > cur ? 1 : -1);
        cur = i;
      }),
    );
    qsa('[role="radiogroup"]', root).forEach((g) =>
      qsa('[data-opt]', g).forEach((c) =>
        c.addEventListener('click', () =>
          qsa('[data-opt]', g).forEach((o) => {
            o.classList.toggle('is-on', o === c);
            o.setAttribute('aria-checked', String(o === c));
          }),
        ),
      ),
    );
    initSpecs(root);
  },
  intro(root) {
    introHeadPdp(root);
  },
};

function introHeadPdp(root: HTMLElement) {
  import('./home').then(({ playManual }) => playManual(qs('.pdp__info', root)));
  if (env.reduced) return;
  const f = qs('.pdp__main .ph', root);
  gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.out' });
  gsap.fromTo(qs('img', f), { scale: 1.3 }, { scale: 1, duration: 2, ease: 'expo.out' });
  gsap.from(qsa('.pdp__th', root), { yPercent: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, delay: 0.4 });
}

/** Expand / collapse panels that animate their real height. */
export function initSpecs(root: ParentNode) {
  qsa('[data-spec]', root).forEach((spec) => {
    const items = qsa('.spec__i', spec);
    items.forEach((it) => {
      const p = qs('.spec__p', it);
      if (!it.classList.contains('is-open')) gsap.set(p, { height: 0 });
      qs('.spec__b', it).addEventListener('click', () => {
        const open = !it.classList.contains('is-open');
        it.classList.toggle('is-open', open);
        qs('.spec__b', it).setAttribute('aria-expanded', String(open));
        gsap.to(p, { height: open ? 'auto' : 0, duration: env.reduced ? 0 : 0.8, ease: 'expo.out', onComplete: () => import('../motion').then(({ ScrollTrigger }) => ScrollTrigger.refresh()) });
        if (open && !env.reduced) gsap.fromTo(p.children, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', delay: 0.1 });
      });
    });
  });
}

/* ---------------- Rooms ---------------- */
const spots: [number, number][][] = [
  [[42, 62], [24, 70], [58, 18]],
  [[38, 66], [72, 40], [86, 58]],
  [[70, 44], [30, 76], [52, 16]],
  [[46, 74], [76, 38]],
  [[44, 60], [62, 78], [20, 40]],
];

export const roomsPage: Page = {
  word: 'Rooms',
  render: () => `
${pageHead({ title: 'Rooms', intro: 'Five rooms in real flats around Lysvik, furnished only with RUTE pieces and the things people already owned.', side: 'Hover the dots to see what is in each picture.' })}
${rooms
  .map(
    (r, i) => `<section class="section wrap room" aria-label="${r.en}">
  <div class="g4">${barRow({ span: 'c14', n: `0${i + 1}`, title: [r.name, r.en], meta: `${r.items.length} pieces` })}</div>
  <div class="room__pic">
    ${ph(r.img, { ratio: '16/9', r: (['inset', 'up', 'circle', 'left', 'down'] as const)[i], par: 0.1, ripple: false })}
    ${spots[i]
      .map((s, k) => {
        const p = products.find((x) => x.name === r.items[k]);
        if (!p) return '';
        return `<a class="spot" href="product.html" style="left:${s[0]}%;top:${s[1]}%" aria-label="${p.name}, ${p.price} kr"><i></i><span class="spot__tip small">${p.name}<br><span class="mute">${p.price} kr</span></span></a>`;
      })
      .join('')}
  </div>
  <div class="g4 room__txt">
    <h2 class="c12 h-xl" data-chars>${r.name}</h2>
    <div class="c34"><p class="lead" data-lines>${r.text}</p><ul class="small room__items">${r.items.map((it) => `<li data-up>${link(it, 'product.html')}</li>`).join('')}</ul></div>
  </div>
</section>`,
  )
  .join('')}
${nextPage('Journal', 'journal.html')}`,
  mount(root) {
    if (env.reduced) return;
    qsa('.room__pic', root).forEach((pic) => {
      gsap.from(qsa('.spot', pic), { scale: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.15, scrollTrigger: { trigger: pic, start: 'top 60%' } });
    });
  },
  intro: introHead,
};

void filterCards;
