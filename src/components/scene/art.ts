import * as THREE from "three";

/** Canvas drawings used as textures: labels, the newspaper, stickers, the display. */

export type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

export const INK = "#14204A";

const css = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "sans-serif";

export const fonts = {
  get display() {
    return css("--font-display");
  },
  get dot() {
    return css("--font-dot");
  },
};

export function makeTexture(w: number, h: number, draw: Draw) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w);
  canvas.height = Math.round(h);
  draw(canvas.getContext("2d")!, canvas.width, canvas.height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/.{2}$/, "…");
  }
  return lines;
}

export const drawSign =
  (name: string): Draw =>
  (ctx, w, h) => {
    ctx.fillStyle = INK;
    ctx.textBaseline = "middle";
    ctx.font = `800 ${h * 0.66}px ${fonts.display}`;
    ctx.fillText(name.toLowerCase(), h * 0.12, h * 0.52);
    ctx.textAlign = "right";
    ctx.font = `900 ${h * 0.5}px ${fonts.dot}`;
    ctx.fillText("open 24h", w - h * 0.12, h * 0.55);
  };

export const drawText =
  (text: string, color = INK, family: "dot" | "display" = "dot", size = 0.7): Draw =>
  (ctx, w, h) => {
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `${family === "dot" ? 900 : 800} ${h * size}px ${fonts[family]}`;
    ctx.fillText(text, w / 2, h * 0.54);
  };

export const drawTag =
  (code: string): Draw =>
  (ctx, w, h) => {
    ctx.fillStyle = "#FFD23F";
    ctx.beginPath();
    ctx.roundRect(2, 2, w - 4, h - 4, h * 0.2);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = INK;
    ctx.stroke();
    drawText(code, INK, "dot", 0.7)(ctx, w, h);
  };

export const drawNewspaper =
  (title: string, headline: string): Draw =>
  (ctx, w, h) => {
    const p = w * 0.08;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = INK;
    ctx.textBaseline = "alphabetic";
    ctx.font = `800 ${w * 0.17}px ${fonts.display}`;
    ctx.fillText(title, p, w * 0.22);
    ctx.fillRect(p, w * 0.27, w - p * 2, w * 0.012);
    ctx.font = `700 ${w * 0.082}px ${fonts.display}`;
    wrap(ctx, headline, w - p * 2, 2).forEach((line, i) => ctx.fillText(line, p, w * 0.4 + i * w * 0.1));
    const top = w * 0.58;
    ctx.fillStyle = "#FF5236";
    ctx.fillRect(p, top, w * 0.34, h - top - p);
    ctx.fillStyle = "#D5DAE8";
    for (let y = top; y < h - p - 4; y += w * 0.06) {
      ctx.fillRect(p + w * 0.4, y, (w - p * 2 - w * 0.4) * (y + w * 0.06 > h - p - 4 ? 0.6 : 1), w * 0.022);
    }
  };

