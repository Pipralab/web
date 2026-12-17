"use client";
/* eslint-disable react-hooks/immutability -- three.js objects are mutated per frame by design (R3F useFrame) */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ANATOMY, CENTER, EYE, PART_COLOR, POLYS, SERVICES, type PartId } from "@/lib/logo";
import { emit, smooth, store } from "@/lib/scroll";

const U = 100; // source px per world unit
const v2 = ([x, y]: readonly [number, number]) => new THREE.Vector2((x - CENTER.x) / U, -(y - CENTER.y) / U);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = THREE.MathUtils.lerp;
const GROUND = -(616 - CENTER.y) / U; // feet line

// Body parts are deep volumes; legs and antennae are thin plates. The mark is a side
// elevation, so legs repeat on the far side: three visible + three mirrored = six.
const PARTS: { id: PartId; depth: number; z: number[] }[] = [
  { id: "abdomen", depth: 1.5, z: [0] },
  { id: "thorax", depth: 1.15, z: [0] },
  { id: "head", depth: 1.0, z: [0] },
  { id: "antennaA", depth: 0.12, z: [0.28] },
  { id: "antennaB", depth: 0.12, z: [-0.28] },
  { id: "legHind", depth: 0.14, z: [0.62, -0.62] },
  { id: "legMid", depth: 0.14, z: [0.62, -0.62] },
  { id: "legFront", depth: 0.14, z: [0.62, -0.62] },
];

// exploded-axonometric offsets (chapter 02)
const EXPLODE: Record<PartId, [number, number, number]> = {
  abdomen: [-1.7, 0.2, 0],
  thorax: [0, 1.0, 0],
  head: [1.5, 0.6, 0],
  antennaA: [2.2, 1.7, 0.9],
  antennaB: [2.2, 1.7, -0.9],
  legHind: [-0.7, -0.8, 1.5],
  legMid: [0, -0.8, 1.5],
  legFront: [0.8, -0.8, 1.5],
};

const MARK: Record<PartId, [number, number]> = {
  antennaA: [1033, 61], antennaB: [1066, 140], head: [940, 360], thorax: [690, 300],
  abdomen: [340, 410], legHind: [300, 600], legMid: [548, 600], legFront: [880, 600],
};

const LAB: Record<PartId, string> = {
  abdomen: "#D7F45B", thorax: "#FF6334", head: "#F2F1EB", antennaA: "#D7F45B",
  antennaB: "#D7F45B", legHind: "#F2F1EB", legMid: "#FF6334", legFront: "#D7F45B",
};

type K = { cam: number[]; look: number[]; fov: number; ex: number; rot: number; plinth: number; others: number; lab: number };
const KEYS: K[] = [
  { cam: [8.5, 2.4, 19], look: [-3.6, -0.7, 0], fov: 30, ex: 0, rot: -0.5, plinth: 1, others: 1, lab: 0 }, // enter
  { cam: [1.5, 4.5, 23], look: [0.6, -1.1, 0], fov: 32, ex: 1, rot: -0.75, plinth: 0, others: 1, lab: 0 }, // anatomy
  { cam: [EYE_X(), EYE_Y(), -1.3], look: [EYE_X(), EYE_Y(), -12], fov: 40, ex: 0, rot: 0, plinth: 0, others: 1, lab: 0 }, // think: through the eye
  { cam: [4.4, 3.2, 6.4], look: [-0.15, -0.1, 0], fov: 34, ex: 0, rot: -0.35, plinth: 0, others: 0, lab: 0 }, // build
  { cam: [-20, 44, 40], look: [-4, -3, 4], fov: 28, ex: 0, rot: 0, plinth: 0, others: 1, lab: 0 }, // scale
  { cam: [-11, 3.8, 19], look: [-3.6, -0.6, 0], fov: 32, ex: 0.35, rot: 0.4, plinth: 0, others: 1, lab: 1 }, // experiment
  { cam: [0, 0, 31], look: [-4.2, -2.2, 0], fov: 22, ex: 0, rot: 0, plinth: 0, others: 1, lab: 0 }, // together: elevation = the logo
];
function EYE_X() { return (EYE.cx - CENTER.x) / U; }
function EYE_Y() { return -(EYE.cy - CENTER.y) / U; }

