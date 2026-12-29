"use client";

import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { STOPS } from "@/lib/stops";
import { DUR, ORDER, isShown, speed, useStore } from "@/lib/store";
import { drawShadow, makeTexture } from "./art";
import { clamp01, easeOut, fx, marks, noRay, paintTime, signs } from "./parts";
import Pole from "./Pole";

const FOV = 28;
const VIEW = Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * 2;
const LOOK = new THREE.Vector3(0, 0.02, 0);
const FROM = new THREE.Vector3(0.2, 0.08, 1).normalize();
/** How far the signpost is turned away in each phase of the intro. */
const TURN = [-0.9, -0.9, -0.5, -0.16, 0, 0, 0];

/** Draws the line art, and records where each sign is on screen. */
function Director() {
  const box = useMemo(() => new THREE.Box3(), []);
  const corner = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const store = useStore.getState();
    const t = (performance.now() - store.phaseAt) / 1000 / speed();
    const at = ORDER.indexOf(store.phase);
    fx.draw = at < 2 ? 0 : at === 2 ? easeOut(clamp01(t / DUR.draw)) : 1;

    const painting = paintTime() >= 0 && paintTime() < 90;
    for (const id in signs) {
      if (!painting && id !== store.focus) continue;
      box.setFromObject(signs[id].group);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i < 8; i++) {
        corner.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z);
        corner.project(state.camera);
        const x = (corner.x * 0.5 + 0.5) * state.size.width;
        const y = (-corner.y * 0.5 + 0.5) * state.size.height;
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x);
        y1 = Math.max(y1, y);
      }
      marks[id] = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }
  });
  return null;
}

/** Places the camera and turns the whole scene. */
function Rig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null!);
  const s = useRef({ x: 0, y: 0, distance: 0, turn: TURN[0], turnV: 0, tilt: 0, look: LOOK.clone() });
  const box = useMemo(() => new THREE.Box3(), []);
  const centre = useMemo(() => new THREE.Vector3(), []);
  const size = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useStore.getState();
    const camera = state.camera as THREE.PerspectiveCamera;
    const { width, height } = state.size;
    const aspect = width / height;
    const compact = width < 900;
    const shown = isShown(store.phase);
    const cur = s.current;

    // Distance that fits the scene into its share of the screen.
    const distance = compact
      ? Math.max(3.7 / (0.54 * VIEW), 2.7 / (VIEW * aspect))
      : Math.max(7.9, 2.75 / (0.5 * aspect * VIEW));
    // Where the scene sits on screen, as a fraction of the viewport.
    const x = !shown ? 0 : compact ? (store.active ? 0.1 : 0) : store.active ? 0.376 : 0.205;
    const y = compact ? (store.active ? 0.385 : shown ? 0.27 : 0.05) : store.active ? 0.16 : 0;

    const ease = store.reduced ? 1 : 1 - Math.exp(-3.6 * dt);
    // Lean in towards the sign while a scene change is covering the screen.
    const push = store.trans?.stage === "cover" && !store.trans.back ? 0.72 : 1;
    let far = distance * (store.active ? 2.1 : 1);
    // On a phone the camera sits close on one sign: the Projects sign beside the projects title,
    // otherwise whichever sign you have swiped to.
    centre.copy(LOOK);
    const sign = compact && shown ? signs[store.active ? "work" : STOPS[store.stop].id] : null;
    if (sign) {
      box.setFromObject(sign.group);
      box.getCenter(centre);
      box.getSize(size);
      far = store.active ? size.x / (0.72 * VIEW * aspect) : Math.max(size.y / (0.3 * VIEW), size.x / (0.74 * VIEW * aspect), 3.3);
    }
    far *= push;
    cur.look.lerp(centre, ease);
    cur.distance = cur.distance ? cur.distance + (far - cur.distance) * ease : far;
    cur.x += (x - cur.x) * ease;
    cur.y += (y - cur.y) * ease;

    camera.position.copy(FROM).multiplyScalar(cur.distance).add(cur.look);
    camera.lookAt(cur.look);
    camera.setViewOffset(width, height, -cur.x * width, cur.y * height, width, height);

    // The signpost turns to face you with a little overshoot, then follows the pointer.
    const follow = store.phase === "ready" && !compact && !store.reduced;
    const turn = TURN[ORDER.indexOf(store.phase)] + (store.active ? (compact ? 0.1 - store.scroll * 1.4 : -0.5 - store.scroll * Math.PI * 4) : 0) + (follow ? state.pointer.x * 0.1 : 0);
    if (store.reduced) cur.turn = turn;
    // Never unwind whole turns left over from scrolling the projects: take the short way round.
    if (!store.active) cur.turn -= Math.round((cur.turn - turn) / (Math.PI * 2)) * Math.PI * 2;
    cur.turnV += ((turn - cur.turn) * 46 - cur.turnV * 9.5) * dt;
    cur.turn += cur.turnV * dt;
    cur.tilt += ((follow ? -state.pointer.y * 0.04 : 0) - cur.tilt) * (1 - Math.exp(-4 * dt));
    group.current.rotation.set(cur.tilt, cur.turn, 0);
  });

  return (
    <group ref={group}>
      <group position={[0.16, -0.02, 0]}>{children}</group>
    </group>
  );
}

