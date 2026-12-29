"use client";

import * as THREE from "three";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { ORDER, speed, useStore } from "@/lib/store";
import { sfx } from "@/lib/sound";
import { makeTexture, type Draw, type Live } from "./art";

/**
 * Shared building blocks for the scene.
 *
 * Every part of the signpost is a <Sign>. During the intro each sign starts
 * as blue line art, then turns to full colour when a cursor finishes dragging
 * a selection box over it.
 */

/** Seconds between one sign's selection starting and the next. */
export const STEP = 0.18;
/** Seconds a selection takes to drag. */
export const DRAG = 0.34;

export const fx = {
  /** 0 to 1: how much of the line art has been drawn. */
  draw: 0,
};

type Rect = { x: number; y: number; w: number; h: number };
/** Where each sign is on screen, for the selection boxes and hover cards. */
export const marks: Record<string, Rect> = {};
/** Every sign in the scene, with its place in the painting order. */
export const signs: Record<string, { group: THREE.Group; order: number }> = {};

type Part = { id: string; on: boolean; kick: number };
const PartContext = createContext<Part>({ id: "", on: true, kick: 0 });

const wireMaterial = new THREE.LineBasicMaterial({ color: "#2F8BFF" });

export const noRay = () => null;

/** Seconds into the painting phase: -1 before it, 99 after it. */
export function paintTime() {
  const { phase, phaseAt } = useStore.getState();
  const at = ORDER.indexOf(phase);
  return at < 3 ? -1 : at > 3 ? 99 : (performance.now() - phaseAt) / 1000 / speed();
}

/** The sign that should stay in colour: what is hovered, or the open view. */
export function currentFocus() {
  const s = useStore.getState();
  return s.focus ?? s.active;
}

type MatProps = { color: string; roughness?: number; metalness?: number; clearcoat?: number };

/** Painted-enamel PBR surface (soft clearcoat sheen) that turns grey while another sign has the focus. */
export function Mat({ color, roughness = 0.42, metalness = 0, clearcoat = 0.45 }: MatProps) {
  const part = useContext(PartContext);
  const ref = useRef<THREE.MeshPhysicalMaterial>(null!);
  const [base, grey] = useMemo(() => {
    const b = new THREE.Color(color);
    const hsl = { h: 0, s: 0, l: 0 };
    b.getHSL(hsl, THREE.SRGBColorSpace);
    return [b, new THREE.Color().setHSL(hsl.h, 0.02, 0.56 + hsl.l * 0.4, THREE.SRGBColorSpace)];
  }, [color]);
  useFrame((_, dt) => {
    const focus = currentFocus();
    ref.current.color.lerp(focus !== null && focus !== part.id ? grey : base, 1 - Math.exp(-9 * dt));
  });
  return (
    <meshPhysicalMaterial
      ref={ref}
      color={color}
      roughness={roughness}
      metalness={metalness}
      clearcoat={clearcoat}
      clearcoatRoughness={0.32}
    />
  );
}

type SolidProps = Omit<ThreeElements["group"], "children"> & {
  color: string;
  geometry?: THREE.BufferGeometry;
  roughness?: number;
  metalness?: number;
  clearcoat?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
  children?: ReactNode;
};

/** A coloured 3D shape. Pass the geometry as a child or as a prop. */
export function Solid({
  color,
  geometry,
  roughness,
  metalness,
  clearcoat,
  castShadow = true,
  receiveShadow = true,
  children,
  ...props
}: SolidProps) {
  const part = useContext(PartContext);
  const fill = useRef<THREE.Mesh>(null!);
  const wire = useRef<THREE.LineSegments>(null!);

  useLayoutEffect(() => {
    const edges = new THREE.EdgesGeometry(fill.current.geometry, 14);
    wire.current.geometry = edges;
    return () => edges.dispose();
  }, [geometry]);

  useFrame(() => {
    fill.current.visible = part.on;
    const line = wire.current;
    line.visible = !part.on && fx.draw > 0;
    if (line.visible) {
      const count = line.geometry.attributes.position?.count ?? 0;
      line.geometry.setDrawRange(0, Math.floor((count * fx.draw) / 2) * 2);
    }
  });

  return (
    <group {...props}>
      <mesh ref={fill} geometry={geometry} castShadow={castShadow} receiveShadow={receiveShadow}>
        {children}
        <Mat color={color} roughness={roughness} metalness={metalness} clearcoat={clearcoat} />
      </mesh>
      <lineSegments ref={wire} material={wireMaterial} raycast={noRay} />
    </group>
  );
}

export function Box({ size, ...props }: SolidProps & { size: [number, number, number] }) {
  return (
    <Solid {...props}>
      <boxGeometry args={size} />
    </Solid>
  );
}

