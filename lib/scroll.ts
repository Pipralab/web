// One mutable store shared by the DOM and the WebGL scene. The scene reads it every
// frame (no React renders); DOM widgets that need re-renders subscribe.
// ponytail: hand-rolled store, swap for zustand if more than a few widgets subscribe.

export const CHAPTERS = [
  { id: "enter", n: "01", name: "Enter the Lab", bg: "#F2F1EB", ink: "#151515" },
  { id: "anatomy", n: "02", name: "Anatomy of Intelligence", bg: "#151515", ink: "#F2F1EB" },
  { id: "think", n: "03", name: "Think", bg: "#3269F6", ink: "#FFFFFF" },
  { id: "build", n: "04", name: "Build", bg: "#FF6334", ink: "#151515" },
  { id: "scale", n: "05", name: "Scale", bg: "#D7F45B", ink: "#151515" },
  { id: "experiment", n: "06", name: "Experiment", bg: "#151515", ink: "#F2F1EB" },
  { id: "together", n: "07", name: "Create Together", bg: "#F2F1EB", ink: "#151515" },
] as const;

export const store = {
  t: 0, // continuous chapter position, 0..6
  local: CHAPTERS.map(() => 0), // per-chapter progress while it fills the viewport
  over: 0, // viewports scrolled past the top of the final chapter
  edge: 1, // viewport-relative y (0 top, 1 bottom) of the next section's top edge
  bgA: CHAPTERS[0].bg as string,
  bgB: CHAPTERS[1].bg as string,
  hover: null as string | null, // inspected logo part
  service: -1, // highlighted leg / service
  px: 0, // pointer, -1..1
  py: 0,
  reduced: false,
  mobile: false,
};

const subs = new Set<() => void>();
export const subscribe = (f: () => void) => (subs.add(f), () => void subs.delete(f));
export const emit = () => subs.forEach((f) => f());

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (v: number) => v * v * (3 - 2 * v);

/**
 * Map scroll position to the scene timeline. Chapter i holds while its section fills
 * the screen, then blends to i+1 during the final viewport-height of scroll, i.e.
 * exactly while the next section slides up over it.
 */
export function timeline(tops: number[], heights: number[], y: number, vh: number) {
  let i = 0;
  while (i < tops.length - 1 && y >= tops[i + 1]) i++;
  const local = tops.map((top, k) => clamp((y - top) / Math.max(1, heights[k] - vh)));
  if (i === tops.length - 1) return { t: i, local, edge: 1, i };
  const next = tops[i + 1];
  const start = Math.max(tops[i], next - vh);
  const mix = clamp((y - start) / Math.max(1, next - start));
  return { t: i + smooth(mix), local, edge: clamp((next - y) / vh), i };
}
