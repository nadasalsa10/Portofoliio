import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CORE_DISCIPLINES, type DisciplineCard } from '../data/vault';

interface ThreeCardStageProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  theme: 'light' | 'dark';
}

function createRoundedCardShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer, isDark: boolean) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  const envSphere = new THREE.Mesh(
    new THREE.SphereGeometry(20, 20, 14),
    new THREE.MeshBasicMaterial({
      color: isDark ? 0x261e20 : 0xf4ece4,
      side: THREE.BackSide,
    })
  );
  envScene.add(envSphere);

  const panels: Array<{ pos: [number, number, number]; scale: [number, number, number]; color: number }> =
    isDark
      ? [
          { pos: [6, 5, 7], scale: [6, 4, 1], color: 0xfbe5e7 },
          { pos: [-6, 5, 5], scale: [6, 4, 1], color: 0xf2dfc6 },
          { pos: [0, -6, 6], scale: [8, 3, 1], color: 0xb8848a },
        ]
      : [
          { pos: [6, 5, 7], scale: [7, 5, 1], color: 0xffffff },
          { pos: [-6, 5, 5], scale: [7, 5, 1], color: 0xf8ebe6 },
          { pos: [0, -6, 6], scale: [8, 4, 1], color: 0xeed9cf },
        ];

  const panelGeo = new THREE.PlaneGeometry(1, 1);
  const panelMats: THREE.Material[] = [];

  for (const cfg of panels) {
    const mat = new THREE.MeshBasicMaterial({ color: cfg.color, side: THREE.DoubleSide });
    panelMats.push(mat);
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...cfg.pos);
    mesh.scale.set(...cfg.scale);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  }

  const rt = pmrem.fromScene(envScene, 0.05);
  panelGeo.dispose();
  envSphere.geometry.dispose();
  (envSphere.material as THREE.Material).dispose();
  panelMats.forEach((m) => m.dispose());
  pmrem.dispose();
  return rt;
}

/**
 * Clean, feminine editorial 3D card face — NO fantasy characters!
 * Features a refined dashed visual placeholder box labeled with the exact mockup position.
 */
