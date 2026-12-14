// Our story, Workshop, Sustainability
import { timeline, numbers, process, materials, quotes } from '../data';
import { ph, qs, qsa, barRow } from '../lib';
import { gsap, ScrollTrigger, env } from '../motion';
import { pageHead, nextPage, scrubWords } from './shared';
import { playManual } from './home';
import type { Page } from './types';

const introHead = (root: HTMLElement) => {
  playManual(qs('[data-phead]', root));
  qsa<HTMLElement & { _intro?: () => void }>('[data-model][data-manual]', root).forEach((m) => setTimeout(() => m._intro?.(), 400));
};

const numbersRow = () => `<div class="g4 nums">
  ${numbers
    .map(
      (n) => `<div class="num-c keep-half" data-up><span class="bar" data-bar="in"></span>
      <p class="num-v h-xl"><span data-count="${n.v}">${n.v.toLocaleString('nb-NO')}</span>${n.unit}</p>
      <p class="small">${n.label}</p></div>`,
    )
    .join('')}
</div>`;

/* ---------------- Our story ---------------- */
export const story: Page = {
  word: 'Story',
  render: () => `
${pageHead({
  title: 'Since 2009',
  intro: 'RUTE started in a boat shed on the Lysvik harbour with two people, one table saw and <strong class="hl">a waiting list of eleven neighbours.</strong>',
  side: 'Ingrid Aasheim and Tor Brekke still run the workshop. There are 26 of us now.',
  img: 32,
})}
<section class="section wrap g4 founders">
  <div class="c12">${ph(31, { r: 'up', par: 0.1 })}</div>
  <div class="c34 founders__text">
    <h2 class="h-l" data-lines>Two carpenters who got tired of furniture that did not survive a move.</h2>
    <div class="text-col" data-fade>
      <p>Ingrid trained as a boat builder in Risør. Tor spent eight years fitting kitchens in Fjellheim and taking out the ones that had failed. They met over a pile of broken chipboard on a skip.</p>
      <p>The first RUTE table took three weekends and was sold to the harbour master. He still uses it. The rule they set that year has not changed: make it from solid wood, join it so it can be repaired, and price it so a teacher can buy it.</p>
    </div>
    <p class="mono mute">Ingrid Aasheim, design · Tor Brekke, workshop</p>
  </div>
</section>
<section class="section wrap tl" data-tl aria-label="Timeline">
  <div class="g4">
    <div class="c1 tl__stick"><p class="tl__year h-xl" aria-hidden="true"><span>2009</span></p></div>
    <ol class="c24 tl__list">
      ${timeline
        .map(
          (t, i) => `<li class="tl__item" data-year="${t.year}">
        <div class="g4b3">
          ${barRow({ span: 'c14', n: t.year, title: [t.title], meta: `0${i + 1} / 0${timeline.length}` })}
        </div>
        <div class="tl__row">
          <p class="text-col" data-lines>${t.text}</p>
          <div class="tl__img">${ph(t.img, { ratio: i % 2 ? '4/5' : '3/2', r: i % 2 ? 'right' : 'inset', par: 0.08 })}</div>
        </div>
      </li>`,
        )
        .join('')}
    </ol>
  </div>
</section>
<section class="section wrap">${numbersRow()}</section>
<section class="section wrap g4 statement">
  <p class="c14 h-xl" data-lines data-slow>${quotes[1].q}</p>
  <p class="c4 small mute" data-lines>${quotes[1].who}</p>
</section>
${nextPage('Workshop', 'workshop.html')}`,
  mount(root) {
    scrubWords(root);
    const yr = qs('.tl__year', root);
    let cur = '2009';
    qsa('.tl__item', root).forEach((it) => {
      const y = it.dataset.year!;
      const swap = (to: string, dir: number) => {
        if (to === cur) return;
        cur = to;
        if (env.reduced) return void (yr.innerHTML = `<span>${to}</span>`);
        const old = qs('span', yr);
        const n = document.createElement('span');
        n.textContent = to;
        yr.appendChild(n);
        gsap.fromTo(n, { yPercent: 105 * dir }, { yPercent: 0, duration: 0.8, ease: 'expo.out' });
        gsap.to(old, { yPercent: -105 * dir, duration: 0.6, ease: 'power3.in', onComplete: () => old.remove() });
      };
      const idx = qsa('.tl__item', root).indexOf(it);
      ScrollTrigger.create({
        trigger: it,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => swap(y, 1),
        onEnterBack: () => swap(y, -1),
        onLeaveBack: () => idx === 0 || swap(timeline[idx - 1].year, -1),
      });
    });
  },
  intro: introHead,
};

