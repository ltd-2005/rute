// Sitewide audit: finds big text whose glyph ink is cut by an ancestor clip (overflow, clip-path, background-clip:text)
// usage: NODE_PATH=... node scripts/clip-audit.cjs index.html,story.html 1440 900  (needs `npx vite preview --port 4174`)
const { chromium } = require('playwright');
const pages = process.argv[2].split(',');
const [W, H] = [+process.argv[3], +process.argv[4]];
const probe = () => {
  const cv = document.createElement('canvas').getContext('2d');
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const t = n.textContent.trim(); if (!t) continue;
    const el = n.parentElement; const cs = getComputedStyle(el);
    const fs = parseFloat(cs.fontSize); if (fs < 30 || cs.visibility === 'hidden') continue;
    if (el.closest('[aria-hidden="true"]') && !el.closest('.hero')) { /* still check decorative words */ }
    const r = document.createRange(); r.selectNodeContents(n);
    const rects = [...r.getClientRects()].filter((q) => q.width > 1 && q.bottom > 0 && q.top < innerHeight);
    if (!rects.length) continue;
    cv.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    const m = cv.measureText(t);
    const fa = m.fontBoundingBoxAscent, fd = m.fontBoundingBoxDescent;
    for (const q of rects) {
      const k = q.height / (fa + fd);
      const inkTop = q.top + (fa - m.actualBoundingBoxAscent) * k;
      const inkBot = q.top + (fa + m.actualBoundingBoxDescent) * k;
      let a = el;
      while (a && a !== document.documentElement) {
        const s = getComputedStyle(a);
        const clips = s.overflowY !== 'visible' || s.clipPath !== 'none' || s.webkitBackgroundClip === 'text' || s.backgroundClip === 'text';
        if (clips && !/^(MAIN|BODY)$/.test(a.tagName) && !a.classList.contains('pin-spacer')) {
          const b = a.getBoundingClientRect();
          // clip box: padding box (ignore borders), but skip full-section clips taller than 2 lines of text
          if (b.height < q.height * 3 && inkBot > b.top && inkTop < b.bottom) {
            const cutTop = b.top - inkTop, cutBot = inkBot - b.bottom;
            // only rest-state problems: text mostly inside the box but its top or bottom ink sticks out
            const inside = Math.min(inkBot, b.bottom) - Math.max(inkTop, b.top);
            if (inside > (inkBot - inkTop) * 0.8 && (cutTop > 0.5 || (cutBot > 0.5 && !window.__mid)))
              out.push({ text: t.slice(0, 24), fs: Math.round(fs), clipper: (a.className || a.tagName).toString().slice(0, 40), cutTop: +cutTop.toFixed(1), cutBot: +cutBot.toFixed(1) });
          }
        }
        a = a.parentElement;
      }
    }
  }
  return out;
};
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: W, height: H }, ...(W < 600 ? { isMobile: true, hasTouch: true, deviceScaleFactor: 3 } : {}) });
  for (const pg of pages) {
    const p = await ctx.newPage();
    await p.goto('http://localhost:4174/' + pg, { waitUntil: 'load' }); await p.waitForTimeout(4500);
    const total = await p.evaluate(() => document.documentElement.scrollHeight);
    const seen = new Map();
    for (let y = 0; y < total; y += H * 0.5) {
      await p.evaluate((t) => { window.scrollTo(0, t); }, y);
      for (const wait of [350, 1500]) {
        await p.waitForTimeout(wait === 350 ? 350 : 1150); await p.evaluate((m) => (window.__mid = m), wait === 350);
        for (const r of await p.evaluate(probe)) { const key = r.text + '|' + r.clipper; if (!seen.has(key)) seen.set(key, { ...r, y: Math.round(y), when: wait === 350 ? 'mid' : 'rest' }); }
      }
    }
    console.log(`${pg} ${W}x${H}: ${seen.size ? '' : 'clean'}`);
    for (const v of seen.values()) console.log('   ', JSON.stringify(v));
    await p.close();
  }
  await b.close();
})();
