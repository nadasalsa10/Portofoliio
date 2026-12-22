import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

/**
 * Real-time Domain-Warped 5-Octave fBm Volumetric Smoke & Atmospheric Mist Shader:
 * - Upper swirling luminous turquoise-teal mist drifting across the sky
 * - Lower rising warm terracotta-amber ember smoke along the horizon
 * - Subtle pointer-reactive wind turbulence + crisp twinkling golden/teal fireflies
 */
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2(uv.x * aspect, uv.y);

    // Subtle pointer wind pull
    vec2 mouseP = vec2(uMouse.x * aspect, uMouse.y);
    float distMouse = length(p - mouseP);
    vec2 swirl = (p - mouseP) * exp(-distMouse * 2.4) * 0.14;

    float t = uTime * 0.11;

    // Domain-warped teal sky mist flowing left-to-right & curling upward
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.9, t * 0.25) + swirl),
      fbm(p * 1.45 + vec2(5.2 - t * 0.5, 1.3 + t * 0.35))
    );
    float tealFog = fbm(p * 1.6 + 2.3 * q + vec2(-t * 1.15, t * 0.2));
    tealFog = smoothstep(0.32, 0.88, tealFog);

    // Domain-warped warm ember horizon smoke billowing upward along bottom third
    vec2 r = vec2(
      fbm(p * 2.1 + vec2(-t * 0.7, -t * 1.35) - swirl * 0.8),
      fbm(p * 2.1 + vec2(3.1 + t * 0.45, 7.4 - t * 1.1))
    );
    float emberSmoke = fbm(p * 2.25 + 1.9 * r + vec2(t * 0.55, -t * 1.4));
    emberSmoke = smoothstep(0.36, 0.86, emberSmoke);

    // Vertical atmospheric masks matching the painted landscape
    float skyMask = smoothstep(0.18, 0.78, uv.y) * smoothstep(1.02, 0.82, uv.y);
    float horizonMask = smoothstep(0.02, 0.24, uv.y) * smoothstep(0.56, 0.22, uv.y);

    // Rich Faeria teal-cyan & warm terracotta-gold volumetric color mixing
    vec3 tealDeep = vec3(0.11, 0.48, 0.51);
    vec3 tealBright = vec3(0.38, 0.84, 0.81);
    vec3 emberDeep = vec3(0.76, 0.30, 0.13);
    vec3 emberGold = vec3(0.95, 0.71, 0.38);

    vec3 tealCol = mix(tealDeep, tealBright, smoothstep(0.35, 0.85, q.x));
    vec3 emberCol = mix(emberDeep, emberGold, smoothstep(0.35, 0.85, r.y));

    vec3 col = tealCol * tealFog * skyMask * 0.52
             + emberCol * emberSmoke * horizonMask * 0.46;

    // Gentle diagonal volumetric god-ray shafts in upper sky
    float rayCoord = (uv.x * 0.85 + uv.y * 0.45) * 6.5 - t * 0.45;
    float rays = pow(0.5 + 0.5 * sin(rayCoord + fbm(p * 1.2) * 2.4), 4.0);
    col += vec3(0.34, 0.82, 0.80) * rays * smoothstep(0.35, 0.95, uv.y) * 0.085;

    float alpha = clamp(length(col) * 1.18, 0.0, 0.72);
    gl_FragColor = vec4(col, alpha);
  }