// portrait screens: centre the model above the copy and step back to fit its width
function fit(k: K, i: number, aspect: number): K {
  if (aspect >= 0.9 || i === 2) return k;
  const m = Math.min(2.4, 1.05 / aspect);
  const look = [i === 3 ? k.look[0] : 0, k.look[1] - (i === 6 ? -1.2 : 1.6), k.look[2]];
  const cam = k.cam.map((c, j) => look[j] + (c - k.look[j]) * m);
  return { ...k, cam, look };
}

const tmp = { a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Color(), d: new THREE.Color() };

function extrude(id: PartId, depth: number) {
  const shape = new THREE.Shape(POLYS[id].map(v2));
  if (id === "head") {
    const e = v2([EYE.cx, EYE.cy]);
    shape.holes.push(new THREE.Path().absarc(e.x, e.y, EYE.r / U, 0, Math.PI * 2, true));
  }
  const g = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.022, bevelOffset: -0.022, bevelSegments: 3, curveSegments: 40,
  });
  g.translate(0, 0, -depth / 2);
  return g;
}

function Background() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uEdge: { value: 1 } },
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.999, 1.0); }",
        // hard section mask: colour A above the incoming section's top edge, B below. No gradient.
        fragmentShader:
          "uniform vec3 uA; uniform vec3 uB; uniform float uEdge; varying vec2 vUv; void main(){ gl_FragColor = vec4((1.0 - vUv.y) < uEdge ? uA : uB, 1.0);\n#include <colorspace_fragment>\n}",
        depthTest: false,
        depthWrite: false,
      }),
    [],
  );
  useFrame(() => {
    mat.uniforms.uA.value.set(store.bgA);
    mat.uniforms.uB.value.set(store.bgB);
    mat.uniforms.uEdge.value = store.edge;
  });
  return (
    <mesh material={mat} frustumCulled={false} renderOrder={-1000}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

type Piece = { id: PartId; side: number; z: number; geo: THREE.BufferGeometry; mat: THREE.MeshStandardMaterial; service: number };

function Model() {
  const { camera, size } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const root = useRef<THREE.Group>(null);
  const plinth = useRef<THREE.Mesh>(null);
  const grid = useRef<THREE.GridHelper>(null);
  const colony = useRef<THREE.InstancedMesh>(null);
  const groups = useRef<(THREE.Group | null)[]>([]);
  const marks = useRef<(HTMLElement | null)[]>([]);
  const slabRefs = useRef<(THREE.Mesh | null)[]>([]);
  const live = useRef({ t: 0, local: [0, 0, 0, 0, 0, 0, 0], spin: 0, px: 0, py: 0 });

  const pieces = useMemo<Piece[]>(() => {
    const out: Piece[] = [];
    for (const p of PARTS) {
      const geo = extrude(p.id, p.depth);
      for (const z of p.z) {
        const side = z < 0 ? -1 : 1;
        out.push({
          id: p.id, side, z, geo,
          mat: new THREE.MeshStandardMaterial({ color: PART_COLOR[p.id], roughness: 0.58, metalness: 0 }),
          service: SERVICES.findIndex((s) => s.leg === p.id && s.side === side),
        });
      }
    }
    return out;
  }, []);

  // Build chapter: the thorax re-made from six modules
  const slabs = useMemo(() => {
    const n = 6, d = 0.17, gap = 0.02;
    const geo = extrude("thorax", d);
    const cols = ["#151515", "#F2F1EB", "#49E2FC", "#3269F6", "#F2F1EB", "#151515"];
    return Array.from({ length: n }, (_, k) => ({
      geo,
      z: -((n * (d + gap)) / 2) + (d + gap) / 2 + k * (d + gap),
      from: [(k % 2 ? 1 : -1) * (2.6 + k * 0.35), 2.2 + k * 0.55, 1.6 + k * 0.45] as const,
      mat: new THREE.MeshStandardMaterial({ color: cols[k], roughness: 0.55 }),
      base: new THREE.Color(cols[k]),
    }));
  }, []);

  // Scale chapter: the colony, one merged mark per instance
  const colonyData = useMemo(() => {
    const geos = pieces.map((p) => p.geo.clone().translate(0, 0, p.z));
    const geo = mergeGeometries(geos, false)!;
    geos.forEach((g) => g.dispose());
    const cols = store.mobile ? 5 : 7, rows = store.mobile ? 7 : 9;
    const cells: { x: number; z: number; d: number }[] = [];
    for (let c = 0; c < cols; c++)
      for (let r = 0; r < rows; r++) {
        const x = (c - (cols - 1) / 2) * 12, z = (r - (rows - 1) / 2) * 6.5;
        if (x || z) cells.push({ x, z, d: Math.hypot(x / 12, z / 6.5) });
      }
    const max = Math.max(...cells.map((c) => c.d));
    cells.sort((a, b) => a.d - b.d).forEach((c) => (c.d /= max));
    return { geo, cells };
  }, [pieces]);

  const m4 = useMemo(() => new THREE.Matrix4(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const one = useMemo(() => new THREE.Vector3(), []);
  const pos = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    const L = live.current;
    const k = store.reduced ? 1 : 1 - Math.exp(-dt * 5);
    const target = store.reduced ? Math.round(store.t) : store.t;
    L.t += (target - L.t) * k;
    for (let i = 0; i < 7; i++) L.local[i] += (store.local[i] - L.local[i]) * k;
    if (!store.reduced) {
      L.px += (store.px - L.px) * (1 - Math.exp(-dt * 3));
      L.py += (store.py - L.py) * (1 - Math.exp(-dt * 3));
    }

    const t = L.t;
    const i = Math.min(5, Math.floor(t));
    const s = t - i;
    const aspect = size.width / size.height;
    const A = fit(KEYS[i], i, aspect), B = fit(KEYS[i + 1], i + 1, aspect);

    // camera: the dive into the eye lines up on the aperture before entering it
    if (i === 1) {
      const approach = [B.cam[0], B.cam[1], 3.2];
      const u = smooth(clamp(s / 0.7)), w = smooth(clamp((s - 0.7) / 0.3));
      tmp.a.fromArray(A.cam).lerp(tmp.b.fromArray(approach), u).lerp(tmp.b.fromArray(B.cam), w);
    } else tmp.a.fromArray(A.cam).lerp(tmp.b.fromArray(B.cam), s);
    cam.fov = lerp(A.fov, B.fov, s);
    cam.updateProjectionMatrix();
    tmp.b.fromArray(A.look).lerp(pos.fromArray(B.look), i === 1 ? smooth(clamp(s / 0.7)) : s);
    // final chapter: the reassembled mark scrolls away with its headline, locked to the page
    if (store.over > 0) {
      const shift = store.over * 2 * tmp.a.distanceTo(tmp.b) * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
      tmp.a.y -= shift;
      tmp.b.y -= shift;
    }
    cam.position.copy(tmp.a);
    cam.lookAt(tmp.b);

    // model pose
    const inside = t > 1.5 && t < 2.5;
    const w5 = smooth(clamp(1 - Math.abs(t - 5) * 1.6));
    if (w5 > 0 && !store.reduced) L.spin += dt * 0.35;
    const spin = Math.atan2(Math.sin(L.spin), Math.cos(L.spin)) * w5;
    const rot = i === 1 ? lerp(A.rot, B.rot, smooth(clamp(s / 0.7))) : lerp(A.rot, B.rot, s);
    const tilt = inside ? 0 : 1;
    root.current!.rotation.set(L.py * 0.08 * tilt, rot + spin + L.px * 0.18 * tilt, 0);

    const ex = lerp(A.ex, B.ex, s);
    const others = i === 2 ? 1 - smooth(clamp(s * 3)) : i === 3 ? smooth(clamp((s - 0.3) / 0.5)) : lerp(A.others, B.others, s);
    const lab = lerp(A.lab, B.lab, s);
    const hotspots = clamp(1.6 - t); // markers live in chapters 01–02
    const labels = smooth(clamp(1 - Math.abs(t - 1) * 2.5));

    // Build: thorax swaps for its modules while the chapter is on screen
    const local3 = L.local[3];
    const slabOn = Math.abs(t - 3) < 0.6;
    const slabScale = smooth(clamp((0.6 - Math.abs(t - 3)) / 0.25));

    pieces.forEach((p, n) => {
      const g = groups.current[n];
      if (!g) return;
      const e = EXPLODE[p.id];
      const hi = p.service >= 0 && store.service === p.service;
      const dz = (p.id.startsWith("leg") ? e[2] * p.side : e[2]) * ex + (hi ? 0.45 * p.side : 0);
      tmp.a.set(e[0] * ex, e[1] * ex + (hi ? -0.1 : 0), p.z + dz);
      g.position.lerp(tmp.a, store.reduced ? 1 : 1 - Math.exp(-dt * 10));
      const vis = p.id === "thorax" ? (slabOn ? 0 : 1) : others;
      g.scale.setScalar(Math.max(0.0001, vis));
      g.visible = vis > 0.001;
      const hov = store.hover === p.id && t < 1.6;
      tmp.c.set(PART_COLOR[p.id]).lerp(tmp.d.set(LAB[p.id]), lab);
      if (hi || hov) tmp.c.set("#FF6334");
      p.mat.color.lerp(tmp.c, store.reduced ? 1 : 1 - Math.exp(-dt * 12));
      const el = marks.current[n];
      if (el) {
        const o = p.id.startsWith("leg") ? labels : Math.max(hotspots, labels);
        el.style.opacity = String(o);
        el.style.pointerEvents = o > 0.5 ? "auto" : "none";
        el.dataset.mode = t > 0.5 ? "label" : "dot";
      }
    });

    slabs.forEach((sl, k) => {
      const m = slabRefs.current[k];
      if (!m) return;
      m.visible = slabOn;
      if (!slabOn) return;
      const a = smooth(clamp((local3 * 1.2 - k / 6) * 6));
      m.position.set(sl.from[0] * (1 - a), sl.from[1] * (1 - a), sl.z + sl.from[2] * (1 - a));
      m.rotation.set((1 - a) * 0.6, (1 - a) * (k % 2 ? -0.8 : 0.8), (1 - a) * 0.4);
      m.scale.setScalar(Math.max(0.0001, slabScale));
      sl.mat.color.copy(sl.base).lerp(tmp.c.set(PART_COLOR.thorax), clamp((t - 3) / 0.5));
    });

    const pw = lerp(A.plinth, B.plinth, s);
    plinth.current!.scale.set(Math.max(0.0001, pw), Math.max(0.0001, pw), Math.max(0.0001, pw));
    plinth.current!.visible = pw > 0.001;

    const cw = smooth(clamp(1 - Math.abs(t - 4) * 1.4));
    const gm = grid.current!.material as THREE.Material;
    gm.opacity = cw * 0.35;
    grid.current!.visible = cw > 0.001;
    const C = colony.current!;
    C.visible = cw > 0.001;
    if (C.visible) {
      const l4 = L.local[4];
      colonyData.cells.forEach((c, n) => {
        const sc = Math.max(0.0001, smooth(clamp((l4 * 1.3 - c.d) * 5)) * cw);
        m4.compose(pos.set(c.x, (1 - sc) * 1.5, c.z), q, one.setScalar(sc));
        C.setMatrixAt(n, m4);
      });
      C.instanceMatrix.needsUpdate = true;
    }
  });

  const hover = (id: PartId | null) => () => {
    if (live.current.t > 1.6) return;
    store.hover = id;
    document.body.style.cursor = id ? "pointer" : "";
    emit();
  };

  return (
    <>
      <group ref={root}>
        {pieces.map((p, n) => {
          const isLeg = p.id.startsWith("leg");
          const svc = p.service >= 0 ? SERVICES[p.service] : null;
          const at = v2(MARK[p.id]);
          const name = svc ? `${svc.n} ${svc.name}` : ANATOMY[p.id as keyof typeof ANATOMY].label;
          const showMark = p.id !== "antennaB"; // one marker speaks for both antennae
          return (
            <group key={n} ref={(el) => void (groups.current[n] = el)} position={[0, 0, p.z]}>
              <mesh
                geometry={p.geo}
                material={p.mat}
                castShadow
                receiveShadow
                onPointerOver={(e) => (e.stopPropagation(), hover(p.id)())}
                onPointerOut={hover(null)}
              />
              {showMark && (
                <Html position={[at.x, at.y, p.side * 0.2]} center zIndexRange={[20, 10]}>
                  <button
                    ref={(el) => void (marks.current[n] = el)}
                    className="hotspot"
                    data-side={p.side}
                    data-leg={isLeg ? "1" : "0"}
                    aria-label={name}
                    onMouseEnter={() => (isLeg ? ((store.service = p.service), emit()) : hover(p.id)())}
                    onMouseLeave={() => (isLeg ? ((store.service = -1), emit()) : hover(null)())}
                    onFocus={() => (isLeg ? ((store.service = p.service), emit()) : hover(p.id)())}
                    onBlur={() => (isLeg ? ((store.service = -1), emit()) : hover(null)())}
                    onClick={() => (isLeg ? ((store.service = p.service), emit()) : hover(p.id)())}
                    style={{ opacity: 0 }}
                  >
                    <i aria-hidden />
                    <span>{name}</span>
                  </button>
                </Html>
              )}
            </group>
          );
        })}
        {slabs.map((sl, k) => (
          <mesh key={k} ref={(el) => void (slabRefs.current[k] = el)} geometry={sl.geo} material={sl.mat} castShadow visible={false} />
        ))}
        <mesh ref={plinth} position={[0, GROUND - 0.2, 0]} receiveShadow castShadow>
          <boxGeometry args={[11.5, 0.36, 4.4]} />
          <meshStandardMaterial color="#E3E1D7" roughness={0.9} />
        </mesh>
      </group>
      <instancedMesh ref={colony} args={[colonyData.geo, undefined, colonyData.cells.length]} frustumCulled={false} visible={false}>
        <meshStandardMaterial color="#151515" roughness={0.6} />
      </instancedMesh>
      <gridHelper ref={grid} args={[220, 44, "#151515", "#151515"]} position={[0, GROUND - 0.02, 0]} material-transparent material-opacity={0} />
      <mesh rotation-x={-Math.PI / 2} position={[0, GROUND - 0.39, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <shadowMaterial opacity={0.14} />
      </mesh>
    </>
  );
}

export default function Scene() {
  return (
    <Canvas
      flat
      shadows="percentage"
      dpr={[1, 1.75]}
      camera={{ position: KEYS[0].cam as [number, number, number], fov: 30, near: 0.05, far: 400 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <Background />
      <ambientLight intensity={0.85} />
      <hemisphereLight args={["#ffffff", "#9aa0aa", 0.9]} />
      <directionalLight
        position={[3, 9, 14]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-8, 3, -6]} intensity={0.6} />
      <Model />
    </Canvas>
  );
}