/**
 * Material for drawn faces. By default it is a lit, printed-vinyl surface that picks up the
 * studio light, soft shadows and a faint sheen, with a little self-illumination so brand colours
 * stay vivid. `glow` keeps it unlit, for screens. Greys out while another sign has the focus.
 */
export function TexMat({ map, glow = false }: { map: THREE.Texture; glow?: boolean }) {
  const part = useContext(PartContext);
  const basic = useRef<THREE.MeshBasicMaterial>(null!);
  const lit = useRef<THREE.MeshStandardMaterial>(null!);
  const grey = useMemo(() => new THREE.Color("#B9BEC9"), []);
  const white = useMemo(() => new THREE.Color("#FFFFFF"), []);
  const glowOn = useMemo(() => new THREE.Color("#FFFFFF"), []);
  const glowDim = useMemo(() => new THREE.Color("#9AA0AE"), []);
  useFrame((_, dt) => {
    const focus = currentFocus();
    const dim = focus !== null && focus !== part.id;
    const k = 1 - Math.exp(-9 * dt);
    const m = glow ? basic.current : lit.current;
    m.color.lerp(dim ? grey : white, k);
    m.opacity += ((dim ? 0.55 : 1) - m.opacity) * k;
    if (!glow) lit.current.emissive.lerp(dim ? glowDim : glowOn, k);
  });
  if (glow) {
    return <meshBasicMaterial ref={basic} map={map} transparent depthWrite={false} toneMapped={false} polygonOffset polygonOffsetFactor={-2} />;
  }
  return (
    <meshStandardMaterial
      ref={lit}
      map={map}
      emissiveMap={map}
      emissive="#FFFFFF"
      emissiveIntensity={0.14}
      roughness={0.5}
      metalness={0}
      transparent
      depthWrite={false}
      polygonOffset
      polygonOffsetFactor={-2}
    />
  );
}

type LabelProps = Omit<ThreeElements["mesh"], "children"> & {
  size: [number, number];
  draw: Draw;
  /** Pixels per scene unit. */
  res?: number;
  /** Custom geometry. A flat rectangle if left out. */
  children?: ReactNode;
  /** Redrawn every frame while the sign is hovered. */
  live?: Live;
  /** Unlit, for glowing screens. */
  glow?: boolean;
};

/** A drawing placed on a surface. */
export function Label({ size, draw, res = 640, children, live, glow, ...props }: LabelProps) {
  const part = useContext(PartContext);
  const ref = useRef<THREE.Mesh>(null!);
  const [w, h] = size;
  const texture = useMemo(() => makeTexture(w * res, h * res, draw), [w, h, res, draw]);
  useEffect(() => () => texture.dispose(), [texture]);
  const wasLive = useRef(false);
  useFrame((state) => {
    ref.current.visible = part.on;
    if (!live) return;
    const store = useStore.getState();
    const now = store.focus === part.id && !store.reduced;
    if (!now && !wasLive.current) return;
    const canvas = texture.image as HTMLCanvasElement;
    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (now) live(ctx, canvas.width, canvas.height, state.clock.elapsedTime);
    else {
      ctx.textAlign = "left";
      draw(ctx, canvas.width, canvas.height);
    }
    wasLive.current = now;
    texture.needsUpdate = true;
  });
  return (
    <mesh ref={ref} receiveShadow {...props} raycast={noRay}>
      {children ?? <planeGeometry args={size} />}
      <TexMat map={texture} glow={glow} />
    </mesh>
  );
}

/** Shapes for sign plates, centred on the origin. */
export function roundedShape(points: [number, number][], radius: number) {
  const shape = new THREE.Shape();
  const n = points.length;
  const v = (i: number) => new THREE.Vector2(...points[(i + n) % n]);
  for (let i = 0; i < n; i++) {
    const p = v(i);
    const a = v(i - 1).sub(p).normalize().multiplyScalar(radius).add(p);
    const b = v(i + 1).sub(p).normalize().multiplyScalar(radius).add(p);
    if (i === 0) shape.moveTo(a.x, a.y);
    else shape.lineTo(a.x, a.y);
    shape.quadraticCurveTo(p.x, p.y, b.x, b.y);
  }
  shape.closePath();
  return shape;
}

export const rectShape = (w: number, h: number, r: number) =>
  roundedShape([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], r);

/** An arrow pointing left. `tip` is the length of the point. */
export const arrowShape = (w: number, h: number, tip: number, r: number) =>
  roundedShape([[-w / 2, 0], [-w / 2 + tip, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2 + tip, h / 2]], r);

export const circleShape = (r: number) => new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2, false);

type PlateProps = Omit<ThreeElements["group"], "children"> & {
  shape: THREE.Shape;
  size: [number, number];
  draw: Draw;
  depth?: number;
  rim?: number;
  bevel?: number;
  res?: number;
  live?: Live;
  castShadow?: boolean;
};

