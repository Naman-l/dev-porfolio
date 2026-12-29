import { useStore } from "./store";

/** Small synthesised sound effects, so the site ships no audio files. */

let ctx: AudioContext | null = null;

function audio() {
  if (!useStore.getState().sound || typeof window === "undefined") return null;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  type: OscillatorType,
  from: number,
  to: number,
  length: number,
  volume: number,
  delay = 0,
) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), t + length);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

export const sfx = {
  coin() {
    tone("sine", 1976, 1976, 0.12, 0.12);
    tone("sine", 2637, 2637, 0.45, 0.12, 0.07);
  },
  click() {
    tone("square", 220, 110, 0.05, 0.06);
  },
  whirr() {
    const ac = audio();
    if (!ac) return;
    const t = ac.currentTime;
    const osc = ac.createOscillator();
    const filter = ac.createBiquadFilter();
    const gain = ac.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(62, t);
    osc.frequency.linearRampToValueAtTime(84, t + 0.7);
    filter.type = "lowpass";
    filter.frequency.value = 420;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.09, t + 0.08);
    gain.gain.linearRampToValueAtTime(0.0001, t + 0.72);
    osc.connect(filter).connect(gain).connect(ac.destination);
    osc.start(t);
    osc.stop(t + 0.75);
  },
  thud() {
    tone("sine", 120, 42, 0.2, 0.4);
  },
  pop() {
    tone("sine", 480, 920, 0.09, 0.12);
  },
};

/**
 * Warm 4-bar lo-fi jazz beat synthesized with Web Audio API (no external audio files).
 * Plays while hovering the signpost music card, with smooth fade-in and fade-out.
 */
const CHORDS = [
  { bass: 87.31, notes: [174.61, 220.0, 261.63, 329.63], melody: [523.25, 440.0] }, // Fmaj7
  { bass: 82.41, notes: [164.81, 196.0, 246.94, 293.66], melody: [392.0, 493.88] }, // Em7
  { bass: 73.42, notes: [146.83, 174.61, 220.0, 261.63, 329.63], melody: [440.0, 392.0, 329.63] }, // Dm9
  { bass: 65.41, notes: [130.81, 164.81, 196.0, 246.94, 293.66], melody: [392.0, 329.63] }, // Cmaj9
];

const BPM = 78;
const STEP_S = 60 / BPM / 4; // 16th-note duration (~0.192s)

let lofiCtx: AudioContext | null = null;
let lofiMaster: GainNode | null = null;
let lofiBus: BiquadFilterNode | null = null;
let lofiNoise: AudioBuffer | null = null;
let lofiCrackle: AudioBufferSourceNode | null = null;
let lofiTimer: ReturnType<typeof setInterval> | null = null;
let lofiStep = 0;
let lofiPlaying = false;
let lofiToken = 0;

function getLofiContext() {
  if (typeof window === "undefined") return null;
  lofiCtx ??= ctx ?? new AudioContext();
  return lofiCtx;
}

function getNoiseBuffer(ac: AudioContext) {
  if (lofiNoise && lofiNoise.sampleRate === ac.sampleRate) return lofiNoise;
  const len = ac.sampleRate * 2;
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  lofiNoise = buf;
  return buf;
}

function scheduleRhodes(ac: AudioContext, dest: AudioNode, freq: number, when: number, dur: number, vol: number) {
  const osc = ac.createOscillator();
  const harmonic = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, when);
  harmonic.type = "sine";
  harmonic.frequency.setValueAtTime(freq * 2, when);
  harmonic.detune.setValueAtTime(4, when);

  const hGain = ac.createGain();
  hGain.gain.setValueAtTime(0.18, when);

  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.linearRampToValueAtTime(vol, when + 0.025);
  gain.gain.exponentialRampToValueAtTime(vol * 0.45, when + dur * 0.45);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);

  osc.connect(gain);
  harmonic.connect(hGain).connect(gain);
  gain.connect(dest);

  osc.start(when);
  harmonic.start(when);
  osc.stop(when + dur + 0.05);
  harmonic.stop(when + dur + 0.05);
}

function scheduleKick(ac: AudioContext, dest: AudioNode, when: number) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(125, when);
  osc.frequency.exponentialRampToValueAtTime(44, when + 0.13);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.linearRampToValueAtTime(0.38, when + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.24);
  osc.connect(gain).connect(dest);
  osc.start(when);
  osc.stop(when + 0.26);
}

function scheduleSnare(ac: AudioContext, dest: AudioNode, when: number) {
  const src = ac.createBufferSource();
  src.buffer = getNoiseBuffer(ac);
  const bp = ac.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(1600, when);
  bp.Q.setValueAtTime(0.9, when);
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.linearRampToValueAtTime(0.16, when + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.14);
  src.connect(bp).connect(gain).connect(dest);
  src.start(when);
  src.stop(when + 0.16);
}

function scheduleHat(ac: AudioContext, dest: AudioNode, when: number, accent: boolean) {
  const src = ac.createBufferSource();
  src.buffer = getNoiseBuffer(ac);
  const hp = ac.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.setValueAtTime(5200, when);
  const gain = ac.createGain();
  const peak = accent ? 0.065 : 0.035;
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.linearRampToValueAtTime(peak, when + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.055);
  src.connect(hp).connect(gain).connect(dest);
  src.start(when);
  src.stop(when + 0.07);
}