export const drawShadow: Draw = (ctx, w, h) => {
  const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(20,32,74,0.2)");
  g.addColorStop(0.55, "rgba(20,32,74,0.07)");
  g.addColorStop(1, "rgba(20,32,74,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
};

/** A die-cut sticker: any shape with a white border and an ink keyline. */
function sticker(ctx: CanvasRenderingContext2D, w: number, path: () => void, fill: string) {
  ctx.lineJoin = "round";
  path();
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = w * 0.13;
  ctx.stroke();
  path();
  ctx.strokeStyle = INK;
  ctx.lineWidth = w * 0.15;
  ctx.globalCompositeOperation = "destination-over";
  ctx.stroke();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = fill;
  ctx.fill();
}

export const stickers: Draw[] = [
  // Starburst that says hi
  (ctx, w) => {
    const c = w / 2;
    sticker(
      ctx,
      w,
      () => {
        ctx.beginPath();
        for (let i = 0; i < 24; i++) {
          const r = i % 2 ? w * 0.27 : w * 0.36;
          const a = (i / 24) * Math.PI * 2;
          ctx.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r);
        }
        ctx.closePath();
      },
      "#FFD23F",
    );
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${w * 0.24}px ${fonts.display}`;
    ctx.fillText("hi!", c, c * 1.03);
  },
  // Smiley
  (ctx, w) => {
    const c = w / 2;
    sticker(
      ctx,
      w,
      () => {
        ctx.beginPath();
        ctx.arc(c, c, w * 0.33, 0, Math.PI * 2);
      },
      "#2ED3A6",
    );
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(c - w * 0.11, c - w * 0.07, w * 0.035, w * 0.06, 0, 0, Math.PI * 2);
    ctx.ellipse(c + w * 0.11, c - w * 0.07, w * 0.035, w * 0.06, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = w * 0.04;
    ctx.lineCap = "round";
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.arc(c, c + w * 0.02, w * 0.17, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  },
  // Heart
  (ctx, w) => {
    const c = w / 2;
    sticker(
      ctx,
      w,
      () => {
        ctx.beginPath();
        ctx.moveTo(c, w * 0.8);
        ctx.bezierCurveTo(w * 0.05, w * 0.52, w * 0.2, w * 0.12, c, w * 0.34);
        ctx.bezierCurveTo(w * 0.8, w * 0.12, w * 0.95, w * 0.52, c, w * 0.8);
        ctx.closePath();
      },
      "#FF7AB6",
    );
  },
  // Lightning bolt
  (ctx, w) => {
    sticker(
      ctx,
      w,
      () => {
        ctx.beginPath();
        ctx.roundRect(w * 0.18, w * 0.18, w * 0.64, w * 0.64, w * 0.16);
      },
      "#4C8DFF",
    );
    ctx.fillStyle = "#FFD23F";
    ctx.strokeStyle = INK;
    ctx.lineWidth = w * 0.025;
    ctx.beginPath();
    ctx.moveTo(w * 0.56, w * 0.26);
    ctx.lineTo(w * 0.36, w * 0.54);
    ctx.lineTo(w * 0.49, w * 0.54);
    ctx.lineTo(w * 0.44, w * 0.74);
    ctx.lineTo(w * 0.65, w * 0.45);
    ctx.lineTo(w * 0.52, w * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  },
  // Label
  (ctx, w) => {
    sticker(
      ctx,
      w,
      () => {
        ctx.beginPath();
        ctx.roundRect(w * 0.12, w * 0.34, w * 0.76, w * 0.32, w * 0.08);
      },
      "#FFFFFF",
    );
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${w * 0.2}px ${fonts.dot}`;
    ctx.fillText("fresh", w / 2, w * 0.51);
  },
  // Flower
  (ctx, w) => {
    const c = w / 2;
    sticker(
      ctx,
      w,
      () => {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          ctx.moveTo(c + Math.cos(a) * w * 0.2 + w * 0.15, c + Math.sin(a) * w * 0.2);
          ctx.arc(c + Math.cos(a) * w * 0.2, c + Math.sin(a) * w * 0.2, w * 0.15, 0, Math.PI * 2);
        }
      },
      "#FFFFFF",
    );
    ctx.fillStyle = "#FFD23F";
    ctx.beginPath();
    ctx.arc(c, c, w * 0.13, 0, Math.PI * 2);
    ctx.fill();
  },
];

export type DisplayState = { on: boolean; time: string; blink: boolean; ticker: string; offset: number; bars?: number };

export function drawDisplay(ctx: CanvasRenderingContext2D, w: number, h: number, s: DisplayState) {
  ctx.fillStyle = "#0B1230";
  ctx.fillRect(0, 0, w, h);
  if (!s.on) return;
  ctx.fillStyle = "#5CF2C8";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.font = `900 ${h * 0.5}px ${fonts.dot}`;
  const [hh, mm] = s.time.split(":");
  ctx.fillText(`${hh}${s.blink ? ":" : " "}${mm}`, w / 2, h * 0.36);
  if (s.bars !== undefined) {
    // An equaliser while the pointer is on the display.
    const n = 22;
    const gap = w / (n + 1);
    for (let i = 0; i < n; i++) {
      const level = 0.25 + 0.75 * Math.abs(Math.sin(s.bars * 5 + i * 0.9) * Math.cos(s.bars * 2.3 + i * 0.37));
      const bar = h * 0.3 * level;
      ctx.fillRect(gap * (i + 0.7), h * 0.8 - bar / 2, gap * 0.5, bar);
    }
    return;
  }
  ctx.textAlign = "left";
  ctx.font = `900 ${h * 0.25}px ${fonts.dot}`;
  const width = ctx.measureText(s.ticker).width + w * 0.25;
  const x = -(s.offset % width);
  ctx.fillText(s.ticker, x, h * 0.8);
  ctx.fillText(s.ticker, x + width, h * 0.8);

  // Softly fade the ticker into the dark display bezel on both edges.
  const fade = ctx.createLinearGradient(0, 0, w, 0);
  fade.addColorStop(0, "#0B1230");
  fade.addColorStop(0.03, "#0B1230");
  fade.addColorStop(0.16, "rgba(11, 18, 48, 0)");
  fade.addColorStop(0.84, "rgba(11, 18, 48, 0)");
  fade.addColorStop(0.97, "#0B1230");
  fade.addColorStop(1, "#0B1230");
  ctx.fillStyle = fade;
  ctx.fillRect(0, h * 0.62, w, h * 0.38);
}

