// Collections, Product, Rooms
import { collections, products, rooms, slugOf, productHref } from '../data';
import { details } from '../product-detail';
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
${nextPage('Ask chair', productHref('Ask dining chair'))}`,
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
// One page, twelve products: product.html?p=<slug> picks the content.
const current = () => {
  const slug = new URLSearchParams(location.search).get('p');
  return products.find((p) => slugOf(p.name) === slug) ?? products[0];
};
const kr = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const num = (s: string) => Number(s.replace(/\s/g, ''));

export const product: Page = {
  get word() {
    return current().collection;
  },
  render: () => {
    const p = current();
    const d = details[p.name];
    const idx = products.indexOf(p);
    const next = products[(idx + 1) % products.length];
    const col = collections.find((c) => c.name === p.collection)!;
    const related = d.related.map((n) => products.find((x) => x.name === n)!).filter(Boolean);
    document.title = `${p.name}, RUTE`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', `${d.tagline} ${p.material}. ${p.price} kr.`);
    return `
<section class="pdp wrap g4" data-pdp data-base="${num(p.price)}">
  <div class="c12 pdp__gal">
    <div class="pdp__main">${ph(d.gallery[0], { cls: 'ph--fill', r: 'up', par: 0, eager: true })}</div>
    <div class="pdp__thumbs" role="tablist" aria-label="Pictures">
      ${d.gallery.map((n, i) => `<button class="pdp__th${i === 0 ? ' is-on' : ''}" role="tab" aria-selected="${i === 0}" data-n="${n}" data-i="${i}">${ph(n, { ratio: '1/1', r: 'none', par: 0, ripple: false })}</button>`).join('')}
    </div>
  </div>
  <div class="c34 pdp__info">
    <h1 class="h-xl pdp__name" data-chars data-manual>${p.name}</h1>
    <p class="lead pdp__price" data-up><span data-price>${p.price}</span> kr</p>
    <p class="small mute" data-lines data-manual>${p.kind}, from the ${link(`${p.collection} collection`, `collections.html#${p.collection.toLowerCase()}`)} · ${d.stock}</p>
    <p class="lead pdp__tag" data-lines data-manual>${d.tagline}</p>
    <div class="text-col" data-lines data-manual>${d.intro.map((t) => `<p>${t}</p>`).join('')}</div>
    ${d.options
      .map(
        (o) => `<div class="pdp__opt" data-up>
      <p class="small">${o.label}</p>
      <div class="chips chips--l" role="radiogroup" aria-label="${o.label}">
        ${o.choices.map((c, i) => `<button class="chip${i === 0 ? ' is-on' : ''}" role="radio" aria-checked="${i === 0}" data-opt data-delta="${c.delta}">${c.name}${c.delta > 0 ? `, +${kr(c.delta)} kr` : c.delta < 0 ? `, −${kr(-c.delta)} kr` : ''}</button>`).join('')}
      </div>
    </div>`,
      )
      .join('')}
    <div class="pdp__buy" data-up>
      ${btn('Add to basket', { decoy: 'add', cls: 'btn--solid' })}
      ${btn('See it in a showroom', { href: 'showrooms.html' })}
    </div>
    <div class="spec" data-spec>
      ${d.panels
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
<section class="section wrap" aria-label="Details">
  <div class="g4">${barRow({ span: 'c14', n: '01', title: ['Details', 'Why it is built this way'], meta: `Drawn by ${d.designer}, ${d.year}` })}</div>
  <ol class="g4 pd-feat">
    ${d.highlights.map(([t, x], i) => `<li data-up><span class="mono mute">0${i + 1}</span><h3 class="pd-feat__t">${t}</h3><p class="small">${x}</p></li>`).join('')}
  </ol>
</section>
<section class="section wrap" aria-label="In numbers">
  <div class="g4">${barRow({ span: 'c14', n: '02', title: ['In numbers', p.material], meta: p.dims })}</div>
  <dl class="pd-table">
    ${d.table.map(([k, v]) => `<div data-up><dt class="small mute">${k}</dt><dd>${v}</dd></div>`).join('')}
  </dl>
</section>
<section class="section wrap" aria-label="How it is made">
  <div class="g4">${barRow({ span: 'c14', n: '03', title: ['How it is made', col.wood], meta: `${col.name} collection` })}</div>
  <div class="g4 pd-make">
    <div class="c12">${ph(d.made.img, { ratio: '4/5', r: 'inset', par: 0.1 })}</div>
    <div class="c34 pd-make__t">
      <h2 class="h-xl" data-chars>${d.made.title}</h2>
      <div class="text-col" data-lines>${d.made.text.map((t) => `<p>${t}</p>`).join('')}</div>
      <p class="small">${link('Visit the workshop', 'workshop.html')} · ${link(`More from ${col.name}`, `collections.html#${col.name.toLowerCase()}`)}</p>
    </div>
  </div>
</section>
<section class="section wrap" aria-label="Goes well with">
  <div class="g4 sec-head"><h2 class="c12 h-xl" data-chars>Goes with</h2></div>
  <div class="cards g4">${productCards(related, 4)}</div>
</section>
${nextPage(next.name, productHref(next))}`;
  },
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
    const pdp = qs('[data-pdp]', root);
    const price = qs('[data-price]', root);
    const base = Number(pdp.dataset.base);
    const total = () => base + qsa('[role="radiogroup"]', root).reduce((s, g) => s + Number(qs('.is-on', g)?.dataset.delta ?? 0), 0);
    qsa('[role="radiogroup"]', root).forEach((g) =>
      qsa('[data-opt]', g).forEach((c) =>
        c.addEventListener('click', () => {
          qsa('[data-opt]', g).forEach((o) => {
            o.classList.toggle('is-on', o === c);
            o.setAttribute('aria-checked', String(o === c));
          });
          price.textContent = kr(total());
        }),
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
        return `<a class="spot" href="${productHref(p)}" style="left:${s[0]}%;top:${s[1]}%" aria-label="${p.name}, ${p.price} kr"><i></i><span class="spot__tip small">${p.name}<br><span class="mute">${p.price} kr</span></span></a>`;
      })
      .join('')}
  </div>
  <div class="g4 room__txt">
    <h2 class="c12 h-xl" data-chars>${r.name}</h2>
    <div class="c34"><p class="lead" data-lines>${r.text}</p><ul class="small room__items">${r.items.map((it) => `<li data-up>${link(it, productHref(it))}</li>`).join('')}</ul></div>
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