/* ---------------- Workshop ---------------- */
export const workshop: Page = {
  word: 'Workshop',
  render: () => `
<section class="phead wrap" data-phead>
  <h1 class="phead__title" data-chars data-manual>Workshop</h1>
  <div class="g4 phead__row">
    <p class="c12 lead" data-lines data-manual>Every piece is cut, joined and oiled <strong>in one building</strong> on Kaivegen, two minutes from the water.</p>
    <p class="c4 small" data-lines data-manual>Open for visits on the first Saturday of the month, 11:00-14:00.</p>
  </div>
  <div class="three phead__three" data-model="stool" data-manual data-opts='{"rotY":0.4,"follow":0.8,"zoom":1.4,"autoSpin":0.15}'></div>
</section>
<section class="section wrap proc" data-proc aria-label="How a piece is made">
  <div class="g4">
    <div class="c12 proc__stick" aria-hidden="true">
      <div class="proc__frame">${process.map((p, i) => `<div class="proc__pic${i === 0 ? ' is-on is-top' : ''}">${ph(p.img, { cls: 'ph--fill', r: 'none', par: 0 })}</div>`).join('')}</div>
      <div class="proc__line"><i></i></div>
    </div>
    <ol class="c34 proc__list">
      ${process
        .map(
          (p) => `<li class="proc__step">
        <span class="bar" data-bar="in"></span>
        <p class="small proc__n">${p.n}</p>
        <h2 class="h-xl" data-chars>${p.name}</h2>
        <p class="text-col" data-lines>${p.text}</p>
      </li>`,
        )
        .join('')}
    </ol>
  </div>
</section>
<section class="section wrap mats" aria-label="Materials">
  <div class="g4 sec-head"><h2 class="c12 h-xl" data-chars>Four woods</h2><p class="c34 small" data-lines>We use four kinds of timber and nothing tropical. Hover a sample to see where it goes.</p></div>
  <div class="mats__row dim">
    ${materials
      .map(
        (m) => `<div class="mat" tabindex="0" data-up>
      ${ph(m.img, { ratio: '1/1', r: 'circle', par: 0, soft: true })}
      <p class="lead">${m.name} <span class="mute">${m.no}</span></p>
      <p class="small mat__t">${m.text}</p>
    </div>`,
      )
      .join('')}
  </div>
</section>
<section class="growimg" data-grow aria-label="Timber yard">
  <div class="growimg__pin">
    <div class="growimg__frame">${ph(33, { cls: 'ph--fill', r: 'none', par: 0 })}</div>
    <p class="growimg__cap h-xl" aria-hidden="true"><span>2 years</span><span>in the yard</span></p>
  </div>
</section>
${nextPage('Collections', 'collections.html')}`,
  mount(root) {
    // Process: the image swaps as each step reaches the middle
    const pics = qsa('.proc__pic', root);
    let cur = 0;
    qsa('.proc__step', root).forEach((s, i) => {
      ScrollTrigger.create({
        trigger: s,
        start: 'top 60%',
        end: 'bottom 60%',
        onToggle: (st) => {
          if (!st.isActive || i === cur) return;
          const dir = i > cur ? 1 : -1;
          pics.forEach((p) => p.classList.remove('is-top'));
          pics[i].classList.add('is-on', 'is-top');
          if (!env.reduced) {
            gsap.fromTo(pics[i], { clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.out' });
            gsap.fromTo(qs('img', pics[i]), { scale: 1.25 }, { scale: 1, duration: 1.5, ease: 'expo.out' });
          }
          cur = i;
        },
      });
    });
    if (!env.reduced) {
      gsap.from('.proc__line i', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: '[data-proc]', start: 'top 40%', end: 'bottom 70%', scrub: true } });
    }
    growScene(root);
  },
  intro: introHead,
};