`;

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  gold: boolean;
}

/**
 * Art-Directed Living Hero Backdrop:
 * - Full-vibrancy painted teal-sky & terracotta-ember landscape with subtle camera parallax
 * - Real WebGL GLSL 5-octave domain-warped volumetric smoke & mist shader
 * - Delicate drifting golden & cyan firefly orbs
 * - Zero amateur SVG overlays or flat CSS shapes
 */
export function HeroLivingBackdrop() {
  const glHostRef = useRef<HTMLDivElement>(null);
  const orbCanvasRef = useRef<HTMLCanvasElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  // Mouse parallax + shader pointer uniform feed
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = e.clientY / Math.max(1, window.innerHeight);
      mouseRef.current = { x: nx, y: 1 - ny };
      if (!reduced) {
        setParallax({ x: (nx - 0.5) * -14, y: (ny - 0.5) * -8 });
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Real WebGL GLSL Volumetric Smoke & Mist Layer
  useEffect(() => {
    const container = glHostRef.current;
    if (!container) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Render volumetric smoke at 0.55x resolution for silky soft edges & ultra-low GPU cost
    const setSize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25) * 0.65);
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w, h);
    };

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(container.clientWidth || 1280, container.clientHeight || 720) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const quad = new THREE.Mesh(geometry, material);
    scene.add(quad);

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    setSize();

    const ro = new ResizeObserver(setSize);
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    let rafId = 0;
    const start = performance.now();
    const smoothMouse = new THREE.Vector2(0.5, 0.5);

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      uniforms.uTime.value = reduced ? 2.4 : (performance.now() - start) * 0.001;
      smoothMouse.x += (mouseRef.current.x - smoothMouse.x) * 0.05;
      smoothMouse.y += (mouseRef.current.y - smoothMouse.y) * 0.05;
      uniforms.uMouse.value.copy(smoothMouse);
      renderer.render(scene, camera);
    };

    loop();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Crisp subtle golden & cyan firefly motes (small, restrained, museum-grade)
  useEffect(() => {
    const canvas = orbCanvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let h = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth || window.innerWidth;
      h = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const flies: Firefly[] = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -(0.14 + Math.random() * 0.34),
      r: 1.2 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      gold: i % 3 !== 0,
    }));

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    let rafId = 0;
    const draw = (time: number) => {
      rafId = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      for (const f of flies) {
        if (!reduced) {
          f.x += f.vx + Math.sin(time * 0.001 + f.phase) * 0.25;
          f.y += f.vy;
          if (f.y < -16) {
            f.y = h + 16;
            f.x = Math.random() * w;
          }
        }
        const g = 0.45 + 0.55 * Math.sin(time * 0.003 + f.phase);
        const rad = f.r * (3.0 + g * 1.4);
        const grd = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, rad);
        if (f.gold) {
          grd.addColorStop(0, `rgba(255, 245, 210, ${(0.82 * g).toFixed(3)})`);
          grd.addColorStop(0.35, `rgba(230, 194, 112, ${(0.38 * g).toFixed(3)})`);
          grd.addColorStop(1, 'rgba(217, 122, 52, 0)');
        } else {
          grd.addColorStop(0, `rgba(215, 255, 252, ${(0.76 * g).toFixed(3)})`);
          grd.addColorStop(0.35, `rgba(92, 214, 208, ${(0.35 * g).toFixed(3)})`);
          grd.addColorStop(1, 'rgba(24, 128, 134, 0)');
        }
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(f.x, f.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[var(--soot)]">
      {/* Layer 1: Full-Color Painted Turquoise-Sky & Ember-Horizon Landscape with Subtle Parallax */}
      <div
        className="absolute -inset-6 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0) scale(1.06)`,
        }}
      >
        <img
          src="/images/realm/hero-backdrop.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-100 brightness-[0.94] contrast-[1.08] saturate-[1.2]"
        />
      </div>

      {/* Layer 2: Real WebGL GLSL 5-Octave Domain-Warped Volumetric Smoke & Mist */}
      <div ref={glHostRef} className="absolute inset-0 h-full w-full mix-blend-screen" />

      {/* Layer 3: Subtle Luminous Fireflies */}
      <canvas ref={orbCanvasRef} className="absolute inset-0 h-full w-full" />

      {/* Layer 4: Surgical Editorial Contrast Gradient (keeps sky vibrant while grounding typography & bottom transition) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(44rem 34rem at 20% 46%, rgba(5, 16, 19, 0.62) 0%, rgba(5, 16, 19, 0.22) 56%, transparent 86%), linear-gradient(180deg, rgba(6, 18, 21, 0.44) 0%, rgba(6, 18, 21, 0.02) 26%, rgba(8, 7, 6, 0.04) 72%, rgba(10, 9, 8, 0.94) 100%)',
        }}
      />
    </div>
  );
}
