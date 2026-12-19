import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { gsap, ScrollTrigger, env } from './motion';
import { BASE } from './lib';

/**
 * 3D objects. Each one is a low-poly stand-in until a real model arrives.
 * To swap one in, drop the file into public/models/ and put its name here,
 * e.g. sofa: 'sofa.glb'. It is centred and scaled to the same footprint.
 */
export const MODEL_FILES: Partial<Record<Kind, string>> = {
  sofa: 'sofa.glb', // leather couch from Đạt, compressed with meshopt
  chair: 'chair.glb', // chair from Đạt, compressed with meshopt
};

/** Turn a supplied model so its front faces the camera like the stand-in does. */
const MODEL_YAW: Partial<Record<Kind, number>> = { chair: Math.PI };

export type Kind = 'sofa' | 'chair' | 'stool' | 'lamp' | 'shelf' | 'table';

const C = {
  wool: '#4f5d46',
  woolDark: '#435039',
  oak: '#a9743f',
  ash: '#d6c3a0',
  pine: '#d9b77e',
  birch: '#e6d5b0',
  linen: '#ece4d2',
  ink: '#2a2a27',
};

const mat = (c: string, rough = 0.85) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0, flatShading: true });
const box = (w: number, h: number, d: number, m: THREE.Material, r = 0.02, seg = 2) =>
  new THREE.Mesh(new RoundedBoxGeometry(w, h, d, seg, r), m);
const at = (o: THREE.Object3D, x: number, y: number, z: number) => (o.position.set(x, y, z), o);

function buildSofa(): THREE.Group {
  const g = new THREE.Group();
  const wool = mat(C.wool, 0.95);
  const woolD = mat(C.woolDark, 0.95);
  const oak = mat(C.oak, 0.6);
  g.add(at(box(2.14, 0.2, 0.92, woolD, 0.04), 0, 0.22, 0));
  for (let i = -1; i <= 1; i++) {
    const seat = box(0.66, 0.17, 0.76, wool, 0.07, 3);
    g.add(at(seat, i * 0.67, 0.41, 0.06));
    const back = box(0.66, 0.46, 0.2, wool, 0.08, 3);
    back.rotation.x = -0.16;
    g.add(at(back, i * 0.67, 0.68, -0.33));
  }
  for (const s of [-1, 1]) g.add(at(box(0.16, 0.5, 0.92, woolD, 0.06, 3), s * 1.07, 0.37, 0));
  g.add(at(box(2.14, 0.5, 0.14, woolD, 0.04), 0, 0.53, -0.4));
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.022, 0.13, 6), oak);
    g.add(at(leg, x * 0.98, 0.065, z * 0.36));
  }
  return g;
}

function buildChair(): THREE.Group {
  const g = new THREE.Group();
  const ash = mat(C.ash, 0.7);
  const cord = mat('#c9b48c', 0.95);
  for (const x of [-1, 1]) {
    g.add(at(box(0.04, 0.45, 0.04, ash, 0.008, 1), x * 0.2, 0.225, 0.19));
    const post = box(0.04, 0.82, 0.04, ash, 0.008, 1);
    post.rotation.x = -0.08;
    g.add(at(post, x * 0.2, 0.41, -0.2));
  }
  g.add(at(box(0.44, 0.035, 0.42, cord, 0.01, 1), 0, 0.45, 0));
  const rail = box(0.46, 0.08, 0.03, ash, 0.01, 1);
  rail.rotation.x = -0.12;
  g.add(at(rail, 0, 0.74, -0.24));
  g.add(at(box(0.42, 0.025, 0.025, ash, 0.006, 1), 0, 0.56, -0.22));
  for (const z of [-1, 1]) g.add(at(box(0.4, 0.025, 0.025, ash, 0.006, 1), 0, 0.16, z * 0.19));
  return g;
}

function buildStool(): THREE.Group {
  const g = new THREE.Group();
  const b = mat(C.birch, 0.6);
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 14), b), 0, 0.46, 0));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.48, 6), b);
    leg.position.set(Math.cos(a) * 0.12, 0.22, Math.sin(a) * 0.12);
    leg.rotation.z = Math.cos(a) * -0.14;
    leg.rotation.x = Math.sin(a) * 0.14;
    g.add(leg);
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.011, 4, 18), b);
  ring.rotation.x = Math.PI / 2;
  g.add(at(ring, 0, 0.17, 0));
  return g;
}

