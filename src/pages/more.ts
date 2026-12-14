// Journal, Article, Services, Showrooms, Gallery, Contact
import { stories, services, faq, showrooms, images, brand, quotes } from '../data';
import { ph, qs, qsa, barRow, btn, link, arrow } from '../lib';
import { gsap, ScrollTrigger, Flip, env, stopScroll, startScroll } from '../motion';
import { pageHead, nextPage, scrubWords, openStatus, wipeTo } from './shared';
import { introHead } from './about';
import { initSpecs } from './shop';
import { playManual } from './home';
import type { Page } from './types';

/* ---------------- Journal ---------------- */
const tags = ['Workshop', 'Homes', 'Materials', 'Homes', 'Workshop', 'Materials'];

export const journal: Page = {
  word: 'Journal',
  render: () => `
${pageHead({ title: 'Journal', intro: 'Notes from the workshop, the forest and the homes our furniture ends up in. <strong>A new story most months.</strong>', side: 'Written by the people who make the furniture.' })}
<section class="section wrap feat" aria-label="Latest story">
  <a class="g4 feat__a" href="article.html" data-cursor="Read">
    <div class="c13">${ph(stories[0].img, { ratio: '16/9', r: 'inset', par: 0.12 })}</div>
    <div class="c4 feat__t">
      <h2 class="h-l" data-lines>${stories[0].title}</h2>
      <p class="small" data-lines>${stories[0].dek}</p>
      <p class="mono mute">${stories[0].date} · ${stories[0].read}</p>
      <span class="u small">Read the story</span>
    </div>
  </a>
</section>
<section class="section wrap jgrid" aria-label="All stories">
  <div class="g4 sec-head">
    <h2 class="c12 h-xl" data-chars>All stories</h2>
    <div class="c34 chips" role="group" aria-label="Filter stories" data-up>${['All', 'Workshop', 'Homes', 'Materials'].map((k, i) => `<button class="chip${i ? '' : ' is-on'}" data-filter="${k}" aria-pressed="${!i}">${k}</button>`).join('')}</div>
  </div>
  <div class="jgrid__in g4">
    ${stories
      .map(
        (s, i) => `<a class="jcard keep-half ${i % 2 ? 'jcard--low' : ''}" href="article.html" data-kind="${tags[i]}" data-up data-cursor="Read">
      ${ph(s.img, { ratio: i % 3 === 1 ? '4/5' : '3/2', r: 'up', par: 0, soft: true })}
      <span class="lead">${s.title}</span>
      <span class="small mute">${s.dek}</span>
      <span class="mono mute">${tags[i]} · ${s.read}</span>
    </a>`,
      )
      .join('')}
  </div>
</section>
${nextPage('Services', 'services.html')}`,
  mount(root) {
    const group = qs('.chips', root);
    const cards = qsa('.jcard', root);
    qsa<HTMLButtonElement>('[data-filter]', group).forEach((b) =>
      b.addEventListener('click', () => {
        const k = b.dataset.filter!;
        qsa('[data-filter]', group).forEach((o) => {
          o.classList.toggle('is-on', o === b);
          o.setAttribute('aria-pressed', String(o === b));
        });
        const st = Flip.getState(cards);
        cards.forEach((c) => (c.style.display = k === 'All' || c.dataset.kind === k ? '' : 'none'));
        Flip.from(st, {
          duration: env.reduced ? 0 : 0.9,
          ease: 'expo.out',
          absolute: true,
          onEnter: (e) => gsap.fromTo(e, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }),
          onLeave: (e) => gsap.to(e, { opacity: 0, duration: 0.3 }),
          onComplete: () => ScrollTrigger.refresh(),
        });
      }),
    );
  },
  intro: introHead,
};

