"use client";

import { cn } from "@/lib/utils";
import {
  type FC,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export type VoiceOrbState =
  | "idle"
  | "connecting"
  | "listening"
  | "speaking"
  | "muted";

export type VoiceOrbVariant =
  | "default"
  | "terracotta"
  | "blue"
  | "violet"
  | "emerald";

const VARIANT_COLORS: Record<
  VoiceOrbVariant,
  [[number, number, number], [number, number, number], [number, number, number]]
> = {
  default: [
    [0.62, 0.62, 0.68],
    [0.86, 0.86, 0.9],
    [0.36, 0.36, 0.42],
  ],
  terracotta: [
    [0.92, 0.48, 0.36],
    [1.0, 0.83, 0.73],
    [0.46, 0.18, 0.26],
  ],
  blue: [
    [0.24, 0.54, 1.0],
    [0.58, 0.82, 1.0],
    [0.12, 0.28, 0.72],
  ],
  violet: [
    [0.58, 0.36, 0.98],
    [0.82, 0.64, 1.0],
    [0.34, 0.14, 0.68],
  ],
  emerald: [
    [0.18, 0.76, 0.56],
    [0.52, 0.94, 0.78],
    [0.08, 0.44, 0.34],
  ],
};

type OrbParams = {
  speed: number;
  amplitude: number;
  glow: number;
  brightness: number;
  pulse: number;
  saturation: number;
};

const STATE_PARAMS: Record<VoiceOrbState, OrbParams> = {
  idle: {
    speed: 0.34,
    amplitude: 0.13,
    glow: 0.26,
    brightness: 0.96,
    pulse: 0.08,
    saturation: 0.94,
  },
  connecting: {
    speed: 0.78,
    amplitude: 0.2,
    glow: 0.48,
    brightness: 1.04,
    pulse: 0.32,
    saturation: 1.0,
  },
  listening: {
    speed: 0.68,
    amplitude: 0.22,
    glow: 0.5,
    brightness: 1.06,
    pulse: 0.18,
    saturation: 1.0,
  },
  speaking: {
    speed: 1.35,
    amplitude: 0.36,
    glow: 0.66,
    brightness: 1.1,
    pulse: 0.22,
    saturation: 1.04,
  },
  muted: {
    speed: 0.12,
    amplitude: 0.04,
    glow: 0.1,
    brightness: 0.58,
    pulse: 0.0,
    saturation: 0.32,
  },
};

const VERT_SRC = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

uniform float u_phase;
uniform float u_time;
uniform float u_amplitude;
uniform float u_glow;
uniform float u_brightness;
uniform float u_pulse;
uniform float u_saturation;
uniform float u_hover;
uniform float u_press;
uniform float u_impulse;
uniform float u_ripple;
uniform vec2 u_mouse;
uniform vec2 u_clickPos;
uniform vec3 u_color0;
uniform vec3 u_color1;
uniform vec3 u_color2;

vec3 mod289(vec3 x) { return x - floor(x / 289.0) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x / 289.0) * 289.0; }
vec4 permute(vec4 x) { return mod289((x * 34.0 + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  vec3 i = floor(v + dot(v, vec3(C.y)));
  vec3 x0 = v - i + dot(i, vec3(C.x));
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g, l.zxy);
  vec3 i2 = max(g, l.zxy);
  vec3 x1 = x0 - i1 + C.x;
  vec3 x2 = x0 - i2 + C.y;
  vec3 x3 = x0 - 0.5;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  vec4 j = p - 49.0 * floor(p / 49.0);
  vec4 x_ = floor(j / 7.0);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = (x_ * 2.0 + 0.5) / 7.0 - 1.0;
  vec4 y = (y_ * 2.0 + 0.5) / 7.0 - 1.0;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 g0 = vec3(a0.xy, h.x);
  vec3 g1 = vec3(a0.zw, h.y);
  vec3 g2 = vec3(a1.xy, h.z);
  vec3 g3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(g0,g0), dot(g1,g1), dot(g2,g2), dot(g3,g3)));
  g0 *= norm.x; g1 *= norm.y; g2 *= norm.z; g3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(g0,x0), dot(g1,x1), dot(g2,x2), dot(g3,x3)));
}

