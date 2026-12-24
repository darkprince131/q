"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "./Mark";

/* The mark as an object. Its four parts fly in from different directions
   and lock into one form: many vendors, one partner. Beads run through
   the channel between the two rings. Scrolling away pulls it apart. */

const C = [243.5, 242.3] as const;
const S = 1 / 242;
type P = [number, number];

function arc(r: number, a: P, b: P, ccw: boolean): P[] {
  const t0 = Math.atan2(a[1] - C[1], a[0] - C[0]);
  let t1 = Math.atan2(b[1] - C[1], b[0] - C[0]);
  if (ccw && t1 > t0) t1 -= Math.PI * 2;
  if (!ccw && t1 < t0) t1 += Math.PI * 2;
  const n = Math.max(8, Math.round(Math.abs(t1 - t0) * 34));
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / n;
    return [C[0] + r * Math.cos(t), C[1] + r * Math.sin(t)];
  });
}

const PARTS: P[][] = [
  [...arc(242, [475.5, 173.5], [342, 463.3], true), ...arc(208.5, [317, 437.4], [440.3, 173.5], false)],
  [...arc(174.3, [403.6, 173.5], [291, 410], true), ...arc(138.8, [263, 379.7], [364, 173.5], false)],
  [[262, 242], [297, 279], ...arc(208.5, [448.7, 279], [410, 367.8], false), ...arc(242, [434.5, 390.9], [485.5, 242], true)],
  [[232, 314], [394.5, 484.5], [491, 484.5], [373.5, 360], [402.5, 314], [362, 314], [347.5, 334], [329.5, 314], [298, 314], [437.5, 462], [406.5, 462], [266, 314]],
];

/* Where each part comes from, and where it drifts to on scroll. */
const FROM = [
  { p: [-1.6, 1.1, -2.6], r: [0.9, -1.5, 0.5] },
  { p: [0.5, -1.9, 2.2], r: [-1.2, 0.8, -0.8] },
  { p: [2.8, 0.7, 1.2], r: [0.3, 1.9, 0.2] },
  { p: [2.0, -2.1, -1.4], r: [1.5, 0.5, 1.1] },
];