/* ---------------- Article ---------------- */
export const article: Page = {
  word: 'Journal',
  render: () => `
<article class="art">
  <header class="phead wrap" data-phead>
    <h1 class="h-xxl art__title" data-chars data-manual>One oak, eleven tables</h1>
    <div class="g4 phead__row"><p class="c1 mono mute art__meta" data-lines data-manual>${stories[0].date}<br>${stories[0].read}<br>Words by Ingrid Aasheim</p><p class="c23 lead" data-lines data-manual>${stories[0].dek} It took two years to dry and became <strong class="hl">eleven tables, four benches and a door.</strong></p></div>
  </header>
  <section class="growimg growimg--art" data-grow aria-label="The oak">
    <div class="growimg__pin">
      <div class="growimg__frame">${ph(25, { cls: 'ph--fill', r: 'none', par: 0 })}</div>
      <p class="growimg__cap h-xl" aria-hidden="true"><span>180 years</span><span>of growth</span></p>
    </div>
  </section>
  <section class="section wrap g4 art__body">
    <aside class="c1 art__side mono mute">
      <p>Tree: Quercus robur</p><p>Felled: storm Ingunn, Feb 2024</p><p>Logs: 14.2 cubic metres</p><p>Drying: 26 months</p>
    </aside>
    <div class="c23 text-col art__text">
      <p data-fade>The call came from a farmer near Vossestrand the morning after storm Ingunn. An oak that had stood above his fields since the 1840s was lying across the road to the barn. He did not want it to become firewood.</p>
      <p data-fade>We drove up with a borrowed trailer and a chainsaw mill. Tor and two apprentices spent four days cutting the trunk into boards between 32 and 80 millimetres thick, stacking them with spacers so the air could move between them.</p>
      <h2 class="h-l art__h" data-lines>Two winters in the yard</h2>
      <p data-fade>Oak dries at roughly 25 millimetres a year in our climate. The boards sat in the yard on Kaivegen for two winters under a tin roof, then went into the kiln for the last six weeks to bring them down to 8% moisture.</p>
      <p data-fade>Some boards split. Some had iron in them from an old fence the tree had grown around, leaving blue-black streaks through the grain. We kept those for tops.</p>
    </div>
  </section>
  <section class="wrap g4 art__pair">
    <div class="c12">${ph(33, { r: 'up', par: 0.1 })}</div>
    <div class="c34">${ph(35, { r: 'down', par: 0.1, ratio: '3/2' })}</div>
  </section>
  <section class="section wrap g4 statement">
    <p class="c24 h-xl" data-lines data-slow>“Every table from that tree has <strong class="hl">a map of the fence in it.</strong> People ask for the ones with the most streaks.”</p>
    <p class="c24 small mute" data-lines>Tor Brekke, workshop</p>
  </section>
  <section class="section wrap g4 art__body">
    <div class="c23 text-col art__text">
      <h2 class="h-l art__h" data-lines>Who has them now</h2>
      <p data-fade>Eleven households, two kindergartens in Lysvik and the farmer himself, who asked for the first board off the butt end. Every table carries a small brass plate underneath with the farm's name and the date of the storm.</p>
      <p data-fade>We will make one more table from what is left. It will stay in the Lysvik showroom, and you are welcome to eat your lunch at it.</p>
    </div>
  </section>
</article>
<section class="section wrap more" aria-label="More stories">
  <div class="g4">${barRow({ span: 'c14', n: '', title: ['More from the journal'], meta: link('All stories', 'journal.html') })}</div>
  <ol class="more__list dim">${stories
    .slice(1, 4)
    .map((s) => `<li data-up><a href="article.html" class="g4 more__row"><span class="c1 small">${s.n}</span><span class="c23 lead">${s.title}</span><span class="c4 mono mute more__m">${s.date}</span></a></li>`)
    .join('')}</ol>
</section>
${nextPage('Journal', 'journal.html')}`,
  mount(root) {
    scrubWords(root);
    import('./about').then(({ growScene }) => growScene(root));
  },
  intro: introHead,
};

/* ---------------- Services ---------------- */
const steps = ['You order', 'We call to book a two-hour window', 'Two of us carry it in and build it', 'We take the packaging home'];