/** Sign faces. */

export const drawArrow =
  (label: string, sub: string, color: string, tip: number): Draw =>
  (ctx, w, h) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
    const x0 = w * tip * 0.62;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = h * 0.11;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let i = 0; i < 2; i++) {
      const x = x0 + i * h * 0.3;
      ctx.globalAlpha = i ? 0.55 : 1;
      ctx.beginPath();
      ctx.moveTo(x + h * 0.2, h * 0.27);
      ctx.lineTo(x, h * 0.5);
      ctx.lineTo(x + h * 0.2, h * 0.73);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#FFFFFF";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${h * 0.56}px ${fonts.display}`;
    ctx.fillText(label, x0 + h * 0.72, h * 0.53);
    if (sub) {
      ctx.textAlign = "right";
      ctx.globalAlpha = 0.85;
      ctx.font = `900 ${h * 0.26}px ${fonts.dot}`;
      ctx.fillText(sub, w - h * 0.2, h * 0.55);
      ctx.globalAlpha = 1;
    }
  };

export const drawRound =
  (letter: string): Draw =>
  (ctx, w) => {
    const c = w / 2;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, w, w);
    ctx.strokeStyle = "#FF5236";
    ctx.lineWidth = w * 0.11;
    ctx.beginPath();
    ctx.arc(c, c, w * 0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${w * 0.46}px ${fonts.display}`;
    ctx.fillText(letter, c, c * 1.06);
  };

/** Deterministic PRNG for organic crayon grain so 3D textures never flicker across redraws. */
function seeded(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s * 1664525 + 1013904223) | 0;
    return ((s >>> 0) % 10000) / 10000;
  };
}

/** Paints subtle oil-pastel paper tooth and fuzzy chalk border flecks onto a square tile. */
function paintPastelTexture(ctx: CanvasRenderingContext2D, w: number, color: string, seed: number) {
  const rand = seeded(seed);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, w);

  // Soft pastel stipple dabs across the surface
  for (let i = 0; i < 240; i++) {
    const x = rand() * w;
    const y = rand() * w;
    const r = (0.008 + rand() * 0.022) * w;
    ctx.fillStyle = rand() > 0.45 ? "rgba(255,255,255,0.09)" : "rgba(20,32,74,0.09)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fuzzy crayon edge halo around the tile perimeter
  const edge = w * 0.06;
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  for (let i = 0; i < 72; i++) {
    const t = i / 72;
    const jitter = (rand() - 0.5) * w * 0.028;
    const r = (0.012 + rand() * 0.016) * w;
    const pts: [number, number][] = [
      [t * w, edge + jitter],
      [t * w, w - edge + jitter],
      [edge + jitter, t * w],
      [w - edge + jitter, t * w],
    ];
    for (const [px, py] of pts) {
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export const drawSkill =
  (key: string, label: string, color: string): Draw =>
  (ctx, w) => {
    const seed = key === "code" ? 202 : key === "product" ? 303 : 101;
    paintPastelTexture(ctx, w, color, seed);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const cy = w * 0.39;

    if (key === "code") {
      // Hand-drawn dark code screen + mint brackets + golden spark
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath();
      ctx.roundRect(w * 0.2, cy - w * 0.21, w * 0.6, w * 0.42, w * 0.08);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.roundRect(w * 0.25, cy - w * 0.16, w * 0.5, w * 0.32, w * 0.05);
      ctx.fill();
      ctx.strokeStyle = "#5CF2C8";
      ctx.lineWidth = w * 0.042;
      ctx.beginPath();
      ctx.moveTo(w * 0.41, cy - w * 0.07);
      ctx.lineTo(w * 0.33, cy);
      ctx.lineTo(w * 0.41, cy + w * 0.07);
      ctx.moveTo(w * 0.59, cy - w * 0.07);
      ctx.lineTo(w * 0.67, cy);
      ctx.lineTo(w * 0.59, cy + w * 0.07);
      ctx.stroke();
      ctx.strokeStyle = "#FFD23F";
      ctx.lineWidth = w * 0.038;
      ctx.beginPath();
      ctx.moveTo(w * 0.53, cy - w * 0.09);
      ctx.lineTo(w * 0.47, cy + w * 0.09);
      ctx.stroke();
      // Sparkle star at top right
      ctx.fillStyle = "#FFD23F";
      ctx.beginPath();
      ctx.arc(w * 0.78, cy - w * 0.2, w * 0.055, 0, Math.PI * 2);
      ctx.fill();
    } else if (key === "product") {
      // Cute launch rocket matching the 0→1 dock icon
      ctx.fillStyle = "#FF5236";
      ctx.beginPath();
      ctx.moveTo(w * 0.39, cy + w * 0.11);
      ctx.lineTo(w * 0.29, cy + w * 0.21);
      ctx.lineTo(w * 0.33, cy + w * 0.03);
      ctx.closePath();
      ctx.moveTo(w * 0.61, cy + w * 0.11);
      ctx.lineTo(w * 0.71, cy + w * 0.21);
      ctx.lineTo(w * 0.67, cy + w * 0.03);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath();
      ctx.moveTo(w * 0.5, cy - w * 0.25);
      ctx.quadraticCurveTo(w * 0.65, cy - w * 0.1, w * 0.62, cy + w * 0.11);
      ctx.lineTo(w * 0.57, cy + w * 0.17);
      ctx.lineTo(w * 0.43, cy + w * 0.17);
      ctx.lineTo(w * 0.38, cy + w * 0.11);
      ctx.quadraticCurveTo(w * 0.35, cy - w * 0.1, w * 0.5, cy - w * 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#2F7BFF";
      ctx.strokeStyle = "#FFD23F";
      ctx.lineWidth = w * 0.03;
      ctx.beginPath();
      ctx.arc(w * 0.5, cy - w * 0.03, w * 0.068, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFD23F";
      ctx.beginPath();
      ctx.moveTo(w * 0.45, cy + w * 0.18);
      ctx.lineTo(w * 0.5, cy + w * 0.29);
      ctx.lineTo(w * 0.55, cy + w * 0.18);
      ctx.closePath();
      ctx.fill();
    } else {
      // Cute cream artist's palette matching the Design dock icon
      ctx.fillStyle = "#FFF8EC";
      ctx.beginPath();
      ctx.arc(w * 0.5, cy, w * 0.25, 0, Math.PI * 2);
      ctx.fill();
      const dots: [number, number, string][] = [
        [0.39, -0.05, "#FF5236"],
        [0.5, -0.13, "#FFD23F"],
        [0.62, -0.04, "#2ED3A6"],
        [0.41, 0.09, "#2F7BFF"],
      ];
      for (const [dx, dy, c] of dots) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(w * dx, cy + w * dy, w * 0.048, 0, Math.PI * 2);
        ctx.fill();
      }
      // Thumbhole
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(w * 0.57, cy + w * 0.1, w * 0.048, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${w * 0.19}px ${fonts.display}`;
    ctx.fillText(label, w / 2, w * 0.81);
  };

