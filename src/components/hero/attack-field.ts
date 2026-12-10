// The home page's attack surface: a slow, rolling field of points (your assets), brighter
// where the cursor passes. It sits fixed behind the whole page; scrolling glides the camera
// forward across it (the field wraps, so it never runs out) and dims it under the content.
// While the hero is in view, an attack path plays out on it every few seconds: a few points
// flare red, get linked into a chain, then turn green once "verified and fixed", echoing the
// attack graph beside the headline. Loaded lazily by AttackField.astro, so three.js stays off
// the critical path.
//
// Hero mode (opts.scan): a bright scan band sweeps the field from the horizon towards the
// viewer, and the attack path is timed to light up as the band reaches it — so the visitor
// watches a scan find the chain, then sees it verified and fixed. Scrolling the hero pushes
// the band forward, so the page reads as an instrument rather than a screensaver.
//
// mountAttackField returns dispose(). Under Astro's ClientRouter the canvas is replaced on
// every navigation, so the old renderer, its rAF loop and its listeners must all be released.
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  LineBasicMaterial,
  LineSegments,
  NormalBlending,
  PerspectiveCamera,
  Plane,
  Points,
  Raycaster,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

const FIELD = { x0: -16, x1: 16, z0: -20, z1: 5 };
const CYCLE = 8.5; // seconds per attack-path sequence
const NODES = 4;
const TRAVEL_PER_PX = 0.0032; // field units the camera glides per pixel scrolled
const LEN = FIELD.z1 - FIELD.z0;
// Wrap a depth into the field, as the shader does, so the path rides the same terrain.
const wrapZ = (z: number) => ((((z - FIELD.z0) % LEN) + LEN) % LEN) + FIELD.z0;

// The surface height at (x, z). The vertex shader uses the same formula.
function wave(x: number, z: number, t: number) {
  return Math.sin(x * 0.32 + t * 0.55) * 0.5 + Math.sin(z * 0.45 - t * 0.38 + x * 0.14) * 0.38 + Math.sin((x + z) * 0.85 + t * 0.8) * 0.12;
}

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec3 uMouse;   // x, z on the field; y = hover strength 0..1
  uniform float uSize;
  uniform float uTravel; // how far the camera has glided, in field units
  uniform float uScanZ;  // depth of the scan band (hero mode)
  uniform float uScanOn; // 0..1 strength of the scan band
  attribute float aSeed;
  varying float vAlpha;
  varying float vHot;
  float wave(vec2 p, float t) {
    return sin(p.x * 0.32 + t * 0.55) * 0.5 + sin(p.y * 0.45 - t * 0.38 + p.x * 0.14) * 0.38 + sin((p.x + p.y) * 0.85 + t * 0.8) * 0.12;
  }
  void main() {
    vec3 p = position;
    p.z = mod(p.z - ${FIELD.z0.toFixed(1)} + uTravel, ${LEN.toFixed(1)}) + ${FIELD.z0.toFixed(1)};
    p.y += wave(p.xz, uTime);
    float hot = smoothstep(3.2, 0.0, distance(p.xz, uMouse.xz)) * uMouse.y;
    // The scan: a thin band of raised, brightened points, with a soft trailing wake.
    float band = smoothstep(0.85, 0.0, abs(p.z - uScanZ));
    float wake = smoothstep(4.0, 0.0, uScanZ - p.z) * step(p.z, uScanZ) * 0.35;
    float scan = max(band, wake) * uScanOn;
    hot = max(hot, scan);
    p.y += hot * 0.45 + band * uScanOn * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    gl_PointSize = uSize * (1.0 + hot * 1.4) * (7.0 / depth);
    float twinkle = 0.65 + 0.35 * sin(aSeed * 6.2831 + uTime * 1.3);
    vAlpha = clamp(1.5 - depth * 0.065, 0.0, 1.0) * twinkle;
    vHot = hot;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uHot;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vHot;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.05, r);
    gl_FragColor = vec4(mix(uColor, uHot, vHot), a * vAlpha * uOpacity * (1.0 + vHot * 1.5));
  }
`;

// Larger soft sprites for the attack-path nodes.
const nodeVertex = /* glsl */ `
  attribute float aAlpha;
  uniform float uSize;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (7.0 / -mv.z);
    vAlpha = aAlpha;
  }
`;
const nodeFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float core = smoothstep(0.16, 0.0, r);
    float halo = smoothstep(0.5, 0.0, r) * 0.45;
    gl_FragColor = vec4(mix(uColor, vec3(1.0), core * 0.6), (core + halo) * vAlpha);
  }
`;

// CSS custom properties hold oklch() colours, which three can't parse; let the browser
// convert them to sRGB through a 1×1 canvas.
const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
function cssColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  if (!probe) return new Color(fallback);
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = probe.getImageData(0, 0, 1, 1).data;
  return new Color().setRGB(r / 255, g / 255, b / 255, "srgb");
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

/**
 * `path: false` keeps the field and drops the attack-path animation (inner pages).
 * `scan: true` adds the hero scan band and times the attack path to it.
 * Returns dispose(), which releases the GPU context, the loop and every listener.
 */