export const servicesPage: Page = {
  word: 'Services',
  render: () => `
${pageHead({ title: 'Services', intro: 'We deliver, build, repair and re-cover everything we make, and we keep doing it <strong class="hl">for as long as the furniture lasts.</strong>', side: 'Book any service in a showroom, by phone or by email.', img: 40, ratio: '21/9' })}
<section class="section wrap svc" aria-label="What we do">
  <div class="svc__list" data-svc>
    ${services
      .map(
        (s, i) => `<div class="svc__i${i === 0 ? ' is-open' : ''}">
      <span class="bar" data-bar="in"></span>
      <button class="svc__b g4" aria-expanded="${i === 0}">
        <span class="c1 small">${s.n}</span><span class="c23 h-xl svc__n">${s.name}</span><span class="c4 small svc__p">${s.price}<i class="spec__pm" aria-hidden="true"></i></span>
      </button>
      <div class="svc__panel"><div class="g4 svc__in">
        <div class="c12">${ph(s.img, { ratio: '3/2', r: 'none', par: 0 })}</div>
        <div class="c34 svc__t"><p class="lead">${s.text}</p>${btn('Book a time', { decoy: 'press' })}</div>
      </div></div>
    </div>`,
      )
      .join('')}
  </div>
</section>
<section class="section wrap how" data-how aria-label="How delivery works">
  <div class="g4 sec-head"><h2 class="c12 h-xl" data-chars>How delivery works</h2><p class="c34 small" data-lines>Most deliveries between Stavanger and Ålesund are done by our own people.</p></div>
  <div class="how__line"><i class="how__fill"></i></div>
  <ol class="g4 how__steps">${steps.map((s, i) => `<li class="keep-half"><span class="how__dot"></span><span class="mono">0${i + 1}</span><p class="lead">${s}</p></li>`).join('')}</ol>
</section>
<section class="section wrap faq cloth" aria-label="Questions">
  <div class="g4">
    <h2 class="c12 h-xl" data-chars>Questions</h2>
    <div class="c34 spec" data-spec>
      ${faq.map((f) => `<div class="spec__i"><button class="spec__b lead" aria-expanded="false"><span>${f.q}</span><i class="spec__pm" aria-hidden="true"></i></button><div class="spec__p"><p class="text-col">${f.a}</p></div></div>`).join('')}
    </div>
  </div>
</section>
${nextPage('Showrooms', 'showrooms.html')}`,
  mount(root) {
    initSpecs(root);
    // Service rows: one open at a time, height animates
    const items = qsa('.svc__i', root);
    items.forEach((it) => {
      const p = qs('.svc__panel', it);
      if (!it.classList.contains('is-open')) gsap.set(p, { height: 0 });
      qs('.svc__b', it).addEventListener('click', () => {
        const open = !it.classList.contains('is-open');
        items.forEach((o) => {
          const want = o === it ? open : false;
          if (o.classList.contains('is-open') === want) return;
          o.classList.toggle('is-open', want);
          qs('.svc__b', o).setAttribute('aria-expanded', String(want));
          gsap.to(qs('.svc__panel', o), { height: want ? 'auto' : 0, duration: env.reduced ? 0 : 0.9, ease: 'expo.inOut', onComplete: () => ScrollTrigger.refresh() });
          if (want && !env.reduced) {
            gsap.fromTo(qs('.svc__panel .ph', o), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.out', delay: 0.2 });
            gsap.fromTo(qs('.svc__t', o).children, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.3 });
          }
        });
      });
    });
    // Delivery line fills and lights the steps
    const dots = qsa('.how__steps li', root);
    if (env.reduced) return dots.forEach((d) => d.classList.add('is-on'));
    gsap.fromTo('.how__fill', { scaleX: 0 }, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '[data-how]',
        start: 'top 65%',
        end: 'bottom 70%',
        scrub: 0.6,
        onUpdate: (st) => dots.forEach((d, i) => d.classList.toggle('is-on', st.progress >= i / dots.length + 0.02)),
      },
    });
  },
  intro: introHead,
};

/* ---------------- Showrooms ---------------- */
const days = ['Mon-Fri', 'Saturday', 'Sunday'];

