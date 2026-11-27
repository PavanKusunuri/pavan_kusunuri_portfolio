/* Minimal WebGL point renderer. All motion runs in the vertex shader, so the
   CPU only updates a handful of uniforms per frame. */

import { SHAPE_BUILDERS } from "./shapes";

const VERTEX = `
attribute vec4 aFrom;
attribute vec4 aTo;
attribute vec4 aSeed;

uniform float uMix;
uniform float uTime;
uniform float uAspect;
uniform float uScale;
uniform float uSize;
uniform float uAlpha;
uniform float uSwirl;
uniform vec2 uOffset;
uniform vec2 uPointer;
uniform float uPointerForce;
uniform vec3 uBurst;
uniform mat3 uRotFrom;
uniform mat3 uRotTo;
uniform vec3 uColorA;
uniform vec3 uColorB;

varying vec3 vColor;
varying float vAlpha;

vec3 animate(vec4 p, out float glow, out float tint) {
  float type = floor(p.w + 0.001);
  tint = p.w - type;
  glow = 0.0;
  vec3 q = p.xyz;
  if (type == 1.0) {
    q.y = mod(q.y + 0.6 + uTime * (0.16 + aSeed.y * 0.22), 1.2) - 0.6;
    glow = 0.55;
  } else if (type == 2.0) {
    float head = fract(tint - uTime * 0.22);
    glow = pow(head, 9.0) * 1.4;
    tint = 0.85;
  } else if (type == 3.0) {
    q.y += sin(q.x * 2.6 + uTime * 0.9) * 0.13 + cos(q.z * 3.4 + uTime * 0.6) * 0.11;
    glow = max(q.y, 0.0) * 1.6;
  } else if (type == 4.0) {
    q.y = -0.72 + (q.y + 0.72) * (1.0 + 0.07 * sin(uTime * 1.3 + floor(q.x * 4.0 + 8.0)));
  }
  return q;
}

void main() {
  float glowA, glowB, tintA, tintB;
  vec3 a = uRotFrom * animate(aFrom, glowA, tintA);
  vec3 b = uRotTo * animate(aTo, glowB, tintB);

  float m = clamp(uMix * 1.55 - aSeed.x * 0.55, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  vec3 p = mix(a, b, m);

  float burstOut = sin(m * 3.14159265) * uSwirl;
  p += vec3(
    sin(aSeed.y * 40.0 + uTime * 0.7),
    cos(aSeed.z * 40.0 + uTime * 0.6),
    sin(aSeed.w * 40.0 + uTime * 0.5)
  ) * burstOut * (0.15 + aSeed.x * 0.4);

  p += 0.006 * vec3(sin(uTime + aSeed.z * 30.0), cos(uTime * 0.8 + aSeed.w * 30.0), 0.0);
  p *= uScale;

  float depth = 3.2 - p.z;
  float perspective = 2.35 / depth;
  vec2 screen = p.xy * perspective;
  screen.x /= uAspect;
  screen += uOffset;

  vec2 away = (screen - uPointer) * vec2(uAspect, 1.0);
  float dist = length(away);
  float push = smoothstep(0.34, 0.0, dist) * uPointerForce;
  screen += normalize(away + 0.0001) * push * 0.11 / vec2(uAspect, 1.0);

  vec2 fromBurst = (screen - uBurst.xy) * vec2(uAspect, 1.0);
  float ringRadius = uBurst.z * 1.7;
  float ring = exp(-pow((length(fromBurst) - ringRadius) * 9.0, 2.0)) * max(1.0 - uBurst.z, 0.0);
  screen += normalize(fromBurst + 0.0001) * ring * 0.09 / vec2(uAspect, 1.0);

  gl_Position = vec4(screen, 0.0, 1.0);

  float glow = mix(glowA, glowB, m) + push * 0.6 + ring * 1.5;
  float tint = mix(tintA, tintB, m);
  float sparkle = step(0.985, aSeed.w);
  gl_PointSize = uSize * perspective * (0.55 + aSeed.y * 0.9 + sparkle * 1.3 + glow * 0.55);

  vColor = mix(uColorA, uColorB, tint);
  float fade = clamp(0.35 + (p.z + 1.0) * 0.42, 0.18, 1.0);
  vAlpha = uAlpha * fade * (0.45 + aSeed.z * 0.55 + glow * 0.7);
}
`;

const FRAGMENT = `
precision mediump float;
uniform float uInk;
varying vec3 vColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.25, d) * clamp(vAlpha, 0.0, 1.0);
  if (a < 0.01) discard;
  vec3 color = mix(vColor + (1.0 - smoothstep(0.0, 0.5, d)) * 0.18, vColor, uInk);
  gl_FragColor = vec4(color * a, a);
}
`;

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader));
  }
  return shader;
};

/** Returns null when WebGL is unavailable, so the page still works without it. */
export const createEngine = (canvas, count) => {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const program = gl.createProgram();
  try {
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program));
    }
  } catch (error) {
    console.error("Particle field disabled:", error);
    return null;
  }
  gl.useProgram(program);

  const upload = (data) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buffer;
  };

  const shapes = SHAPE_BUILDERS.map((builder) => upload(builder(count)));

  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < seeds.length; i += 1) seeds[i] = Math.random();
  const seedBuffer = upload(seeds);

  const attribute = (name) => {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    return (buffer) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 0, 0);
    };
  };

  const bindFrom = attribute("aFrom");
  const bindTo = attribute("aTo");
  attribute("aSeed")(seedBuffer);

  const uniforms = {};
  [
    "uMix", "uTime", "uAspect", "uScale", "uSize", "uAlpha", "uSwirl", "uOffset",
    "uPointer", "uPointerForce", "uBurst", "uRotFrom", "uRotTo", "uColorA",
    "uColorB", "uInk",
  ].forEach((name) => {
    uniforms[name] = gl.getUniformLocation(program, name);
  });

  gl.enable(gl.BLEND);
  gl.disable(gl.DEPTH_TEST);

  let bound = "";

  return {
    resize(width, height, dpr) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(frame) {
      const key = `${frame.from}:${frame.to}`;
      if (key !== bound) {
        bindFrom(shapes[frame.from]);
        bindTo(shapes[frame.to]);
        bound = key;
      }
      /* Additive light on dark backgrounds, ink on light ones */
      gl.blendFunc(gl.ONE, frame.ink ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uniforms.uMix, frame.mix);
      gl.uniform1f(uniforms.uTime, frame.time);
      gl.uniform1f(uniforms.uAspect, frame.aspect);
      gl.uniform1f(uniforms.uScale, frame.scale);
      gl.uniform1f(uniforms.uSize, frame.size);
      gl.uniform1f(uniforms.uAlpha, frame.alpha);
      gl.uniform1f(uniforms.uSwirl, frame.swirl);
      gl.uniform2fv(uniforms.uOffset, frame.offset);
      gl.uniform2fv(uniforms.uPointer, frame.pointer);
      gl.uniform1f(uniforms.uPointerForce, frame.pointerForce);
      gl.uniform3fv(uniforms.uBurst, frame.burst);
      gl.uniformMatrix3fv(uniforms.uRotFrom, false, frame.rotFrom);
      gl.uniformMatrix3fv(uniforms.uRotTo, false, frame.rotTo);
      gl.uniform3fv(uniforms.uColorA, frame.colorA);
      gl.uniform3fv(uniforms.uColorB, frame.colorB);
      gl.uniform1f(uniforms.uInk, frame.ink ? 1 : 0);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    destroy() {
      shapes.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteBuffer(seedBuffer);
      gl.deleteProgram(program);
    },
  };
};
