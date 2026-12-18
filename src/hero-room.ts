// Hero: the couch standing in a quiet plaster room, modelled after the hero photo.
// Low sun comes in through a window in the left wall (off screen, near the camera)
// and lays its panes across the back wall; everything else is soft fill.
// One WebGL context draws two layers that share a camera:
//   1. the room (graded to match the muted photos) is copied into a canvas behind HVERDAG
//   2. the couch and the vase are drawn into a transparent canvas between HVERDAG and RUTE
// The shadow map is rendered once with everything in it, so the couch still shades the
// wall and floor in the room layer, and the window light still falls across the couch.
// Frames are drawn only when the camera moves (pointer drift, scroll, intro).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { gsap, env } from './motion';
import { BASE } from './lib';

const WALL_Z = -2.0; // back wall
const LEFT_X = -3.1; // side wall with the window
const COUCH_W = 2.2; // couch width, metres
const COUCH_Z = -1.2;
const COUCH_X = 0.35;
/** the window in the left wall (z measured from the back wall) */
const WIN = { z: 2.0, half: 1.0, sill: 0.6, head: 3.0, transom: 2.3 };
/** sunlight direction: per metre towards the back wall it moves 1.3 m right and 0.55 m down */
const SUN = new THREE.Vector3(1.3, -0.55, -1);

/** muted grade shared with the photos: low saturation, lifted blacks, warm highlights */
const SHADOW = 1640, SHADOW_LOW = 820; // shadow maps 20% smaller per side than before (2048 / 1024)
const MARGIN = 1.12; // the baked room is 12% larger than the screen so it can drift
const GRADE = 'saturate(0.7) contrast(1.12) brightness(1.03) sepia(0.05)';
const grade = (src: HTMLCanvasElement, dst: CanvasRenderingContext2D, w: number, h: number) => {
  // the muted grade itself is a CSS filter on the canvas, applied by the compositor
  dst.drawImage(src, 0, 0, src.width, src.height, 0, 0, w, h);
};

