"use client";

/**
 * "AI turbine" hero scene — plain three.js (no React reconciler) so it runs on
 * whatever React build Next.js ships.
 *
 * Story, in one picture: raw data (ink particles) streams through a pipe into a
 * hydro-style turbine whose hub is an AI core. The flow spins the rotor, comes
 * out the other side as refined coral "insight" in a tight helix, and the
 * turbine fires energy to the businesses orbiting it like planets.
 *
 * Press & hold the card to open the valve and boost the flow.
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";

const INK = 0x191d29;
const CORAL = 0xec5940;

export type SceneNode = { label: string };

type Props = {
  nodes: SceneNode[];
  active: number;
  still: boolean;
  running: boolean;
  onHover: (i: number | null) => void;
};

const PARTICLES = 2400;
const SAMPLES = 700;
const PIPE_R = 0.2;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const damp = (a: number, b: number, lambda: number, dt: number) =>
  THREE.MathUtils.lerp(a, b, 1 - Math.exp(-lambda * dt));

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(236,89,64,0.75)");
  grd.addColorStop(0.35, "rgba(236,89,64,0.28)");
  grd.addColorStop(1, "rgba(236,89,64,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Pipe centre-line in flow space: straight through the origin, gently wavy towards the ends. */
function pipeCurve(L: number) {
  const pts: THREE.Vector3[] = [];
  const n = 14;
  for (let i = 0; i <= n; i++) {
    const x = -L + (2 * L * i) / n;
    const s = Math.min(1, Math.abs(x) / 1.7) ** 2;
    pts.push(new THREE.Vector3(x, 0.7 * Math.sin(x * 0.85) * s, 0.75 * Math.sin(x * 0.6 + 0.9) * s));
  }
  return new THREE.CatmullRomCurve3(pts, false, "centripetal");
}