export function Mark3D({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let dead = false;
    let dispose = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      const { toCreasedNormals } = await import("three/examples/jsm/utils/BufferGeometryUtils.js");
      if (dead) return;

      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let gl: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return; /* No WebGL: the flat mark underneath stays visible. */
      }
      gl.toneMapping = THREE.NeutralToneMapping;
      gl.toneMappingExposure = 0.92;
      gl.setPixelRatio(Math.min(devicePixelRatio, 1.75));
      gl.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
      el.appendChild(gl.domElement);

      const scene = new THREE.Scene();
      const pm = new THREE.PMREMGenerator(gl);
      const env = pm.fromScene(new RoomEnvironment(), 0.03).texture;
      scene.environment = env;
      const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
      const key = new THREE.DirectionalLight(0xffffff, 1.15);
      key.position.set(-3, 4, 6);
      const rim = new THREE.DirectionalLight(0xbfe6f2, 0.9);
      rim.position.set(4, -2, -3);
      scene.add(key, rim);

      const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.24, metalness: 0.12, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.62 });
      const teal = new THREE.Color("#0a9d8f");
      const blue = new THREE.Color("#0a63a8");
      const tmp = new THREE.Color();
      const group = new THREE.Group();
      scene.add(group);

      const parts = PARTS.map((pts) => {
        const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2((x - C[0]) * S, -(y - C[1]) * S)));
        const raw = new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.026, bevelSize: 0.012, bevelOffset: -0.012, bevelSegments: 5 });
        raw.translate(0, 0, -0.1);
        const geo = toCreasedNormals(raw, 0.7);
        raw.dispose();
        const pos = geo.attributes.position;
        const col = new Float32Array(pos.count * 3);
        for (let i = 0; i < pos.count; i++) {
          const k = Math.min(1, Math.max(0, (pos.getX(i) - pos.getY(i) * 0.25 + 0.95) / 1.9));
          tmp.lerpColors(teal, blue, k).toArray(col, i * 3);
        }
        geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
        const m = new THREE.Mesh(geo, mat);
        group.add(m);
        return m;
      });

      const N = 30;
      const beadGeo = new THREE.SphereGeometry(0.036, 18, 14);
      const beadMat = new THREE.MeshPhysicalMaterial({ color: "#f3fbff", roughness: 0.15, clearcoat: 1, envMapIntensity: 1.2 });
      const beads = new THREE.InstancedMesh(beadGeo, beadMat, N);
      group.add(beads);
      const dummy = new THREE.Object3D();
      const R = 191.4 * S;
      const A0 = 0.37, A1 = 5.02;

      const size = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        gl.setSize(w, h, false);
        cam.aspect = w / h;
        cam.position.z = 5.1 / Math.min(1, w / h);
        cam.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(() => { size(); if (reduce) frame(9e3); });
      ro.observe(el);
      size();

      let tx = 0, ty = 0, rx = 0, ry = 0, out = 0;
      const move = (e: PointerEvent) => {
        tx = (e.clientX / innerWidth - 0.5) * 2;
        ty = (e.clientY / innerHeight - 0.5) * 2;
      };
      if (!reduce) addEventListener("pointermove", move, { passive: true });

      const ease = (t: number) => 1 - Math.pow(1 - t, 4);
      const t0 = performance.now();

      function frame(t: number) {
        const box = el!.getBoundingClientRect();
        const want = reduce ? 0 : Math.min(1, Math.max(0, -box.top / (box.height * 0.95)));
        out += (want - out) * 0.12;
        rx += (tx - rx) * 0.05;
        ry += (ty - ry) * 0.05;
        const s = t / 1000;
        group.rotation.set(ry * 0.22 + 0.05 + out * 0.5, rx * 0.42 - 0.34 + (reduce ? 0 : Math.sin(s * 0.45) * 0.09) - out * 0.9, 0);
        parts.forEach((m, i) => {
          const k = reduce ? 1 : ease(Math.min(1, Math.max(0, (t - 120 - i * 170) / 1700)));
          const o = 1 - k, f = FROM[i], q = o + out * 0.42;
          m.position.set(f.p[0] * q, f.p[1] * q, f.p[2] * q);
          m.rotation.set(f.r[0] * q, f.r[1] * q, f.r[2] * q);
        });
        const live = reduce ? 1 : Math.min(1, Math.max(0, (t - 1900) / 900)) * (1 - Math.min(1, out * 3.2));
        for (let i = 0; i < N; i++) {
          const u = (i / N + (reduce ? 0 : s * 0.045) + 0.013 * Math.sin(i * 7.3)) % 1;
          const a = A0 + (A1 - A0) * u;
          dummy.position.set(Math.cos(a) * R, Math.sin(a) * R, 0.02);
          dummy.scale.setScalar(Math.max(0.0001, live * Math.min(1, u * 14, (1 - u) * 14) * (0.62 + 0.38 * Math.sin(i * 2.4) ** 2)));
          dummy.updateMatrix();
          beads.setMatrixAt(i, dummy.matrix);
        }
        beads.instanceMatrix.needsUpdate = true;
        gl.render(scene, cam);
      }

      const io = new IntersectionObserver(([e]) => gl.setAnimationLoop(e.isIntersecting && !reduce ? (n) => frame(n - t0) : null));
      if (reduce) frame(9e3);
      else io.observe(el);
      setReady(true);

      dispose = () => {
        io.disconnect(); ro.disconnect(); removeEventListener("pointermove", move);
        gl.setAnimationLoop(null);
        parts.forEach((m) => m.geometry.dispose());
        beadGeo.dispose(); beadMat.dispose(); mat.dispose(); env.dispose(); pm.dispose(); gl.dispose();
        gl.domElement.remove();
      };
      if (dead) dispose();
    })();

    return () => { dead = true; dispose(); };
  }, []);

  return (
    <div ref={host} className={`relative ${className}`} aria-hidden>
      {!ready && <Mark id="qg-hero" className="absolute left-1/2 top-1/2 h-[72%] -translate-x-1/2 -translate-y-1/2 opacity-15" />}
    </div>
  );
}