function loadTex(file: string, srgb: boolean, onLoad: () => void) {
  const t = new THREE.TextureLoader().load(`${BASE}models/${file}`, onLoad);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** a feathery plume blade for the dried grass, drawn once */
function plumeTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const x = c.getContext('2d')!;
  for (let i = 0; i < 160; i++) {
    const t = Math.random();
    const y = 250 - t * 240;
    const spread = 26 * Math.sin(Math.PI * Math.min(1, t * 1.25)) + 3;
    x.strokeStyle = `rgba(255,255,255,${0.25 + Math.random() * 0.35})`;
    x.lineWidth = 1;
    x.beginPath();
    x.moveTo(32, y);
    x.lineTo(32 + (Math.random() * 2 - 1) * spread, y - 10 - Math.random() * 18);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// a soft-edged dark rectangle: the floor right under the couch frame, where almost no light gets in
function boxShadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d')!;
  x.shadowColor = 'rgba(22,16,11,0.95)';
  x.shadowBlur = 26;
  x.shadowOffsetX = 1000;
  x.fillRect(40 - 1000, 52, 176, 152);
  return new THREE.CanvasTexture(c);
}

function contactShadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(26,20,15,0.85)');
  g.addColorStop(0.5, 'rgba(26,20,15,0.45)');
  g.addColorStop(1, 'rgba(30,24,18,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// Corner darkening (cheap ambient occlusion): a strip that fades from dark at the
// crease to clear, laid along each place where two surfaces meet.
let aoTex: THREE.CanvasTexture | null = null;
function aoStrip(len: number, wide: number, strength = 0.5) {
  if (!aoTex) {
    const c = document.createElement('canvas');
    c.width = 4; c.height = 128;
    const x = c.getContext('2d')!;
    const g = x.createLinearGradient(0, 0, 0, 128);
    // alphaMap reads the green channel, so the fade is drawn white to black
    g.addColorStop(0, '#fff');
    g.addColorStop(0.25, '#737373');
    g.addColorStop(1, '#000');
    x.fillStyle = g; x.fillRect(0, 0, 4, 128);
    aoTex = new THREE.CanvasTexture(c);
  }
  // plane: crease along its top edge (v = 1 in uv space maps to canvas top)
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(len, wide),
    new THREE.MeshBasicMaterial({ color: '#2a2119', alphaMap: aoTex, transparent: true, opacity: strength, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }),
  );
  m.renderOrder = 1;
  return m;
}

function buildRoom(onTex: () => void) {
  const room = new THREE.Group();
  const occluders = new THREE.Group(); // casts the window shadow; never drawn
  const wallMap = loadTex('room-wall.webp', true, onTex);
  const wallBump = loadTex('room-wall-bump.webp', false, onTex);
  const floorMap = loadTex('room-floor.webp', true, onTex);

  const plaster = (rx: number, ry: number) => {
    const m = new THREE.MeshStandardMaterial({ map: wallMap.clone(), bumpMap: wallBump.clone(), bumpScale: 1.2, roughness: 0.96, metalness: 0 });
    m.map!.repeat.set(rx, ry);
    m.bumpMap!.repeat.set(rx, ry);
    m.map!.needsUpdate = m.bumpMap!.needsUpdate = true;
    return m;
  };

  // back wall, 9 x 3 m
  const back = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.2), plaster(1, 0.7));
  back.position.set(0.4, 1.6, WALL_Z);
  back.receiveShadow = true;
  room.add(back);
  // left wall runs from the corner towards the camera
  const left = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.2), plaster(0.78, 0.7));
  left.rotation.y = Math.PI / 2;
  left.position.set(LEFT_X, 1.6, WALL_Z + 3.5);
  left.receiveShadow = true;
  room.add(left);
  // ceiling, only seen when the camera drifts up
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(9, 7), new THREE.MeshStandardMaterial({ color: '#d8d3ca', roughness: 1 }));
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(0.4, 3.2, WALL_Z + 3.5);
  ceil.castShadow = true;
  room.add(ceil);

  // pale oak floor, planks running across the room
  const fm = new THREE.MeshStandardMaterial({ map: floorMap, roughness: 0.62, metalness: 0 });
  fm.map!.repeat.set(9 / 1.6, 7 / 1.6);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 7), fm);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0.4, 0, WALL_Z + 3.5);
  floor.receiveShadow = true;
  room.add(floor);

  // occlusion in the creases: floor/back wall, floor/left wall, the vertical corner
  const ao = (mesh: THREE.Mesh, x: number, y: number, z: number, rx: number, ry: number, rz: number) => {
    mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz, 'YXZ'); room.add(mesh);
  };
  const W2 = 0.55, Wv = 0.7;
  // on the floor, fading away from the back wall (crease at the wall)
  ao(aoStrip(9, W2, 0.42), 0.4, 0.003, WALL_Z + W2 / 2, -Math.PI / 2, 0, 0);
  // on the back wall, fading upwards from the floor
  ao(aoStrip(9, Wv, 0.32), 0.4, Wv / 2, WALL_Z + 0.004, Math.PI, 0, 0);
  // on the floor along the left wall
  ao(aoStrip(7, W2, 0.4), LEFT_X + W2 / 2, 0.003, WALL_Z + 3.5, -Math.PI / 2, Math.PI / 2, 0);
  // on the left wall, fading up
  ao(aoStrip(7, Wv, 0.3), LEFT_X + 0.004, Wv / 2, WALL_Z + 3.5, Math.PI, Math.PI / 2, 0);
  // the vertical corner, on both walls
  ao(aoStrip(3.2, 0.6, 0.3), LEFT_X + 0.3, 1.6, WALL_Z + 0.005, 0, 0, Math.PI / 2);
  ao(aoStrip(3.2, 0.6, 0.3), LEFT_X + 0.005, 1.6, WALL_Z + 0.3, 0, Math.PI / 2, -Math.PI / 2);

  // skirting with a small rounded bead on top, along both walls
  const skirtM = new THREE.MeshStandardMaterial({ color: '#d6d1c7', roughness: 0.7 });
  const skirt = (len: number) => {
    const g = new THREE.Group();
    const board = new THREE.Mesh(new THREE.BoxGeometry(len, 0.12, 0.018), skirtM);
    board.position.y = 0.06;
    const bead = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, len, 8), skirtM);
    bead.rotation.z = Math.PI / 2;
    bead.position.set(0, 0.123, 0.004);
    const step = new THREE.Mesh(new THREE.BoxGeometry(len, 0.012, 0.01), skirtM);
    step.position.set(0, 0.105, 0.012);
    for (const m of [board, bead, step]) { m.receiveShadow = true; m.castShadow = false; g.add(m); }
    return g;
  };
  const sb = skirt(9);
  sb.position.set(0.4, 0, WALL_Z + 0.009);
  room.add(sb);
  const sl = skirt(7);
  sl.rotation.y = Math.PI / 2;
  sl.position.set(LEFT_X + 0.009, 0, WALL_Z + 3.5);
  room.add(sl);

  // the window in the left wall: a solid wall with two tall panes and a transom.
  // Only its shadow is wanted, so it writes no colour or depth.
  const hide = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const wz = WIN.z; // window centre, metres in front of the back wall
  const piece = (y0: number, y1: number, z0: number, z1: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, y1 - y0, z1 - z0), hide);
    m.position.set(LEFT_X - 0.08, (y0 + y1) / 2, WALL_Z + (z0 + z1) / 2);
    m.castShadow = true;
    occluders.add(m);
  };
  const [sill, head, zA, zB] = [WIN.sill, WIN.head, wz - WIN.half, wz + WIN.half];
  piece(-0.5, sill, -1, 8); // below the sill
  piece(head, 3.6, -1, 8); // above the head
  piece(sill, head, -1, zA); // towards the corner
  piece(sill, head, zB, 8); // towards the camera
  piece(sill, head, wz - 0.035, wz + 0.035); // centre mullion
  piece(WIN.transom, WIN.transom + 0.07, zA, zB); // transom
  return { room, occluders };
}

