import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroLivingBackdropProps {
  theme: 'light' | 'dark';
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

/**
 * Soft, graceful Silk-Aurora & Watercolor Mist GLSL Shader:
 * - Light mode: sunlit warm pearl, soft blush-rose silk & gentle champagne mist
 * - Dark mode: velvet plum-espresso, soft rose-gold & warm champagne silk waves
 * Completely refined & editorial — zero gaming/dungeon smoke aesthetics.
 */
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uDark;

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
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.95 + vec2(1.4, 7.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2(uv.x * aspect, uv.y);

    vec2 mouseP = vec2(uMouse.x * aspect, uMouse.y);
    float d = length(p - mouseP);
    vec2 gentlePull = (p - mouseP) * exp(-d * 2.2) * 0.1;

    float t = uTime * 0.075;

    vec2 q = vec2(
      fbm(p * 1.2 + vec2(t * 0.7, t * 0.2) + gentlePull),
      fbm(p * 1.2 + vec2(4.2 - t * 0.4, 1.6 + t * 0.3))
    );
    float silk = fbm(p * 1.35 + 1.8 * q + vec2(-t * 0.75, t * 0.18));

    // Light palette: Warm Alabaster Pearl + Blush Rose + Champagne Silk + Soft Sage
    vec3 lBase = vec3(0.980, 0.969, 0.949);
    vec3 lBlush = vec3(0.945, 0.855, 0.865);
    vec3 lChamp = vec3(0.955, 0.910, 0.845);
    vec3 lSage  = vec3(0.875, 0.910, 0.895);

    vec3 lightCol = mix(lBase, lBlush, smoothstep(0.28, 0.82, silk) * 0.72);
    lightCol = mix(lightCol, lChamp, smoothstep(0.45, 0.88, q.x) * 0.58);
    lightCol = mix(lightCol, lSage, smoothstep(0.55, 0.92, q.y) * 0.35);

    // Dark palette: Velvet Espresso + Dusty Rose Glow + Warm Champagne Silk
    vec3 dBase = vec3(0.078, 0.067, 0.071);
    vec3 dRose = vec3(0.245, 0.145, 0.160);
    vec3 dChamp = vec3(0.235, 0.185, 0.145);
    vec3 dSage  = vec3(0.125, 0.175, 0.165);

    vec3 darkCol = mix(dBase, dRose, smoothstep(0.30, 0.84, silk) * 0.76);
    darkCol = mix(darkCol, dChamp, smoothstep(0.45, 0.88, q.x) * 0.52);
    darkCol = mix(darkCol, dSage, smoothstep(0.58, 0.92, q.y) * 0.38);

    vec3 col = mix(lightCol, darkCol, uDark);

    // Soft bottom fade into exact page background
    vec3 pageGround = mix(lBase, dBase, uDark);
    float bottomFade = smoothstep(0.0, 0.22, uv.y);
    col = mix(pageGround, col, bottomFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function HeroLivingBackdrop({ theme }: HeroLivingBackdropProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const darkTargetRef = useRef(theme === 'dark' ? 1 : 0);
  darkTargetRef.current = theme === 'dark' ? 1 : 0;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouseRef.current = {
        x: e.clientX / Math.max(1, window.innerWidth),
        y: 1 - e.clientY / Math.max(1, window.innerHeight),
      };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: false, antialias: false, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(container.clientWidth || 1280, container.clientHeight || 720) },
      uDark: { value: darkTargetRef.current },
    };

    const setSize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25) * 0.65);
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w, h);
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
    });

    const geo = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geo, mat));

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

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      uniforms.uTime.value = reduced ? 1.8 : (performance.now() - start) * 0.001;
      uniforms.uDark.value += (darkTargetRef.current - uniforms.uDark.value) * 0.1;
      smoothMouse.x += (mouseRef.current.x - smoothMouse.x) * 0.05;
      smoothMouse.y += (mouseRef.current.y - smoothMouse.y) * 0.05;
      uniforms.uMouse.value.copy(smoothMouse);
      renderer.render(scene, camera);
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[var(--color-background)]">
      <div ref={hostRef} className="h-full w-full" />
    </div>
  );
}
