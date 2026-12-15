// Hero: the couch standing in a scanned room. One WebGL context draws two layers:
// the room (depth-of-field blur, a soft grade for legible type) is copied into a
// canvas behind HVERDAG, then the couch is drawn into a transparent canvas between
// HVERDAG and RUTE. Both share one camera, so the couch sits in the room. The
// camera drifts with the pointer and scroll; frames are drawn only when it moves.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { gsap, env } from './motion';
import { BASE } from './lib';

const FLOOR = 0.27; // floor height in the scan, metres
const COUCH_W = 2.15; // couch width once placed, metres

// muted, slightly darker room with a gentle vignette, so white type stays readable
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, sat: { value: 0.84 }, gain: { value: 1.0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float sat; uniform float gain; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      vec3 g = mix(vec3(l), c.rgb, sat) * gain;
      vec2 d = vUv - vec2(0.5, 0.55); float v = 1.0 - smoothstep(0.35, 0.95, length(d * vec2(1.1, 1.3)));
      g *= mix(0.72, 1.0, v);
      gl_FragColor = vec4(g, c.a); }`,
};

function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(0,0,0,0.85)');
  g.addColorStop(0.5, 'rgba(0,0,0,0.5)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

export function mountHeroRoom(hero: HTMLElement) {
  const bg = hero.querySelector<HTMLCanvasElement>('.hero__room')!;
  const fg = hero.querySelector<HTMLCanvasElement>('.hero__couch')!;
  const host = bg.parentElement!;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: fg, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return { intro() {} }; // no WebGL: the photo underneath stays
  }
  const ctx2d = bg.getContext('2d')!;
  const coarse = matchMedia('(hover: none), (pointer: coarse)').matches;
  const dpr = Math.min(devicePixelRatio || 1, env.lowPower ? 1.25 : coarse ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const cam = new THREE.PerspectiveCamera(36, 1, 0.05, 40);
  const room = new THREE.Scene();
  room.background = new THREE.Color('#1d1814');
  const couch = new THREE.Scene();
  const couchRoot = new THREE.Group();
  couch.add(couchRoot);

  // camera rig
  const look = new THREE.Vector3();
  const base = { x: -0.4, y: 1.38, z: 2.25 };
  const state = { px: 0, py: 0, scroll: 0, intro: 1 };
  const cur = { px: 0, py: 0, scroll: 0, intro: 1 };
  let couchZ = -0.6;
  const place = () => {
    const portrait = innerWidth / Math.max(1, innerHeight) < 1;
    couchZ = portrait ? -1.75 : -0.6;
    couchRoot.position.set(-0.4, FLOOR, couchZ);
    cam.fov = portrait ? 64 : 36;
  };

  // composer for the room layer
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(room, cam));
  const bokeh = new BokehPass(room, cam, { focus: 3, aperture: env.lowPower ? 0.0035 : 0.006, maxblur: 0.012 });
  composer.addPass(bokeh);
  composer.addPass(new ShaderPass(GradeShader));
  composer.addPass(new OutputPass());

  let W = 0, H = 0;
  const resize = () => {
    const r = host.getBoundingClientRect();
    const w = Math.round(r.width), h = Math.round(r.height);
    if (w === W && h === H) return;
    W = w; H = h;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(Math.min(dpr, 1.25)); // the room is blurred: no need for more pixels
    composer.setSize(w, h);
    bg.width = Math.round(w * dpr);
    bg.height = Math.round(h * dpr);
    cam.aspect = w / h;
    place();
    cam.updateProjectionMatrix();
    dirty = true;
  };

  let roomReady = false, couchReady = false, dirty = true;
  const draw = () => {
    const ix = cur.intro;
    cam.position.set(base.x + cur.px * 0.32, base.y - cur.py * 0.14 + cur.scroll * 0.35, base.z + ix * 0.9 - cur.scroll * 0.4);
    look.set(-0.4 + cur.px * 0.05, FLOOR + 0.5, couchZ);
    cam.lookAt(look);
    const dist = cam.position.distanceTo(new THREE.Vector3(-0.4, FLOOR + 0.45, couchZ));
    (bokeh.uniforms as Record<string, { value: number }>).focus.value = dist;
    if (roomReady) {
      composer.render();
      ctx2d.drawImage(renderer.domElement, 0, 0, renderer.domElement.width, renderer.domElement.height, 0, 0, bg.width, bg.height);
    }
    renderer.setRenderTarget(null);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    if (couchReady) renderer.render(couch, cam);
  };

  // load the room and its patched floor
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const load = (file: string, n = 0): Promise<THREE.Group> =>
    new Promise((res, rej) =>
      loader.load(`${BASE}models/${file}`, (g) => res(g.scene), undefined, (e) => (n < 2 ? setTimeout(() => load(file, n + 1).then(res, rej), n ? 4000 : 1500) : rej(e))),
    );

  const floorTex = new THREE.TextureLoader().load(`${BASE}models/room-floor.webp`, () => (dirty = true));
  floorTex.colorSpace = THREE.SRGBColorSpace;
  floorTex.anisotropy = 4;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 5), new THREE.MeshBasicMaterial({ map: floorTex }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(-0.3, FLOOR - 0.004, 0);
  room.add(floor);

  const roomP = load('room.glb').then((scene) => {
    room.add(scene);
    roomReady = true;
    dirty = true;
    bg.classList.add('is-in');
    // light the couch with the room itself
    const pm = new THREE.PMREMGenerator(renderer);
    const env = pm.fromScene(room, 0.02, 0.05, 20, { size: 256, position: new THREE.Vector3(-0.4, FLOOR + 0.9, couchZ + 0.8) });
    couch.environment = env.texture;
    couch.environmentIntensity = 1.6;
    pm.dispose();
  });

  load('sofa.glb').then((scene) => {
    scene.traverse((c) => {
      const m = c as THREE.Mesh;
      if (m.isMesh) m.frustumCulled = false;
    });
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const s = COUCH_W / Math.max(size.x, size.z);
    scene.scale.setScalar(s);
    const b2 = new THREE.Box3().setFromObject(scene);
    const ctr = b2.getCenter(new THREE.Vector3());
    scene.position.set(-ctr.x, -b2.min.y, -ctr.z);
    const turn = new THREE.Group();
    turn.add(scene);
    turn.rotation.y = -0.32;
    couchRoot.add(turn);
    // soft contact shadow so it stands on the floor
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2;
    sh.rotation.z = 0.32;
    sh.scale.set(size.x * s * 1.45, size.z * s * 2.1, 1);
    sh.position.z = 0.08;
    sh.position.y = 0.003;
    couchRoot.add(sh);
    // a warm key from the wall lights, and a cool fill from the window side
    const key = new THREE.DirectionalLight('#ffe2bd', 2.6);
    key.position.set(1.6, 3, 1.5);
    couchRoot.add(key);
    const fill = new THREE.DirectionalLight('#d6dde8', 0.6);
    fill.position.set(-3, 2, 2);
    couchRoot.add(fill);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.15;
    couchReady = true;
    dirty = true;
    fg.classList.add('is-in');
  }).catch(() => {});

  // pointer and scroll only move the camera; one quiet loop draws when something changed
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);
  if (!env.reduced) {
    window.addEventListener('pointermove', (e) => {
      state.px = (e.clientX / innerWidth) * 2 - 1;
      state.py = (e.clientY / innerHeight) * 2 - 1;
    }, { passive: true });
  }
  new ResizeObserver(resize).observe(host);
  resize();
  gsap.ticker.add((_t, dtMs) => {
    if (!visible || document.hidden) return;
    const k = 1 - Math.pow(0.9, Math.min(50, dtMs) / 16.7);
    let moved = dirty;
    for (const key of ['px', 'py', 'scroll', 'intro'] as const) {
      const d = state[key] - cur[key];
      if (Math.abs(d) > 0.0005) { cur[key] += key === 'intro' ? 0 : d * k; moved = true; }
    }
    if (moved) { dirty = false; draw(); }
  });

  return {
    setScroll(p: number) { state.scroll = p; },
    intro() {
      roomP.finally(() => {
        if (env.reduced) { cur.intro = state.intro = 0; dirty = true; return; }
        gsap.to(cur, { intro: 0, duration: 2.6, ease: 'expo.out', onUpdate: () => (dirty = true), onComplete: () => (state.intro = 0) });
      });
    },
  };
}