function buildLamp(): THREE.Group {
  const g = new THREE.Group();
  const ash = mat(C.ash, 0.6);
  const linen = new THREE.MeshStandardMaterial({ color: C.linen, roughness: 1, flatShading: true, side: THREE.DoubleSide, emissive: '#f3d9a4', emissiveIntensity: 0.35 });
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 12), mat(C.ink, 0.5)), 0, 0.02, 0));
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.3, 6), ash), 0, 0.67, 0));
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.26, 0.3, 10, 1, true), linen), 0, 1.38, 0));
  const bulb = new THREE.PointLight('#ffd9a0', 1.2, 2.5);
  g.add(at(bulb, 0, 1.3, 0));
  return g;
}

function buildShelf(): THREE.Group {
  const g = new THREE.Group();
  const p = mat(C.pine, 0.8);
  for (const x of [-0.6, 0, 0.6]) {
    g.add(at(box(0.035, 1.9, 0.035, p, 0.005, 1), x, 0.95, 0.14));
    g.add(at(box(0.035, 1.9, 0.035, p, 0.005, 1), x, 0.95, -0.14));
  }
  for (const y of [0.12, 0.6, 1.08, 1.56]) g.add(at(box(1.26, 0.03, 0.32, p, 0.005, 1), 0, y, 0));
  // a few things on the shelves
  const ink = mat('#6d6a62', 0.9);
  for (let i = 0; i < 9; i++) g.add(at(box(0.04, 0.26 + (i % 3) * 0.04, 0.2, i % 2 ? ink : mat('#b9b1a1', 0.9), 0.004, 1), -0.5 + i * 0.05, 0.75 + (i % 3) * 0.02, 0));
  g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.18, 8), mat('#8b8f7e', 0.7)), 0.35, 1.68, 0));
  return g;
}

function buildTable(): THREE.Group {
  const g = new THREE.Group();
  const o = mat(C.oak, 0.6);
  g.add(at(box(2.2, 0.045, 0.9, o, 0.01, 1), 0, 0.74, 0));
  for (const x of [-1, 1]) for (const z of [-1, 1]) g.add(at(box(0.06, 0.72, 0.06, o, 0.01, 1), x * 1.0, 0.36, z * 0.36));
  for (const z of [-1, 1]) g.add(at(box(1.94, 0.07, 0.03, o, 0.005, 1), 0, 0.68, z * 0.36));
  return g;
}

const BUILD: Record<Kind, () => THREE.Group> = {
  sofa: buildSofa,
  chair: buildChair,
  stool: buildStool,
  lamp: buildLamp,
  shelf: buildShelf,
  table: buildTable,
};

export interface ModelOpts {
  rotY?: number; // resting angle
  tiltX?: number;
  follow?: number; // how far it turns toward the pointer (radians)
  scroll?: number; // extra turn across the host's scroll range
  zoomM?: number; // camera distance on phones
  spot?: boolean; // bright, concentrated studio light
  file?: string; // a model in public/models/ for this spot only
  noFloor?: boolean; // no contact shadow under the model
  drag?: boolean; // turn by dragging
  zoom?: number;
  autoSpin?: number;
  intro?: 'drop' | 'rise' | 'none';
  introDelay?: number;
}