/** A column-wide picture that grows to the full screen as you scroll (scales a fixed layer). */
export function growScene(root: HTMLElement) {
  const sec = qs('[data-grow]', root);
  if (!sec) return;
  const frame = qs('.growimg__frame', sec);
  const caps = qsa('.growimg__cap span', sec);
  if (env.reduced) return sec.classList.add('is-static');
  gsap
    .timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=160%', pin: qs('.growimg__pin', sec), scrub: 0.8 } })
    .fromTo(frame, { clipPath: 'inset(26% 34% 26% 34%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 1 })
    .fromTo(qs('img', frame), { scale: 1.3 }, { scale: 1, ease: 'power2.inOut', duration: 1 }, 0)
    .from(caps, { yPercent: 110, duration: 0.4, stagger: 0.1, ease: 'power3.out' }, 0.7);
}

/* ---------------- Sustainability ---------------- */
const sources = [
  ['Ash', 'Telemark and Värmland', '310 km', 'PEFC'],
  ['Oak', 'Vestland, storm-felled and estate trees', '90 km', 'Traced by tree'],
  ['Pine', 'Innlandet', '420 km', 'PEFC'],
  ['Birch', 'Lysvik valley', '12 km', 'Local sawmill'],
  ['Wool', 'One flock on Havøy', '40 km', 'Spun in Fjellheim'],
  ['Linen', 'Ireland, Belfast mill', '1 450 km', 'European Flax'],
];

export const sustainability: Page = {
  word: 'Sustain',
  render: () => `
${pageHead({
  title: 'Slow wood',
  intro: '92% of our wood grows within 600 km of the workshop. Most of the rest is linen, and we are still looking for a closer mill.',
  side: 'Figures from our 2025 report, checked by Vestlandsforsking.',
  img: 44,
  ratio: '21/9',
})}
<section class="section wrap g4 statement">
  <p class="c14 h-xl" data-lines data-slow>The most sustainable chair is <strong class="hl">the one you never have to replace.</strong> So we build for the second owner, and the third.</p>
</section>
<section class="section wrap">${numbersRow()}</section>
<section class="section wrap src" aria-label="Where materials come from">
  <div class="g4 sec-head"><h2 class="c12 h-xl" data-chars>Where it grows</h2><p class="c34 small" data-lines>Every material we buy, where it comes from, and how far it travels to Lysvik.</p></div>
  <div class="src__table dim" role="table" aria-label="Material sources">
    <div class="src__r src__h mono" role="row"><span role="columnheader">Material</span><span role="columnheader">From</span><span role="columnheader">Distance</span><span role="columnheader">Proof</span></div>
    ${sources
      .map(
        (r) => `<div class="src__r" role="row" data-up><span role="cell" class="lead">${r[0]}</span><span role="cell" class="small">${r[1]}</span><span role="cell" class="small">${r[2]}</span><span role="cell" class="small mute">${r[3]}</span><i class="src__fill" style="--w:${Math.min(100, (parseFloat(r[2].replace(' ', '')) / 1450) * 100)}%"></i></div>`,
      )
      .join('')}
  </div>
</section>
<section class="section wrap g4 split">
  <div class="c12">${ph(45, { r: 'down', par: 0.1 })}</div>
  <div class="c34 split__t">
    <h2 class="h-l" data-lines>Offcuts become stools, then firewood, then heat for the workshop.</h2>
    <p class="text-col" data-fade>Pieces longer than 30 cm go to the Bjørk stool line. Shorter ones are sorted for the wood boiler that heats the building from October to April. <strong>Sawdust goes to a farm on Havøy for bedding.</strong></p>
  </div>
</section>
<section class="section wrap g4 split split--r">
  <div class="c12 split__t">
    <h2 class="h-l" data-lines>140 sheep, one farmer, and covers you can wash.</h2>
    <p class="text-col" data-fade>Sigrun Lid keeps the Havøy flock on the hills above the old dairy. The wool is scoured and spun in Fjellheim and woven into a heavy twill that <strong class="hl">takes a 30 degree wash.</strong></p>
  </div>
  <div class="c34">${ph(46, { r: 'left', par: 0.1 })}</div>
</section>
${nextPage('Gallery', 'gallery.html')}`,
  mount(root) {
    scrubWords(root);
    qsa('.src__fill', root).forEach((f) => {
      if (env.reduced) return;
      gsap.from(f, { scaleX: 0, transformOrigin: 'left', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: f.parentElement!, start: 'top 90%' } });
    });
  },
  intro: introHead,
};

export { introHead };