export function mountAttackField(canvas: HTMLCanvasElement, opts: { path?: boolean; scan?: boolean } = {}): () => void {
  const host = canvas.parentElement!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = matchMedia("(max-width: 767px)").matches;

  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new Scene();
  const camera = new PerspectiveCamera(48, 1, 0.1, 60);
  camera.position.set(0, 2.6, 9);
  camera.lookAt(0, 1.2, -6);

  // ── The field ────────────────────────────────────────────────────────────
  const cols = small ? 64 : 120;
  const rows = small ? 30 : 56;
  const count = cols * rows;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const k = j * cols + i;
      // A little jitter so it reads as scattered hosts, not graph paper.
      positions[k * 3] = FIELD.x0 + ((i + Math.random() * 0.6) / cols) * (FIELD.x1 - FIELD.x0);
      positions[k * 3 + 1] = 0;
      positions[k * 3 + 2] = FIELD.z0 + ((j + Math.random() * 0.6) / rows) * (FIELD.z1 - FIELD.z0);
      seeds[k] = Math.random();
    }
  }
  const fieldGeo = new BufferGeometry();
  fieldGeo.setAttribute("position", new BufferAttribute(positions, 3));
  fieldGeo.setAttribute("aSeed", new BufferAttribute(seeds, 1));
  const field = {
    uTime: { value: 0 },
    uMouse: { value: new Vector3(0, 0, -100) },
    uSize: { value: small ? 4.2 : 5.2 },
    uTravel: { value: 0 },
    uColor: { value: new Color() },
    uHot: { value: new Color() },
    uOpacity: { value: 1 },
    uScanZ: { value: -100 },
    uScanOn: { value: opts.scan ? 1 : 0 },
  };
  const fieldMat = new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false, uniforms: field });
  scene.add(new Points(fieldGeo, fieldMat));

  // ── The attack path: a few nodes and the links between them ──────────────
  const nodePos = new BufferAttribute(new Float32Array(NODES * 3), 3);
  const nodeAlpha = new BufferAttribute(new Float32Array(NODES), 1);
  const nodeGeo = new BufferGeometry();
  nodeGeo.setAttribute("position", nodePos);
  nodeGeo.setAttribute("aAlpha", nodeAlpha);
  const node = { uSize: { value: small ? 26 : 34 }, uColor: { value: new Color() } };
  const nodeMat = new ShaderMaterial({ vertexShader: nodeVertex, fragmentShader: nodeFragment, transparent: true, depthWrite: false, uniforms: node });
  scene.add(new Points(nodeGeo, nodeMat));

  const linkPos = new BufferAttribute(new Float32Array((NODES - 1) * 2 * 3), 3);
  const linkGeo = new BufferGeometry();
  linkGeo.setAttribute("position", linkPos);
  const linkMat = new LineBasicMaterial({ transparent: true, depthWrite: false, opacity: 0 });
  scene.add(new LineSegments(linkGeo, linkMat));

  // Pick the next path: points spread left to right across the near band, low in the hero.
  // On wide screens it stays on the right, under the Chain panel, clear of the copy.
  let path: { x: number; z: number }[] = [];
  const pickPath = () => {
    const span = small ? 6 : 5.2;
    const start = small ? -3 + (Math.random() - 0.5) : 0.6 + Math.random() * 0.8;
    path = Array.from({ length: NODES }, (_, i) => ({
      x: start + (i / (NODES - 1)) * span + (Math.random() - 0.5) * 0.8,
      z: 1.6 + Math.random() * 1.2,
    }));
  };
  pickPath();

  // ── Theme ────────────────────────────────────────────────────────────────
  const palette = { attack: new Color(), fixed: new Color(), opacity: 1 };
  const applyTheme = () => {
    const light = document.documentElement.dataset.theme === "light";
    field.uColor.value = cssColor("--primary", "#b9a2f0");
    field.uHot.value = light ? cssColor("--primary", "#6d3fe0") : new Color(1, 1, 1);
    palette.opacity = light ? 0.6 : 1;
    palette.attack = cssColor("--destructive", "#ff5a5a");
    palette.fixed = cssColor("--success", "#4fd08a");
    const blending = light ? NormalBlending : AdditiveBlending;
    for (const m of [fieldMat, nodeMat, linkMat]) {
      m.blending = blending;
      m.needsUpdate = true;
    }
  };
  applyTheme();
  const themeWatch = new MutationObserver(() => {
    applyTheme();
    if (reduced) render(0);
  });
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // ── Pointer: project onto the field plane ────────────────────────────────
  const ray = new Raycaster();
  const ground = new Plane(new Vector3(0, 1, 0), 0);
  const ndc = new Vector2();
  const hit = new Vector3();
  let hover = 0;
  let hoverTarget = 0;
  const onPointer = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    if (e.clientY > r.bottom || e.clientY < r.top) return void (hoverTarget = 0);
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(ground, hit)) {
      field.uMouse.value.x = hit.x;
      field.uMouse.value.z = hit.z;
      hoverTarget = 1;
    }
  };
  const onLeave = () => (hoverTarget = 0);
  if (!reduced && matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
  }

  // ── Size ─────────────────────────────────────────────────────────────────
  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the field filling narrow screens.
    camera.fov = w / h < 1 ? 62 : 48;
    camera.updateProjectionMatrix();
  };
  const sizeWatch = new ResizeObserver(() => {
    resize();
    if (reduced) render(0);
  });
  sizeWatch.observe(host);
  resize();

  // ── Frame ────────────────────────────────────────────────────────────────
  let lastCycle = -1;
  function render(t: number) {
    field.uTime.value = t;
    hover += (hoverTarget - hover) * 0.06;
    field.uMouse.value.y = hover;

    // Scroll: glide forward, dim to a backdrop once past the hero, and play the attack path
    // only while the hero is in view.
    const scrolled = reduced ? 0 : scrollY;
    const travel = scrolled * TRAVEL_PER_PX;
    const past = scrolled / innerHeight;
    field.uTravel.value = travel;
    field.uOpacity.value = palette.opacity * (1 - 0.45 * smooth(0, 0.9, past));
    const pathShown = opts.path === false ? 0 : 1 - smooth(0.25, 0.6, past);

    // Attack path timeline within one cycle.
    const cycle = Math.floor(t / CYCLE);
    if (cycle !== lastCycle) {
      lastCycle = cycle;
      if (cycle > 0) pickPath();
    }
    const c = reduced ? 4.6 : t - cycle * CYCLE;
    // Scan mode shifts the path ~1.2s later so it lights as the band arrives, and the
    // band itself is pushed forward by scroll.
    const lag = opts.scan ? 1.2 : 0;
    if (opts.scan) {
      const sweep = smooth(0, 2.6, c);
      field.uScanZ.value = FIELD.z0 + 6 + sweep * (FIELD.z1 - FIELD.z0 - 4) + Math.min(past, 1) * 3;
      field.uScanOn.value = (1 - smooth(2.6, 3.4, c)) * (1 - smooth(0.2, 0.7, past));
    }
    const drawn = smooth(0.9 + lag, 2.8 + lag, c) * (NODES - 1);
    const fade = 1 - smooth(5.8 + lag * 0.6, 6.8 + lag * 0.6, c);
    const toFixed = smooth(3.6 + lag * 0.8, 4.4 + lag * 0.8, c);
    const color = palette.attack.clone().lerp(palette.fixed, toFixed);
    node.uColor.value = color;
    linkMat.color = color;
    linkMat.opacity = 0.7 * fade * pathShown;

    const at = path.map((p) => {
      const z = wrapZ(p.z + travel);
      return new Vector3(p.x, wave(p.x, z, t) + 0.06, z);
    });
    at.forEach((v, i) => {
      nodePos.setXYZ(i, v.x, v.y, v.z);
      nodeAlpha.setX(i, smooth(lag + i * 0.25, lag + i * 0.25 + 0.6, c) * fade * pathShown);
    });
    // Segment s runs from node s towards node s+1, drawn as far as `drawn` allows.
    for (let s = 0; s < NODES - 1; s++) {
      const a = at[s];
      const b = at[s + 1];
      if (!a || !b) continue;
      const tip = a.clone().lerp(b, clamp01(drawn - s));
      linkPos.setXYZ(s * 2, a.x, a.y, a.z);
      linkPos.setXYZ(s * 2 + 1, tip.x, tip.y, tip.z);
    }
    nodePos.needsUpdate = true;
    nodeAlpha.needsUpdate = true;
    linkPos.needsUpdate = true;
    renderer.render(scene, camera);
  }

  if (reduced) {
    render(0);
    canvas.dataset.ready = "";
  }

  // ── Loop, paused off screen and in hidden tabs ───────────────────────────
  let raf = 0;
  let visible = true;
  let started = 0;
  let elapsed = 0;
  const loop = (now: number) => {
    if (!started) started = now - elapsed * 1000;
    elapsed = (now - started) / 1000;
    render(elapsed);
    if (!canvas.dataset.ready) canvas.dataset.ready = "";
    raf = requestAnimationFrame(loop);
  };
  const play = () => {
    if (reduced || raf || !visible || document.hidden) return;
    started = 0;
    raf = requestAnimationFrame(loop);
  };
  const pause = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const io = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    if (visible) play();
    else pause();
  });
  io.observe(host);
  const onVisibility = () => (document.hidden ? pause() : play());
  document.addEventListener("visibilitychange", onVisibility);
  play();

  return () => {
    pause();
    io.disconnect();
    sizeWatch.disconnect();
    themeWatch.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointermove", onPointer);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    for (const g of [fieldGeo, nodeGeo, linkGeo]) g.dispose();
    for (const m of [fieldMat, nodeMat, linkMat]) m.dispose();
    renderer.dispose();
    // Hand the context back now rather than waiting for GC: browsers cap live WebGL
    // contexts at ~16, and a long SPA session would otherwise hit it.
    renderer.forceContextLoss();
  };
}
