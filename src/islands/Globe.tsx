import { HardDrivesIcon } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";
import {
  BackSide,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";

// A spinning dotted globe with exposed-server markers and probe arcs from an India-based
// scanner. Labels are HTML, positioned each frame from the 3D pin heads and faded out as
// their marker turns away.

type Server = {
  city: string;
  lat: number;
  lng: number;
  host: string;
  finding: string;
  severity: "critical" | "review";
};

// Colours per site theme. Dark: a night globe with lavender land. Light: a pale lavender
// globe with brand-violet land. The halo is kept faint on both so it doesn't pull focus.
const PALETTES = {
  dark: {
    sphere: "#140f1e",
    glow: "#8a6ce0",
    halo: 0.35,
    land: "#b9a4ec",
    scanner: "#c9a8ff",
    critical: "#ff5a6e",
    review: "#ffc04d",
  },
  light: {
    sphere: "#efeafc",
    glow: "#a58cf0",
    halo: 0.16,
    land: "#6d3fd6",
    scanner: "#2e1a6b",
    critical: "#e11d48",
    review: "#d97706",
  },
};
type Theme = keyof typeof PALETTES;
const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";
const SCANNER = { lat: 17.39, lng: 78.49 }; // Hyderabad: scan workers run from India.
const PIN = 1.17; // Pin head radius; the globe has radius 1.
const toVec = (lat: number, lng: number, r: number) => {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
};

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.55, "rgba(255,255,255,1)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

export default function Globe({ servers }: { servers: readonly Server[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  // The scene is rebuilt when the site theme changes; the rotation carries over.
  const [theme, setTheme] = useState<Theme>("dark");
  const rotation = useRef<number | null>(null);

  useEffect(() => {
    setTheme(readTheme());
    const watch = new MutationObserver(() => setTheme(readTheme()));
    watch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const el = wrap.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ── Scene ──────────────────────────────────────────────────────────────
    const renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new Scene();
    const camera = new PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 4.85);

    const tilt = new Group(); // fixed tilt so the northern hemisphere faces us
    tilt.rotation.x = 0.32;
    const spin = new Group(); // the part that turns
    tilt.add(spin);
    scene.add(tilt);

    // Start with India in view.
    const home = toVec(20, 78, 1);
    spin.rotation.y = rotation.current ?? Math.atan2(-home.x, home.z) + 0.35;
    const COLORS = PALETTES[theme];

    const disposables: { dispose(): void }[] = [];
    const track = <T extends { dispose(): void }>(d: T) => (
      disposables.push(d),
      d
    );

    const sphereGeo = track(new SphereGeometry(1, 64, 64));
    spin.add(
      new Mesh(
        sphereGeo,
        track(new MeshBasicMaterial({ color: new Color(COLORS.sphere) })),
      ),
    );

    // Atmosphere: a back-facing shell that glows towards its rim.
    const glowMat = track(
      new ShaderMaterial({
        uniforms: {
          color: { value: new Color(COLORS.glow) },
          strength: { value: COLORS.halo },
        },
        vertexShader: `varying vec3 vNormal;
          void main() { vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform vec3 color; uniform float strength; varying vec3 vNormal;
          void main() { float i = pow(clamp(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 2.5) * strength; gl_FragColor = vec4(color, i); }`,
        side: BackSide,
        blending: NormalBlending,
        transparent: true,
        depthWrite: false,
      }),
    );
    const glow = new Mesh(sphereGeo, glowMat);
    glow.scale.setScalar(1.17);
    tilt.add(glow);

    // Land: one point per sampled location, loaded after first paint.
    const dot = track(dotTexture());
    let cancelled = false;
    // Set once the continents are in the scene: the first frame after that marks the wrapper
    // data-globe-ready, and the page fades its still poster out (ctem.astro). If WebGL or this
    // fetch fails, the attribute never appears and the poster simply stays.
    let landReady = false;
    fetch("/globe/land.json")
      .then((r) => r.json() as Promise<[number, number][]>)
      .then((pts) => {
        if (cancelled) return;
        const pos: number[] = [];
        const col: number[] = [];
        const base = new Color(COLORS.land);
        for (const [lat, lng] of pts) {
          const v = toVec(lat, lng, 1.004);
          pos.push(v.x, v.y, v.z);
          const k = 0.45 + Math.random() * 0.55;
          col.push(base.r * k, base.g * k, base.b * k);
        }
        const geo = track(new BufferGeometry());
        geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
        geo.setAttribute("color", new Float32BufferAttribute(col, 3));
        const mat = track(
          new PointsMaterial({
            size: 0.034,
            map: dot,
            vertexColors: true,
            transparent: true,
            alphaTest: 0.2,
            depthWrite: false,
          }),
        );
        spin.add(new Points(geo, mat));
        landReady = true;
        if (reduced) frame(0);
      })
      .catch(() => {});

    // Markers: a dot, a pulsing ring, a pin and a pin head per server.
    const z = new Vector3(0, 0, 1);
    const ringGeo = track(new RingGeometry(0.022, 0.03, 40));
    const dotGeo = track(new CircleGeometry(0.02, 24));
    const headGeo = track(new SphereGeometry(0.013, 12, 12));
    const markers = servers.map((s, i) => {
      const color = new Color(COLORS[s.severity]);
      const n = toVec(s.lat, s.lng, 1).normalize();
      const q = (o: Mesh) => (o.quaternion.setFromUnitVectors(z, n), o);
      const surface = q(
        new Mesh(dotGeo, track(new MeshBasicMaterial({ color }))),
      );
      surface.position.copy(n.clone().multiplyScalar(1.006));
      const ringMat = track(
        new MeshBasicMaterial({ color, transparent: true, depthWrite: false }),
      );
      const ring = q(new Mesh(ringGeo, ringMat));
      ring.position.copy(n.clone().multiplyScalar(1.007));
      const pinGeo = track(
        new BufferGeometry().setFromPoints([
          n.clone().multiplyScalar(1.006),
          n.clone().multiplyScalar(PIN),
        ]),
      );
      const pin = new Line(
        pinGeo,
        track(
          new LineBasicMaterial({ color, transparent: true, opacity: 0.85 }),
        ),
      );
      const head = new Mesh(headGeo, track(new MeshBasicMaterial({ color })));
      head.position.copy(n.clone().multiplyScalar(PIN));
      spin.add(surface, ring, pin, head);
      return {
        ring,
        ringMat,
        anchor: n.clone().multiplyScalar(PIN),
        phase: i * 0.37,
      };
    });

    // The scanner: a lavender marker with probe arcs out to a few of the servers.
    const scannerN = toVec(SCANNER.lat, SCANNER.lng, 1).normalize();
    const scannerColor = new Color(COLORS.scanner);
    const scannerDot = new Mesh(
      dotGeo,
      track(new MeshBasicMaterial({ color: scannerColor })),
    );
    scannerDot.quaternion.setFromUnitVectors(z, scannerN);
    scannerDot.position.copy(scannerN.clone().multiplyScalar(1.006));
    spin.add(scannerDot);
    const arcs = servers
      .filter((s) =>
        ["Frankfurt", "Tokyo", "Sydney", "Singapore", "London"].includes(
          s.city,
        ),
      )
      .map((s, i) => {
        const a = scannerN.clone().multiplyScalar(1.006);
        const b = toVec(s.lat, s.lng, 1.006);
        const mid = a.clone().add(b).multiplyScalar(0.5);
        mid.setLength(1 + a.distanceTo(b) * 0.38);
        const curve = new QuadraticBezierCurve3(a, mid, b);
        const geo = track(
          new BufferGeometry().setFromPoints(curve.getPoints(64)),
        );
        spin.add(
          new Line(
            geo,
            track(
              new LineBasicMaterial({
                color: scannerColor,
                transparent: true,
                opacity: 0.22,
              }),
            ),
          ),
        );
        const probe = new Mesh(
          headGeo,
          track(new MeshBasicMaterial({ color: scannerColor })),
        );
        probe.scale.setScalar(0.8);
        spin.add(probe);
        return { curve, probe, offset: i * 0.55 };
      });

    // ── Size ───────────────────────────────────────────────────────────────
    let w = 0;
    let h = 0;
    const resize = () => {
      const r = el.getBoundingClientRect();
      w = r.width;
      h = r.height;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reduced) frame(0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // ── Drag to turn ───────────────────────────────────────────────────────
    let dragging = false;
    let lastX = 0;
    let velocity = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = (e.clientX - lastX) * 0.006;
      lastX = e.clientX;
      spin.rotation.y += dx;
      velocity = dx;
      if (reduced) frame(0);
    };
    const up = () => (dragging = false);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    // ── Frame ──────────────────────────────────────────────────────────────
    const v = new Vector3();
    const sizes: { w: number; h: number }[] = [];
    const frame = (t: number) => {
      const time = t / 1000;
      for (const m of markers) {
        const k = reduced ? 0.35 : ((time + m.phase) % 2.2) / 2.2;
        m.ring.scale.setScalar(1 + k * 2.4);
        m.ringMat.opacity = 0.85 * (1 - k);
      }
      for (const a of arcs) {
        const k = reduced ? 0.6 : ((time * 0.35 + a.offset) % 1.4) / 1.4;
        a.probe.visible = k < 1;
        a.probe.position.copy(a.curve.getPoint(Math.min(k, 1)));
      }
      renderer.render(scene, camera);
      if (landReady && !el.hasAttribute("data-globe-ready")) el.setAttribute("data-globe-ready", "");

      // Labels follow their pin heads and fade as the marker turns towards the limb. The most
      // front-facing labels are placed first; any label that would overlap one is hidden.
      const placed: { x: number; y: number; w: number; h: number }[] = [];
      markers
        .map((m, i) => {
          v.copy(m.anchor).applyMatrix4(spin.matrixWorld);
          const facing = v.z / v.length();
          v.project(camera);
          return { i, facing, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h };
        })
        .sort((a, b) => b.facing - a.facing)
        .forEach(({ i, facing, x, y }) => {
          const label = labels.current[i];
          if (!label) return;
          let alpha = Math.min(1, Math.max(0, (facing - 0.18) / 0.25));
          // Label contents never change, so measure once rather than forcing layout every frame.
          const size = (sizes[i] ??= {
            w: label.offsetWidth,
            h: label.offsetHeight,
          });
          const lw = size.w;
          const lh = size.h;
          // Keep labels inside the container on narrow screens; the pin still marks the spot.
          const cx = Math.min(Math.max(x, lw / 2 + 4), w - lw / 2 - 4);
          const box = { x: cx - lw / 2, y: y - lh - 8, w: lw, h: lh };
          const pad = 6;
          const hit = placed.some(
            (p) =>
              box.x < p.x + p.w + pad &&
              box.x + box.w + pad > p.x &&
              box.y < p.y + p.h + pad &&
              box.y + box.h + pad > p.y,
          );
          if (hit) alpha = 0;
          else if (alpha > 0.05) placed.push(box);
          label.style.opacity = String(alpha);
          label.style.visibility = alpha > 0.01 ? "visible" : "hidden";
          label.style.transform = `translate3d(${cx}px, ${y}px, 0) translate(-50%, calc(-100% - 8px))`;
        });
    };

    // ── Loop: spin, pause off screen ───────────────────────────────────────
    let raf = 0;
    let running = false;
    let prev = 0;
    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - prev) / 1000 || 0);
      prev = t;
      if (!dragging) {
        spin.rotation.y += dt * 0.12 + velocity;
        velocity *= 0.94;
      }
      frame(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced) return;
      running = true;
      prev = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([entry]) =>
      entry?.isIntersecting && !document.hidden ? start() : stop(),
    );
    io.observe(el);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    if (reduced) frame(0);

    return () => {
      rotation.current = spin.rotation.y;
      cancelled = true;
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      for (const d of disposables) d.dispose();
      renderer.dispose();
    };
  }, [servers, theme]);

  return (
    <div ref={wrap} className="relative aspect-square w-full select-none">
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_9%,transparent),transparent)] blur-2xl"
      />
      <canvas
        ref={canvasRef}
        aria-label="A spinning globe marking exposed servers around the world"
        role="img"
        className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing"
      />
      {servers.map((s, i) => (
        <div
          key={s.host}
          ref={(node) => {
            labels.current[i] = node;
          }}
          className="pointer-events-none absolute top-0 left-0 will-change-transform"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <div className="rounded-md border border-foreground/10 bg-card/85 px-2 py-1.5 whitespace-nowrap shadow-[0_8px_24px_-8px_var(--shade)] backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[10.5px] text-muted-foreground">
              <HardDrivesIcon size={11} weight="bold" />
              <span className="font-mono text-foreground">{s.host}</span>
              <span>· {s.city}</span>
            </div>
            <div
              className={`mt-0.5 flex items-center gap-1.5 text-[11px] font-medium ${s.severity === "critical" ? "text-destructive" : "text-warning"}`}
            >
              <span
                className={`size-1.5 rounded-full ${s.severity === "critical" ? "bg-destructive" : "bg-warning"}`}
              />
              {s.finding}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
