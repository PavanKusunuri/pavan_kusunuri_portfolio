/* One entry per scroll chapter, in page order. `id` must match an element id.
   x / y are the shape's centre in clip space on wide screens. */

const ember = { dark: ["#ff7a45", "#ffd27a"], light: ["#b23a07", "#8a5a00"] };
const iris = { dark: ["#a98bff", "#ff8fcf"], light: ["#5b2fd1", "#b0246f"] };
const volt = { dark: ["#a8f05a", "#38e0b0"], light: ["#356b08", "#0a6f55"] };
const pulse = { dark: ["#ff5f86", "#ffa36b"], light: ["#b4123f", "#a8430a"] };
const sky = { dark: ["#4fc3ff", "#9d8cff"], light: ["#05659b", "#4a37b8"] };
const amber = { dark: ["#ffb547", "#ff6f61"], light: ["#8f4a00", "#a5271c"] };
const teal = { dark: ["#52e6cf", "#6aa8ff"], light: ["#0b6b61", "#1e50a8"] };

export const SCENES = [
  { id: "top", shape: 0, x: 0.54, y: 0, scale: 0.9, alpha: 0.95, narrow: 0.65, narrowY: 0.58, colors: ember },
  { id: "about", shape: 1, x: 0.62, y: 0.15, scale: 1, alpha: 0.3, narrow: 0.22, colors: iris },
  { id: "finance", shape: 2, x: 0.48, y: 0, scale: 0.98, alpha: 0.95, narrow: 0.85, colors: volt },
  { id: "health", shape: 3, x: 0.48, y: 0, scale: 1.02, alpha: 0.95, narrow: 0.85, colors: pulse },
  { id: "aviation", shape: 4, x: 0.48, y: 0, scale: 1.05, alpha: 0.95, narrow: 0.85, colors: sky },
  { id: "work", shape: 5, x: 0, y: -0.52, scale: 1.25, alpha: 0.34, narrow: 0.22, colors: amber },
  { id: "stack", shape: 6, x: 0.58, y: 0.25, scale: 1, alpha: 0.34, narrow: 0.2, colors: teal },
  { id: "voices", shape: 6, x: -0.6, y: -0.1, scale: 1.3, alpha: 0.24, narrow: 0.16, colors: iris },
  { id: "contact", shape: 7, x: -0.42, y: -0.12, scale: 1.15, alpha: 0.6, narrow: 0.3, colors: ember },
];

/* Orientation per shape: [pitch, yaw, roll] as a function of time */
export const SHAPE_ROTATION = [
  (t) => [0.46, 0.72 + Math.sin(t * 0.18) * 0.42, 0],
  (t) => [0.35 + Math.sin(t * 0.2) * 0.2, t * 0.16, t * 0.05],
  (t) => [0.24, -0.42 + Math.sin(t * 0.32) * 0.3, 0],
  (t) => [0.08, t * 0.42, -0.42],
  (t) => [0.38, t * 0.13, -0.28],
  () => [0.46, 0, 0],
  (t) => [0.42, t * 0.11, 0.12],
  (t) => [0.78, -t * 0.09, -0.22],
];