/** a stoneware vase with a few stems of dried grass, as in the photo */
function buildVase() {
  const g = new THREE.Group();
  const pts: THREE.Vector2[] = [];
  const prof = [[0, 0], [0.085, 0], [0.1, 0.02], [0.118, 0.12], [0.12, 0.2], [0.105, 0.3], [0.072, 0.37], [0.06, 0.4], [0.066, 0.43], [0.06, 0.43]];
  for (const [r, y] of prof) pts.push(new THREE.Vector2(r, y));
  const vase = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), new THREE.MeshStandardMaterial({ color: '#d9d3c8', roughness: 0.55 }));
  vase.castShadow = vase.receiveShadow = true;
  g.add(vase);
  const stemM = new THREE.MeshStandardMaterial({ color: '#b7a07d', roughness: 0.9 });
  const plumeM = new THREE.MeshStandardMaterial({ map: plumeTexture(), color: '#d8c3a0', transparent: true, alphaTest: 0.05, side: THREE.DoubleSide, roughness: 1, depthWrite: false });
  const stems: [number, number, number][] = [[-0.08, 0.95, 0.05], [0.12, 0.82, -0.04], [-0.22, 0.7, 0.02]];
  stems.forEach(([lean, h, tw]) => {
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(lean * 0.4, 0.3 + h * 0.55, tw), new THREE.Vector3(lean, 0.3 + h, tw * 2));
    const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.0025, 5), stemM);
    stem.castShadow = true;
    g.add(stem);
    const tip = curve.getPoint(1);
    const dir = curve.getTangent(1);
    for (let i = 0; i < 3; i++) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.36), plumeM);
      p.position.copy(tip).addScaledVector(dir, -0.14);
      p.lookAt(p.position.clone().add(dir));
      p.rotateX(-Math.PI / 2);
      p.rotateY((i * Math.PI) / 3);
      p.castShadow = true;
      g.add(p);
    }
  });
  return g;
}

/**
 * God rays, screen-space: the sunlit patches on the wall and floor are smeared back
 * along the sunbeam towards the window, which reads as light through dusty air.
 * maskRT holds a half-size render of the whole scene; raysRT the streaks.
 */