function buildEditorialCardTexture(card: DisciplineCard, isDark: boolean) {
  const W = 640;
  const H = 880;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Silk-white (light) or Velvet-espresso (dark) stationery background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  if (isDark) {
    bg.addColorStop(0, '#272022');
    bg.addColorStop(1, '#181415');
  } else {
    bg.addColorStop(0, '#FFFFFF');
    bg.addColorStop(1, '#F6EFE7');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle top pastel aura tint matching discipline color
  const tint = ctx.createRadialGradient(W * 0.5, 160, 20, W * 0.5, 200, 380);
  tint.addColorStop(0, isDark ? `${card.color}36` : `${card.color}22`);
  tint.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, W, H);

  // Clean outer hairline frame
  ctx.strokeStyle = isDark ? 'rgba(223, 163, 168, 0.45)' : 'rgba(157, 92, 99, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Top Header Row: Code + Tag
  ctx.fillStyle = isDark ? '#DFA3A8' : '#9D5C63';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`${card.code}  ·  ${card.tag.toUpperCase()}`, 52, 74);

  // Small elegant accent dot
  ctx.fillStyle = card.color;
  ctx.beginPath();
  ctx.arc(W - 60, 67, 8, 0, Math.PI * 2);
  ctx.fill();

  // Clean Labeled Visual Placeholder Frame (replaces fantasy characters!)
  const boxX = 52;
  const boxY = 112;
  const boxW = W - 104;
  const boxH = 420;

  ctx.fillStyle = isDark ? 'rgba(46, 38, 41, 0.72)' : 'rgba(243, 236, 228, 0.85)';
  ctx.fillRect(boxX, boxY, boxW, boxH);

  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = isDark ? 'rgba(223, 163, 168, 0.5)' : 'rgba(157, 92, 99, 0.48)';
  ctx.lineWidth = 2;
  ctx.strokeRect(boxX, boxY, boxW, boxH);
  ctx.restore();

  // Subtle decorative monogram circle inside placeholder
  ctx.strokeStyle = isDark ? 'rgba(223, 163, 168, 0.55)' : 'rgba(157, 92, 99, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(W / 2, boxY + boxH * 0.42, 46, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = isDark ? '#F6F0EA' : '#231E1B';
  ctx.font = '500 38px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', W / 2, boxY + boxH * 0.42 + 2);

  // Explicit Border/Slot Explanation Text
  ctx.fillStyle = isDark ? '#DFA3A8' : '#9D5C63';
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(card.slotLabel.toUpperCase(), W / 2, boxY + boxH * 0.68);

  ctx.fillStyle = isDark ? '#B8ABA1' : '#736862';
  ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Siap diisi foto / screenshot proyek', W / 2, boxY + boxH * 0.77);

  // Card Title (Playfair Display)
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = isDark ? '#F6F0EA' : '#231E1B';
  ctx.font = '500 38px "Playfair Display", Georgia, serif';
  ctx.fillText(card.title, 52, 616);

  // Subtitle (Playfair Display Italic)
  ctx.fillStyle = isDark ? '#DFA3A8' : '#9D5C63';
  ctx.font = 'italic 26px "Playfair Display", Georgia, serif';
  ctx.fillText(card.subtitle, 52, 662);

  // Hairline divider
  ctx.strokeStyle = isDark ? 'rgba(246, 240, 234, 0.14)' : 'rgba(35, 30, 27, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(52, 706);
  ctx.lineTo(W - 52, 706);
  ctx.stroke();

  // Footer stack & label
  ctx.fillStyle = isDark ? '#C0B3AC' : '#605650';
  ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(card.engraving, 52, 754);

  ctx.fillStyle = isDark ? '#968983' : '#847972';
  ctx.font = '400 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Nada Salsabilah · ${card.experience}`, 52, 796);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function ThreeCardStage({ activeIndex, onSelectIndex, theme }: ThreeCardStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(activeIndex);
  activeRef.current = activeIndex;
  const onSelectRef = useRef(onSelectIndex);
  onSelectRef.current = onSelectIndex;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const isDark = theme === 'dark';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    const envRT = buildStudioEnvironment(renderer, isDark);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(
      33,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      40
    );
    camera.position.set(0, 0.05, 8.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.15 : 1.05;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(isDark ? 0xf2e4e6 : 0xffffff, isDark ? 1.0 : 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5ee, isDark ? 2.2 : 1.6);
    keyLight.position.set(3.5, 5.2, 5.5);
    scene.add(keyLight);

    const pointerLamp = new THREE.PointLight(isDark ? 0xf5d6d9 : 0xfff3eb, isDark ? 2.6 : 1.4, 14);
    pointerLamp.position.set(0, 0.6, 4.5);
    scene.add(pointerLamp);

    const group = new THREE.Group();
    scene.add(group);

    const cardW = 2.18;
    const cardH = 3.0;
    const shape = createRoundedCardShape(cardW, cardH, 0.14);
    const bevelGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 4,
    });
    bevelGeo.center();

    const frontPlaneGeo = new THREE.PlaneGeometry(cardW - 0.06, cardH - 0.06);

    const textures: THREE.Texture[] = [];
    const materials: THREE.Material[] = [];
    const cardGroups: THREE.Group[] = [];
    const pickTargets: THREE.Mesh[] = [];

    CORE_DISCIPLINES.forEach((card, idx) => {
      const cardRoot = new THREE.Group();

      const bodyMat = new THREE.MeshStandardMaterial({
        color: isDark ? card.metalHex : 0xe4d4cb,
        metalness: isDark ? 0.68 : 0.38,
        roughness: 0.28,
        envMapIntensity: 1.2,
      });
      materials.push(bodyMat);

      const bodyMesh = new THREE.Mesh(bevelGeo, bodyMat);
      bodyMesh.userData.cardIndex = idx;
      cardRoot.add(bodyMesh);
      pickTargets.push(bodyMesh);

      const tex = buildEditorialCardTexture(card, isDark);
      textures.push(tex);
      const faceMat = new THREE.MeshStandardMaterial({
        map: tex,
        metalness: 0.08,
        roughness: 0.58,
      });
      materials.push(faceMat);

      const frontFace = new THREE.Mesh(frontPlaneGeo, faceMat);
      frontFace.position.z = 0.048;
      frontFace.userData.cardIndex = idx;
      cardRoot.add(frontFace);
      pickTargets.push(frontFace);

      const backFace = new THREE.Mesh(frontPlaneGeo, faceMat);
      backFace.position.z = -0.048;
      backFace.rotation.y = Math.PI;
      cardRoot.add(backFace);

      group.add(cardRoot);
      cardGroups.push(cardRoot);
    });

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(pickTargets, false);
      if (hits.length > 0) {
        const hitIdx = hits[0].object.userData.cardIndex;
        if (typeof hitIdx === 'number') onSelectRef.current(hitIdx);
      }
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('click', onClick);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!visible || document.hidden) return;

      const t = (performance.now() - startTime) * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      group.rotation.y = pointer.x * 0.28 - 0.1 + (reducedMotion ? 0 : Math.sin(t * 0.45) * 0.03);
      group.rotation.x = -pointer.y * 0.16 + 0.03;
      pointerLamp.position.x = pointer.x * 3.5;
      pointerLamp.position.y = pointer.y * 2.4 + 0.5;

      const active = activeRef.current;
      cardGroups.forEach((cg, idx) => {
        const offset = idx - 1.5;
        const isFront = idx === active;
        const targetX = offset * 0.92 + (isFront ? 0 : offset * 0.12);
        const targetY =
          -Math.abs(offset) * 0.11 +
          (isFront ? 0.14 : 0) +
          (reducedMotion ? 0 : Math.sin(t * 0.95 + idx * 1.2) * 0.04);
        const targetZ = isFront ? 1.2 : -Math.abs(idx - active) * 0.48;
        const targetRotZ = -offset * 0.11;
        const targetRotY = isFront ? 0.03 : -offset * 0.12;

        cg.position.x += (targetX - cg.position.x) * 0.1;
        cg.position.y += (targetY - cg.position.y) * 0.1;
        cg.position.z += (targetZ - cg.position.z) * 0.1;
        cg.rotation.z += (targetRotZ - cg.rotation.z) * 0.1;
        cg.rotation.y += (targetRotY - cg.rotation.y) * 0.1;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('click', onClick);
      bevelGeo.dispose();
      frontPlaneGeo.dispose();
      envRT.dispose();
      textures.forEach((tx) => tx.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={hostRef}
      role="group"
      aria-label="Kartu 3D keahlian portofolio Nada Salsabilah"
      className="relative h-[430px] w-full sm:h-[500px]"
    />
  );
}