export const drawBlade =
  (label: string, color: string): Draw =>
  (ctx, w, h) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#FFFFFF";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.font = `800 ${h * 0.58}px ${fonts.display}`;
    ctx.fillText(label, w / 2, h * 0.54);
  };

export const drawStripes: Draw = (ctx, w, h) => {
  ctx.fillStyle = "#FFD23F";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = INK;
  const step = w / 6;
  for (let x = -h; x < w + h; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, h);
    ctx.lineTo(x + step / 2, h);
    ctx.lineTo(x + step / 2 + h * 0.7, 0);
    ctx.lineTo(x + h * 0.7, 0);
    ctx.fill();
  }
};

export const drawDots: Draw = (ctx, w, h) => {
  ctx.fillStyle = "#EEF1F7";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#D5DBE8";
  const step = w / 22;
  for (let y = step / 2; y < h; y += step) {
    for (let x = step / 2; x < w; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, step * 0.07, 0, Math.PI * 2);
      ctx.fill();
    }
  }
};

export type Live = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

/** The face an arrow sign shows while hovered: chevrons marching towards its point. */
export const liveArrow =
  (color: string): Live =>
  (ctx, w, h, t) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = h * 0.13;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const gap = h * 0.62;
    const shift = (t * h * 2.4) % gap;
    for (let x = -gap; x < w + gap; x += gap) {
      const px = x - shift;
      ctx.globalAlpha = Math.max(0.25, 1 - px / w);
      ctx.beginPath();
      ctx.moveTo(px + h * 0.24, h * 0.24);
      ctx.lineTo(px, h * 0.5);
      ctx.lineTo(px + h * 0.24, h * 0.76);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
