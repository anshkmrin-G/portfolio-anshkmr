import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Procedural simplex-style value noise + FBM paper-burn fragment shader
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_progress;
  uniform float u_time;
  uniform vec2 u_resolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    // Organic burn pattern rising from bottom-center outward
    float n1 = fbm(p * 3.2 + vec2(0.0, u_time * 0.015));
    float n2 = fbm(p * 7.8 - vec2(u_time * 0.02, 0.0));
    float organic = n1 * 0.72 + n2 * 0.28;

    // Shape the front so burn climbs naturally across the canvas
    float verticalBias = (1.0 - uv.y) * 0.42;
    float radialBias = (1.0 - length(p * vec2(0.62, 0.95))) * 0.28;
    float field = verticalBias + radialBias + organic * 0.58;

    // Map scroll progress [0..1] comfortably past both extremes
    float threshold = mix(1.28, -0.18, u_progress);
    float diff = field - threshold;

    // Paper canvas texture (subtle charcoal-linen digital sheet)
    float grain = noise(uv * u_resolution * 0.35) * 0.035;
    vec3 paperColor = vec3(0.055, 0.072, 0.062) + grain;
    // Slight warm vignette on paper
    paperColor += vec3(0.02, 0.022, 0.018) * (1.0 - length(p));

    // Charred burnt edge + glowing amber/orange ember line
    float charBand = smoothstep(-0.025, 0.085, diff);
    float innerEmber = smoothstep(-0.012, 0.004, diff) * (1.0 - smoothstep(0.004, 0.036, diff));
    float flicker = 0.82 + 0.18 * sin(u_time * 9.0 + n2 * 18.0);

    vec3 charColor = vec3(0.022, 0.016, 0.014);
    vec3 emberDeep = vec3(0.86, 0.25, 0.04);
    vec3 emberHot = vec3(1.0, 0.68, 0.22);
    vec3 emberLime = vec3(0.77, 1.0, 0.38);

    vec3 ember = mix(emberDeep, emberHot, smoothstep(0.0, 0.018, diff));
    ember = mix(ember, emberLime, 0.12 * n2);

    vec3 color = mix(charColor, paperColor, charBand);
    color += ember * innerEmber * 1.45 * flicker;

    // Alpha: 0 inside burned-away hole, 1 on remaining sheet
    float alpha = smoothstep(-0.008, 0.012, diff);

    // Subtle smoke haze just inside the void
    float smokeMask = (1.0 - alpha) * smoothstep(-0.14, -0.006, diff);
    vec3 smokeColor = vec3(0.11, 0.09, 0.08);
    float smokeAlpha = smokeMask * (0.28 + 0.22 * n2) * sin(u_progress * 3.14159);

    vec3 finalColor = mix(smokeColor, color, alpha);
    float finalAlpha = max(alpha, smokeAlpha);

    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function PaperBurnTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setFallback(true);
      return;
    }

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallback(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const progressLoc = gl.getUniformLocation(program, 'u_progress');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = container.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.45,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = (now - start) / 1000;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(progressLoc, progressRef.current);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      trigger.kill();
      window.removeEventListener('resize', resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  if (fallback) {
    return (
      <div
        className="relative h-28 w-full bg-gradient-to-b from-[#080B0A] via-[#130d09] to-[#080B0A]"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative -mt-20 h-[28vh] min-h-[200px] max-h-[300px] w-full overflow-hidden pointer-events-none select-none z-20"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
      {/* Subtle rising ember sparks along the burn seam */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '16%', delay: '0s', size: 3 },
          { left: '34%', delay: '0.7s', size: 2.5 },
          { left: '52%', delay: '1.3s', size: 3.5 },
          { left: '68%', delay: '0.4s', size: 2.5 },
          { left: '84%', delay: '1.8s', size: 3 },
        ].map((spark, i) => (
          <span
            key={i}
            style={{
              left: spark.left,
              width: spark.size,
              height: spark.size,
              animationDelay: spark.delay,
            }}
            className="absolute bottom-10 rounded-full bg-[#FFB03A]/80 shadow-[0_0_8px_rgba(255,140,40,0.9)] animate-pulse"
          />
        ))}
      </div>
      <div className="absolute bottom-0 inset-x-0 flex items-center justify-center pb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#929A93]/60">
          scroll · reveal
        </span>
      </div>
    </div>
  );
}