/** A sculpted 3D sign plate: thick rounded white-rimmed extrusion with a drawn face. */
export function Plate({
  shape,
  size,
  draw,
  depth = 0.064,
  rim = 0.025,
  bevel = 0.014,
  res,
  live,
  castShadow = true,
  ...props
}: PlateProps) {
  const [w, h] = size;
  const [body, face] = useMemo(() => {
    const b = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSize: rim,
      bevelThickness: bevel,
      bevelSegments: 4,
      curveSegments: 16,
    });
    b.translate(0, 0, -depth / 2);
    const f = new THREE.ShapeGeometry(shape, 16);
    const position = f.attributes.position;
    const uv = f.attributes.uv;
    for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5);
    return [b, f];
  }, [shape, depth, rim, bevel, w, h]);
  useEffect(() => () => (body.dispose(), face.dispose()), [body, face]);
  return (
    <group {...props}>
      <Solid color="#FFFFFF" geometry={body} roughness={0.36} clearcoat={0.6} castShadow={castShadow} />
      <Label size={size} draw={draw} res={res} live={live} position={[0, 0, depth / 2 + bevel + 0.0012]}>
        <primitive object={face} attach="geometry" />
      </Label>
    </group>
  );
}

type SignProps = Omit<ThreeElements["group"], "id" | "children"> & {
  id: string;
  /** Position in the painting order of the intro. */
  order: number;
  /** Makes the sign respond to the pointer. */
  hover?: boolean;
  /** Idle wind sway. Off for things anchored to the ground, like the pole itself. */
  sway?: boolean;
  onSelect?: () => void;
  children: ReactNode;
};

/** One part of the signpost. It swings from its origin, so place that on the pole. */
export function Sign({ id, order, hover, sway = true, onSelect, children, ...props }: SignProps) {
  const part = useMemo<Part>(() => ({ id, on: false, kick: 0 }), [id]);
  const outer = useRef<THREE.Group>(null!);
  const inner = useRef<THREE.Group>(null!);
  const spring = useRef({ angle: 0, v: 0, scale: 1, sv: 0, focused: false, yaw: 0, yawV: 0, turns: 0 });
  const interactive = hover || Boolean(onSelect);

  useEffect(() => {
    signs[id] = { group: outer.current, order };
    return () => {
      delete signs[id];
    };
  }, [id, order]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = spring.current;
    const store = useStore.getState();
    const t = paintTime();

    // Colour arrives when the selection box closes.
    const on = t >= order * STEP + DRAG;
    if (on && !part.on && t < 90) {
      s.v += 2.6;
      s.sv += 2.4;
      sfx.pop();
    }
    part.on = on;

    const focused = store.focus === id;
    if (focused && !s.focused) s.v += 2.2;
    s.focused = focused;
    if (part.kick) {
      s.v += part.kick;
      s.sv -= 2.6;
      s.turns += 1;
      part.kick = 0;
    }

    if (store.reduced) {
      s.angle = s.v = s.sv = s.yawV = 0;
      s.scale = 1;
      s.yaw = s.turns * Math.PI * 2;
    } else {
      const wind = sway ? Math.sin(state.clock.elapsedTime * 1.2 + order * 1.7) * 0.012 : 0;
      s.v += ((wind - s.angle) * 70 - s.v * 5) * dt;
      s.angle += s.v * dt;
      s.sv += (((focused ? 1.06 : 1) - s.scale) * 220 - s.sv * 15) * dt;
      s.scale += s.sv * dt;
      // A click spins the sign once around the pole.
      s.yawV += ((s.turns * Math.PI * 2 - s.yaw) * 60 - s.yawV * 11) * dt;
      s.yaw += s.yawV * dt;
    }
    inner.current.rotation.set(0, s.angle * 0.9 + s.yaw, s.angle);
    inner.current.scale.setScalar(s.scale);
  });

  return (
    <PartContext.Provider value={part}>
      <group
        ref={outer}
        {...props}
        {...(interactive && {
          onPointerOver: (e) => {
            if (useStore.getState().phase !== "ready") return;
            e.stopPropagation();
            useStore.getState().setFocus(id);
            useStore.getState().set({ hot: id });
            document.body.style.cursor = "pointer";
          },
          onPointerOut: () => {
            useStore.getState().blur(id);
            if (useStore.getState().hot === id) useStore.getState().set({ hot: null });
            document.body.style.cursor = "";
          },
          onClick: (e) => {
            // A swipe across the scene is not a tap.
            if (useStore.getState().phase !== "ready" || e.delta > 10) return;
            e.stopPropagation();
            part.kick = 4;
            sfx.click();
            useStore.getState().set({ burst: { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY, key: performance.now() } });
            onSelect?.();
          },
        })}
      >
        <group ref={inner}>{children}</group>
      </group>
    </PartContext.Provider>
  );
}

/** True while this sign has the focus. For small details that react to it. */
export function usePart() {
  return useContext(PartContext);
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