const quadGeo = new THREE.PlaneGeometry(2, 2);
const quadVS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
function makeRays() {
  const rt = () => new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: true });
  const maskRT = rt(), raysRT = rt();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const streak = new THREE.ShaderMaterial({
    uniforms: { tMask: { value: maskRT.texture }, uDir: { value: new THREE.Vector2() }, uTh: { value: 2.0 } },
    vertexShader: quadVS,
    fragmentShader: `uniform sampler2D tMask; uniform vec2 uDir; uniform float uTh; varying vec2 vUv;
      void main(){
        float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        vec2 uv = vUv + uDir * j; float acc = 0.0, w = 1.0, tot = 0.0;
        for (int i = 0; i < 56; i++) {
          uv += uDir;
          vec3 c = texture2D(tMask, clamp(uv, 0.0, 1.0)).rgb;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
          acc += smoothstep(uTh, uTh * 1.9, l) * w * inside;
          tot += w; w *= 0.975;
        }
        gl_FragColor = vec4(vec3(acc / tot), 1.0);
      }`,
    depthTest: false,
    depthWrite: false,
  });
  // added on top of a layer; in the couch layer only where the couch is (dst alpha)
  const add = (overCouch: boolean) =>
    new THREE.ShaderMaterial({
      uniforms: { tRays: { value: raysRT.texture }, uColor: { value: new THREE.Color('#ffd9a8') }, uK: { value: overCouch ? 1.4 : 3.2 } },
      vertexShader: quadVS,
      fragmentShader: `uniform sampler2D tRays; uniform vec3 uColor; uniform float uK; varying vec2 vUv;
        void main(){ float r = texture2D(tRays, vUv).r; gl_FragColor = vec4(uColor * pow(r, 1.5) * uK, 0.0); }`,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: overCouch ? THREE.DstAlphaFactor : THREE.OneFactor,
      blendDst: THREE.OneFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
    });
  const q = (m: THREE.Material) => { const sc = new THREE.Scene(); const me = new THREE.Mesh(quadGeo, m); me.frustumCulled = false; sc.add(me); return sc; };
  return { maskRT, raysRT, cam, streak, streakScene: q(streak), roomAdd: q(add(false)), couchAdd: q(add(true)),
    setSize(w: number, h: number) {
      // soft streaks: half size, a quarter on weak devices (they look the same once blended)
      const k = env.lowPower ? 2 : 1;
      maskRT.setSize(Math.max(2, w >> k), Math.max(2, h >> k)); raysRT.setSize(Math.max(2, w >> k), Math.max(2, h >> k));
    } };
}