export const showroomsPage: Page = {
  word: 'Visit',
  render: () => `
${pageHead({ title: 'Showrooms', intro: 'Three rooms on the coast where you can <strong>sit on everything,</strong> open drawers and talk to the people who made it.', side: 'Free coffee. Free parking in Lysvik and Havøy.' })}
<section class="section wrap g4 map" aria-label="Map">
  <div class="c13 map__box glow-host">
    <div class="glow"></div>
    <svg class="map__svg" viewBox="0 0 1000 620" fill="none" aria-hidden="true">
      <path data-draw="3" stroke="#1c1c1a" stroke-width="1.2" d="M40 80 C120 60 150 140 210 150 S300 90 340 140 S380 260 450 250 S560 170 600 230 S640 360 720 350 S860 260 920 330 S960 470 900 540"/>
      <path data-draw="2.6" stroke="#8f8f88" stroke-width="1" stroke-dasharray="4 6" d="M120 200 C200 260 260 300 280 384 S420 330 550 248 S700 300 760 290"/>
      <path data-draw="2" stroke="#1c1c1a" stroke-width="1" d="M110 200 c20 -30 70 -20 80 10 s-40 50 -80 -10z M150 420 c30 -20 80 -10 90 20 s-50 40 -90 -20z"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path stroke="#e1e1dc" d="M0 ${90 + i * 80} H1000"/>`).join('')}
    </svg>
    ${showrooms.map((s, i) => `<button class="pin" style="left:${s.x * 100}%;top:${s.y * 100}%" data-pin="${i}" aria-label="${s.name}"><i></i><span class="small">${s.name}</span></button>`).join('')}
  </div>
  <div class="c4 map__side">
    <div class="three map__three" data-model="lamp" data-opts='{"rotY":0.3,"follow":0.6,"zoom":1.3}'></div>
    <p class="small">All three showrooms carry every chair and sofa. Tables and wardrobes are shown in at least two sizes.</p>
  </div>
</section>
${showrooms
  .map(
    (s, i) => `<section class="section wrap shr" data-shr="${i}" aria-label="${s.name}">
  <div class="g4">${barRow({ span: 'c14', n: `0${i + 1}`, title: [s.name, s.role], meta: s.address })}</div>
  <div class="g4 shr__body">
    <div class="${i % 2 ? 'c34' : 'c12'}">${ph(s.img, { ratio: '3/2', r: (['inset', 'right', 'up'] as const)[i], par: 0.1 })}</div>
    <div class="${i % 2 ? 'c12' : 'c34'} shr__info">
      <h2 class="h-xxl" data-chars>${s.name}</h2>
      <p class="mono shr__status" data-open='${JSON.stringify({ h: s.hours, s: s.sat })}'>Checking hours…</p>
      <dl class="shr__hours small">${days.map((d, k) => `<div><dt>${d}</dt><dd>${k === 0 ? `${s.hours[0]}:00-${s.hours[1]}:00` : k === 1 ? `${s.sat[0]}:00-${s.sat[1]}:00` : 'Closed'}</dd></div>`).join('')}</dl>
      ${btn('Get directions', { decoy: 'press' })}
    </div>
  </div>
</section>`,
  )
  .join('')}
${nextPage('Sustainability', 'sustainability.html')}`,
  mount(root) {
    openStatus(root);
    qsa<HTMLButtonElement>('.pin', root).forEach((p) =>
      p.addEventListener('click', () => {
        const t = qs(`[data-shr="${p.dataset.pin}"]`, root);
        import('../motion').then(({ lenis }) => (lenis ? lenis.scrollTo(t, { offset: -60, duration: 1.8 }) : t.scrollIntoView()));
      }),
    );
    if (!env.reduced) gsap.from(qsa('.pin', root), { scale: 0, duration: 1, ease: 'back.out(1.7)', stagger: 0.2, scrollTrigger: { trigger: '.map__box', start: 'top 60%' } });
  },
  intro: introHead,
};

/* ---------------- Gallery ---------------- */
const galleryIds = [9, 13, 33, 8, 21, 44, 2, 36, 10, 17, 34, 37, 12, 15, 46, 11, 23, 35, 4, 19, 29, 3, 42, 6, 39, 24, 27, 5, 30, 7];
const kindOf = (n: number) => (n <= 12 || n === 1 ? 'Rooms' : n <= 24 ? 'Pieces' : n <= 36 || n === 42 || n === 45 ? 'Workshop' : 'Places');

export const galleryPage: Page = {
  word: 'Gallery',
  render: () => `
