"use client";

import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { site } from "@/content/site";
import { ORDER, travel, useStore } from "@/lib/store";
import {
  INK,
  drawArrow,
  drawBlade,
  drawDisplay,
  drawDots,
  drawRound,
  drawSkill,
  drawStripes,
  drawTag,
  drawText,
  liveArrow,
  makeTexture,
  stickers,
} from "./art";
import { Box, Label, Plate, Sign, Solid, TexMat, arrowShape, circleShape, noRay, rectShape, usePart } from "./parts";

const COLORS = { tomato: "#FF5236", sky: "#2F7BFF", mint: "#12B886", coin: "#FFB81F", violet: "#8E6BFF", pink: "#FF5FA2" };
const SKILL_COLORS = [COLORS.violet, COLORS.sky, COLORS.pink];
const BLADE_COLORS = [COLORS.mint, COLORS.tomato, INK];
const POLE = "#F4F6FA";
/** Satin brushed-aluminium fittings: clamps, arms, collars. */
const HARDWARE = "#E6E9F0";
const BOLT = "#C3C9D6";
const METAL = { roughness: 0.3, metalness: 0.55, clearcoat: 0 } as const;
const STEEL = { roughness: 0.26, metalness: 0.7, clearcoat: 0 } as const;
/** Stickers paint after the faces they sit on, so they never vanish behind them. */
const STICKER = 2;

/** A sculpted pipe collar with dual side rivets where signs mount to the pole. */
function Clamp({ y, radius = 0.084 }: { y: number; radius?: number }) {
  return (
    <group position={[0, y, 0]}>
      <Solid color={HARDWARE} {...METAL}>
        <cylinderGeometry args={[radius, radius, 0.062, 32]} />
      </Solid>
      {/* Soft rounded lips top and bottom so the collar reads as one cast part */}
      {[0.031, -0.031].map((dy) => (
        <Solid key={dy} color={HARDWARE} {...METAL} position={[0, dy, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow={false}>
          <torusGeometry args={[radius - 0.002, 0.006, 8, 40]} />
        </Solid>
      ))}
      <Solid color={BOLT} {...STEEL} position={[radius - 0.004, 0, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.012, 0.024, 12]} />
      </Solid>
      <Solid color={BOLT} {...STEEL} position={[-(radius - 0.004), 0, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.012, 0.024, 12]} />
      </Solid>
    </group>
  );
}

/** A curved 3D conduit cable drooping from the LED display housing back into the pole. */
function Cable() {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.24, -0.14, 0.095),
      new THREE.Vector3(-0.22, -0.25, 0.085),
      new THREE.Vector3(-0.1, -0.26, 0.05),
      new THREE.Vector3(-0.04, -0.18, 0.01),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.016, 12, false);
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  return <Solid color={COLORS.violet} geometry={geo} roughness={0.34} clearcoat={0.8} />;
}

function timeNow() {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: site.timezone,
  }).format(new Date());
}

