import { create } from "zustand";
import type { PostMeta } from "./types";

/** The intro runs through these phases in order. */
export type Phase = "loading" | "go" | "draw" | "fill" | "stock" | "settle" | "ready";
export const ORDER: Phase[] = ["loading", "go", "draw", "fill", "stock", "settle", "ready"];

/** Seconds each phase lasts on a first visit. */
export const DUR: Record<Phase, number> = {
  loading: 1.1,
  go: 0.9,
  draw: 1.1,
  fill: 3.1,
  stock: 0.15,
  settle: 1.1,
  ready: 0,
};

export type Weather = { temp: number; label: string };

export type Trans = { key: number; target: string | null; x: number; y: number; color: string; back: boolean; stage: "cover" | "reveal" };

type State = {
  phase: Phase;
  phaseAt: number;
  /** Repeat visit in this tab: play a shorter intro. */
  quick: boolean;
  reduced: boolean;
  sceneReady: boolean;
  /** Part of the scene under the pointer, for example "skill:code". */
  focus: string | null;
  /** Slot of the open project. */
  active: string | null;
  sound: boolean;
  /** The scene change in progress, if any. */
  trans: Trans | null;
  weather: Weather | null;
  /** Where the last click on a sign landed, for the burst of confetti. */
  burst: { x: number; y: number; key: number } | null;
  /** 0 to 1: how far the projects list is scrolled. */
  scroll: number;
  /** Which project the list is scrolled to. */
  section: number;
  /** The sign the mouse is on in the scene itself (not through a text link). */
  hot: string | null;
  /** On a phone: which sign the camera is close on. An index into STOPS. */
  stop: number;
  /** True while the pointer is directly over the HoverCard itself. */
  cardHover: boolean;
  posts: PostMeta[];
  setPhase: (p: Phase) => void;
  setFocus: (id: string) => void;
  enterCard: (id: string) => void;
  leaveCard: (id: string) => void;
  blur: (id: string) => void;
  open: (slot: string | null) => void;
  set: (p: Partial<State>) => void;
};

let blurTimer: ReturnType<typeof setTimeout> | null = null;

function cancelBlur() {
  if (blurTimer) {
    clearTimeout(blurTimer);
    blurTimer = null;
  }
}

export const useStore = create<State>((set, get) => ({
  phase: "loading",
  phaseAt: 0,
  quick: false,
  reduced: false,
  sceneReady: false,
  focus: null,
  active: null,
  sound: false,
  trans: null,
  weather: null,
  burst: null,
  scroll: 0,
  section: 0,
  hot: null,
  stop: 0,
  cardHover: false,
  posts: [],
  setPhase: (phase) => set({ phase, phaseAt: performance.now() }),
  setFocus: (focus) => {
    cancelBlur();
    set({ focus });
  },
  enterCard: (focus) => {
    cancelBlur();
    set({ focus, cardHover: true });
  },
  leaveCard: (id) => {
    set({ cardHover: false });
    get().blur(id);
  },
  blur: (id) => {
    if (get().cardHover) return;
    cancelBlur();
    blurTimer = setTimeout(() => {
      blurTimer = null;
      set((s) => (!s.cardHover && s.focus === id ? { focus: null } : s));
    }, 260);
  },
  open: (active) => {
    cancelBlur();
    set((s) => (s.active === active ? s : { active, focus: null, cardHover: false, scroll: 0, section: 0 }));
  },
  set: (p) => set(p),
}));

export const speed = () => (useStore.getState().quick ? 0.4 : 1);
export const isShown = (p: Phase) => p === "settle" || p === "ready";

/** Where the pointer last was, for scene changes that start from it. */
export const lastPointer = { x: 0, y: 0 };

/**
 * Starts a scene change. The target is "work" for the projects, null for the signpost,
 * or a path such as "/blog". It grows from the given point, or from the pointer.
 */
export function travel(target: string | null, from?: { x: number; y: number }) {
  const store = useStore.getState();
  if (store.trans) return;
  cancelBlur();
  const blog = Boolean(target?.startsWith("/blog")) || target === "/";
  const careers = Boolean(target?.startsWith("/careers"));
  store.set({
    focus: null,
    cardHover: false,
    hot: null,
    stop: 0,
    trans: {
      key: performance.now(),
      target,
      x: from?.x ?? lastPointer.x,
      y: from?.y ?? lastPointer.y,
      color: careers ? "#2F7BFF" : blog ? "#12B886" : "#FF5236",
      back: target === null || target === "/",
      stage: "cover",
    },
  });
}