${pageHead({ title: 'Gallery', intro: 'Rooms, pieces, the workshop and the places around it. Click any picture to see it larger.', side: `${galleryIds.length} pictures` })}
<section class="section wrap gal" aria-label="Pictures">
  <div class="chips gal__chips" role="group" aria-label="Filter pictures" data-up>${['All', 'Rooms', 'Pieces', 'Workshop', 'Places'].map((k, i) => `<button class="chip${i ? '' : ' is-on'}" data-filter="${k}" aria-pressed="${!i}">${k}</button>`).join('')}</div>
  <div class="gal__grid">
    ${galleryIds
      .map(
        (n, i) => `<button class="gal__t" data-kind="${kindOf(n)}" data-i="${i}" data-up data-cursor="Open" aria-label="Open picture: ${images[n - 1].label}">
      ${ph(n, { r: 'none', par: 0 })}<span class="mono gal__cap">${String(i + 1).padStart(2, '0')} · ${kindOf(n)}</span></button>`,
      )
      .join('')}
  </div>
</section>
<div class="lb" role="dialog" aria-modal="true" aria-label="Picture viewer" hidden>
  <div class="lb__frame"></div>
  <p class="lb__cap small"></p>
  <p class="lb__count mono"></p>
  <button class="lb__x u u--now small">Close</button>
  <button class="lb__prev" aria-label="Previous picture">${arrow}</button>
  <button class="lb__next" aria-label="Next picture">${arrow}</button>
</div>
${nextPage('Contact', 'contact.html')}`,
  mount(root) {
    const tiles = qsa<HTMLButtonElement>('.gal__t', root);
    const lb = qs('.lb', root);
    const frame = qs('.lb__frame', lb);
    let cur = 0;
    let last: HTMLElement | null = null;
    const visible = () => tiles.filter((t) => t.style.display !== 'none');
    const show = (i: number, dir: 1 | -1) => {
      const list = visible();
      cur = (i + list.length) % list.length;
      const n = galleryIds[Number(list[cur].dataset.i)];
      wipeTo(frame, ph(n, { cls: 'ph--fill', r: 'none', par: 0, ripple: false }), dir);
      qs('.lb__cap', lb).textContent = images[n - 1].label;
      qs('.lb__count', lb).textContent = `${cur + 1} of ${list.length}`;
    };
    const open = (t: HTMLButtonElement) => {
      last = t;
      lb.hidden = false;
      stopScroll();
      gsap.fromTo(lb, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: env.reduced ? 0.1 : 0.8, ease: 'expo.inOut' });
      frame.innerHTML = '';
      show(visible().indexOf(t), 1);
      qs<HTMLButtonElement>('.lb__x', lb).focus();
    };
    const close = () => {
      gsap.to(lb, { clipPath: 'inset(0% 0% 100% 0%)', duration: env.reduced ? 0.1 : 0.7, ease: 'expo.inOut', onComplete: () => { lb.hidden = true; startScroll(); } });
      last?.focus();
    };
    tiles.forEach((t) => t.addEventListener('click', () => open(t)));
    qs('.lb__x', lb).addEventListener('click', close);
    qs('.lb__prev', lb).addEventListener('click', () => show(cur - 1, -1));
    qs('.lb__next', lb).addEventListener('click', () => show(cur + 1, 1));
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(cur + 1, 1);
      if (e.key === 'ArrowLeft') show(cur - 1, -1);
      if (e.key === 'Tab') {
        const f = qsa<HTMLElement>('button', lb);
        const i = f.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    const group = qs('.gal__chips', root);
    qsa<HTMLButtonElement>('[data-filter]', group).forEach((b) =>
      b.addEventListener('click', () => {
        const k = b.dataset.filter!;
        qsa('[data-filter]', group).forEach((o) => {
          o.classList.toggle('is-on', o === b);
          o.setAttribute('aria-pressed', String(o === b));
        });
        const st = Flip.getState(tiles);
        tiles.forEach((t) => (t.style.display = k === 'All' || t.dataset.kind === k ? '' : 'none'));
        Flip.from(st, {
          duration: env.reduced ? 0 : 0.9,
          ease: 'expo.out',
          stagger: 0.015,
          absolute: true,
          onEnter: (e) => gsap.fromTo(e, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'expo.out' }),
          onLeave: (e) => gsap.to(e, { opacity: 0, scale: 0.85, duration: 0.35 }),
          onComplete: () => ScrollTrigger.refresh(),
        });
      }),
    );
  },
  intro: introHead,
};

/* ---------------- Contact ---------------- */
export const contact: Page = {
  word: 'Contact',
  render: () => `