/** The little LED panel: time, then a ticker with the song and the weather. */
function Display() {
  const texture = useMemo(() => makeTexture(540, 252, () => {}), []);
  const state = useRef({ offset: 0, last: 0 });
  const mesh = useRef<THREE.Mesh>(null!);
  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((frame, delta) => {
    const s = state.current;
    const store = useStore.getState();
    mesh.current.visible = ORDER.indexOf(store.phase) >= 4;
    if (!store.reduced) s.offset += delta * 80;
    if (frame.clock.elapsedTime - s.last < 0.05) return;
    s.last = frame.clock.elapsedTime;
    const weather = store.weather ? `${site.city} ${Math.round(store.weather.temp)}°C ${store.weather.label}` : site.city;
    const canvas = texture.image as HTMLCanvasElement;
    drawDisplay(canvas.getContext("2d")!, canvas.width, canvas.height, {
      on: true,
      time: timeNow(),
      blink: Math.floor(frame.clock.elapsedTime * 2) % 2 === 0,
      ticker: `now playing: ${site.song.title} by ${site.song.artist}   ${weather}`.toLowerCase(),
      offset: s.offset,
      bars: store.focus === "display" && !store.reduced ? frame.clock.elapsedTime : undefined,
    });
    texture.needsUpdate = true;
  });

  return (
    <>
      {/* Outer sculpted white aluminum casing */}
      <Box color="#FFFFFF" size={[0.58, 0.33, 0.085]} position={[-0.12, 0, 0.082]} roughness={0.36} clearcoat={0.6} />
      {/* Recessed dark LED screen body */}
      <Box color={INK} size={[0.52, 0.27, 0.06]} position={[-0.12, 0, 0.112]} roughness={0.2} clearcoat={1} />
      {/* Sculpted top visor brow casting subtle depth over the LED screen */}
      <Box color={HARDWARE} {...METAL} size={[0.55, 0.026, 0.08]} position={[-0.12, 0.16, 0.135]} rotation={[0.14, 0, 0]} />
      {/* Tubular mounting strut joining casing to pole */}
      <Solid color={HARDWARE} {...METAL} position={[-0.03, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.022, 0.022, 0.09, 14]} />
      </Solid>
      {/* Corner rivets on the outer frame */}
      {[
        [-0.385, 0.138],
        [0.145, 0.138],
        [-0.385, -0.138],
        [0.145, -0.138],
      ].map(([rx, ry]) => (
        <Solid key={`${rx}-${ry}`} color={BOLT} {...STEEL} castShadow={false} position={[rx, ry, 0.128]}>
          <sphereGeometry args={[0.009, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </Solid>
      ))}
      {/* Looping violet power cable into the pole */}
      <Cable />
      <mesh ref={mesh} position={[-0.12, 0, 0.144]} raycast={noRay}>
        <planeGeometry args={[0.45, 0.21]} />
        <TexMat map={texture} glow />
      </mesh>
    </>
  );
}

/** Three cups that spin in the wind on top of the pole. */
function Spinner() {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    if (!useStore.getState().reduced) ref.current.rotation.y -= dt * 2.6;
  });
  return (
    <group ref={ref}>
      <Solid color={INK} roughness={0.3} clearcoat={0.8}>
        <cylinderGeometry args={[0.03, 0.03, 0.08, 24]} />
      </Solid>
      {[COLORS.tomato, COLORS.coin, COLORS.sky].map((color, i) => (
        <group key={color} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
          <Solid color={HARDWARE} {...STEEL} position={[0.09, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.008, 0.008, 0.18, 10]} />
          </Solid>
          <Solid color={color} roughness={0.28} clearcoat={0.9} position={[0.2, 0, 0]}>
            <sphereGeometry args={[0.055, 32, 24]} />
          </Solid>
        </group>
      ))}
    </group>
  );
}

