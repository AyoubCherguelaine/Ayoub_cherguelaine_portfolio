// Browser-only module. Import it dynamically from a "use client" component (see HeroScene.tsx).
/**
 * Hero WebGL scene: a stack of bilingual pages, a scan beam that draws OCR bounding boxes
 * on the front page as it passes, and particles that carry the read text into floating
 * "structured field" cards. Browser-only — loaded with a dynamic import after hydration.
 */
import * as THREE from 'three';

export interface DocumentSceneOptions {
  dir: 'rtl' | 'ltr';
  onReady?: () => void;
}

const PAGE_W = 2.1;
const PAGE_H = PAGE_W * 1.414;
const TEX_W = 512;
const TEX_H = Math.round(TEX_W * 1.414);
const PARTICLES = 320;
const SCAN_SECONDS = 4.2;
const CYCLE_SECONDS = 5.6;

const EMERALD = '#34d399';
const MINT = '#a7f3d0';

/** Small deterministic PRNG so every page layout is stable between frames and reloads. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Line { x: number; y: number; w: number; h: number }

/** Abstract bilingual layout: right-aligned (Arabic) blocks, left-aligned (French) blocks, a table. */
function pageLayout(seed: number): Line[] {
  const r = rng(seed);
  const m = 44;
  const lines: Line[] = [];
  let y = 120;
  // Title
  lines.push({ x: TEX_W - m - 210, y: 64, w: 210, h: 18 });
  lines.push({ x: m, y: 66, w: 150, h: 14 });
  for (let block = 0; block < 3; block++) {
    const rtl = block % 2 === 0;
    const count = 3 + Math.floor(r() * 3);
    for (let i = 0; i < count; i++) {
      const w = (TEX_W - m * 2) * (i === count - 1 ? 0.35 + r() * 0.3 : 0.75 + r() * 0.25);
      lines.push({ x: rtl ? TEX_W - m - w : m, y, w, h: 9 });
      y += 22;
    }
    y += 22;
  }
  // Table
  const cols = [m, m + 150, m + 290];
  for (let row = 0; row < 4; row++) {
    for (const cx of cols) {
      lines.push({ x: cx, y, w: 90 + r() * 30, h: 9 });
    }
    y += 26;
  }
  return lines;
}

function makeCanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { c, g: c.getContext('2d')! };
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function texture(canvas: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function paperTexture(lines: Line[], scanned: boolean) {
  const { c, g } = makeCanvas(TEX_W, TEX_H);
  g.fillStyle = '#f6faf7';
  g.fillRect(0, 0, TEX_W, TEX_H);
  // Stamp
  g.strokeStyle = 'rgba(0, 98, 51, 0.35)';
  g.lineWidth = 4;
  g.beginPath();
  g.arc(TEX_W - 110, TEX_H - 110, 46, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.arc(TEX_W - 110, TEX_H - 110, 34, 0, Math.PI * 2);
  g.stroke();

  for (const l of lines) {
    g.fillStyle = scanned ? '#1f3b2c' : '#b9c6bf';
    roundRect(g, l.x, l.y, l.w, l.h, l.h / 2);
    g.fill();
    if (scanned) {
      g.fillStyle = 'rgba(52, 211, 153, 0.22)';
      g.strokeStyle = 'rgba(16, 185, 129, 0.95)';
      g.lineWidth = 2;
      roundRect(g, l.x - 5, l.y - 5, l.w + 10, l.h + 10, 4);
      g.fill();
      g.stroke();
    }
  }
  if (scanned) {
    g.strokeStyle = 'rgba(16, 185, 129, 0.95)';
    g.lineWidth = 2;
    g.setLineDash([6, 5]);
    roundRect(g, TEX_W - 164, TEX_H - 164, 108, 108, 8);
    g.stroke();
  }
  return texture(c);
}

function fieldCardTexture(seed: number) {
  const r = rng(seed);
  const w = 320;
  const h = 96;
  const { c, g } = makeCanvas(w, h);
  roundRect(g, 3, 3, w - 6, h - 6, 18);
  g.fillStyle = 'rgba(6, 46, 27, 0.72)';
  g.fill();
  g.strokeStyle = 'rgba(110, 231, 183, 0.75)';
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = MINT;
  roundRect(g, 26, 26, 70 + r() * 40, 10, 5);
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.85)';
  roundRect(g, 26, 52, 150 + r() * 100, 16, 8);
  g.fill();
  // Confidence dot
  g.fillStyle = EMERALD;
  g.beginPath();
  g.arc(w - 34, 34, 8, 0, Math.PI * 2);
  g.fill();
  return texture(c);
}

function glowTexture() {
  const { c, g } = makeCanvas(16, 128);
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, 'rgba(52,211,153,0)');
  grad.addColorStop(0.5, 'rgba(52,211,153,0.85)');
  grad.addColorStop(1, 'rgba(52,211,153,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 16, 128);
  return texture(c);
}

function dotTexture() {
  const { c, g } = makeCanvas(64, 64);
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(167,243,208,0.9)');
  grad.addColorStop(1, 'rgba(52,211,153,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return texture(c);
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function createDocumentScene(canvas: HTMLCanvasElement, opts: DocumentSceneOptions): () => void {
  const side = opts.dir === 'rtl' ? -1 : 1; // Fields float on the reading-end side.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 0, 9);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(o: T) => (disposables.push(o), o);

  const root = new THREE.Group();
  root.rotation.y = -0.32 * side;
  root.rotation.x = 0.06;
  scene.add(root);

  // Back pages: a loose fanned stack.
  const pageGeo = track(new THREE.PlaneGeometry(PAGE_W, PAGE_H));
  const stackX = -0.75 * side;
  const backPages: THREE.Mesh[] = [];
  for (let i = 1; i <= 4; i++) {
    const mat = track(
      new THREE.MeshBasicMaterial({
        map: track(paperTexture(pageLayout(i * 31), false)),
        transparent: true,
        opacity: 0.9 - i * 0.17,
        depthWrite: false,
      })
    );
    const mesh = new THREE.Mesh(pageGeo, mat);
    mesh.position.set(stackX + (i * 0.16 + 0.05) * -side, i * 0.09, -i * 0.42);
    mesh.rotation.z = (i % 2 ? 1 : -1) * 0.03 * i;
    mesh.renderOrder = -i;
    root.add(mesh);
    backPages.push(mesh);
  }

  // Front page: paper → scanned texture revealed above the beam.
  const frontLayout = pageLayout(7);
  const frontUniforms = {
    uPaper: { value: track(paperTexture(frontLayout, false)) },
    uScan: { value: track(paperTexture(frontLayout, true)) },
    uBeam: { value: 1.0 },
    uFade: { value: 1.0 },
  };
  const frontMat = track(
    new THREE.ShaderMaterial({
      uniforms: frontUniforms,
      transparent: true,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uPaper;
        uniform sampler2D uScan;
        uniform float uBeam;
        uniform float uFade;
        varying vec2 vUv;
        void main() {
          vec4 a = texture2D(uPaper, vUv);
          vec4 b = texture2D(uScan, vUv);
          float m = smoothstep(uBeam - 0.004, uBeam + 0.004, vUv.y) * uFade;
          gl_FragColor = mix(a, b, m);
          #include <colorspace_fragment>
        }
      `,
    })
  );
  const front = new THREE.Mesh(pageGeo, frontMat);
  front.position.set(stackX, 0, 0.02);
  root.add(front);

  // Scan beam: a bright line plus a soft glow band.
  const beam = new THREE.Group();
  const lineMat = track(
    new THREE.MeshBasicMaterial({ color: 0xd1fae5, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  beam.add(new THREE.Mesh(track(new THREE.PlaneGeometry(PAGE_W * 1.12, 0.018)), lineMat));
  const glowMat = track(
    new THREE.MeshBasicMaterial({
      map: track(glowTexture()),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  beam.add(new THREE.Mesh(track(new THREE.PlaneGeometry(PAGE_W * 1.12, 0.42)), glowMat));
  beam.position.set(stackX, 0, 0.06);
  root.add(beam);

  // Structured field cards the read text flows into.
  const cardGeo = track(new THREE.PlaneGeometry(1.5, 0.45));
  const cards: THREE.Mesh[] = [];
  const cardX = 1.45 * side;
  for (let i = 0; i < 4; i++) {
    const mat = track(
      new THREE.MeshBasicMaterial({ map: track(fieldCardTexture(i * 17 + 3)), transparent: true, depthWrite: false })
    );
    const card = new THREE.Mesh(cardGeo, mat);
    card.position.set(cardX + (i % 2) * 0.18 * side, 1.05 - i * 0.62, 0.9);
    card.rotation.y = 0.18 * side;
    root.add(card);
    cards.push(card);
  }

  // Particles: leave the beam line, arc forward, land in a card.
  const positions = new Float32Array(PARTICLES * 3);
  const colors = new Float32Array(PARTICLES * 3);
  const start = new Float32Array(PARTICLES * 3);
  const target = new Float32Array(PARTICLES * 3);
  const phase = new Float32Array(PARTICLES);
  const speed = new Float32Array(PARTICLES);
  const pr = rng(99);
  const respawn = (i: number, beamY: number) => {
    start[i * 3] = stackX + (pr() - 0.5) * PAGE_W * 0.9;
    start[i * 3 + 1] = beamY;
    start[i * 3 + 2] = 0.08;
    const card = cards[Math.floor(pr() * cards.length)];
    target[i * 3] = card.position.x + (pr() - 0.5) * 1.2;
    target[i * 3 + 1] = card.position.y + (pr() - 0.5) * 0.25;
    target[i * 3 + 2] = card.position.z + 0.02;
  };
  for (let i = 0; i < PARTICLES; i++) {
    respawn(i, (pr() - 0.5) * PAGE_H);
    phase[i] = pr();
    speed[i] = 0.35 + pr() * 0.45;
  }
  const pGeo = track(new THREE.BufferGeometry());
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const pMat = track(
    new THREE.PointsMaterial({
      size: 0.075,
      map: track(dotTexture()),
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  root.add(new THREE.Points(pGeo, pMat));

  // Layout
  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep ~5.2 world units of width visible on narrow containers.
    const fitZ = 5.2 / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
    camera.position.z = Math.max(7.2, fitZ);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  // Pointer parallax
  const pointer = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (!reducedMotion) window.addEventListener('pointermove', onPointer, { passive: true });

  const color = new THREE.Color();
  const frame = (time: number, dt: number) => {
    const cycle = time % CYCLE_SECONDS;
    const scanning = cycle < SCAN_SECONDS;
    const beamUv = scanning ? 1 - easeInOut(cycle / SCAN_SECONDS) : 0;
    frontUniforms.uBeam.value = beamUv;
    frontUniforms.uFade.value = scanning ? 1 : Math.max(0, 1 - (cycle - SCAN_SECONDS) / (CYCLE_SECONDS - SCAN_SECONDS));
    const beamY = (beamUv - 0.5) * PAGE_H;
    beam.position.y = beamY;
    const beamAlpha = scanning ? 1 : 0;
    lineMat.opacity += (beamAlpha - lineMat.opacity) * Math.min(1, dt * 8);
    glowMat.opacity = lineMat.opacity * 0.9;

    for (let i = 0; i < PARTICLES; i++) {
      phase[i] += dt * speed[i] * 0.5;
      if (phase[i] >= 1) {
        phase[i] -= 1;
        respawn(i, scanning ? beamY : (pr() - 0.5) * PAGE_H);
      }
      const t = easeInOut(phase[i]);
      const j = i * 3;
      positions[j] = start[j] + (target[j] - start[j]) * t;
      positions[j + 1] = start[j + 1] + (target[j + 1] - start[j + 1]) * t + Math.sin(phase[i] * Math.PI) * 0.25;
      positions[j + 2] = start[j + 2] + (target[j + 2] - start[j + 2]) * t + Math.sin(phase[i] * Math.PI) * 0.9;
      const a = Math.sin(phase[i] * Math.PI);
      color.setRGB(0.55 * a, 0.95 * a, 0.75 * a);
      colors[j] = color.r;
      colors[j + 1] = color.g;
      colors[j + 2] = color.b;
    }
    pGeo.attributes.position.needsUpdate = true;
    pGeo.attributes.color.needsUpdate = true;

    cards.forEach((c, i) => {
      c.position.z = 0.9 + Math.sin(time * 1.1 + i * 1.3) * 0.06;
    });
    backPages.forEach((p, i) => {
      p.position.y = (i + 1) * 0.09 + Math.sin(time * 0.7 + i) * 0.03;
    });

    const ry = -0.32 * side + pointer.x * 0.22;
    const rx = 0.06 + pointer.y * 0.12;
    root.rotation.y += (ry - root.rotation.y) * Math.min(1, dt * 3);
    root.rotation.x += (rx - root.rotation.x) * Math.min(1, dt * 3);
    root.position.y = Math.sin(time * 0.6) * 0.05;

    renderer.render(scene, camera);
  };

  // Loop only while visible on screen and the tab is active.
  let raf = 0;
  let last = performance.now();
  let elapsed = 0;
  let onScreen = true;
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;
    frame(elapsed, dt);
    raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (raf || reducedMotion || !onScreen || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const pause = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) play();
    else pause();
  });
  io.observe(canvas);
  const onVisibility = () => (document.hidden ? pause() : play());
  document.addEventListener('visibilitychange', onVisibility);

  if (reducedMotion) {
    // One still frame mid-scan.
    elapsed = SCAN_SECONDS * 0.55;
    frame(elapsed, 0.016);
  } else {
    frame(0, 0.016);
    play();
  }
  opts.onReady?.();

  return () => {
    pause();
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pointermove', onPointer);
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
  };
}
