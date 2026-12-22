import { gsap, env } from './motion';

/**
 * Hero before / after.
 *
 * The switch picks the base photo. The pointer "warms" an invisible grid laid over the image, and the
 * other photo shows wherever that warmth beats a noisy threshold, so the edge is organic and fades back
 * after the pointer leaves (WebGL2). Fallbacks: a soft round window on a 2D canvas without WebGL2, and a
 * single still patch with reduced motion. The two photos and the difference mask must share one framing.
 */

type Which = 'before' | 'after';

const GW = 440, GH = 214; // grid laid over the image
const FOCUS_Y = 0.45; // same as object-position: 50% 45%

const VS = `#version 300 es
void main(){ vec2 p = vec2(float((gl_VertexID<<1)&2), float(gl_VertexID&2)); gl_Position = vec4(p*2.-1., 0., 1.); }`;

const FS = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D uBase, uOther, uMask, uGridT;
uniform vec2 uRes, uOff, uSize; uniform float uTime; uniform ivec2 uGrid;
out vec4 outColor;
uvec2 pcg2d(uvec2 v){ v=v*1664525u+1013904223u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; return v; }
float hash(ivec2 p){ return float(pcg2d(uvec2(p+ivec2(32768))).x)/4294967295.; }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); ivec2 q=ivec2(i);
  return mix(mix(hash(q),hash(q+ivec2(1,0)),f.x), mix(hash(q+ivec2(0,1)),hash(q+ivec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int k=0;k<4;k++){ s+=a*vnoise(p); p*=2.03; a*=.5; } return s/.9375; }
float cellAt(ivec2 c){ c=clamp(c,ivec2(0),uGrid-1); return texelFetch(uGridT,c,0).r; }
vec4 bs(float t){ float t2=t*t, t3=t2*t; return vec4(1.-3.*t+3.*t2-t3, 4.-6.*t2+3.*t3, 1.+3.*t+3.*t2-3.*t3, t3)/6.; }
float growAt(vec2 uv){
  vec2 q=uv*vec2(uGrid)-.5; ivec2 i0=ivec2(floor(q)); vec2 f=q-vec2(i0); vec4 wx=bs(f.x), wy=bs(f.y); float s=0.;
  for(int j=0;j<4;j++) for(int i=0;i<4;i++) s+=wy[j]*wx[i]*cellAt(i0+ivec2(i-1,j-1));
  return s; }
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y);
  vec2 uv = (p-uOff)/uSize;
  vec3 base = texture(uBase,uv).rgb;
  float mk = texture(uMask,uv).r;
  float g = growAt(uv);
  // slow, smooth noise so the edge flows like a liquid instead of fraying
  float n = .86*fbm(uv*vec2(9.,4.4)+vec2(uTime*.025,uTime*.015)) + .14*fbm(uv*vec2(34.,17.)-vec2(0.,uTime*.02));
  const vec3 L = vec3(.3,.59,.11);
  float th = -.05 + .95*n - .2*mk;
  float d = g - th;
  vec2 gr = vec2(dFdx(d), dFdy(d));
  float gl = length(gr);
  vec2 nrm = gl > 1e-6 ? gr/gl : vec2(0.);
  // meniscus: a soft band just inside the edge that bends the photo underneath like a lens
  float band = smoothstep(0.,.025,d) * (1. - smoothstep(.025,.11,d));
  vec3 other = texture(uOther, uv - nrm*band*vec2(.0045,.008)).rgb;
  float m = smoothstep(-.012, .075, d);
  m *= smoothstep(.005,.05,g);
  vec3 col = mix(base, other, m);
  band *= smoothstep(.005,.05,g);
  // thin shaded rim and a glossy highlight from the upper left
  col *= 1. - .1*band;
  float spec = pow(max(dot(nrm, normalize(vec2(-.55,-.85))), 0.), 4.) * band;
  col += spec*smoothstep(.1,.5,mk)*.3*vec3(1.,.99,.96);
  outColor = vec4(col,1.);
}`;

const load = (src: string) =>
  new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });

export function mountHeroSwitch(hero: HTMLElement) {
  const canvas = hero.querySelector<HTMLCanvasElement>('.hero__canvas')!;
  const imgs = {
    before: hero.querySelector<HTMLImageElement>('.hero__img--before')!,
    after: hero.querySelector<HTMLImageElement>('.hero__img--after')!,
  };
  const maskSrc = canvas.dataset.mask!;
  const btns = [...hero.querySelectorAll<HTMLButtonElement>('[data-state-btn]')];
  const thumb = hero.querySelector<HTMLElement>('.hero__thumb')!;
  const hint = hero.querySelector<HTMLElement>('[data-hint]')!;
  const sw = hero.querySelector<HTMLElement>('.hero__switch')!;

  let state: Which = 'before';
  let flipping = false;
  let onFlipped: (() => void) | null = null;
  const other = (w: Which): Which => (w === 'before' ? 'after' : 'before');

  const label = () => {
    hint.textContent = state === 'before' ? 'Hover to see it after' : 'Hover to see it before';
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stateBtn === state)));
    hero.dataset.state = state;
    thumb.style.transform = `translateX(${state === 'before' ? 0 : 100}%)`;
  };
  label();

  // geometry, repeating object-fit: cover with the same focus as the CSS
  let W = 1, H = 1, dpr = 1, ox = 0, oy = 0, dw = 1, dh = 1, IW = 2688, IH = 1512;
  const touch = matchMedia('(hover: none)').matches;
  const geometry = () => {
    dpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
    W = Math.max(2, Math.round(canvas.clientWidth * dpr));
    H = Math.max(2, Math.round(canvas.clientHeight * dpr));
    canvas.width = W;
    canvas.height = H;
    const s = Math.max(W / IW, H / IH);
    dw = IW * s; dh = IH * s;
    ox = (W - dw) * 0.5; oy = (H - dh) * FOCUS_Y;
  };
  const radius = () => Math.min(452, Math.max(204, canvas.clientWidth * 0.281)) * dpr;

  // pointer, in image units 0..1 (null = away)
  let pointer: { u: number; v: number } | null = null;
  let last: { u: number; v: number } | null = null;
  let lastMove = performance.now();
  const set = (e: PointerEvent) => {
    if (sw.contains(e.target as Node) || flipping) return;
    const r = canvas.getBoundingClientRect();
    pointer = { u: ((e.clientX - r.left) * dpr - ox) / dw, v: ((e.clientY - r.top) * dpr - oy) / dh };
    lastMove = performance.now();
    kick();
  };
  const away = () => { pointer = null; last = null; };
  if (!env.reduced) {
    hero.addEventListener('pointermove', set);
    hero.addEventListener('pointerdown', set);
    hero.addEventListener('pointerleave', away);
    hero.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') away(); });
    hero.addEventListener('pointercancel', away);
  }
  sw.addEventListener('pointerenter', away);

  // run only while the hero is on screen and the tab is visible
  let visible = true;
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; kick(); }, { threshold: 0 }).observe(hero);
  document.addEventListener('visibilitychange', kick);
  const canRun = () => visible && !document.hidden;

  /** Starts the flip: everything warms until the other photo has taken over, then the roles swap. */
  const flip = (to: Which) => {
    if (to === state || flipping) return;
    if (!api) { state = to; label(); return; }
    thumb.style.transform = `translateX(${to === 'before' ? 0 : 100}%)`;
    away();
    flipping = true;
    onFlipped = () => { state = to; label(); flipping = false; };
    api.begin(to);
    kick();
  };
  btns.forEach((b) => b.addEventListener('click', () => flip(b.dataset.stateBtn as Which)));

  // ----- engines -----
  type Api = { begin(to: Which): void; frame(t: number, dt: number): boolean; still(): void; resize(): void };
  let api: Api;
  let raf = 0, prev = 0, running = false;
  function kick() {
    if (running || !canRun() || !api || (env.reduced && !flipping)) return;
    running = true; prev = performance.now();
    raf = requestAnimationFrame(loop);
  }
  function loop(now: number) {
    if (!canRun()) { running = false; return; }
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    // a finger that rests lets a slow invisible pointer drift over the image
    if (touch && !flipping && now - lastMove > 2500) {
      const t = (now - lastMove - 2500) / 1000;
      pointer = { u: 0.5 + 0.34 * Math.sin(t * 0.35), v: 0.5 + 0.22 * Math.sin(t * 0.53 + 1) };
    }
    const busy = api.frame(now / 1000, dt);
    if (busy || pointer || flipping) raf = requestAnimationFrame(loop);
    else running = false;
  }

  const build = async () => {
    geometry();
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'default' });
    const [ib, ia, im] = await Promise.all([load(imgs.before.currentSrc || imgs.before.src), load(imgs.after.currentSrc || imgs.after.src), load(maskSrc)]);
    IW = ib.naturalWidth; IH = ib.naturalHeight;
    geometry();
    api = gl ? webgl(gl, ib, ia, im) : fallback2d(ib, ia);
    new ResizeObserver(() => { geometry(); api.resize(); kick(); }).observe(canvas);
    api.resize();
    api.still();
    canvas.classList.add('is-on');
    if (env.reduced) return;
    kick();
  };

  // ----- WebGL2: warmed grid, noisy threshold -----
  function webgl(gl: WebGL2RenderingContext, ib: HTMLImageElement, ia: HTMLImageElement, im: HTMLImageElement): Api {
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    gl.useProgram(pr);
    const tex = (img: TexImageSource, mip: boolean) => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };
    const T = { before: tex(ib, true), after: tex(ia, true) };
    const tm = tex(im, false);
    const grid = new Float32Array(GW * GH);
    const tg = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tg);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, GW, GH, 0, gl.RED, gl.FLOAT, grid);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    const u = (n: string) => gl.getUniformLocation(pr, n);
    gl.uniform1i(u('uBase'), 0); gl.uniform1i(u('uOther'), 1); gl.uniform1i(u('uMask'), 2); gl.uniform1i(u('uGridT'), 3);
    gl.uniform2i(u('uGrid'), GW, GH);
    const uRes = u('uRes'), uOff = u('uOff'), uSize = u('uSize'), uTime = u('uTime');

    let target: Which | null = null; // set while flipping
    let flipStart = 0;
    const bind = () => {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T[state]);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T[other(state)]);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tm);
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tg);
    };
    const draw = (t: number, upload: boolean) => {
      gl.viewport(0, 0, W, H);
      gl.uniform2f(uRes, W, H); gl.uniform2f(uOff, ox, oy); gl.uniform2f(uSize, dw, dh); gl.uniform1f(uTime, t);
      bind();
      if (upload) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, GW, GH, gl.RED, gl.FLOAT, grid);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const patch = () => {
      // one still patch for reduced motion, in the middle of the image
      const R = radius(), cw = dw / GW, ch = dh / GH, inner = R * 0.12;
      for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
        const d = Math.hypot((i + 0.5 - GW / 2) * cw, (j + 0.5 - GH / 2) * ch);
        const x = Math.min(1, Math.max(0, (d - inner) / (R - inner)));
        grid[j * GW + i] = d < R ? Math.pow(1 - x, 1.6) : 0;
      }
    };
    return {
      resize() { draw(performance.now() / 1000, true); },
      begin(to) { target = to; flipStart = performance.now(); if (env.reduced) this.frame(0, 1); },
      still() { if (env.reduced) patch(); draw(0, true); },
      frame(t, dt) {
        const R = radius();
        const inner = R * 0.12;
        const rise = 1 - Math.exp(-dt / (target ? 0.4 : 0.115));
        const fall = 1 - Math.exp(-dt / 0.32);
        // the segment the pointer covered since the last frame
        const p = pointer;
        const a = last ?? p;
        const ax = a ? ox + a.u * dw : 0, ay = a ? oy + a.v * dh : 0;
        const bx = p ? ox + p.u * dw : 0, by = p ? oy + p.v * dh : 0;
        const sx = bx - ax, sy = by - ay, sl = sx * sx + sy * sy;
        const cw = dw / GW, ch = dh / GH;
        let peak = 0, low = 1;
        for (let j = 0; j < GH; j++) {
          const cy = oy + (j + 0.5) * ch;
          for (let i = 0; i < GW; i++) {
            const k = j * GW + i;
            let tg2 = 0;
            if (target) tg2 = 1;
            else if (p) {
              const cx = ox + (i + 0.5) * cw;
              let d: number;
              if (sl < 1e-3) d = Math.hypot(cx - bx, cy - by);
              else {
                const q = Math.min(1, Math.max(0, ((cx - ax) * sx + (cy - ay) * sy) / sl));
                d = Math.hypot(cx - (ax + q * sx), cy - (ay + q * sy));
              }
              if (d < R) tg2 = Math.pow(1 - Math.min(1, Math.max(0, (d - inner) / (R - inner))), 1.6);
            }
            const c = grid[k];
            if (tg2 === 0 && c < 1e-4) { grid[k] = 0; continue; }
            const nv = c + (tg2 - c) * (tg2 > c ? rise : fall);
            grid[k] = nv;
            if (nv > peak) peak = nv;
            if (nv < low) low = nv;
          }
        }
        last = p ? { ...p } : null;
        if (target && (low > 0.985 || performance.now() - flipStart > 2200)) {
          // the other photo now fills the screen: swap roles and clear the grid without any jump
          grid.fill(0); target = null;
          onFlipped?.(); onFlipped = null;
          draw(t, true);
          return false;
        }
        draw(t, true);
        return peak > 0.001;
      },
    };
  }

  // ----- no WebGL2: a soft round window on a 2D canvas -----
  function fallback2d(ib: HTMLImageElement, ia: HTMLImageElement): Api {
    const ctx = canvas.getContext('2d')!;
    const I = { before: ib, after: ia };
    let rad = 0, cx = 0, cy = 0, to: Which | null = null;
    const paint = () => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(I[state], ox, oy, dw, dh);
      if (rad < 1) return;
      const tmp = (paint as unknown as { c?: HTMLCanvasElement }).c ?? ((paint as unknown as { c?: HTMLCanvasElement }).c = document.createElement('canvas'));
      tmp.width = W; tmp.height = H;
      const t = tmp.getContext('2d')!;
      t.drawImage(I[other(state)], ox, oy, dw, dh);
      t.globalCompositeOperation = 'destination-in';
      const g = t.createRadialGradient(cx, cy, rad * 0.25, cx, cy, rad);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      t.fillStyle = g; t.fillRect(0, 0, W, H);
      ctx.drawImage(tmp, 0, 0);
    };
    return {
      resize() { paint(); },
      begin(t) { to = t; if (env.reduced) { rad = 0; state = t; onFlipped?.(); onFlipped = null; to = null; paint(); } },
      still() { if (env.reduced) { rad = radius(); cx = W / 2; cy = H / 2; } paint(); },
      frame(_t, dt) {
        const k = 1 - Math.exp(-dt / 0.15);
        const goal = to ? Math.hypot(W, H) * 1.2 : pointer ? radius() : 0;
        if (pointer) { cx = ox + pointer.u * dw; cy = oy + pointer.v * dh; }
        rad += (goal - rad) * (to ? k * 0.7 : k);
        paint();
        if (to && rad > goal * 0.97) { rad = 0; to = null; onFlipped?.(); onFlipped = null; paint(); return false; }
        return rad > 1;
      },
    };
  }

  void build().catch(() => { /* the plain photo stays */ });
  void gsap;
}