void main() {
  vec2 uv = v_uv * 2.0 - 1.0;
  float dist = length(uv);
  float t = u_phase;

  // Radial click ripple originating from the exact pointer click coordinate
  vec2 fromClick = uv - u_clickPos;
  float clickDist = length(fromClick);
  float waveFront = u_ripple * 1.15;
  float rippleWave = sin((clickDist - waveFront) * 18.0)
    * exp(-abs(clickDist - waveFront) * 6.5)
    * u_impulse;

  // Subtle organic breathing + hover swell + tactile press compression
  float breath = sin(u_time * 1.85) * 0.011 * (0.6 + u_pulse);
  float radius = 0.66 + breath + u_hover * 0.02 - u_press * 0.025 + rippleWave * 0.016;

  // Crisp sub-pixel Retina anti-aliasing (zero blurriness at any size)
  float aa = max(fwidth(dist) * 1.15, 0.004);
  float sphereMask = 1.0 - smoothstep(radius - aa, radius + aa, dist);

  // Soft atmospheric bloom guaranteed to reach 0.000 before canvas edge (ZERO square box)
  float outerDist = max(0.0, dist - radius);
  float edgeFade = smoothstep(0.98, 0.72, dist);
  float outerGlow = exp(-outerDist * 7.5) * edgeFade
    * (u_glow * 0.28 + u_hover * 0.14 + u_press * 0.1 + u_impulse * 0.18);
  vec3 haloColor = mix(u_color0, u_color1, 0.55);

  if (sphereMask < 0.001) {
    float a = clamp(outerGlow, 0.0, 0.55);
    fragColor = vec4(haloColor * a, a);
    return;
  }

  // 3D sphere projection
  vec2 localUv = uv / radius;
  float r2 = dot(localUv, localUv);
  float z = sqrt(max(0.0, 1.0 - r2));
  vec3 normal = normalize(vec3(localUv, z));

  // Magnetic fluid attraction toward cursor + ripple displacement from exact click point
  vec2 mouseLocal = u_mouse / radius;
  vec2 toMouse = localUv - mouseLocal;
  float mouseDist = length(toMouse);
  float mouseInfluence = exp(-mouseDist * mouseDist * 2.2) * (u_hover * 0.32 + u_press * 0.28);
  vec2 mouseSwirl = vec2(-toMouse.y, toMouse.x) * mouseInfluence * 0.45 - toMouse * mouseInfluence * 0.35;

  vec2 clickDir = clickDist > 0.001 ? fromClick / clickDist : vec2(0.0);
  vec2 rippleOffset = clickDir * rippleWave * 0.18;

  vec2 sampleUv = localUv + mouseSwirl + rippleOffset;
  float amp = u_amplitude + u_hover * 0.09 + u_press * 0.14 + u_impulse * 0.22;

  // High-definition domain-warped 3D fluid with fine secondary caustic detail
  vec2 warp = vec2(
    snoise(vec3(sampleUv * 1.7 + vec2(1.7, 3.1), t * 0.55)),
    snoise(vec3(sampleUv * 1.7 + vec2(8.3, 2.4), t * 0.55 + 4.0))
  ) * (0.28 + amp * 1.15);

  float n1 = snoise(vec3((sampleUv + warp) * 1.6, t * 0.42)) * 0.5 + 0.5;
  float n2 = snoise(vec3((sampleUv - warp * 0.65) * 2.6 + 4.2, t * 0.62)) * 0.5 + 0.5;
  float n3 = snoise(vec3((sampleUv + warp * 0.35) * 1.2 - 2.1, t * 0.32 + 9.0)) * 0.5 + 0.5;
  float nDetail = snoise(vec3((sampleUv + warp * 0.5) * 4.4 + 1.3, t * 0.75)) * 0.5 + 0.5;

  // Warm layered palette blend
  vec3 col = mix(u_color2, u_color0, smoothstep(0.18, 0.82, n1));
  col = mix(col, u_color1, smoothstep(0.30, 0.90, n2) * 0.72);
  col = mix(col, mix(u_color1, vec3(1.0, 0.96, 0.92), 0.38), pow(n3, 2.3) * (0.4 + u_hover * 0.16));
  col += (nDetail - 0.5) * 0.055 * u_color1;

  // Localized luminous bloom right under the hovering/held cursor
  float cursorSpot = exp(-mouseDist * mouseDist * 3.4) * (u_hover * 0.28 + u_press * 0.26);
  col += cursorSpot * mix(u_color1, vec3(1.0, 0.96, 0.92), 0.45);

  // Localized caustic ring expanding from the exact click coordinate
  float clickFlash = exp(-clickDist * clickDist * 5.0) * u_impulse * 0.38;
  col += (abs(rippleWave) * 0.62 + clickFlash) * mix(u_color1, vec3(1.0), 0.58);

  // Subtle 3D volumetric shading
  float diffuse = 0.72 + 0.28 * z;
  col *= diffuse;

  // Top-left studio key light that smoothly responds to cursor position
  vec3 keyDir = normalize(vec3(-0.34 + u_mouse.x * 0.38, 0.42 + u_mouse.y * 0.38, 0.82));
  float keySpec = pow(max(0.0, dot(normal, keyDir)), 22.0);
  col += keySpec * vec3(1.0, 0.97, 0.94) * (0.48 + u_hover * 0.14);

  // Soft wide glass sheen
  float softSheen = pow(max(0.0, dot(normal, keyDir)), 4.5);
  col += softSheen * mix(u_color1, vec3(1.0), 0.3) * 0.15;

  // Bottom-right warm bounce light
  vec3 bounceDir = normalize(vec3(0.45, -0.5, 0.55));
  float bounce = pow(max(0.0, dot(normal, bounceDir)), 4.0) * 0.22;
  col += bounce * u_color1;

  // Fresnel glass rim
  float fresnel = pow(1.0 - z, 3.2);
  col += fresnel * mix(u_color1, vec3(1.0, 0.94, 0.9), 0.45) * (0.4 + u_hover * 0.16);

  // Saturation & brightness calibration
  float pulseFactor = 1.0 + sin(u_time * 2.6) * 0.04 * u_pulse + u_press * 0.08 + u_impulse * 0.1;
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, u_saturation);
  col *= u_brightness * pulseFactor;

  // Premultiplied alpha compositing — zero dark halo, zero clipped edges
  float finalAlpha = clamp(sphereMask + outerGlow * (1.0 - sphereMask), 0.0, 1.0);
  vec3 finalColor = col * sphereMask + haloColor * outerGlow * (1.0 - sphereMask);

  fragColor = vec4(finalColor, finalAlpha);
}`;

interface WebGLOrbContext {
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  buffer: WebGLBuffer;
  uniforms: {
    u_phase: WebGLUniformLocation | null;
    u_time: WebGLUniformLocation | null;
    u_amplitude: WebGLUniformLocation | null;
    u_glow: WebGLUniformLocation | null;
    u_brightness: WebGLUniformLocation | null;
    u_pulse: WebGLUniformLocation | null;
    u_saturation: WebGLUniformLocation | null;
    u_hover: WebGLUniformLocation | null;
    u_press: WebGLUniformLocation | null;
    u_impulse: WebGLUniformLocation | null;
    u_ripple: WebGLUniformLocation | null;
    u_mouse: WebGLUniformLocation | null;
    u_clickPos: WebGLUniformLocation | null;
    u_color0: WebGLUniformLocation | null;
    u_color1: WebGLUniformLocation | null;
    u_color2: WebGLUniformLocation | null;
  };
}

function createShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function initWebGL(canvas: HTMLCanvasElement): WebGLOrbContext | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const vs = createShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    return null;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const loc = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uniforms = {
    u_phase: gl.getUniformLocation(program, "u_phase"),
    u_time: gl.getUniformLocation(program, "u_time"),
    u_amplitude: gl.getUniformLocation(program, "u_amplitude"),
    u_glow: gl.getUniformLocation(program, "u_glow"),
    u_brightness: gl.getUniformLocation(program, "u_brightness"),
    u_pulse: gl.getUniformLocation(program, "u_pulse"),
    u_saturation: gl.getUniformLocation(program, "u_saturation"),
    u_hover: gl.getUniformLocation(program, "u_hover"),
    u_press: gl.getUniformLocation(program, "u_press"),
    u_impulse: gl.getUniformLocation(program, "u_impulse"),
    u_ripple: gl.getUniformLocation(program, "u_ripple"),
    u_mouse: gl.getUniformLocation(program, "u_mouse"),
    u_clickPos: gl.getUniformLocation(program, "u_clickPos"),
    u_color0: gl.getUniformLocation(program, "u_color0"),
    u_color1: gl.getUniformLocation(program, "u_color1"),
    u_color2: gl.getUniformLocation(program, "u_color2"),
  };

  return { gl, program, buffer, uniforms };
}

function expLerp(current: number, target: number, rate: number, dt: number) {
  const factor = 1 - Math.exp(-rate * dt);
  return current + (target - current) * factor;
}

export type VoiceOrbProps = {
  state?: VoiceOrbState;
  volume?: number;
  variant?: VoiceOrbVariant;
  interactive?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
};

export const VoiceOrb: FC<VoiceOrbProps> = memo(
  ({
    state = "idle",
    volume = 0,
    variant = "terracotta",
    interactive = true,
    onClick,
    ariaLabel,
    className,
  }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const glRef = useRef<WebGLOrbContext | null>(null);
    const [useFallback, setUseFallback] = useState(false);

    const volumeRef = useRef(volume);
    const colorsRef = useRef(VARIANT_COLORS[variant]);
    const targetParamsRef = useRef<OrbParams>({ ...STATE_PARAMS[state] });
    const currentParamsRef = useRef<OrbParams>({ ...STATE_PARAMS[state] });

    const targetHoverRef = useRef(0);
    const currentHoverRef = useRef(0);
    const targetPressRef = useRef(0);
    const currentPressRef = useRef(0);
    const targetMouseRef = useRef<[number, number]>([0, 0]);
    const currentMouseRef = useRef<[number, number]>([0, 0]);
    const clickPosRef = useRef<[number, number]>([0, 0]);
    const impulseRef = useRef(0);
    const rippleRef = useRef(0);
    const phaseRef = useRef(0);

    useEffect(() => {
      volumeRef.current = volume;
    }, [volume]);

    useEffect(() => {
      colorsRef.current = VARIANT_COLORS[variant];
    }, [variant]);

    useEffect(() => {
      targetParamsRef.current = { ...STATE_PARAMS[state] };
    }, [state]);

    const getNormalizedCoords = (
      e: React.PointerEvent<HTMLCanvasElement>,
    ): [number, number] => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return [0, 0];
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      return [
        Math.max(-0.68, Math.min(0.68, nx)),
        Math.max(-0.68, Math.min(0.68, ny)),
      ];
    };

    const handlePointerMove = useCallback(
      (e: React.PointerEvent<HTMLCanvasElement>) => {
        if (!interactive) return;
        const [nx, ny] = getNormalizedCoords(e);
        targetMouseRef.current = [nx, ny];
        targetHoverRef.current = 1;
      },
      [interactive],
    );

    const handlePointerLeave = useCallback(() => {
      targetHoverRef.current = 0;
      targetPressRef.current = 0;
      targetMouseRef.current = [0, 0];
    }, []);

    const handlePointerDown = useCallback(
      (e: React.PointerEvent<HTMLCanvasElement>) => {
        if (!interactive) return;
        const [nx, ny] = getNormalizedCoords(e);
        targetMouseRef.current = [nx, ny];
        clickPosRef.current = [nx, ny];
        targetHoverRef.current = 1;
        targetPressRef.current = 1;
        impulseRef.current = 1;
        rippleRef.current = 0;
      },
      [interactive],
    );

    const handlePointerUp = useCallback(
      (e: React.PointerEvent<HTMLCanvasElement>) => {
        if (!interactive) return;
        targetPressRef.current = 0;
        const [nx, ny] = getNormalizedCoords(e);
        clickPosRef.current = [nx, ny];
        impulseRef.current = Math.max(impulseRef.current, 0.72);
        rippleRef.current = 0;
      },
      [interactive],
    );

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const ctx = initWebGL(canvas);
      if (!ctx) {
        setUseFallback(true);
        return;
      }
      glRef.current = ctx;

      let animId = 0;
      const startTs = performance.now();
      let lastTs = startTs;

      const syncSize = () => {
        const baseDpr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
        const supersample = baseDpr * 1.25;
        const rect = canvas.getBoundingClientRect();
        const cssW = Math.max(rect.width, canvas.clientWidth || 64);
        const cssH = Math.max(rect.height, canvas.clientHeight || 64);
        const w = Math.max(64, Math.round(cssW * supersample));
        const h = Math.max(64, Math.round(cssH * supersample));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        ctx.gl.viewport(0, 0, w, h);
      };

      syncSize();
      const ro = new ResizeObserver(syncSize);
      ro.observe(canvas);

      const frame = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;
        const elapsed = (now - startTs) / 1000;

        const p = currentParamsRef.current;
        const tp = targetParamsRef.current;
        const smoothRate = 5.5;

        p.speed = expLerp(p.speed, tp.speed, smoothRate, dt);
        p.amplitude = expLerp(p.amplitude, tp.amplitude, smoothRate, dt);
        p.glow = expLerp(p.glow, tp.glow, smoothRate, dt);
        p.brightness = expLerp(p.brightness, tp.brightness, smoothRate, dt);
        p.pulse = expLerp(p.pulse, tp.pulse, smoothRate, dt);
        p.saturation = expLerp(p.saturation, tp.saturation, smoothRate, dt);

        currentHoverRef.current = expLerp(
          currentHoverRef.current,
          targetHoverRef.current,
          9.0,
          dt,
        );
        currentPressRef.current = expLerp(
          currentPressRef.current,
          targetPressRef.current,
          12.0,
          dt,
        );
        currentMouseRef.current[0] = expLerp(
          currentMouseRef.current[0],
          targetMouseRef.current[0],
          10.0,
          dt,
        );
        currentMouseRef.current[1] = expLerp(
          currentMouseRef.current[1],
          targetMouseRef.current[1],
          10.0,
          dt,
        );

        if (impulseRef.current > 0.002) {
          impulseRef.current *= Math.exp(-3.1 * dt);
          rippleRef.current += dt * 1.55;
        } else {
          impulseRef.current = 0;
        }

        const vol = volumeRef.current;
        const effectiveSpeed = reducedMotion
          ? 0.04
          : p.speed +
            vol * 0.45 +
            currentHoverRef.current * 0.32 +
            currentPressRef.current * 0.55 +
            impulseRef.current * 0.65;

        phaseRef.current += dt * effectiveSpeed;

        const { gl, uniforms } = ctx;
        const colors = colorsRef.current;

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.uniform1f(uniforms.u_phase, phaseRef.current);
        gl.uniform1f(uniforms.u_time, reducedMotion ? 0 : elapsed);
        gl.uniform1f(uniforms.u_amplitude, p.amplitude + vol * 0.14);
        gl.uniform1f(uniforms.u_glow, p.glow + vol * 0.22);
        gl.uniform1f(uniforms.u_brightness, p.brightness);
        gl.uniform1f(uniforms.u_pulse, p.pulse);
        gl.uniform1f(uniforms.u_saturation, p.saturation);
        gl.uniform1f(uniforms.u_hover, currentHoverRef.current);
        gl.uniform1f(uniforms.u_press, currentPressRef.current);
        gl.uniform1f(uniforms.u_impulse, impulseRef.current);
        gl.uniform1f(uniforms.u_ripple, rippleRef.current);
        gl.uniform2f(
          uniforms.u_mouse,
          currentMouseRef.current[0],
          currentMouseRef.current[1],
        );
        gl.uniform2f(
          uniforms.u_clickPos,
          clickPosRef.current[0],
          clickPosRef.current[1],
        );
        gl.uniform3fv(uniforms.u_color0, colors[0]);
        gl.uniform3fv(uniforms.u_color1, colors[1]);
        gl.uniform3fv(uniforms.u_color2, colors[2]);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        animId = requestAnimationFrame(frame);
      };

      animId = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(animId);
        ro.disconnect();
        ctx.gl.deleteBuffer(ctx.buffer);
        ctx.gl.deleteProgram(ctx.program);
        glRef.current = null;
      };
    }, []);

    if (useFallback) {
      return (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel || "Frame orb"}
          className={cn(
            "relative size-16 shrink-0 rounded-full outline-none [-webkit-tap-highlight-color:transparent] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            interactive && "cursor-pointer hover:scale-[1.06] active:scale-[0.94]",
            className,
          )}
          style={{
            background:
              "radial-gradient(circle at 32% 28%, #FFD2BE 0%, #E27D60 46%, #7D3648 100%)",
            boxShadow:
              "inset 0 1px 2px rgba(255,255,255,0.45), 0 8px 24px -6px rgba(226,125,96,0.45)",
          }}
        />
      );
    }

    return (
      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerLeave}
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        aria-label={ariaLabel}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  clickPosRef.current = [0, 0];
                  impulseRef.current = 1;
                  rippleRef.current = 0;
                  onClick();
                }
              }
            : undefined
        }
        className={cn(
          "aui-voice-orb size-16 shrink-0 select-none rounded-full outline-none [-webkit-tap-highlight-color:transparent] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          interactive && "cursor-pointer hover:scale-[1.05] active:scale-[0.95]",
          className,
        )}
        data-state={state}
      />
    );
  },
);

VoiceOrb.displayName = "VoiceOrb";
