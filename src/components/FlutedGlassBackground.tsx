import { useEffect, useRef, useState } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Vertical fluted / reeded glass refraction shader matching the exact dark reference palette:
// Deep black ridges, warm amber/copper left, cobalt/royal blue top-center,
// teal bridge, luminous pearlescent lavender-silver diagonal sheen, deep obsidian right.
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_resolution;

  float band(vec2 uv, vec2 center, vec2 radii) {
    vec2 d = (uv - center) / radii;
    return exp(-dot(d, d));
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    // Subtle cursor influence shifting light refraction
    vec2 m = (u_mouse - 0.5) * 0.14;

    // Sharp vertical glass flutes scaled by aspect ratio
    float fluteCount = mix(14.0, 22.0, clamp((aspect - 0.6) / 1.4, 0.0, 1.0));
    float fx = uv.x * fluteCount;
    float cell = fract(fx);

    // Asymmetric bevelled glass lens profile matching the sharp dark vertical ridges
    float lens = pow(cell, 1.15);
    float grooveLeft = smoothstep(0.0, 0.14, cell);
    float grooveRight = 1.0 - smoothstep(0.86, 1.0, cell);
    float darkGap = smoothstep(0.0, 0.08, cell) * (1.0 - smoothstep(0.92, 1.0, cell));

    // Refraction offset bends the chromatic light field inside each flute
    vec2 ruv = vec2(uv.x + (lens - 0.5) * 0.11, uv.y + sin(cell * 3.14159) * 0.015);

    float t = u_time * 0.2;

    // Deep obsidian/black base ground (zero white screen)
    vec3 base = vec3(0.012, 0.013, 0.018);

    // Reference image light lobes:
    float lAmberTop = band(ruv + m * 0.45, vec2(0.06 + sin(t * 0.6) * 0.03, 0.82), vec2(0.24, 0.42));
    float lAmberLow = band(ruv - m * 0.3, vec2(0.68 + cos(t * 0.5) * 0.04, 0.12), vec2(0.28, 0.34));
    float lTeal = band(ruv + m * 0.25, vec2(0.28, 0.58 + sin(t * 0.45) * 0.03), vec2(0.20, 0.32));
    float lBlueTop = band(ruv - m * 0.45, vec2(0.50 + sin(t * 0.55) * 0.04, 0.90), vec2(0.26, 0.38));
    float lBlueRight = band(ruv + m * 0.3, vec2(0.76, 0.78), vec2(0.18, 0.34));
    float lPearl = band(ruv + m * 0.2, vec2(0.14 + sin(t * 0.4) * 0.03, 0.30), vec2(0.32, 0.26));
    float lLavender = band(ruv - m * 0.3, vec2(0.34, 0.26 + cos(t * 0.4) * 0.03), vec2(0.28, 0.32));

    vec3 amber = vec3(0.78, 0.36, 0.04);
    vec3 copper = vec3(0.56, 0.32, 0.12);
    vec3 teal = vec3(0.16, 0.46, 0.42);
    vec3 royalBlue = vec3(0.14, 0.30, 0.92);
    vec3 electricBlue = vec3(0.24, 0.42, 0.98);
    vec3 pearl = vec3(0.72, 0.70, 0.76);
    vec3 lavender = vec3(0.56, 0.48, 0.76);

    vec3 color = base;
    color += amber * lAmberTop * 1.15;
    color += copper * lAmberLow * 0.95;
    color += teal * lTeal * 0.65;
    color += royalBlue * lBlueTop * 1.25;
    color += electricBlue * lBlueRight * 0.85;
    color += lavender * lLavender * 0.92;
    color += pearl * lPearl * 0.78;

    // Right side fades smoothly into dramatic deep black like the reference image
    float rightFade = 1.0 - smoothstep(0.62, 0.98, uv.x);
    color *= mix(0.08, 1.0, rightFade);

    // Crisp vertical black flute ridges and smooth rounded specular faces
    float fluteFace = mix(0.08, 1.18, pow(max(grooveLeft * grooveRight, 0.0), 0.72));
    color *= fluteFace * darkGap;

    // Sharp glossy highlight along each vertical flute lens
    float specLeft = pow(max(0.0, 1.0 - abs(cell - 0.18) * 5.0), 3.2);
    float specEdge = pow(max(0.0, 1.0 - abs(cell - 0.90) * 14.0), 2.0);
    color += color * specLeft * 0.65 + vec3(0.42, 0.48, 0.68) * specEdge * 0.16 * rightFade;

    // Subtle dark olive-black rim at very bottom edge
    float bottomRim = smoothstep(0.0, 0.04, uv.y);
    color = mix(vec3(0.06, 0.07, 0.04), color, bottomRim);

    // Slight atmospheric dark vignette for crisp text readability on the left
    float textScrim = (1.0 - smoothstep(0.0, 0.54, uv.x)) * 0.34;
    color *= (1.0 - textScrim);

    // Tiny film grain to avoid banding
    float grain = (fract(sin(dot(uv * u_resolution, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.015;
    color = clamp(color + grain, 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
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

export function FlutedGlassBackground({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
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

    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.parentElement?.getBoundingClientRect();
      const w = rect ? rect.width : window.innerWidth;
      const h = rect ? rect.height : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX / Math.max(window.innerWidth, 1);
      mouseRef.current.targetY = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = reducedMotion ? 0 : (now - start) / 1000;
      const m = mouseRef.current;
      m.x += (m.targetX - m.x) * 0.06;
      m.y += (m.targetY - m.y) * 0.06;

      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, m.x, m.y);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, [reducedMotion]);

  if (fallback) {
    return (
      <div
        className="h-full w-full"
        style={{
          background:
            'repeating-linear-gradient(90deg, rgba(0,0,0,0.85) 0px, rgba(0,0,0,0.12) 14px, rgba(255,255,255,0.08) 28px, rgba(0,0,0,0.85) 56px), radial-gradient(circle at 8% 18%, rgba(200,92,12,0.72), transparent 42%), radial-gradient(circle at 50% 10%, rgba(36,76,235,0.82), transparent 44%), radial-gradient(circle at 28% 72%, rgba(160,144,204,0.6), transparent 44%), #080B0A',
        }}
        aria-hidden="true"
      />
    );
  }

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />;
}

export default FlutedGlassBackground;