function Ground() {
  const texture = useMemo(() => makeTexture(256, 256, drawShadow), []);
  const soft = useRef<THREE.MeshBasicMaterial>(null!);
  const contact = useRef<THREE.MeshBasicMaterial>(null!);
  useEffect(() => () => texture.dispose(), [texture]);
  useFrame((_, dt) => {
    const target = paintTime() > 0.6 ? 1 : 0;
    const k = 1 - Math.exp(-4 * dt);
    soft.current.opacity += (target * 0.85 - soft.current.opacity) * k;
    contact.current.opacity += (target * 0.9 - contact.current.opacity) * k;
  });
  return (
    <group position={[0, -1.607, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Wide, airy penumbra */}
      <mesh raycast={noRay}>
        <planeGeometry args={[2.6, 1.5]} />
        <meshBasicMaterial ref={soft} map={texture} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* Tight contact occlusion right under the footing, so the pole feels planted */}
      <mesh raycast={noRay} position={[0, 0, 0.001]}>
        <planeGeometry args={[0.78, 0.5]} />
        <meshBasicMaterial ref={contact} map={texture} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** A soft photo-studio light rig, baked once into an environment map for gentle reflections. */
function Studio() {
  return (
    <Environment resolution={256} frames={1} environmentIntensity={0.5}>
      <color attach="background" args={["#F3F5FA"]} />
      {/* Big overhead softbox */}
      <Lightformer form="rect" intensity={2.4} position={[0, 6, 1]} scale={[12, 6, 1]} />
      {/* Key softbox, front left */}
      <Lightformer form="rect" intensity={2} position={[-5, 2, 5]} scale={[5, 7, 1]} />
      {/* Cool strip on the right for crisp edge highlights */}
      <Lightformer form="rect" intensity={1.4} color="#E6EEFF" position={[6, 1, 1]} scale={[1.2, 8, 1]} />
      {/* Warm bounce from below, like a white studio floor */}
      <Lightformer form="rect" intensity={0.8} color="#FFF6EC" position={[0, -5, 3]} scale={[10, 4, 1]} />
    </Environment>
  );
}

export default function Scene() {
  return (
    <Canvas
      shadows
      dpr={window.innerWidth < 900 ? [1, 1.5] : [1, 2]}
      camera={{ fov: FOV, near: 1, far: 60, position: [2, 0.7, 8] }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1 }}
      style={{ touchAction: "pan-y" }}
      onCreated={() => useStore.getState().set({ sceneReady: true })}
    >
      <Studio />
      <hemisphereLight args={["#FFFFFF", "#E8ECF5", 0.28]} />
      <directionalLight
        position={[-3.2, 5.2, 6.2]}
        intensity={1.15}
        castShadow
        shadow-intensity={0.4}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
        shadow-radius={7}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-camera-near={1}
        shadow-camera-far={20}
      />
      <directionalLight position={[4.8, -1.2, 3.2]} intensity={0.3} color="#E4ECFF" />
      <Director />
      <Rig>
        <Ground />
        <Pole />
      </Rig>
    </Canvas>
  );
}
