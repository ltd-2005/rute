import '@fontsource-variable/schibsted-grotesk/wght.css';
import '@fontsource/ibm-plex-mono/400.css';
import './styles.css';
import './pages.css';
import './fx.css';
import { chrome } from './chrome';
import { pages } from './pages';
import { initScroll, initPointer, initRipple, initDecoys, reveals, ScrollTrigger, env } from './motion';
import { runIntro, initTransitions, initRail, initHeader, initGridlines, initEndExit } from './shell';
import { primePhotos } from './photos';
import { capFit } from './pages/shared';
import { initTextures, initScrollbar, initDecos, initMarquees, initCursorParallax, initKinetic, initFooterStage } from './fx';

const html = document.documentElement;
if (location.search.includes('chips')) html.classList.add('show-chips');
const id = document.body.dataset.page || 'home';
const page = pages[id] ?? pages.home;

const { before, after } = chrome(page.word);
const app = document.getElementById('app')!;
app.innerHTML = `${before}<main id="main" tabindex="-1">${page.render()}</main>${after}`;
const main = document.getElementById('main')!;
primePhotos(app);

// give the browser a turn between start-up stages, so the welcome animation never freezes behind one long task
const yieldNow = (): Promise<void> => {
  const sch = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  return sch?.yield ? sch.yield() : new Promise((r) => setTimeout(r, 0));
};

async function boot() {
  await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 2500))]);
  html.classList.add('ready');
  initTextures();
  await yieldNow();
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
  await yieldNow();
  page.mount?.(main);
  await yieldNow();
  initMarquees(main);
  initFooterStage();
  initKinetic(main);
  initCursorParallax();
  initRail();
  initEndExit();
  await yieldNow();
  ScrollTrigger.refresh();
  runIntro(() => {
    reveals(document);
    page.intro?.(main);
    ScrollTrigger.refresh();
  });
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
    // repeat visits: photos and models come from a local cache (GitHub Pages sends max-age=600)
    try {
      if ('serviceWorker' in navigator && window.top === window && (location.protocol === 'https:' || location.hostname === 'localhost'))
        navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
    } catch (e) { /* storage blocked */ }
  });
  if (env.reduced) html.classList.add('reduced');
}
boot();
