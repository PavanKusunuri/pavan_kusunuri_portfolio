/* Point-cloud generators for the particle field.
   Every shape returns Float32Array(count * 4): x, y, z, w
   w = animationType + tint (tint in 0..0.99)
     type 0  still
     type 1  vertical data stream
     type 2  travelling pulse (tint doubles as the position along the path)
     type 3  wave surface
     type 4  breathing bar */

const TAU = Math.PI * 2;

const createRandom = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const pack = (type, tint) => type + Math.min(Math.max(tint, 0), 0.99);

const build = (count, seed, point) => {
  const rand = createRandom(seed);
  const data = new Float32Array(count * 4);
  for (let i = 0; i < count; i += 1) {
    data.set(point(i / count, rand, i), i * 4);
  }
  return data;
};

/* A point inside a small sphere, used to give lines some thickness */
const fuzz = (rand, radius) => {
  const u = rand() * 2 - 1;
  const a = rand() * TAU;
  const r = Math.cbrt(rand()) * radius;
  const s = Math.sqrt(1 - u * u);
  return [Math.cos(a) * s * r, u * r, Math.sin(a) * s * r];
};

/* Full stack: interface, API and data layers with traffic between them */
const layers = (count) =>
  build(count, 11, (f, rand) => {
    if (f < 0.13) {
      const column = Math.floor(rand() * 16);
      const x = ((column % 4) / 3 - 0.5) * 1.15;
      const z = (Math.floor(column / 4) / 3 - 0.5) * 1.15;
      return [x, rand() * 1.2 - 0.6, z, pack(1, 0.99)];
    }
    const layer = Math.floor(rand() * 3);
    const y = (layer - 1) * 0.58;
    const tint = layer / 2.02;
    const half = 0.82;
    if (rand() < 0.34) {
      const along = (rand() * 2 - 1) * half;
      const side = rand() < 0.5 ? -half : half;
      return rand() < 0.5
        ? [along, y, side, pack(0, tint)]
        : [side, y, along, pack(0, tint)];
    }
    const cell = 18;
    const x = (Math.floor(rand() * cell) / (cell - 1) - 0.5) * 1.46;
    const z = (Math.floor(rand() * cell) / (cell - 1) - 0.5) * 1.46;
    return [x + (rand() - 0.5) * 0.012, y, z + (rand() - 0.5) * 0.012, pack(0, tint)];
  });

const knot = (count) =>
  build(count, 23, (f, rand) => {
    const t = rand() * TAU;
    const r = 0.62 + 0.24 * Math.cos(3 * t);
    const [dx, dy, dz] = fuzz(rand, 0.11);
    return [
      r * Math.cos(2 * t) + dx,
      r * Math.sin(2 * t) + dy,
      0.3 * Math.sin(3 * t) + dz,
      pack(0, 0.5 + 0.49 * Math.sin(t)),
    ];
  });

/* Finance: rising bars with a trend line */
const BAR_HEIGHTS = [0.34, 0.52, 0.44, 0.72, 0.88, 0.76, 1.2];
const FLOOR = -0.72;

const bars = (count) =>
  build(count, 37, (f, rand) => {
    const n = BAR_HEIGHTS.length;
    const centre = (i) => (i / (n - 1) - 0.5) * 1.6;

    if (f < 0.14) {
      const u = rand();
      const s = u * (n - 1);
      const i = Math.min(Math.floor(s), n - 2);
      const k = s - i;
      const x = centre(i) + (centre(i + 1) - centre(i)) * k;
      const y =
        FLOOR + 0.2 + BAR_HEIGHTS[i] + (BAR_HEIGHTS[i + 1] - BAR_HEIGHTS[i]) * k;
      const [dx, dy, dz] = fuzz(rand, 0.022);
      return [x + dx, y + dy, dz, pack(2, u)];
    }
    if (f < 0.24) {
      const line = Math.floor(rand() * 7) / 6;
      return rand() < 0.5
        ? [(rand() - 0.5) * 2, FLOOR, (line - 0.5) * 0.6, pack(0, 0.1)]
        : [(line - 0.5) * 2, FLOOR, (rand() - 0.5) * 0.6, pack(0, 0.1)];
    }

    /* Taller bars get proportionally more points */
    const total = BAR_HEIGHTS.reduce((a, b) => a + b, 0);
    let pick = rand() * total;
    let i = 0;
    while (pick > BAR_HEIGHTS[i] && i < n - 1) {
      pick -= BAR_HEIGHTS[i];
      i += 1;
    }
    const h = BAR_HEIGHTS[i];
    const half = 0.075;
    const side = () => (rand() < 0.5 ? -half : half);
    let x = (rand() * 2 - 1) * half;
    let y = rand() * h;
    let z = (rand() * 2 - 1) * half;
    const mode = rand();
    if (mode < 0.38) {
      x = side();
      z = side();
    } else if (mode < 0.62) {
      y = h;
      if (rand() < 0.5) x = side();
      else z = side();
    } else if (rand() < 0.5) {
      x = side();
    } else {
      z = side();
    }
    return [centre(i) + x, FLOOR + y, z, pack(4, 0.15 + (y / 1.2) * 0.6)];
  });

