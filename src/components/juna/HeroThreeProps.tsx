import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroThreePropsOverlayProps {
  opacity: number;
}

function createCursorArrowGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.52, 0.76);
  shape.lineTo(0.68, 0.04);
  shape.lineTo(0.18, -0.07);
  shape.lineTo(0.42, -0.64);
  shape.lineTo(0.18, -0.76);
  shape.lineTo(-0.07, -0.19);
  shape.lineTo(-0.46, -0.52);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.08,
    bevelSegments: 8,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

function createCodeBracketsGroup(material: THREE.Material) {
  const group = new THREE.Group();
  const radius = 0.095;

  const addTube = (points: THREE.Vector3[]) => {
    const curve = new THREE.CatmullRomCurve3(points);
    const tubeGeo = new THREE.TubeGeometry(curve, 24, radius, 16, false);
    group.add(new THREE.Mesh(tubeGeo, material));

    const capGeo = new THREE.SphereGeometry(radius, 16, 12);
    const startCap = new THREE.Mesh(capGeo, material);
    startCap.position.copy(points[0]);
    const endCap = new THREE.Mesh(capGeo, material);
    endCap.position.copy(points[points.length - 1]);
    group.add(startCap, endCap);
  };

  addTube([
    new THREE.Vector3(-0.46, 0.42, 0),
    new THREE.Vector3(-0.92, 0.0, 0),
    new THREE.Vector3(-0.46, -0.42, 0),
  ]);

  addTube([
    new THREE.Vector3(0.18, 0.56, 0),
    new THREE.Vector3(-0.18, -0.56, 0),
  ]);

  addTube([
    new THREE.Vector3(0.46, 0.42, 0),
    new THREE.Vector3(0.92, 0.0, 0),
    new THREE.Vector3(0.46, -0.42, 0),
  ]);

  return group;
}

/**
 * True Three.js WebGL Studio-Lit 3D Floating Hero Props:
 * - Left: Glossy clearcoat pink beveled 3D cursor arrow
 * - Right: Satin pearl-white 3D `</>` brackets
 * Both float and rotate in true 3D perspective tracking the cursor at 60fps.
 */
export function HeroThreeProps({ opacity }: HeroThreePropsOverlayProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(18, 16, 12),
        new THREE.MeshBasicMaterial({ color: 0xf7dce8, side: THREE.BackSide })
      )
    );
    const lightPanels: Array<{ p: [number, number, number]; s: [number, number, number]; c: number }> = [
      { p: [6, 7, 7], s: [8, 6, 1], c: 0xffffff },
      { p: [-7, 5, 6], s: [7, 6, 1], c: 0xffe4f0 },
      { p: [0, -7, 5], s: [9, 4, 1], c: 0xd96ea0 },
    ];
    for (const lp of lightPanels) {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ color: lp.c, side: THREE.DoubleSide })
      );
      m.position.set(...lp.p);
      m.scale.set(...lp.s);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    }
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      34,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      40
    );
    camera.position.set(0, 0, 9.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff4f9, 1.05));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 7);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffb8d9, 1.4);
    rim.position.set(-5, -2, 4);
    scene.add(rim);

    const cursorGeo = createCursorArrowGeometry();
    const cursorMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4539f,
      roughness: 0.28,
      metalness: 0.04,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.0,
    });
    const cursorMesh = new THREE.Mesh(cursorGeo, cursorMat);
    cursorMesh.scale.setScalar(0.56);
    scene.add(cursorMesh);

    const codeMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbf4f8,
      roughness: 0.26,
      metalness: 0.04,
      clearcoat: 0.72,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.05,
    });
    const codeGroup = createCodeBracketsGroup(codeMat);
    codeGroup.scale.setScalar(0.62);
    scene.add(codeGroup);

    const layoutProps = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const visW = visH * camera.aspect;
      const show = w >= 768;
      cursorMesh.visible = show;
      codeGroup.visible = show;
      cursorMesh.userData.baseX = -visW * 0.345;
      cursorMesh.userData.baseY = -visH * 0.12;
      codeGroup.userData.baseX = visW * 0.345;
      codeGroup.userData.baseY = -visH * 0.12;
    };
    layoutProps();

    const ro = new ResizeObserver(layoutProps);
    ro.observe(container);

    const target = { x: 0, y: 0 };
    const curr = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      target.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    let rafId = 0;
    const start = performance.now();

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const t = reduced ? 0 : (performance.now() - start) * 0.001;

      curr.x += (target.x - curr.x) * 0.08;
      curr.y += (target.y - curr.y) * 0.08;

      const cx = (cursorMesh.userData.baseX ?? -3.2) + curr.x * 0.28;
      const cy = (cursorMesh.userData.baseY ?? -0.65) - curr.y * 0.22 + Math.sin(t * 1.1) * 0.12;
      cursorMesh.position.set(cx, cy, 0);
      cursorMesh.rotation.set(
        0.12 + curr.y * 0.42 + Math.cos(t * 0.8) * 0.06,
        0.34 + curr.x * 0.55 + Math.sin(t * 0.7) * 0.08,
        0.16 - curr.x * 0.1
      );

      const gx = (codeGroup.userData.baseX ?? 3.2) + curr.x * 0.25;
      const gy = (codeGroup.userData.baseY ?? -0.65) - curr.y * 0.2 + Math.cos(t * 1.05) * 0.12;
      codeGroup.position.set(gx, gy, 0);
      codeGroup.rotation.set(
        0.1 + curr.y * 0.4 + Math.sin(t * 0.75) * 0.06,
        -0.28 + curr.x * 0.52 + Math.cos(t * 0.65) * 0.08,
        -0.08 + curr.x * 0.08
      );

      renderer.render(scene, camera);
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cursorGeo.dispose();
      cursorMat.dispose();
      codeMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 hidden md:block"
      style={{ opacity }}
    />
  );
}