function playStep(ac: AudioContext, dest: AudioNode, step: number) {
  const bar = Math.floor(step / 16) % CHORDS.length;
  const beatStep = step % 16;
  const chord = CHORDS[bar];
  const swing = beatStep % 2 === 1 ? STEP_S * 0.14 : 0;
  const when = ac.currentTime + 0.04 + swing;

  // Lush Rhodes chord on bar start + gentle re-voicing on beat 3.5
  if (beatStep === 0) {
    chord.notes.forEach((n, i) => scheduleRhodes(ac, dest, n, when + i * 0.018, STEP_S * 14, 0.085));
    // Warm sub bass
    const bass = ac.createOscillator();
    const bGain = ac.createGain();
    bass.type = "sine";
    bass.frequency.setValueAtTime(chord.bass, when);
    bGain.gain.setValueAtTime(0.0001, when);
    bGain.gain.linearRampToValueAtTime(0.24, when + 0.04);
    bGain.gain.exponentialRampToValueAtTime(0.0001, when + STEP_S * 14);
    bass.connect(bGain).connect(dest);
    bass.start(when);
    bass.stop(when + STEP_S * 15);
  } else if (beatStep === 10) {
    chord.notes.slice(1).forEach((n, i) => scheduleRhodes(ac, dest, n, when + i * 0.014, STEP_S * 5.5, 0.05));
  }

  // Dreamy Rhodes melody sparkles
  if (beatStep === 6 && chord.melody[0]) {
    scheduleRhodes(ac, dest, chord.melody[0], when, STEP_S * 4.5, 0.075);
  } else if (beatStep === 12 && chord.melody[1]) {
    scheduleRhodes(ac, dest, chord.melody[1], when, STEP_S * 4, 0.065);
  } else if (beatStep === 14 && chord.melody[2]) {
    scheduleRhodes(ac, dest, chord.melody[2], when, STEP_S * 3, 0.055);
  }

  // Laid-back boom-bap groove
  if (beatStep === 0 || beatStep === 7 || beatStep === 10) scheduleKick(ac, dest, when);
  if (beatStep === 4 || beatStep === 12) scheduleSnare(ac, dest, when);
  if (beatStep % 2 === 0) scheduleHat(ac, dest, when, beatStep % 4 === 2);
}

export const lofi = {
  /** Unlock AudioContext after any user gesture so hover playback works immediately. */
  unlock() {
    const ac = getLofiContext();
    if (ac && ac.state === "suspended") void ac.resume().catch(() => {});
  },

  async start(): Promise<"playing" | "blocked"> {
    if (useStore.getState().focus !== "display") return "blocked";
    const token = ++lofiToken;
    const ac = getLofiContext();
    if (!ac) return "blocked";
    if (ac.state === "suspended") {
      // Never hang awaiting a future user click on an unrelated part of the page.
      await Promise.race([
        ac.resume().catch(() => {}),
        new Promise<void>((r) => setTimeout(r, 60)),
      ]);
    }
    // Abort if stop() was called, another start() superseded this one, or focus left the music card.
    if (token !== lofiToken || ac.state !== "running" || useStore.getState().focus !== "display") {
      return "blocked";
    }
    if (lofiPlaying) return "playing";

    lofiPlaying = true;
    const bus = ac.createBiquadFilter();
    bus.type = "lowpass";
    bus.frequency.setValueAtTime(1950, ac.currentTime);
    bus.Q.setValueAtTime(0.7, ac.currentTime);

    const master = ac.createGain();
    master.gain.setValueAtTime(0.0001, ac.currentTime);
    master.gain.linearRampToValueAtTime(0.55, ac.currentTime + 0.3);

    bus.connect(master).connect(ac.destination);
    lofiBus = bus;
    lofiMaster = master;

    // Subtle warm vinyl noise bed
    const crackle = ac.createBufferSource();
    crackle.buffer = getNoiseBuffer(ac);
    crackle.loop = true;
    const cFilter = ac.createBiquadFilter();
    cFilter.type = "bandpass";
    cFilter.frequency.setValueAtTime(2400, ac.currentTime);
    const cGain = ac.createGain();
    cGain.gain.setValueAtTime(0.009, ac.currentTime);
    crackle.connect(cFilter).connect(cGain).connect(master);
    crackle.start();
    lofiCrackle = crackle;

    lofiStep = 0;
    playStep(ac, bus, lofiStep++);
    lofiTimer = setInterval(() => {
      if (useStore.getState().focus !== "display" || document.hidden) {
        lofi.stop();
        return;
      }
      if (!lofiPlaying || !lofiBus || ac.state !== "running") return;
      playStep(ac, lofiBus, lofiStep++);
    }, STEP_S * 1000);

    return "playing";
  },

  stop() {
    // Always invalidate any in-flight start() promise before checking lofiPlaying.
    lofiToken++;
    if (!lofiPlaying) return;
    lofiPlaying = false;
    if (lofiTimer) {
      clearInterval(lofiTimer);
      lofiTimer = null;
    }
    const ac = lofiCtx;
    const master = lofiMaster;
    const crackle = lofiCrackle;
    lofiMaster = null;
    lofiBus = null;
    lofiCrackle = null;
    if (ac && master) {
      const now = ac.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      setTimeout(() => {
        try {
          crackle?.stop();
          master.disconnect();
        } catch {}
      }, 260);
    } else {
      try {
        crackle?.stop();
      } catch {}
    }
  },
};