/* Healthcare: double helix */
const helix = (count) =>
  build(count, 41, (f, rand) => {
    const turns = 2.4;
    const radius = 0.43;
    const strand = (u, phase) => {
      const a = u * turns * TAU + phase;
      return [Math.cos(a) * radius, u * 2.1 - 1.05, Math.sin(a) * radius];
    };
    if (f < 0.72) {
      const second = rand() < 0.5;
      const p = strand(rand(), second ? Math.PI : 0);
      const [dx, dy, dz] = fuzz(rand, 0.05);
      return [p[0] + dx, p[1] + dy, p[2] + dz, pack(0, second ? 0.9 : 0.05)];
    }
    const u = (Math.floor(rand() * 26) + 0.5) / 26;
    const a = strand(u, 0);
    const b = strand(u, Math.PI);
    const k = rand();
    const [dx, dy, dz] = fuzz(rand, 0.012);
    return [
      a[0] + (b[0] - a[0]) * k + dx,
      a[1] + dy,
      a[2] + (b[2] - a[2]) * k + dz,
      pack(0, k),
    ];
  });

/* Aviation: globe with great-circle flight routes */
const globe = (count) => {
  const rand = createRandom(53);
  const unit = () => {
    const u = rand() * 1.4 - 0.7;
    const a = rand() * TAU;
    const s = Math.sqrt(1 - u * u);
    return [Math.cos(a) * s, u, Math.sin(a) * s];
  };
  const routes = Array.from({ length: 11 }, () => {
    let a = unit();
    let b = unit();
    let dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    while (dot > 0.6 || dot < -0.7) {
      a = unit();
      b = unit();
      dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    }
    return { a, b, angle: Math.acos(dot), phase: rand() };
  });
  const R = 0.78;

  return build(count, 59, (f, r, i) => {
    if (f < 0.27) {
      const route = routes[Math.floor(r() * routes.length)];
      const u = r();
      const s = Math.sin(route.angle);
      const wa = Math.sin((1 - u) * route.angle) / s;
      const wb = Math.sin(u * route.angle) / s;
      const lift = R * (1 + 0.3 * (route.angle / Math.PI) * 2 * Math.sin(Math.PI * u));
      const [dx, dy, dz] = fuzz(r, 0.008);
      return [
        (route.a[0] * wa + route.b[0] * wb) * lift + dx,
        (route.a[1] * wa + route.b[1] * wb) * lift + dy,
        (route.a[2] * wa + route.b[2] * wb) * lift + dz,
        pack(2, (u + route.phase) % 1),
      ];
    }
    if (f < 0.55) {
      const a = r() * TAU;
      if (r() < 0.55) {
        const lon = (Math.floor(r() * 14) / 14) * TAU;
        return [Math.cos(a) * Math.cos(lon) * R, Math.sin(a) * R, Math.cos(a) * Math.sin(lon) * R, pack(0, 0.15)];
      }
      const lat = (Math.floor(r() * 9) / 8 - 0.5) * Math.PI * 0.85;
      return [Math.cos(a) * Math.cos(lat) * R, Math.sin(lat) * R, Math.sin(a) * Math.cos(lat) * R, pack(0, 0.15)];
    }
    /* Fibonacci sphere for an even surface */
    const y = 1 - (2 * (i + 0.5 - count * 0.55)) / (count * 0.45);
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const a = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(a) * ring * R, y * R, Math.sin(a) * ring * R, pack(0, 0.35)];
  });
};

const terrain = (count) =>
  build(count, 67, (f, rand) => {
    const cols = 96;
    const rows = 56;
    const x = (Math.floor(rand() * cols) / (cols - 1) - 0.5) * 4.2;
    const z = (Math.floor(rand() * rows) / (rows - 1) - 0.5) * 2.6;
    return [x, 0, z, pack(3, 0.5 + 0.45 * Math.sin(x * 1.3))];
  });

const orbits = (count) =>
  build(count, 71, (f, rand) => {
    if (f < 0.18) {
      const [x, y, z] = fuzz(rand, 0.24);
      return [x, y, z, pack(0, 0.9)];
    }
    const ring = Math.floor(rand() * 4);
    const radius = 0.42 + ring * 0.2;
    const tiltX = [0.2, 1.15, -0.7, 0.55][ring];
    const tiltZ = [0.35, -0.2, 0.75, -0.9][ring];
    const a = rand() * TAU;
    const [dx, dy, dz] = fuzz(rand, 0.022);
    const x = Math.cos(a) * radius;
    const z = Math.sin(a) * radius;
    const y1 = -z * Math.sin(tiltX);
    const z1 = z * Math.cos(tiltX);
    const x2 = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
    const y2 = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);
    return [x2 + dx, y2 + dy, z1 + dz, pack(2, (a / TAU + ring * 0.25) % 1)];
  });

const galaxy = (count) =>
  build(count, 83, (f, rand) => {
    const radius = Math.pow(rand(), 1.4) * 1.35;
    const arm = Math.floor(rand() * 3);
    const angle = (arm / 3) * TAU + radius * 3.1 + (rand() - 0.5) * 0.65;
    const [dx, dy, dz] = fuzz(rand, 0.09);
    return [
      Math.cos(angle) * radius + dx,
      dy * 0.7,
      Math.sin(angle) * radius + dz,
      pack(0, radius / 1.35),
    ];
  });

export const SHAPE_BUILDERS = [layers, knot, bars, helix, globe, terrain, orbits, galaxy];
