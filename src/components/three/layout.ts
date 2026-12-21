/**
 * Shared geometry for the hero: the same eight panels in two arrangements.
 * A = a flow diagram (process nodes), B = an assembled interface screen.
 * Values are [x, y, width, height] in scene units.
 */
export type Rect = readonly [number, number, number, number]

export const INTERFACE: Rect[] = [
  [0, 1.62, 5.8, 0.32], // navbar
  [-1.45, 0.62, 2.7, 1.2], // hero text
  [1.5, 0.5, 2.6, 1.45], // hero visual
  [-2.2, -0.32, 1.2, 0.34], // primary button
  [-0.9, -0.32, 1.2, 0.34], // secondary button
  [-1.95, -1.33, 1.75, 1.15], // card
  [0, -1.33, 1.75, 1.15], // card
  [1.95, -1.33, 1.75, 1.15], // card
]

export const FLOW: Rect[] = [
  [-3.05, 0.5, 0.9, 0.62],
  [-1.85, 0.5, 0.9, 0.62],
  [-0.65, 0.5, 0.9, 0.62],
  [0.6, 1.45, 0.9, 0.62],
  [0.6, -0.45, 0.9, 0.62],
  [1.9, 0.5, 0.9, 0.62],
  [3.1, 1.45, 0.8, 0.54],
  [3.1, -0.45, 0.8, 0.54],
]

export const FLOW_DEPTH = [0.2, -0.25, 0.35, -0.1, 0.3, -0.3, 0.15, -0.2]

/** Connectors between flow nodes (indices into FLOW). */
export const EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [2, 4],
  [3, 5],
  [4, 5],
  [5, 6],
  [5, 7],
]

/** Which panel is the accent (primary button) and which is the blue visual. */
export const ACCENT = 3
export const BLUE = 2

/** Content bars drawn on top of some panels once assembled: [panel, x, y, w] relative to the panel (-0.5..0.5). */
export const BARS: ReadonlyArray<readonly [number, number, number, number]> = [
  [0, -0.4, 0, 0.12],
  [0, 0.18, 0, 0.06],
  [0, 0.28, 0, 0.06],
  [0, 0.38, 0, 0.06],
  [1, -0.12, 0.22, 0.7],
  [1, -0.2, -0.05, 0.55],
  [1, -0.25, -0.25, 0.42],
  [5, -0.15, 0.25, 0.6],
  [5, -0.25, 0.08, 0.4],
  [6, -0.15, 0.25, 0.6],
  [6, -0.25, 0.08, 0.4],
  [7, -0.15, 0.25, 0.6],
  [7, -0.25, 0.08, 0.4],
]

export const smoothstep = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))
/** Staggered progress for panel i given global progress t (0..1). */
export const panelProgress = (t: number, i: number) => smoothstep((t - i * 0.045) / 0.68)
