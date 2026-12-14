import '@fontsource-variable/schibsted-grotesk/wght.css';
import '@fontsource/ibm-plex-mono/400.css';
import './styles.css';
import './pages.css';
import './fx.css';
import { chrome } from './chrome';
import { pages } from './pages';
import { initScroll, initPointer, initRipple, initDecoys, reveals, ScrollTrigger, env } from './motion';
import { runIntro, initTransitions, initRail, initHeader, initGridlines } from './shell';
import { mountModels } from './three';
import { capFit } from './pages/shared';
import { initTextures, initScrollbar, initDark, initDecos, initMarquees, initCursorParallax, initKinetic, initFooterStage } from './fx';

const html = document.documentElement;
if (location.search.includes('chips')) html.classList.add('show-chips');
const id = document.body.dataset.page || 'home';
const page = pages[id] ?? pages.home;

const { before, after } = chrome(page.word);
const app = document.getElementById('app')!;
app.innerHTML = `${before}<main id="main" tabindex="-1">${page.render()}</main>${after}`;
const main = document.getElementById('main')!;

async function boot() {
  await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 2500))]);
  html.classList.add('ready');
  initTextures();
  initScroll();
  initScrollbar();
  initGridlines();
  initHeader();
  initTransitions();
  initPointer();
  initRipple();
  initDecoys();
  capFit([...main.querySelectorAll<HTMLElement>(".phead__title, .next__t, [data-capfit]")]);
  initDecos(main);
  mountModels(main);
  page.mount?.(main);
  initMarquees(main);
  initDark(main);
  initFooterStage();
  initKinetic(main);
  initCursorParallax();
  initRail();
  ScrollTrigger.refresh();
  runIntro(() => {
    reveals(document);
    page.intro?.(main);
    ScrollTrigger.refresh();
  });
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (env.reduced) html.classList.add('reduced');
}
boot();