/** A small bird that sits on a sign and hops when you point at it. */
function Bird(props: { position: [number, number, number] }) {
  const part = usePart();
  const body = useRef<THREE.Group>(null!);
  const head = useRef<THREE.Group>(null!);
  const hop = useRef(0);
  useFrame((frame, dt) => {
    const store = useStore.getState();
    const t = frame.clock.elapsedTime;
    const excited = store.focus === part.id && !store.reduced;
    hop.current += ((excited ? 1 : 0) - hop.current) * (1 - Math.exp(-8 * dt));
    body.current.position.y = Math.abs(Math.sin(t * 9)) * 0.06 * hop.current;
    body.current.rotation.z = Math.sin(t * 9) * 0.12 * hop.current;
    // Now and then it looks around.
    head.current.rotation.y = store.reduced ? 0 : Math.sin(t * 0.9) > 0.7 ? 0.7 : Math.sin(t * 0.9) < -0.8 ? -0.5 : 0;
    head.current.rotation.z = store.reduced ? 0 : Math.sin(t * 1.7) * 0.08;
  });
  return (
    <group {...props}>
      <group ref={body}>
        {/* Soft vinyl-toy body with a cream belly and tucked wings */}
        <Solid color={COLORS.coin} roughness={0.5} clearcoat={0.3} position={[0, 0.062, 0]} scale={[1.15, 0.95, 1]}>
          <sphereGeometry args={[0.062, 40, 28]} />
        </Solid>
        <Solid color="#FFF1CC" roughness={0.55} clearcoat={0.2} castShadow={false} position={[-0.042, 0.052, 0]} scale={[0.75, 0.85, 0.92]}>
          <sphereGeometry args={[0.05, 32, 24]} />
        </Solid>
        {[0.056, -0.056].map((z) => (
          <Solid key={z} color="#F2A20C" roughness={0.5} clearcoat={0.3} position={[0.02, 0.07, z]} rotation={[0, 0, 0.35]} scale={[1.5, 0.75, 0.35]}>
            <sphereGeometry args={[0.034, 28, 18]} />
          </Solid>
        ))}
        {/* Tail feathers */}
        <Solid color="#F2A20C" roughness={0.5} position={[0.085, 0.075, 0]} rotation={[0, 0, 0.5]} scale={[1.6, 0.45, 0.9]}>
          <sphereGeometry args={[0.024, 24, 16]} />
        </Solid>
        {/* Little legs */}
        {[0.016, -0.016].map((z) => (
          <Solid key={z} color={COLORS.tomato} roughness={0.4} castShadow={false} position={[-0.005, 0.006, z]}>
            <cylinderGeometry args={[0.0045, 0.0045, 0.02, 8]} />
          </Solid>
        ))}
        <group ref={head} position={[-0.045, 0.125, 0]}>
          <Solid color={COLORS.coin} roughness={0.5} clearcoat={0.3}>
            <sphereGeometry args={[0.043, 36, 26]} />
          </Solid>
          <Solid color={COLORS.tomato} roughness={0.35} clearcoat={0.6} position={[-0.05, -0.004, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.014, 0.034, 20]} />
          </Solid>
          {[0.034, -0.034].map((z) => (
            <group key={z}>
              <Solid color={INK} roughness={0.1} clearcoat={1} castShadow={false} position={[-0.024, 0.012, z]}>
                <sphereGeometry args={[0.0085, 16, 12]} />
              </Solid>
              <Solid color="#FFFFFF" roughness={0.2} castShadow={false} position={[-0.027, 0.015, z + Math.sign(z) * 0.006]}>
                <sphereGeometry args={[0.0025, 8, 6]} />
              </Solid>
              {/* Rosy cheek */}
              <Solid color="#FF8C7A" roughness={0.6} castShadow={false} position={[-0.018, -0.008, Math.sign(z) * 0.036]} scale={[1, 0.6, 0.6]}>
                <sphereGeometry args={[0.009, 12, 8]} />
              </Solid>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

/** A tag that hangs from a sign and swings. */
function Dangle({ shape, draw, ...props }: { shape: THREE.Shape; draw: ReturnType<typeof drawText>; position: [number, number, number] }) {
  const part = usePart();
  const ref = useRef<THREE.Group>(null!);
  const swing = useRef({ angle: 0.3, v: 0, focused: false });
  useFrame((frame, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = swing.current;
    const store = useStore.getState();
    const focused = store.focus === part.id;
    if (focused && !s.focused) s.v += 6;
    s.focused = focused;
    // A short tag on a short cord swings quickly and settles, like a real pendulum.
    const wind = Math.sin(frame.clock.elapsedTime * 2.6) * 0.035;
    s.v += ((wind - s.angle) * 95 - s.v * 3.2) * dt;
    s.angle += s.v * dt;
    ref.current.rotation.z = store.reduced ? 0 : s.angle;
  });
  return (
    <group ref={ref} {...props}>
      <Solid color={BOLT} {...STEEL} castShadow={false} position={[0, -0.035, 0]}>
        <cylinderGeometry args={[0.003, 0.003, 0.07, 6]} />
      </Solid>
      <Plate shape={shape} size={[0.2, 0.1]} draw={draw} depth={0.016} rim={0.01} position={[0, -0.125, 0]} />
    </group>
  );
}

export default function Pole() {
  const posts = useStore((s) => s.posts.length);
  const shapes = useMemo(
    () => ({
      panel: rectShape(2.5, 3.5, 0.22),
      round: circleShape(0.33),
      work: arrowShape(1.22, 0.36, 0.2, 0.04),
      blog: arrowShape(0.94, 0.29, 0.17, 0.035),
      skill: rectShape(0.34, 0.34, 0.065),
      blade: rectShape(0.6, 0.13, 0.035),
      tag: rectShape(0.2, 0.1, 0.03),
    }),
    [],
  );
  const faces = useMemo(
    () => ({
      round: drawRound(site.name[0]),
      work: drawArrow("Projects", "", COLORS.tomato, 0.2 / 1.22),
      blog: drawArrow("Blog", "", COLORS.mint, 0.17 / 0.94),
      skills: site.skills.map((s, i) => drawSkill(s.key, s.label, SKILL_COLORS[i % 3])),
      blades: site.socials.map((s, i) => drawBlade(s.label, BLADE_COLORS[i % 3])),
      careers: drawBlade("Careers", COLORS.sky),
      hi: drawText("say hi"),
      tag: drawTag("new"),
      workLive: liveArrow(COLORS.tomato),
      blogLive: liveArrow(COLORS.mint),
    }),
    [],
  );

  return (
    <group>
      <Sign id="backdrop" order={0} sway={false} position={[-0.12, 0.08, -0.75]} rotation={[0, 0.14, 0]}>
        <Plate shape={shapes.panel} size={[2.5, 3.5]} draw={drawDots} depth={0.026} rim={0.014} bevel={0.008} res={256} castShadow={false} />
        <Label size={[0.42, 0.42]} draw={stickers[0]} renderOrder={STICKER} position={[0.86, 1.28, 0.03]} rotation={[0, 0, 0.25]} />
        <Label size={[0.3, 0.3]} draw={stickers[1]} renderOrder={STICKER} position={[-0.92, -1.2, 0.03]} rotation={[0, 0, -0.2]} />
        <Label size={[0.3, 0.3]} draw={stickers[2]} renderOrder={STICKER} position={[0.95, -0.85, 0.03]} rotation={[0, 0, 0.3]} />
        <Label size={[0.32, 0.32]} draw={stickers[5]} renderOrder={STICKER} position={[-0.9, 1.36, 0.03]} rotation={[0, 0, -0.1]} />
      </Sign>

      {/* The post is anchored to the ground: it never sways in the idle wind. */}
      <Sign id="pole" order={1} sway={false}>
        {/* Main powder-coated post */}
        <Solid color={POLE} roughness={0.34} clearcoat={0.7}>
          <cylinderGeometry args={[0.068, 0.072, 3.12, 48]} />
        </Solid>
        {/* Stepped upper collar sleeve & domed finial cap */}
        <Solid color="#FFFFFF" position={[0, 1.54, 0]} roughness={0.32} clearcoat={0.7}>
          <cylinderGeometry args={[0.084, 0.084, 0.055, 40]} />
        </Solid>
        <Solid color="#FFFFFF" position={[0, 1.5675, 0]} roughness={0.32} clearcoat={0.7} castShadow={false} scale={[1, 0.3, 1]}>
          <sphereGeometry args={[0.084, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </Solid>
        {/* Weighted cast-metal pedestal: fillet ring, plinth and footing with anchor bolts */}
        <Solid color="#FFFFFF" position={[0, -1.47, 0]} roughness={0.32} clearcoat={0.7}>
          <cylinderGeometry args={[0.078, 0.11, 0.04, 40]} />
        </Solid>
        <Solid color="#FFFFFF" position={[0, -1.52, 0]} roughness={0.34} clearcoat={0.6}>
          <cylinderGeometry args={[0.14, 0.17, 0.07, 48]} />
        </Solid>
        <Solid color={HARDWARE} {...METAL} position={[0, -1.575, 0]}>
          <cylinderGeometry args={[0.25, 0.28, 0.065, 56]} />
        </Solid>
        <Solid color={HARDWARE} {...METAL} position={[0, -1.5425, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow={false}>
          <torusGeometry args={[0.247, 0.006, 8, 64]} />
        </Solid>
        {[0, 1, 2, 3].map((i) => {
          const a = (i * Math.PI) / 2 + Math.PI / 4;
          return (
            <group key={i} position={[Math.cos(a) * 0.205, -1.538, Math.sin(a) * 0.205]}>
              <Solid color={BOLT} {...STEEL}>
                <cylinderGeometry args={[0.017, 0.017, 0.012, 6]} />
              </Solid>
              <Solid color={BOLT} {...STEEL} position={[0, 0.006, 0]} castShadow={false}>
                <sphereGeometry args={[0.009, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
              </Solid>
            </group>
          );
        })}
        {/* Hazard stripe wrap around the lower post */}
        <Label size={[0.47, 0.3]} draw={drawStripes} position={[0, -1.34, 0]}>
          <cylinderGeometry args={[0.076, 0.077, 0.3, 32, 1, true]} />
        </Label>
        {/* Bolted pipe clamps at every sign attachment point */}
        {[1.46, 1.32, 1.12, 0.84, 0.36, 0.2, -0.04, -0.2, -0.44, -0.72, -1.04].map((y) => (
          <Clamp key={y} y={y} />
        ))}
      </Sign>

      <Sign id="me" order={2} hover position={[0, 0.84, 0]}>
        <Solid color={HARDWARE} {...METAL} position={[0, 0, 0.052]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.032, 0.036, 0.09, 24]} />
        </Solid>
        <Plate shape={shapes.round} size={[0.66, 0.66]} draw={faces.round} depth={0.072} position={[0, 0, 0.115]} />
      </Sign>

      <Sign id="work" order={3} position={[0, 0.2, 0]} rotation={[0, 0.16, 0.035]} onSelect={() => travel(useStore.getState().active ? null : "work")}>
        {/* Horizontal tubular cantilever bar & twin hanger rings above Projects sign */}
        <Solid color={HARDWARE} {...METAL} position={[-0.5, 0.225, 0.085]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.016, 0.016, 1.12, 20]} />
        </Solid>
        <Solid color={HARDWARE} {...METAL} position={[-1.06, 0.225, 0.085]} castShadow={false}>
          <sphereGeometry args={[0.019, 16, 12]} />
        </Solid>
        {[-0.22, -0.74].map((rx) => (
          <Solid key={rx} color={HARDWARE} {...METAL} position={[rx, 0.195, 0.085]}>
            <cylinderGeometry args={[0.02, 0.02, 0.06, 20]} />
          </Solid>
        ))}
        <Plate shape={shapes.work} size={[1.22, 0.36]} draw={faces.work} live={faces.workLive} depth={0.068} position={[-0.5, 0, 0.11]} />
        <Label size={[0.19, 0.19]} draw={stickers[3]} renderOrder={STICKER} position={[0.02, 0.14, 0.162]} rotation={[0, 0, 0.3]} />
        <Bird position={[-0.78, 0.24, 0.09]} />
      </Sign>

      {site.skills.slice(0, 3).map((skill, i) => (
        <Sign key={skill.key} id={`skill:${skill.key}`} order={4 + i * 2} hover position={[0, 0.36 - i * 0.4, 0]} rotation={[0, -0.32, i % 2 ? -0.05 : 0.05]}>
          {/* Twin tubular mounting arms */}
          {[-0.075, 0.075].map((dy) => (
            <Solid key={dy} color={HARDWARE} {...METAL} position={[0.11, dy, 0.055]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.013, 0.013, 0.22, 16]} />
            </Solid>
          ))}
          <Plate shape={shapes.skill} size={[0.34, 0.34]} draw={faces.skills[i]} depth={0.066} position={[0.34, 0, 0.105]} />
        </Sign>
      ))}

      <Sign id="blog" order={5} position={[0, -0.2, 0]} rotation={[0, 0.5, -0.03]} onSelect={() => travel("/blog")}>
        <Solid color={HARDWARE} {...METAL} position={[-0.05, 0, 0.065]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 0.18, 20]} />
        </Solid>
        <Plate shape={shapes.blog} size={[0.94, 0.29]} draw={faces.blog} live={faces.blogLive} depth={0.064} position={[-0.38, 0, 0.11]} />
        {posts > 0 && <Dangle shape={shapes.tag} draw={faces.tag} position={[-0.62, -0.165, 0.11]} />}
      </Sign>

      {site.socials.slice(0, 3).map((social, i) => {
        const left = i === 1;
        return (
          <Sign
            key={social.key}
            id={`social:${social.key}`}
            order={7 + i * 2}
            position={[0, 1.46 - i * 0.14, 0]}
            rotation={[0, [-0.25, 0.3, 0.5][i], 0]}
            onSelect={() => window.open(social.url, "_blank", "noopener,noreferrer")}
          >
            <Solid color={HARDWARE} {...METAL} position={[left ? -0.06 : 0.06, 0, 0.045]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.014, 0.014, 0.16, 16]} />
            </Solid>
            <Plate shape={shapes.blade} size={[0.6, 0.13]} draw={faces.blades[i]} depth={0.044} rim={0.018} bevel={0.01} position={[left ? -0.34 : 0.34, 0, 0.09]} />
          </Sign>
        );
      })}

      <Sign id="careers" order={10} position={[0, 1.12, 0]} rotation={[0, 0.26, -0.015]} onSelect={() => travel("/careers")}>
        <Solid color={HARDWARE} {...METAL} position={[-0.14, 0, 0.045]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.014, 0.014, 0.3, 16]} />
        </Solid>
        <Plate shape={shapes.blade} size={[0.6, 0.13]} draw={faces.careers} depth={0.044} rim={0.018} bevel={0.01} position={[-0.51, 0, 0.088]} />
      </Sign>

      <Sign id="display" order={11} hover position={[0, -0.72, 0]} rotation={[0, 0.2, 0]}>
        <Display />
      </Sign>

      <Sign
        id="hi"
        order={12}
        position={[0, -1.04, 0]}
        onSelect={() => {
          window.location.href = `mailto:${site.email}`;
        }}
      >
        {/* Sculpted crosswalk button box with white backing plate and button collar */}
        <Box color="#FFFFFF" size={[0.24, 0.32, 0.05]} position={[0, 0, 0.075]} roughness={0.34} clearcoat={0.6} />
        <Box color={COLORS.coin} size={[0.2, 0.28, 0.085]} position={[0, 0, 0.115]} roughness={0.32} clearcoat={0.7} />
        <Solid color={HARDWARE} {...METAL} position={[0, 0.035, 0.162]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.072, 0.076, 0.025, 40]} />
        </Solid>
        <Solid color={COLORS.tomato} position={[0, 0.035, 0.182]} rotation={[Math.PI / 2, 0, 0]} roughness={0.22} clearcoat={1}>
          <cylinderGeometry args={[0.056, 0.058, 0.042, 40]} />
        </Solid>
        <Solid color={COLORS.tomato} position={[0, 0.035, 0.203]} roughness={0.22} clearcoat={1} castShadow={false} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.35, 1]}>
          <sphereGeometry args={[0.056, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </Solid>
        <Label size={[0.17, 0.055]} draw={faces.hi} position={[0, -0.095, 0.161]} />
      </Sign>

      <Sign id="spinner" order={13} position={[0, 1.6, 0]}>
        <Spinner />
      </Sign>
    </group>
  );
}