export default function HeroScene({ nodes, active, still, running, onHover }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tagIn = useRef<HTMLDivElement>(null);
  const tagOut = useRef<HTMLDivElement>(null);

  const live = useRef({ active, still, running, onHover });
  useEffect(() => {
    live.current = { active, still, running, onHover };
  });

  const controls = useRef<{ start: () => void; stop: () => void; renderOnce: () => void } | null>(null);

  useEffect(() => {
    const maybeMount = mountRef.current;
    if (!maybeMount) return;
    const mount: HTMLDivElement = maybeMount;

    /* ── Renderer / camera ─────────────────────────────────────────── */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    const dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    mount.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(2.5, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(CORAL, 1.4);
    rim.position.set(-4, -3, -2);
    scene.add(rim);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(o: T) => {
      disposables.push(o);
      return o;
    };

    const root = new THREE.Group(); // parallax + fit
    scene.add(root);
    // pipe + particles + turbine. Outer group turns the pipe on screen to suit the card shape;
    // inner group swings it into depth so the rotor is seen at a three-quarter angle.
    const flowTilt = new THREE.Group();
    root.add(flowTilt);
    const flow = new THREE.Group();
    flow.rotation.y = 0.82;
    flowTilt.add(flow);

    const glowTex = track(glowTexture());
    const inkMetal = track(new THREE.MeshStandardMaterial({ color: INK, metalness: 0.55, roughness: 0.32 }));
    const coralLine = track(new THREE.LineBasicMaterial({ color: CORAL }));

    /* ── Pipe (rebuilt on resize so it always runs off the card edges) ── */
    const pipeMat = track(
      new THREE.MeshStandardMaterial({
        color: INK,
        metalness: 0.2,
        roughness: 0.25,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const seamMat = track(new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.45 }));
    let pipe: THREE.Mesh | null = null;
    let seams: THREE.Line[] = [];

    const lutPos = new Float32Array(SAMPLES * 3);
    const lutNrm = new Float32Array(SAMPLES * 3);
    const lutBin = new Float32Array(SAMPLES * 3);
    let curveLen = 1;
    let uCenter = 0.5;
    let uTagIn = 0.3;
    let uTagOut = 0.7;
    let builtL = 0;

    function buildPipe(L: number) {
      builtL = L;
      const curve = pipeCurve(L);
      curveLen = curve.getLength();
      const frames = curve.computeFrenetFrames(SAMPLES - 1, false);
      const p = new THREE.Vector3();
      let best = Infinity;
      for (let i = 0; i < SAMPLES; i++) {
        curve.getPointAt(i / (SAMPLES - 1), p);
        lutPos.set([p.x, p.y, p.z], i * 3);
        const nn = frames.normals[i];
        const bb = frames.binormals[i];
        lutNrm.set([nn.x, nn.y, nn.z], i * 3);
        lutBin.set([bb.x, bb.y, bb.z], i * 3);
        if (Math.abs(p.x) < best) {
          best = Math.abs(p.x);
          uCenter = i / (SAMPLES - 1);
        }
      }
      const off = 1.9 / curveLen;
      uTagIn = uCenter - off;
      uTagOut = uCenter + off;

      if (pipe) {
        flow.remove(pipe);
        pipe.geometry.dispose();
      }
      seams.forEach((s) => {
        flow.remove(s);
        s.geometry.dispose();
      });
      pipe = new THREE.Mesh(new THREE.TubeGeometry(curve, 260, PIPE_R, 24, false), pipeMat);
      flow.add(pipe);

      // Two glossy seams along the pipe give it a crisp, drawn edge.
      seams = [0.85, -2.3].map((a) => {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i < SAMPLES; i += 4) {
          pts.push(
            new THREE.Vector3(
              lutPos[i * 3] + (lutNrm[i * 3] * Math.cos(a) + lutBin[i * 3] * Math.sin(a)) * PIPE_R,
              lutPos[i * 3 + 1] + (lutNrm[i * 3 + 1] * Math.cos(a) + lutBin[i * 3 + 1] * Math.sin(a)) * PIPE_R,
              lutPos[i * 3 + 2] + (lutNrm[i * 3 + 2] * Math.cos(a) + lutBin[i * 3 + 2] * Math.sin(a)) * PIPE_R,
            ),
          );
        }
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), seamMat);
        flow.add(line);
        return line;
      });
    }

    /* ── Turbine (sits at the origin, axis along +x = the pipe tangent) ── */
    const turbine = new THREE.Group();
    turbine.rotation.y = Math.PI / 2; // local +z → world +x
    flow.add(turbine);

    const casingMat = track(
      new THREE.MeshStandardMaterial({
        color: INK,
        metalness: 0.3,
        roughness: 0.3,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const casing = new THREE.Mesh(track(new THREE.CylinderGeometry(0.64, 0.64, 0.36, 64, 1, true)), casingMat);
    casing.rotation.x = Math.PI / 2;
    turbine.add(casing);
    // Intake / outlet cones blending the pipe into the casing.
    for (const dir of [-1, 1]) {
      const cone = new THREE.Mesh(track(new THREE.CylinderGeometry(PIPE_R, 0.64, 0.42, 48, 1, true)), casingMat);
      cone.rotation.x = (dir * -Math.PI) / 2;
      cone.position.z = dir * 0.39;
      turbine.add(cone);
      const flange = new THREE.Mesh(track(new THREE.TorusGeometry(PIPE_R + 0.02, 0.028, 12, 48)), inkMetal);
      flange.position.z = dir * 0.6;
      turbine.add(flange);
    }
    for (const z of [-0.18, 0.18]) {
      const ring = new THREE.Mesh(track(new THREE.TorusGeometry(0.645, 0.05, 16, 96)), inkMetal);
      ring.position.z = z;
      turbine.add(ring);
    }
    const statorGlow = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.58, 0.012, 8, 96)),
      track(new THREE.MeshBasicMaterial({ color: CORAL })),
    );
    turbine.add(statorGlow);

    // Rotor: hub + pitched blades with coral leading edges.
    const rotor = new THREE.Group();
    turbine.add(rotor);
    const hub = new THREE.Mesh(track(new THREE.SphereGeometry(0.15, 32, 32)), inkMetal);
    hub.scale.z = 1.5;
    rotor.add(hub);
    const bladeGeo = track(new THREE.BoxGeometry(0.035, 0.4, 0.17));
    bladeGeo.translate(0, 0.33, 0);
    const bladeEdges = track(new THREE.EdgesGeometry(bladeGeo));
    const BLADES = 7;
    for (let i = 0; i < BLADES; i++) {
      const arm = new THREE.Group();
      arm.rotation.z = (i / BLADES) * Math.PI * 2;
      const blade = new THREE.Group();
      blade.rotation.y = 0.65; // pitch
      blade.add(new THREE.Mesh(bladeGeo, inkMetal), new THREE.LineSegments(bladeEdges, coralLine));
      arm.add(blade);
      rotor.add(arm);
    }

    // AI core in the hub.
    const aiWire = new THREE.Mesh(
      track(new THREE.IcosahedronGeometry(0.24, 1)),
      track(new THREE.MeshBasicMaterial({ color: CORAL, wireframe: true, transparent: true, opacity: 0.85 })),
    );
    turbine.add(aiWire);
    const aiCoreMat = track(new THREE.MeshBasicMaterial({ color: CORAL }));
    const aiCore = new THREE.Mesh(track(new THREE.SphereGeometry(0.07, 24, 24)), aiCoreMat);
    aiCore.position.z = 0.24;
    turbine.add(aiCore);
    const glowMat = track(new THREE.SpriteMaterial({ map: glowTex, depthWrite: false, transparent: true }));
    const glow = new THREE.Sprite(glowMat);
    glow.scale.setScalar(2.6);
    flow.add(glow);
    const turbineLight = new THREE.PointLight(CORAL, 5, 5, 2);
    flow.add(turbineLight);

    /* ── Flow particles ─────────────────────────────────────────────── */
    const pu = new Float32Array(PARTICLES);
    const pa = new Float32Array(PARTICLES);
    const pr = new Float32Array(PARTICLES);
    const pv = new Float32Array(PARTICLES);
    const spark = new Uint8Array(PARTICLES);
    for (let i = 0; i < PARTICLES; i++) {
      pu[i] = Math.random();
      pa[i] = Math.random() * Math.PI * 2;
      pr[i] = Math.sqrt(Math.random());
      pv[i] = 0.8 + Math.random() * 0.4;
      spark[i] = Math.random() < 0.18 ? 1 : 0;
    }
    const pPos = new Float32Array(PARTICLES * 3);
    const pCol = new Float32Array(PARTICLES * 3);
    const pSize = new Float32Array(PARTICLES);
    const pAlpha = new Float32Array(PARTICLES);
    const pGeo = track(new THREE.BufferGeometry());
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3).setUsage(THREE.DynamicDrawUsage));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3).setUsage(THREE.DynamicDrawUsage));
    pGeo.setAttribute("size", new THREE.BufferAttribute(pSize, 1).setUsage(THREE.DynamicDrawUsage));
    pGeo.setAttribute("alpha", new THREE.BufferAttribute(pAlpha, 1).setUsage(THREE.DynamicDrawUsage));
    const pMat = track(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uScale: { value: 1 } },
        vertexShader: /* glsl */ `
          attribute float size;
          attribute float alpha;
          attribute vec3 color;
          varying vec3 vColor;
          varying float vAlpha;
          uniform float uScale;
          void main() {
            vColor = color;
            vAlpha = alpha;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * uScale / -mv.z;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.18, d) * vAlpha;
            if (a < 0.01) discard;
            gl_FragColor = vec4(vColor, a);
          }`,
      }),
    );
    const points = new THREE.Points(pGeo, pMat);
    points.frustumCulled = false;
    flow.add(points);

    /* ── Business planets orbiting the turbine ──────────────────────── */
    const orbit = new THREE.Group();
    orbit.rotation.set(1.22, 0, 0.32);
    root.add(orbit);
    const orbitLineMat = track(new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.25 }));
    const orbitGeo = track(new THREE.BufferGeometry());
    const orbitLine = new THREE.LineLoop(orbitGeo, orbitLineMat);
    orbit.add(orbitLine);
    let orbitR = 1.7;
    const setOrbit = (r: number) => {
      orbitR = r;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < 128; i++) {
        const a = (i / 128) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      }
      orbitGeo.setFromPoints(pts);
    };

    const sparkGeo = track(new THREE.SphereGeometry(0.045, 12, 12));
    const sparkMat = track(new THREE.MeshBasicMaterial({ color: CORAL }));
    const sparkGhostMat = track(new THREE.MeshBasicMaterial({ color: CORAL, transparent: true, opacity: 0.35 }));
    const planetGlowMat = track(new THREE.SpriteMaterial({ map: glowTex, depthWrite: false, transparent: true, opacity: 0 }));

    const planets = nodes.map((_, i) => {
      const size = 0.1 + ((i * 37) % 5) * 0.012;
      const mat = track(
        new THREE.MeshStandardMaterial({ color: INK, emissive: CORAL, emissiveIntensity: 0, metalness: 0.4, roughness: 0.35 }),
      );
      const body = new THREE.Mesh(track(new THREE.SphereGeometry(size, 32, 32)), mat);
      body.userData.index = i;
      const halo = new THREE.Sprite(planetGlowMat.clone());
      track(halo.material);
      halo.scale.setScalar(size * 9);
      body.add(halo);
      if (i % 3 === 1) {
        const ring = new THREE.Mesh(
          track(new THREE.TorusGeometry(size * 1.7, 0.006, 6, 64)),
          track(new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.6 })),
        );
        ring.rotation.x = Math.PI / 2.4;
        body.add(ring);
      }
      orbit.add(body);
      const sparks = [0, 1, 2].map((k) => {
        const m = new THREE.Mesh(sparkGeo, k === 0 ? sparkMat : sparkGhostMat);
        m.visible = false;
        m.scale.setScalar(1 - k * 0.25);
        orbit.add(m);
        return m;
      });
      return {
        body,
        mat,
        halo,
        sparks,
        phase: (i / nodes.length) * Math.PI * 2,
        sparkT: -1,
        nextSpark: 0.6 + i * 0.45,
        pulse: 0,
      };
    });
    const pickables = planets.map((p) => p.body);

    /* ── Pointer: parallax, hover, press-to-boost ──────────────────── */
    const pointer = new THREE.Vector2();
    const ndc = new THREE.Vector2(-10, -10);
    const raycaster = new THREE.Raycaster();
    let hovered: number | null = null;
    let boostTarget = 1;
    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      pointer.set(
        THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.5, 1.5),
        THREE.MathUtils.clamp(-((e.clientY - r.top) / r.height) * 2 + 1, -1.5, 1.5),
      );
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      ndc.set(inside ? pointer.x : -10, inside ? pointer.y : -10);
    };
    const onDown = () => (boostTarget = 3);
    const onUp = () => (boostTarget = 1);
    window.addEventListener("pointermove", onMove, { passive: true });
    mount.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    mount.addEventListener("pointerleave", onUp);

    /* ── Frame ──────────────────────────────────────────────────────── */
    const tmp = new THREE.Vector3();
    const a0 = new THREE.Vector3();
    const a1 = new THREE.Vector3();
    const a2 = new THREE.Vector3();
    const qCurve = new THREE.QuadraticBezierCurve3(a0, a1, a2);
    const inkRGB = new THREE.Color(INK);
    const coralRGB = new THREE.Color(CORAL);
    let width = 1;
    let height = 1;
    let elapsed = 0;
    let boost = 1;
    let rotorSpin = 0;
    let energy = 0;
    let loopOn = false;

    const project = (el: HTMLDivElement | null, world: THREE.Vector3, dy: number, fade: number) => {
      if (!el) return;
      tmp.copy(world);
      tmp.y -= dy;
      tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * width;
      const y = (-tmp.y * 0.5 + 0.5) * height;
      const visible = x > 8 && x < width - 8 && y > 40 && y < height - 60;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      el.style.opacity = visible ? String(fade) : "0";
    };

    function lut(u: number, out: THREE.Vector3, nrm?: THREE.Vector3, bin?: THREE.Vector3) {
      const f = clamp01(u) * (SAMPLES - 1);
      const k = Math.min(SAMPLES - 2, f | 0);
      const fr = f - k;
      const i = k * 3;
      out.set(
        lutPos[i] + (lutPos[i + 3] - lutPos[i]) * fr,
        lutPos[i + 1] + (lutPos[i + 4] - lutPos[i + 1]) * fr,
        lutPos[i + 2] + (lutPos[i + 5] - lutPos[i + 2]) * fr,
      );
      if (nrm) nrm.set(lutNrm[i], lutNrm[i + 1], lutNrm[i + 2]);
      if (bin) bin.set(lutBin[i], lutBin[i + 1], lutBin[i + 2]);
      return out;
    }

    const nrm = new THREE.Vector3();
    const bin = new THREE.Vector3();

    function renderFrame(dt: number) {
      const { active: act, still: st } = live.current;
      if (st) dt = 0;
      elapsed += dt;
      const t = elapsed;

      boost = damp(boost, boostTarget, 2.5, dt);
      energy = Math.max(0, energy - dt * 1.2);

      // Rotor speed follows the flow.
      rotorSpin += dt * 2.6 * boost;
      rotor.rotation.z = rotorSpin;
      aiWire.rotation.x -= dt * 0.6;
      aiWire.rotation.y += dt * 0.9 * boost;
      const pulse = st ? 0.5 : 0.5 + 0.5 * Math.sin(t * 3.2 * boost);
      aiCore.scale.setScalar(1 + pulse * 0.35 + energy * 0.4);
      glowMat.opacity = 0.55 + pulse * 0.2 + (boost - 1) * 0.12 + energy * 0.2;
      glow.scale.setScalar(2.4 + pulse * 0.25 + (boost - 1) * 0.25);
      turbineLight.intensity = 4 + pulse * 2 + (boost - 1) * 2;

      // Particles.
      const speedU = (0.95 * boost) / curveLen;
      const cos = Math.cos;
      const sin = Math.sin;
      for (let i = 0; i < PARTICLES; i++) {
        if (!st) {
          pu[i] += dt * speedU * pv[i];
          if (pu[i] > 1) pu[i] -= 1;
        }
        const u = pu[i];
        lut(u, tmp, nrm, bin);
        const dWorld = (u - uCenter) * curveLen;
        const inCasing = Math.max(0, 1 - Math.abs(dWorld) / 0.55);
        let ang: number;
        let rad: number;
        let size: number;
        let alpha: number;
        let r: number, g: number, b: number;
        if (dWorld < 0) {
          // Raw data: scattered, jittery, ink.
          ang = pa[i] + sin(t * 1.7 + i * 1.3) * 0.35;
          rad = pr[i] * (PIPE_R - 0.03) * (1 + inCasing * 1.9);
          size = 2.2;
          alpha = 0.55;
          r = inkRGB.r;
          g = inkRGB.g;
          b = inkRGB.b;
        } else {
          // Refined insight: a tight coral helix spun out by the rotor.
          const k = clamp01(dWorld / 0.5);
          ang = pa[i] * (1 - k * 0.85) + dWorld * 11 + rotorSpin * 0.6;
          rad = (0.03 + pr[i] * 0.075) * (1 + inCasing * 4.5);
          size = spark[i] ? 2.6 : 3.4;
          alpha = 0.95;
          const flash = Math.max(0, 1 - dWorld / 0.35);
          const base = spark[i] ? 1 : 0;
          r = THREE.MathUtils.lerp(spark[i] ? 0.94 : coralRGB.r, 1, flash * (1 - base));
          g = THREE.MathUtils.lerp(spark[i] ? 0.97 : coralRGB.g, 1, flash * (1 - base));
          b = THREE.MathUtils.lerp(spark[i] ? 1 : coralRGB.b, 1, flash * (1 - base));
        }
        const c = cos(ang) * rad;
        const s = sin(ang) * rad;
        pPos[i * 3] = tmp.x + nrm.x * c + bin.x * s;
        pPos[i * 3 + 1] = tmp.y + nrm.y * c + bin.y * s;
        pPos[i * 3 + 2] = tmp.z + nrm.z * c + bin.z * s;
        pCol[i * 3] = r;
        pCol[i * 3 + 1] = g;
        pCol[i * 3 + 2] = b;
        pSize[i] = size * (1 + (boost - 1) * 0.12);
        pAlpha[i] = alpha;
      }
      pGeo.attributes.position.needsUpdate = true;
      pGeo.attributes.color.needsUpdate = true;
      pGeo.attributes.size.needsUpdate = true;
      pGeo.attributes.alpha.needsUpdate = true;

      // Planets + energy sparks from the turbine.
      for (let i = 0; i < planets.length; i++) {
        const p = planets[i];
        const on = i === act;
        const ang = p.phase + t * 0.16;
        p.body.position.set(Math.cos(ang) * orbitR, 0, Math.sin(ang) * orbitR);
        p.body.rotation.y += dt * 0.8;

        if (!st) {
          p.nextSpark -= dt * boost * (on ? 2.2 : 1);
          if (p.nextSpark <= 0 && p.sparkT < 0) {
            p.sparkT = 0;
            p.nextSpark = 2.6 + (i % 3) * 0.7;
          }
        }
        if (p.sparkT >= 0) {
          p.sparkT += dt * 1.5 * boost;
          a0.set(0, 0, 0);
          a2.copy(p.body.position);
          a1.copy(a2).multiplyScalar(0.5);
          a1.y += 0.7;
          p.sparks.forEach((m, k) => {
            const tt = p.sparkT - k * 0.06;
            m.visible = tt > 0 && tt < 1;
            if (m.visible) qCurve.getPoint(tt, m.position);
          });
          if (p.sparkT >= 1) {
            p.sparkT = -1;
            p.pulse = 1;
            energy = Math.min(1, energy + 0.25);
            p.sparks.forEach((m) => (m.visible = false));
          }
        }
        p.pulse = Math.max(0, p.pulse - dt * 1.8);
        const em = on ? 0.9 : p.pulse;
        p.mat.emissiveIntensity = st ? em : THREE.MathUtils.lerp(p.mat.emissiveIntensity, em, 0.15);
        (p.halo.material as THREE.SpriteMaterial).opacity = Math.max(on ? 0.7 : 0, p.pulse);
        const sc = 1 + p.pulse * 0.3 + (on ? 0.25 : 0);
        p.body.scale.setScalar(st ? sc : THREE.MathUtils.lerp(p.body.scale.x, sc, 0.15));
      }

      // Parallax.
      const lam = st ? 1e3 : 3;
      const step = st ? 1 : dt;
      root.rotation.y = damp(root.rotation.y, pointer.x * 0.28, lam, step);
      root.rotation.x = damp(root.rotation.x, -pointer.y * 0.18, lam, step);

      scene.updateMatrixWorld();

      // Labels.
      for (let i = 0; i < planets.length; i++) {
        planets[i].body.getWorldPosition(a0);
        a1.copy(a0).applyMatrix4(camera.matrixWorldInverse);
        const depth = clamp01((a1.z + camera.position.z + 2) / 4);
        // Only the active / hovered business is labelled, to keep the picture clean.
        project(labelRefs.current[i], a0, -0.32 * root.scale.y, i === live.current.active ? 0.55 + depth * 0.45 : 0);
        const el = labelRefs.current[i];
        if (el) el.style.zIndex = String(Math.round(depth * 10));
      }
      lut(uTagIn, a0);
      a0.applyMatrix4(flow.matrixWorld);
      project(tagIn.current, a0, -0.42 * root.scale.y, 1);
      lut(uTagOut, a0);
      a0.applyMatrix4(flow.matrixWorld);
      project(tagOut.current, a0, -0.42 * root.scale.y, 1);

      // Hover picking.
      const inside = ndc.x > -5;
      let idx: number | null = null;
      if (inside) {
        raycaster.setFromCamera(ndc, camera);
        const hit = raycaster.intersectObjects(pickables, false)[0];
        idx = hit ? (hit.object.userData.index as number) : null;
      }
      if (idx !== hovered) {
        hovered = idx;
        mount.style.cursor = idx === null ? "" : "pointer";
        live.current.onHover(idx);
      }

      renderer.render(scene, camera);
    }

    /* ── Sizing: orient + fit the system to the card ──────────────── */
    const resize = () => {
      width = Math.max(1, mount.clientWidth);
      height = Math.max(1, mount.clientHeight);
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const visW = visH * camera.aspect;
      const k = clamp01((camera.aspect - 0.55) / 1.35); // 0 = tall card, 1 = wide card
      // Tall cards run the pipe steeply corner-to-corner; wide cards run it almost level.
      flowTilt.rotation.z = THREE.MathUtils.lerp(-0.85, -0.2, k);
      setOrbit(THREE.MathUtils.lerp(1.35, 1.8, k));
      const s = Math.min(1.25, visW / (orbitR * 2 + 0.9), visH / (orbitR * 2 + 1.3));
      root.scale.setScalar(s);
      root.position.y = 0.15;
      // Point size in px ≈ size * 1.5 * dpr, independent of card size.
      pMat.uniforms.uScale.value = camera.position.z * 1.5 * dpr;

      const L = Math.hypot(visW, visH) / 2 / s / Math.cos(flow.rotation.y) + 0.8;
      if (Math.abs(L - builtL) > 0.2) buildPipe(L);
      if (!loopOn) renderFrame(0);
    };
    const ro = new ResizeObserver(resize);

    /* ── Loop control ───────────────────────────────────────────────── */
    let last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      renderFrame(dt);
    };
    controls.current = {
      start: () => {
        if (loopOn) return;
        loopOn = true;
        last = 0;
        renderer.setAnimationLoop(tick);
      },
      stop: () => {
        loopOn = false;
        renderer.setAnimationLoop(null);
      },
      renderOnce: () => renderFrame(0),
    };

    ro.observe(mount);
    resize();
    if (!live.current.still && live.current.running) controls.current.start();

    return () => {
      controls.current?.stop();
      controls.current = null;
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      mount.removeEventListener("pointerdown", onDown);
      mount.removeEventListener("pointerleave", onUp);
      if (pipe) pipe.geometry.dispose();
      seams.forEach((s) => s.geometry.dispose());
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [nodes]);

  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    if (still || !running) {
      c.stop();
      c.renderOnce();
    } else {
      c.start();
    }
  }, [still, running]);

  useEffect(() => {
    if (still) controls.current?.renderOnce();
  }, [active, still]);

  const tag =
    "absolute left-0 top-0 whitespace-nowrap rounded-full border border-ink/25 bg-blush/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink will-change-transform";

  return (
    <div ref={mountRef} className="absolute inset-0 select-none" style={{ touchAction: "pan-y" }}>
      <div className="pointer-events-none absolute inset-0">
        <div ref={tagIn} className={tag}>
          raw data in
        </div>
        <div ref={tagOut} className={`${tag} border-coral bg-coral text-ink`}>
          insight out
        </div>
        {nodes.map((n, i) => (
          <div
            key={n.label}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className="absolute left-0 top-0 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-alice opacity-0 shadow-sm transition-opacity duration-500 will-change-transform"
          >
            {n.label}
          </div>
        ))}
      </div>
    </div>
  );
}
