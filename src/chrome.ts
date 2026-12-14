import { brand, menu, nav, showrooms } from './data';
import { link, btn, BASE } from './lib';

// RUTE logotype on a 23 x 7 module grid. Each rect: [x, y, w, h] in modules.
export const LOGO_W = 23;
export const LOGO_H = 7;
export const LOGO: [number, number, number, number][] = [
  // R
  [0, 0, 1, 7], [1, 0, 3, 1], [4, 1, 1, 2], [1, 3, 3, 1], [3, 4, 1, 1], [4, 5, 1, 2],
  // U
  [6, 0, 1, 6], [10, 0, 1, 6], [7, 6, 3, 1],
  // T
  [12, 0, 5, 1], [14, 1, 1, 6],
  // E
  [18, 0, 1, 7], [19, 0, 4, 1], [19, 3, 3, 1], [19, 6, 4, 1],
];

export function logoRects(): string {
  return LOGO.map(
    ([x, y, w, h]) =>
      `<b style="left:${(x / LOGO_W) * 100}%;top:${(y / LOGO_H) * 100}%;width:${(w / LOGO_W) * 100 + 0.02}%;height:${(h / LOGO_H) * 100 + 0.02}%"></b>`,
  ).join('');
}

export function chrome(pageWord: string): { before: string; after: string } {
  const h = document.documentElement;
  const first = h.classList.contains('first');
  const tx = h.classList.contains('tx');
  const lines = Array.from({ length: 8 }, () => '<i></i>').join('');
  const before = `
<a class="skip" href="#main">Skip to content</a>
<div class="gridlines" aria-hidden="true">${lines}</div>
<div class="pre" aria-hidden="true"${first ? '' : ' style="display:none"'}><div class="pre__bar"></div></div>
<div class="rail${first ? ' is-full' : ''}" aria-hidden="true"><div class="logo">${logoRects()}</div></div>
<div class="panel" aria-hidden="true"${tx ? ' style="visibility:visible"' : ''}><div class="panel__word"><span></span></div></div>
<header class="hdr">
  <div class="hdr__in">
    <a class="hdr__word hdr__word--l" href="index.html" aria-label="RUTE, home"><span>RUTE</span></a>
    <nav class="hdr__nav" aria-label="Main">
      ${nav.map((n) => `<a class="u u--now hide-m" href="${n.href}">${n.label}</a>`).join('')}
      <button class="u u--now" data-menu-open aria-expanded="false" aria-controls="menu">Menu</button>
      <button class="u u--now" data-decoy="basket">Basket (<span data-basket>0</span>)</button>
    </nav>
    <div class="hdr__word hdr__word--r" aria-hidden="true"><span>${pageWord}</span></div>
    <div class="hdr__progress"></div>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Site menu">
  <button class="menu__close u u--now" data-menu-close>Close</button>
  <div class="menu__in">
    <ul class="menu__list dim">
      <li><a href="index.html"><span class="mono">00</span><span>Home</span><span class="mono">Lysvik</span></a></li>
      ${menu.map((m) => `<li><a href="${m.href}"><span class="mono">${m.n}</span><span>${m.label}</span><span class="mono"></span></a></li>`).join('')}
    </ul>
    <div class="menu__side small">
      <p>${brand.full}<br>${brand.address}</p>
      <p>${link(brand.email, 'contact.html')}<br>${brand.phone}</p>
    </div>
  </div>
</div>
<canvas class="ripple" aria-hidden="true"></canvas>`;

  const after = `
<footer class="foot" id="footer">
  <div class="fst" data-fst>
    <div class="fst__frame">
      <div class="fst__img" data-px="16"><img src="${BASE}images/img-44.jpg" alt="Birch and spruce forest above Lysvik" loading="lazy" decoding="async"></div>
      <div class="fst__ht" aria-hidden="true"></div>
      <div class="fst__slats" aria-hidden="true">${Array.from({ length: 9 }, () => '<i></i>').join('')}</div>
    </div>
    <p class="fst__w fst__w1" aria-hidden="true">Come and</p>
    <p class="fst__w fst__w2" aria-hidden="true">sit <strong>on it.</strong></p>
    <p class="sr">Come and sit on it.</p>
    <div class="fst__info small">
      <p class="mono">Kaivegen 14<br>5970 Lysvik</p>
      <p class="mono">Mon-Fri 10:00-18:00<br>Sat 10:00-16:00</p>
      <p class="mono">Free coffee,<br>free parking</p>
      ${btn('Plan a visit', { href: 'showrooms.html', cls: 'btn--light' })}
    </div>
  </div>
  <div class="foot__info wrap g4 small">
    <div class="c1">
      <p class="mute">Write or call</p>
      <p>${link(brand.email, 'contact.html')}<br>${brand.phone}</p>
    </div>
    <div class="c2">
      <p class="mute">Showrooms</p>
      <p>${showrooms.map((s) => `${s.name}, ${s.address.split(', ')[0]}`).join('<br>')}</p>
    </div>
    <div class="c3">
      <p class="mute">Pages</p>
      <p class="foot__links">${menu.slice(0, 6).map((m) => link(m.label, m.href)).join('<br>')}</p>
    </div>
    <div class="c4">
      <p class="mute">More</p>
      <p class="foot__links">${menu.slice(6).map((m) => link(m.label, m.href)).join('<br>')}</p>
    </div>
  </div>
  <div class="foot__end" data-foot-end>
    <div class="foot__logo-m logo" aria-hidden="true">${logoRects()}</div>
  </div>
  <div class="foot__legal mono" aria-hidden="false">
    <span>© 2026 ${brand.full}, ${brand.town}</span><span>Org. nr. 993 214 509</span>
  </div>
</footer>`;
  return { before, after };
}