/** Mount a 3D object into `host` (absolutely positioned element). Returns a controller. */
export function mountModel(host: HTMLElement, kind: Kind, o: ModelOpts = {}) {
  if (!(window.WebGL2RenderingContext || window.WebGLRenderingContext)) {
    host.classList.add('no-webgl');
    return null;
  }
  const renderer = new THREE.WebGLRenderer({ antialias: !env.lowPower, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, env.lowPower ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  // stay hidden until the entrance plays, so a model never shows, vanishes and drops in again
  if (!env.reduced && o.intro !== 'none') renderer.domElement.style.opacity = '0';

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  if (o.spot) {
    // studio light: a strong spot from above the camera, a warm fill and a cool rim
    renderer.toneMappingExposure = 1.35;
    scene.add(new THREE.HemisphereLight('#fff7ea', '#5e5a52', 0.7));
    const spot = new THREE.SpotLight('#fff4e2', 90, 0, Math.PI / 7, 0.55, 2);
    spot.position.set(0.6, 4.2, 3.4);
    spot.target.position.set(0, 0.35, 0);
    scene.add(spot, spot.target);
    const fill = new THREE.DirectionalLight('#ffe9cf', 0.9);
    fill.position.set(-3, 1.5, 4);
    scene.add(fill);
    const rim = new THREE.DirectionalLight('#e4ebff', 1.6);
    rim.position.set(-2, 3, -4);
    scene.add(rim);
  } else {
    scene.add(new THREE.HemisphereLight('#fff7ea', '#8a8578', 1.6));
    const key = new THREE.DirectionalLight('#fff3df', 2.4);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#dfe6ff', 0.8);
    rim.position.set(-4, 2, -3);
    scene.add(rim);
  }

  // Contact shadow
  const sh = document.createElement('canvas');
  sh.width = sh.height = 128;
  const sx = sh.getContext('2d')!;
  // halftone shadow: hard-edged dots that shrink toward the rim, no blur
  sx.fillStyle = 'rgba(28,28,26,0.5)';
  for (let y = 2; y < 128; y += 5) {
    for (let x = (y / 5) % 2 ? 4.5 : 2; x < 128; x += 5) {
      const r = Math.hypot(x - 64, y - 64) / 64;
      if (r >= 1) continue;
      sx.beginPath();
      sx.arc(x, y, 2.3 * Math.sqrt(1 - r), 0, Math.PI * 2);
      sx.fill();
    }
  }
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.002;

  const pivot = new THREE.Group();
  const holder = new THREE.Group();
  pivot.add(holder);
  scene.add(pivot);
  if (!o.noFloor) pivot.add(shadow);

  let lastSig = NaN, needDraw = true;
  const fit = (obj: THREE.Object3D) => {
    holder.clear();
    needDraw = true;
    const b = new THREE.Box3().setFromObject(obj);
    const size = b.getSize(new THREE.Vector3());
    const ctr = b.getCenter(new THREE.Vector3());
    obj.position.x -= ctr.x;
    obj.position.z -= ctr.z;
    obj.position.y -= b.min.y;
    holder.add(obj);
    shadow.scale.set(size.x * 1.3, size.z * 1.45 + size.y * 0.1, 1);
    const radius = Math.max(size.x, size.y * 1.1, size.z) * 0.62;
    const dist = (radius / Math.tan((cam.fov * Math.PI) / 360)) * ((innerWidth < 768 ? o.zoomM : undefined) ?? o.zoom ?? 1.25);
    cam.position.set(0, size.y * 0.55 + dist * 0.28, dist);
    cam.lookAt(0, size.y * 0.42, 0);
    warm();
  };
  // Compile shaders and upload textures in idle time as soon as a model arrives, so the
  // first frame it scrolls into view does not stall (that stall read as a flicker).
  let warmed = false;
  const warm = () => {
    warmed = false;
    const run = () => {
      if (warmed) return;
      warmed = true;
      try {
        renderer.compile(scene, cam);
        scene.traverse((c) => {
          const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
          if (!m) return;
          for (const t of [m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.aoMap]) if (t) renderer.initTexture(t);
        });
        draw();
      } catch {}
    };
    'requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 1200 }) : setTimeout(run, 200);
  };
  const file = o.file ?? MODEL_FILES[kind];
  if (file) {
    // real model: nothing shows until it arrives; the low-poly stand-in only if loading fails
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const url = `${BASE}models/${file}`;
    // a dropped download is retried twice before the stand-in shows
    const attempt = (n: number) =>
      loader.load(
        url,
        (gltf) => {
          try {
            gltf.scene.traverse((c) => {
              const m = c as THREE.Mesh;
              if (m.isMesh) m.frustumCulled = false;
            });
            gltf.scene.rotation.y = MODEL_YAW[kind] ?? 0;
            fit(gltf.scene);
            host.classList.add('is-loaded');
          } catch (err) {
            console.error(err);
            fit(BUILD[kind]());
          }
        },
        undefined,
        () => (n < 2 ? setTimeout(() => attempt(n + 1), n ? 4000 : 1500) : fit(BUILD[kind]())),
      );
    attempt(0);
  } else fit(BUILD[kind]());

  const state = { rx: o.tiltX ?? 0.05, ry: o.rotY ?? -0.5, px: 0, py: 0, scroll: 0, drag: 0, spin: 0 };
  const cur = { rx: state.rx, ry: state.ry };

  const onMove = (e: PointerEvent) => {
    state.px = (e.clientX / innerWidth) * 2 - 1;
    state.py = (e.clientY / innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  if (o.drag) {
    let down = false;
    let lx = 0;
    host.style.pointerEvents = 'auto';
    host.style.cursor = 'grab';
    host.addEventListener('pointerdown', (e) => {
      down = true;
      lx = e.clientX;
      host.setPointerCapture(e.pointerId);
      host.style.cursor = 'grabbing';
    });
    host.addEventListener('pointermove', (e) => {
      if (!down) return;
      state.drag += (e.clientX - lx) * 0.01;
      lx = e.clientX;
    });
    const up = () => {
      down = false;
      host.style.cursor = 'grab';
    };
    host.addEventListener('pointerup', up);
    host.addEventListener('pointercancel', up);
  }

  if (o.scroll && !env.reduced) {
    ScrollTrigger.create({
      trigger: host.closest('section') || host,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (st) => (state.scroll = (st.progress - 0.5) * (o.scroll ?? 0)),
    });
  }

  // Resizing a canvas wipes it, so only resize when the size really changes and
  // draw again straight away: otherwise a pin starting or ending shows one empty frame.
  let cw = 0, ch = 0;
  const draw = () => renderer.render(scene, cam);
  const resize = () => {
    const w = Math.max(1, Math.round(host.clientWidth));
    const h = Math.max(1, Math.round(host.clientHeight));
    if (w === cw && h === ch) return;
    cw = w;
    ch = h;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    draw();
  };
  new ResizeObserver(resize).observe(host);
  resize();

  // keep rendering well before and after the model is on screen
  let visible = true;
  new IntersectionObserver(
    (en) => {
      visible = en[0].isIntersecting;
      if (visible) draw();
    },
    { rootMargin: '20% 0px 20% 0px' },
  ).observe(host);

  let last = performance.now();
  const follow = env.reduced ? 0 : o.follow ?? 0.45;
  const tick = () => {
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible || document.hidden) return;
    state.spin += (o.autoSpin ?? 0) * dt;
    const k = 1 - Math.exp(-dt * 4);
    cur.ry += (state.ry + state.px * follow + state.scroll + state.drag + state.spin - cur.ry) * k;
    cur.rx += (state.rx + state.py * follow * 0.25 - cur.rx) * k;
    pivot.rotation.y = cur.ry;
    pivot.rotation.x = cur.rx;
    // draw only when something on screen changed (turn, intro drop, scale, a new model)
    const sig = cur.ry * 1.3 + cur.rx * 7.1 + pivot.position.y * 3.7 + pivot.scale.x * 5.3 + holder.children.length;
    if (Math.abs(sig - lastSig) < 1e-5 && !needDraw) return;
    lastSig = sig;
    needDraw = false;
    draw();
  };
  gsap.ticker.add(tick);

  // Entrance
  let played = false;
  const intro = () => {
    // plays once: scrolling back and forth never hides or re-drops the model
    if (played || env.reduced || o.intro === 'none') return;
    played = true;
    const fromY = o.intro === 'rise' ? -0.6 : 0.9;
    gsap.fromTo(pivot.position, { y: fromY }, { y: 0, duration: 1.8, ease: 'expo.out', delay: o.introDelay ?? 0 });
    gsap.fromTo(pivot.scale, { x: 0.82, y: 0.82, z: 0.82 }, { x: 1, y: 1, z: 1, duration: 1.8, ease: 'expo.out', delay: o.introDelay ?? 0 });
    gsap.fromTo(state, { ry: (o.rotY ?? -0.5) - 1.6 }, { ry: o.rotY ?? -0.5, duration: 2.2, ease: 'expo.out', delay: o.introDelay ?? 0 });
    gsap.fromTo(renderer.domElement, { opacity: 0 }, { opacity: 1, duration: 0.8, delay: o.introDelay ?? 0 });
  };

  // let a scroll scene drive the turn directly
  (host as HTMLElement & { _setScroll?: (v: number) => void })._setScroll = (v) => (state.scroll = v);
  return { intro, state, pivot, renderer };
}

type Holder = HTMLElement & { _intro?: () => void; _setScroll?: (v: number) => void };

/** resolves once the home hero is fully prepared (pages without a hero: at once), 12 s at most */
const heroGate = new Promise<void>((res) => {
  if (!document.querySelector('.hero__couch') || (window as unknown as { __heroReady?: boolean }).__heroReady) return res();
  window.addEventListener('hero:ready', () => res(), { once: true });
  setTimeout(res, 12000);
});

/**
 * Mount every [data-model] holder in a root. A holder gets its own renderer and downloads its
 * model only once the hero is ready and the holder is within a screen of the viewport, so the
 * hero never shares the GPU, the main thread or the network with models far down the page.
 * Intro and scroll calls made before that are remembered and applied on mount.
 */
export function mountModels(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-model]').forEach((host) => {
    const el = host as Holder;
    const kind = el.dataset.model as Kind;
    const opts: ModelOpts = JSON.parse(el.dataset.opts || '{}');
    let m: ReturnType<typeof mountModel> | undefined;
    let wantIntro = false, scrollV: number | undefined;
    el._intro = () => (m ? m.intro() : (wantIntro = true));
    el._setScroll = (v) => { scrollV = v; };
    if (!env.reduced && !(el.hasAttribute('data-manual'))) ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => el._intro?.() });
    const mount = () => {
      m = mountModel(el, kind, { intro: 'drop', ...opts });
      if (!m) return;
      if (scrollV !== undefined) el._setScroll?.(scrollV);
      if (wantIntro) m.intro();
    };
    const io = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      heroGate.then(() => requestAnimationFrame(mount));
    }, { rootMargin: '100% 0px 100% 0px' });
    io.observe(el);
  });
}