export function mountHeroRoom(hero: HTMLElement) {
  const bg = hero.querySelector<HTMLCanvasElement>('.hero__room')!;
  const fg = hero.querySelector<HTMLCanvasElement>('.hero__couch')!;
  const host = bg.parentElement!;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: fg, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return { intro() {}, setScroll() {} }; // no WebGL: the photo underneath stays
  }
  const ctx2d = bg.getContext('2d')!;
  const coarse = matchMedia('(hover: none), (pointer: coarse)').matches;
  const dpr = Math.min(devicePixelRatio || 1, env.lowPower ? 1.25 : coarse ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.6;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(34, 1, 0.05, 40);
  const rays = makeRays();
  let dirty = true;
  let roomReady = false, couchReady = false, couchFailed = false, shadowsDirty = true;
  let texLeft = 3;
  const { room, occluders } = buildRoom(() => {
    texLeft--;
    dirty = true;
    if (!texLeft) { shadowsDirty = true; roomReady = true; needBake = true; arrive(); }
  });
  scene.add(room, occluders);
  const front = new THREE.Group(); // drawn over HVERDAG: the couch and the vase
  scene.add(front);
  const vase = buildVase();
  vase.position.set(1.75, 0, WALL_Z + 0.3);
  vase.rotation.y = 0.4;
  front.add(vase);

  // light: soft sky fill, a warm low sun through the window, a faint bounce off the floor
  scene.add(new THREE.HemisphereLight('#f2ede4', '#8f7a64', 1.05));
  const sun = new THREE.DirectionalLight('#ffe6c4', 15);
  // light falls 1.3 m sideways and 0.55 m down for every metre it travels towards the back wall
  const winC = new THREE.Vector3(LEFT_X, (WIN.sill + WIN.head) / 2, WALL_Z + WIN.z);
  sun.target.position.copy(winC).addScaledVector(SUN, WIN.z);
  sun.position.copy(sun.target.position).addScaledVector(SUN, -9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(SHADOW, SHADOW);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 0.5, far: 26 });
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight('#f4ece0', 0.45);
  fill.position.set(-2, 3, 4);
  // warm light bouncing in off the window reveal, washing the left of the room
  const splash = new THREE.PointLight('#ffdcb0', 11, 8, 1.5);
  splash.position.set(LEFT_X + 0.5, 1.9, WALL_Z + WIN.z);
  scene.add(splash);
  scene.add(fill);
  // the daylight from the window, just inside it: this is what throws the couch's and the
  // vase's shadows across the floor and up the back wall
  const key = new THREE.SpotLight('#ffe8cc', 22, 12, 0.62, 0.9, 1.1);
  key.position.set(LEFT_X + 0.35, 1.75, COUCH_Z + 0.9);
  key.target.position.set(COUCH_X + 0.9, 0.25, COUCH_Z - 0.1);
  key.castShadow = true;
  key.shadow.mapSize.set(env.lowPower ? SHADOW_LOW : SHADOW, env.lowPower ? SHADOW_LOW : SHADOW);
  Object.assign(key.shadow.camera, { near: 0.3, far: 14 });
  key.shadow.radius = 7;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const bounce = new THREE.DirectionalLight('#f2e4cf', 0.35);
  bounce.position.set(1, -1, 3);
  scene.add(bounce);

  // camera rig
  const look = new THREE.Vector3();
  const base = { x: 0.1, y: 0.8, z: 1.25, lookY: 0.32, lookZ: WALL_Z, fov: 38, yaw: -0.22 };
  let turn: THREE.Group | null = null;
  const place = () => {
    const a = innerWidth / Math.max(1, innerHeight);
    if (a < 0.8) Object.assign(base, { x: 0.26, y: 0.75, z: 2.05, lookY: 0.28, lookZ: COUCH_Z, fov: 50, yaw: -0.42 });
    else if (a < 1.25) Object.assign(base, { x: 0.3, y: 0.85, z: 1.9, lookY: -0.38, lookZ: WALL_Z, fov: 46, yaw: -0.32 });
    else Object.assign(base, { x: 0.1, y: 0.8, z: 1.25, lookY: 0.32, lookZ: WALL_Z, fov: 38, yaw: -0.22 });
    cam.fov = base.fov;
    if (turn) { turn.rotation.y = base.yaw; shadowsDirty = true; }
  };

  let W = 0, H = 0;
  const resize = () => {
    const r = host.getBoundingClientRect();
    const w = Math.round(r.width), h = Math.round(r.height);
    if (!w || !h || (w === W && h === H)) return;
    W = w; H = h;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    needBake = true;
    place();
    cam.updateProjectionMatrix();
    dirty = true;
  };

  const p0 = new THREE.Vector3(), p1 = new THREE.Vector3();
  // a point on the sunlit wall, and one a metre back along the beam towards the window
  const beamB = new THREE.Vector3(LEFT_X + 1.3 * WIN.z, (WIN.sill + WIN.head) / 2 - 0.55 * WIN.z, WALL_Z);
  const beamA = beamB.clone().addScaledVector(SUN, -1);

  // The room (walls, floor, window light, god rays, the couch's shadows) is rendered ONCE into
  // the canvas behind HVERDAG, a little larger than the screen. When the camera drifts with the
  // pointer, scroll or intro, that picture is only shifted and scaled by the compositor so the
  // back wall stays exactly where the live camera would put it. Each frame the GPU draws the
  // couch and the vase alone.
  const bakeCam = new THREE.PerspectiveCamera(34, 1, 0.05, 40);
  let needBake = true;
  const pose = (c: THREE.PerspectiveCamera, px: number, py: number, sc: number, intro: number) => {
    c.position.set(base.x + px * 0.28, base.y - py * 0.12 + sc * 0.3, base.z + intro * 0.8 - sc * 0.35);
    look.set(base.x * (base.lookZ === WALL_Z ? 0.6 : 1) + px * 0.05, base.lookY, base.lookZ);
    c.lookAt(look);
  };
  const bake = () => {
    const bw = Math.round(W * MARGIN), bh = Math.round(H * MARGIN);
    pose(bakeCam, 0, 0, 0, 0);
    bakeCam.fov = (2 * Math.atan(MARGIN * Math.tan((cam.fov * Math.PI) / 360)) * 180) / Math.PI;
    bakeCam.aspect = cam.aspect;
    bakeCam.updateProjectionMatrix();
    bakeCam.updateMatrixWorld();
    renderer.setSize(bw, bh, false);
    rays.setSize(bw, bh);
    renderer.setClearColor(0x000000, 0);
    if (shadowsDirty) {
      // one shadow pass with everything in it; the couch keeps using it every frame
      renderer.shadowMap.needsUpdate = true;
      renderer.setRenderTarget(null);
      renderer.render(scene, bakeCam);
      shadowsDirty = false;
    }
    // god rays: a small render of the bright parts, streaked along the sunbeam on screen
    p0.copy(beamA).project(bakeCam);
    p1.copy(beamB).project(bakeCam);
    rays.streak.uniforms.uDir.value.set(p1.x - p0.x, p1.y - p0.y).normalize().multiplyScalar(0.0105);
    renderer.setRenderTarget(rays.maskRT);
    renderer.clear();
    renderer.render(scene, bakeCam);
    renderer.setRenderTarget(rays.raysRT);
    renderer.render(rays.streakScene, rays.cam);
    renderer.setRenderTarget(null);
    renderer.autoClear = false;
    renderer.clear();
    front.visible = false;
    renderer.render(scene, bakeCam);
    renderer.render(rays.roomAdd, rays.cam);
    front.visible = true;
    renderer.autoClear = true;
    bg.width = Math.round(bw * dpr);
    bg.height = Math.round(bh * dpr);
    ctx2d.filter = GRADE;
    grade(renderer.domElement, ctx2d, bg.width, bg.height);
    ctx2d.filter = 'none';
    renderer.setSize(W, H, false);
    needBake = false;
  };
  const draw = () => {
    pose(cam, 0, 0, 0, 0);
    cam.updateMatrixWorld();
    if (roomReady && needBake) bake();
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    if (couchReady) {
      room.visible = false;
      renderer.render(scene, cam);
      room.visible = true;
    }
  };

  // the couch
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const load = (file: string, n = 0): Promise<THREE.Group> =>
    new Promise((res, rej) =>
      loader.load(`${BASE}models/${file}`, (g) => res(g.scene), undefined, (e) => (n < 2 ? setTimeout(() => load(file, n + 1).then(res, rej), n ? 4000 : 1500) : rej(e))),
    );
  const couchP = load('sofa.glb').then((model) => {
    model.traverse((c) => {
      const m = c as THREE.Mesh;
      if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; }
    });
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const s = COUCH_W / Math.max(size.x, size.z);
    model.scale.setScalar(s);
    const b2 = new THREE.Box3().setFromObject(model);
    const ctr = b2.getCenter(new THREE.Vector3());
    model.position.set(-ctr.x, -b2.min.y, -ctr.z);
    turn = new THREE.Group();
    turn.add(model);
    turn.rotation.y = base.yaw;
    turn.position.set(COUCH_X, 0, COUCH_Z);
    front.add(turn);
    // contact shadow under it, drawn with the couch so the couch itself never hides it:
    // a wide soft pool plus a tight dark core where the frame nearly touches the floor
    const shTex = contactShadow();
    const boxTex = boxShadow();
    const pool = (sx: number, sz: number, op: number, tex = shTex) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, toneMapped: false }));
      m.rotation.set(-Math.PI / 2, 0, 0);
      m.scale.set(size.x * s * sx, size.z * s * sz, 1);
      m.position.y = 0.002;
      m.renderOrder = -1;
      return m;
    };
    const shadowRig = new THREE.Group();
    shadowRig.add(pool(1.3, 1.3, 0.5), pool(1.2, 1.18, 0.85, boxTex));
    turn.add(shadowRig);
    // light the leather with the room itself
    const pm = new THREE.PMREMGenerator(renderer);
    front.visible = false;
    const envRT = pm.fromScene(scene, 0.03, 0.05, 20, { size: 128, position: new THREE.Vector3(COUCH_X, 1.0, COUCH_Z + 1.2) });
    front.visible = true;
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.55;
    pm.dispose();
    couchReady = true;
    shadowsDirty = true;
    needBake = true;
    arrive();
  }).catch(() => { couchFailed = true; arrive(); });

  // Nothing in the hero follows the mouse. The room and the couch are each drawn once (again only
  // on resize or when an asset arrives); scrolling moves the two finished pictures with a
  // pre-made parallax on the compositor, so the GPU never redraws them.
  new ResizeObserver(resize).observe(host);
  resize();
  // Nothing is drawn until the room textures and the couch are both in. Then, while the welcome
  // screen still covers the page, everything is prepared in small steps so no step can freeze
  // the logo animation: shaders compile off the main thread, textures upload one per task, the
  // room is baked and the couch drawn, the canvases fade in, the hero photo is decoded and two
  // frames have painted. Only then does the welcome screen get its "ready".
  const yieldNow = () => ((globalThis as unknown as { scheduler?: { yield?: () => Promise<void> } }).scheduler?.yield?.() ?? new Promise<void>((r) => setTimeout(r, 0)));
  const frames = (n: number) => new Promise<void>((r) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); });
  let preparing = false, prepared = false;
  function arrive() {
    if (preparing || !roomReady || !(couchReady || couchFailed)) return;
    preparing = true;
    (async () => {
      try {
        scene.updateMatrixWorld(true);
        try { await renderer.compileAsync(scene, cam); } catch { /* compiled on first draw instead */ }
        const seen = new Set<THREE.Texture>();
        const maps: THREE.Texture[] = [];
        scene.traverse((o) => {
          const mat = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
          if (!mat) return;
          for (const t of [mat.map, mat.normalMap, mat.bumpMap, mat.roughnessMap, mat.metalnessMap, mat.alphaMap, mat.aoMap]) if (t && !seen.has(t)) { seen.add(t); maps.push(t); }
        });
        for (const t of maps) { renderer.initTexture(t); await yieldNow(); }
        prepared = true;
        dirty = true;
        await new Promise<void>((r) => gsap.ticker.add(function f() { if (!dirty) { gsap.ticker.remove(f); r(); } }));
        bg.classList.add('is-in');
        fg.classList.add('is-in');
        const photo = hero.querySelector<HTMLImageElement>('.hero__bg .ph img');
        await Promise.race([photo?.decode?.().catch(() => {}) ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1500))]);
        await frames(2);
      } finally {
        (window as unknown as { __heroReady?: boolean }).__heroReady = true;
        window.dispatchEvent(new Event('hero:ready'));
      }
    })();
  }
  gsap.ticker.add(() => {
    if (!dirty) return;
    if (!prepared) { dirty = false; return; }
    dirty = false;
    draw();
  });
  let lastScroll = -1;
  const scrollTo = (p: number) => {
    if (Math.abs(p - lastScroll) < 1e-4) return;
    lastScroll = p;
    // the room lags most (it is furthest away) and swells a little so its edges never show;
    // the couch lags less, so it slides over the room
    bg.style.transform = `translate3d(0, ${(p * H * 0.22).toFixed(1)}px, 0) scale(${(1 + p * 0.15).toFixed(4)})`;
    fg.style.transform = `translate3d(0, ${(p * H * 0.08).toFixed(1)}px, 0) scale(${(1 + p * 0.05).toFixed(4)})`;
  };

  return {
    setScroll(p: number) { if (!env.reduced) scrollTo(p); },
    intro() {
      couchP.finally(() => {
        if (env.reduced) return;
        // the couch settles into place: a one-off transform on its wrapper, no redraws
        gsap.fromTo(fg.parentElement!, { scale: 1.12, yPercent: 4 }, { scale: 1, yPercent: 0, duration: 2.6, ease: 'expo.out', clearProps: 'transform' });
      });
    },
  };
}