<section class="phead wrap g4 ct" data-phead>
  <div class="c12 ct__l">
    <h1 class="phead__title ct__title" data-chars data-manual>Hei.</h1>
    <p class="lead" data-lines data-manual>Ask about a piece, book a repair or tell us what broke. <strong>A person in the workshop answers within one working day.</strong></p>
    <div class="ct__lines small" data-up>
      <p>${link(brand.email, 'contact.html')}</p>
      <p>${brand.phone}<br><span class="mute">Mon-Fri 09:00-16:00</span></p>
      <p>${brand.full}<br>${brand.address}</p>
    </div>
  </div>
  <form class="c34 form" novalidate aria-label="Send us a message" data-form>
    <div class="form__f" data-up><input id="f-name" name="name" autocomplete="name" placeholder=" " /><label for="f-name">Your name</label><i></i></div>
    <div class="form__f" data-up><input id="f-mail" name="email" type="email" autocomplete="email" placeholder=" " /><label for="f-mail">Email</label><i></i></div>
    <fieldset class="form__topic" data-up>
      <legend class="small">What is it about?</legend>
      <div class="chips chips--l">${['A piece', 'Delivery', 'Repair', 'New covers', 'Something else'].map((t, i) => `<label class="chip${i ? '' : ' is-on'}"><input class="sr" type="radio" name="topic" ${i ? '' : 'checked'} />${t}</label>`).join('')}</div>
    </fieldset>
    <div class="form__f form__f--ta" data-up><textarea id="f-msg" name="message" rows="5" placeholder=" "></textarea><label for="f-msg">Message</label><i></i></div>
    <div class="form__go" data-up>${btn('Send message', { decoy: 'press', cls: 'btn--solid' })}<p class="small mute">We use your details only to answer you.</p></div>
  </form>
</section>
<section class="section wrap g4 ct__shows" aria-label="Showrooms">
  ${showrooms
    .map(
      (s, i) => `<a class="c${i + 2} keep-half ct__s" href="showrooms.html" data-up>${ph(s.img, { ratio: '4/5', r: (['up', 'down', 'up'] as const)[i], par: 0, soft: true })}<span class="lead">${s.name}</span><span class="small mute">${s.address}</span><span class="mono oak" data-open='${JSON.stringify({ h: s.hours, s: s.sat })}'>Checking hours…</span></a>`,
    )
    .join('')}
  <p class="c1 small ct__q" data-lines>“${quotes[2].q}”<br><span class="mute">${quotes[2].who}</span></p>
</section>
${nextPage('Our story', 'story.html')}`,
  mount(root) {
    openStatus(root);
    qsa('.form__topic .chip', root).forEach((c) =>
      c.addEventListener('click', () => qsa('.form__topic .chip', root).forEach((o) => o.classList.toggle('is-on', o === c))),
    );
  },
  intro(root) {
    playManual(qs('[data-phead]', root));
  },
};
