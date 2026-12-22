import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CORE_DISCIPLINES, type DisciplineCard } from '../data/vault';

interface ThreeCardStageProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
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

/**
 * Procedural Studio-Crypt Equirectangular Environment Probe so metallic gold/iron
 * bevels reflect real warm candlelight & turquoise sky highlights instead of pitch black!
 */
function buildCryptEnvironment(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  // Ambient sphere base
  const envSphere = new THREE.Mesh(
    new THREE.SphereGeometry(20, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0x162426, side: THREE.BackSide })
  );
  envScene.add(envSphere);

  // Bright warm antique-gold studio softboxes (create gleaming specular highlights on gold bevels!)
  const panels: Array<{ pos: [number, number, number]; scale: [number, number, number]; color: number }> = [
    { pos: [6, 5, 7], scale: [6, 3.5, 1], color: 0xfff0c8 },
    { pos: [-7, 6, 4], scale: [7, 4, 1], color: 0x7ef0e8 },
    { pos: [0, -6, 6], scale: [8, 3, 1], color: 0xe68442 },
    { pos: [-4, 1, 9], scale: [2.5, 8, 1], color: 0xf4d898 },
    { pos: [7, -2, 3], scale: [4, 5, 1], color: 0xc8a24e },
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

  const rt = pmrem.fromScene(envScene, 0.04);
  panelGeo.dispose();
  envSphere.geometry.dispose();
  (envSphere.material as THREE.Material).dispose();
  panelMats.forEach((m) => m.dispose());
  pmrem.dispose();
  return rt;
}

/**
 * Draws a museum-grade physical collectible/editorial card texture combining:
 * - Full-color painted artwork inset in the upper 62%
 * - Ornate gold-foil inlaid guilloche frame, corner diamonds, and crisp Cinzel/Garamond typography
 * - Matching roughnessMap so gold foil gleams brightly while oil painting stays rich satin
 */
function buildPaintedCardMaps(card: DisciplineCard, artImg?: HTMLImageElement) {
  const W = 640;
  const H = 900;

  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = W;
  diffCanvas.height = H;
  const ctx = diffCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = W;
  roughCanvas.height = H;
  const rctx = roughCanvas.getContext('2d')!;

  // Matte-satin default roughness
  rctx.fillStyle = '#a8a8a8';
  rctx.fillRect(0, 0, W, H);

  // Rich dark velvet/obsidian plate backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1e1914');
  bg.addColorStop(0.65, '#120e0b');
  bg.addColorStop(1, '#090706');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Painted artwork window (top 64% of card, crisp museum print framing)
  const artX = 36;
  const artY = 76;
  const artW = W - 72;
  const artH = 515;

  if (artImg && artImg.complete && artImg.naturalWidth > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(artX, artY, artW, artH);
    ctx.clip();

    // Cover-crop the painted artwork neatly
    const scale = Math.max(artW / artImg.naturalWidth, artH / artImg.naturalHeight);
    const dw = artImg.naturalWidth * scale;
    const dh = artImg.naturalHeight * scale;
    const dx = artX + (artW - dw) / 2;
    const dy = artY + (artH - dh) * 0.22;
    ctx.drawImage(artImg, dx, dy, dw, dh);

    // Subtle painterly edge vignette inside the art window
    const vig = ctx.createLinearGradient(0, artY, 0, artY + artH);
    vig.addColorStop(0, 'rgba(10, 9, 8, 0.25)');
    vig.addColorStop(0.55, 'rgba(10, 9, 8, 0.0)');
    vig.addColorStop(1, 'rgba(10, 9, 8, 0.82)');
    ctx.fillStyle = vig;
    ctx.fillRect(artX, artY, artW, artH);
    ctx.restore();
  } else {
    const fallback = ctx.createRadialGradient(W / 2, artY + artH * 0.45, 30, W / 2, artY + artH * 0.45, 320);
    fallback.addColorStop(0, `${card.color}88`);
    fallback.addColorStop(1, '#120f0c');
    ctx.fillStyle = fallback;
    ctx.fillRect(artX, artY, artW, artH);
  }

  // Glossy gold-foil borders (painted bright on diffuse + dark/glossy on roughnessMap!)
  const drawFoilRect = (x: number, y: number, w: number, h: number, lw: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.strokeRect(x, y, w, h);

    rctx.strokeStyle = '#1e1e1e';
    rctx.lineWidth = lw + 2;
    rctx.strokeRect(x, y, w, h);
  };

  drawFoilRect(18, 18, W - 36, H - 36, 4, '#e6c887');
  drawFoilRect(28, 28, W - 56, H - 56, 1.5, 'rgba(230, 200, 135, 0.55)');
  drawFoilRect(artX, artY, artW, artH, 2.2, '#c8a24e');

  // Top Header Strip: Discipline index + glowing metal diamond
  ctx.fillStyle = '#f2dcb0';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(card.tag, 42, 54);

  ctx.save();
  ctx.translate(W - 52, 48);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = card.color;
  ctx.fillRect(-8, -8, 16, 16);
  ctx.strokeStyle = '#f8e6bd';
  ctx.lineWidth = 2;
  ctx.strokeRect(-8, -8, 16, 16);
  ctx.restore();

  // Center-Bottom Gilded Monogram Medallion straddling art frame bottom edge
  ctx.save();
  ctx.translate(W / 2, artY + artH);
  ctx.fillStyle = '#120e0b';
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e6c887';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  ctx.fillStyle = '#f5e2b8';
  ctx.font = '600 24px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', 0, 2);
  ctx.restore();

  // Crisp High-Contrast Editorial Plaque Text below artwork
  ctx.fillStyle = '#f6efe0';
  ctx.font = '500 32px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(card.title.toUpperCase(), W / 2, 668);

  ctx.fillStyle = '#e6c887';
  ctx.font = 'italic 26px "Playfair Display", Georgia, serif';
  ctx.fillText(card.subtitle, W / 2, 712);

  // Thin divider rule
  ctx.strokeStyle = 'rgba(230, 200, 135, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(84, 748);
  ctx.lineTo(W - 84, 748);
  ctx.stroke();

  // Stack & Experience Footer
  ctx.fillStyle = '#c9bda3';
  ctx.font = '400 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(card.engraving, W / 2, 788);

  ctx.fillStyle = '#e6c887';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(card.experience.toUpperCase(), W / 2, 830);

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  return { map, roughnessMap };
}

/**
 * Museum-Grade PMREM Environment-Lit Three.js 3D Fanned Portfolio Cards
 * with painted art plates, glossy gold-foil inlay, pointer-projected raking light & 3D dust.
 */
export function ThreeCardStage({ activeIndex, onSelectIndex }: ThreeCardStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(activeIndex);
  activeRef.current = activeIndex;
  const onSelectRef = useRef(onSelectIndex);
  onSelectRef.current = onSelectIndex;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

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
    const envRT = buildCryptEnvironment(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(
      33,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      40
    );
    camera.position.set(0, 0.08, 8.1);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.appendChild(renderer.domElement);

    // Rich Balanced Studio + Teal Sky + Warm Candle Lighting
    const ambient = new THREE.AmbientLight(0xdbe8e6, 0.9);
    scene.add(ambient);

    const rimTeal = new THREE.DirectionalLight(0x7beee6, 2.2);
    rimTeal.position.set(-4.5, 5.4, 2.2);
    scene.add(rimTeal);

    const emberBounce = new THREE.PointLight(0xe07b39, 2.8, 16);
    emberBounce.position.set(1.2, -3.8, 3.6);
    scene.add(emberBounce);

    const candleKey = new THREE.PointLight(0xffe7b8, 3.4, 18);
    candleKey.position.set(2.5, 2.8, 5.2);
    scene.add(candleKey);

    const pointerLamp = new THREE.PointLight(0xfff0cc, 3.6, 14);
    pointerLamp.position.set(0, 0.5, 4.4);
    scene.add(pointerLamp);

    // 4 Beveled Physical 3D Art Cards
    const group = new THREE.Group();
    scene.add(group);

    const cardW = 2.16;
    const cardH = 3.04;
    const shape = createRoundedCardShape(cardW, cardH, 0.075);
    const bevelGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.024,
      bevelSize: 0.022,
      bevelSegments: 3,
    });
    bevelGeo.center();

    const frontPlaneGeo = new THREE.PlaneGeometry(cardW - 0.05, cardH - 0.05);

    const textures: THREE.Texture[] = [];
    const materials: THREE.Material[] = [];
    const faceMaterials: THREE.MeshStandardMaterial[] = [];
    const cardGroups: THREE.Group[] = [];
    const pickTargets: THREE.Mesh[] = [];

    CORE_DISCIPLINES.forEach((card, idx) => {
      const cardRoot = new THREE.Group();

      // Brushed gilded metallic chassis & beveled edge
      const bodyMat = new THREE.MeshStandardMaterial({
        color: card.metalHex,
        metalness: 0.88,
        roughness: 0.24,
        envMapIntensity: 1.45,
      });
      materials.push(bodyMat);

      const bodyMesh = new THREE.Mesh(bevelGeo, bodyMat);
      bodyMesh.userData.cardIndex = idx;
      cardRoot.add(bodyMesh);
      pickTargets.push(bodyMesh);

      const initialMaps = buildPaintedCardMaps(card);
      textures.push(initialMaps.map, initialMaps.roughnessMap);

      const faceMat = new THREE.MeshStandardMaterial({
        map: initialMaps.map,
        roughnessMap: initialMaps.roughnessMap,
        metalness: 0.22,
        roughness: 0.72,
        envMapIntensity: 1.15,
      });
      materials.push(faceMat);
      faceMaterials.push(faceMat);

      const frontFace = new THREE.Mesh(frontPlaneGeo, faceMat);
      frontFace.position.z = 0.056;
      frontFace.userData.cardIndex = idx;
      cardRoot.add(frontFace);
      pickTargets.push(frontFace);

      const backFace = new THREE.Mesh(frontPlaneGeo, faceMat);
      backFace.position.z = -0.056;
      backFace.rotation.y = Math.PI;
      cardRoot.add(backFace);

      group.add(cardRoot);
      cardGroups.push(cardRoot);

      // Asynchronously load the painted artwork & upgrade the card's CanvasTexture crisply!
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (disposed) return;
        const upgraded = buildPaintedCardMaps(card, img);
        textures.push(upgraded.map, upgraded.roughnessMap);
        faceMat.map = upgraded.map;
        faceMat.roughnessMap = upgraded.roughnessMap;
        faceMat.needsUpdate = true;
      };
      img.src = card.image;
    });

    // Subtle 3D Golden Dust Motes floating around the card fan
    const dustCount = 65;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 7.8;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 3.6 + 1.4;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xf4dca0,
      size: 0.036,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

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
    let disposed = false;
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

      group.rotation.y = pointer.x * 0.32 - 0.12 + (reducedMotion ? 0 : Math.sin(t * 0.5) * 0.035);
      group.rotation.x = -pointer.y * 0.18 + 0.04;

      pointerLamp.position.x = pointer.x * 3.8;
      pointerLamp.position.y = pointer.y * 2.6 + 0.4;
      candleKey.intensity = reducedMotion
        ? 3.4
        : 3.3 + Math.sin(t * 5.8) * 0.2 + Math.sin(t * 13.1) * 0.1;

      const active = activeRef.current;
      cardGroups.forEach((cg, idx) => {
        const offsetFromCenter = idx - 1.5;
        const isFront = idx === active;
        const targetX = offsetFromCenter * 0.92 + (isFront ? 0 : offsetFromCenter * 0.12);
        const targetY =
          -Math.abs(offsetFromCenter) * 0.12 +
          (isFront ? 0.16 : 0) +
          (reducedMotion ? 0 : Math.sin(t * 1.05 + idx * 1.3) * 0.045);
        const targetZ = isFront ? 1.25 : -Math.abs(idx - active) * 0.48;
        const targetRotZ = -offsetFromCenter * 0.13;
        const targetRotY = isFront ? 0.04 : -offsetFromCenter * 0.14;

        cg.position.x += (targetX - cg.position.x) * 0.1;
        cg.position.y += (targetY - cg.position.y) * 0.1;
        cg.position.z += (targetZ - cg.position.z) * 0.1;
        cg.rotation.z += (targetRotZ - cg.rotation.z) * 0.1;
        cg.rotation.y += (targetRotY - cg.rotation.y) * 0.1;
      });

      if (!reducedMotion) {
        dust.rotation.y = t * 0.03;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('click', onClick);
      bevelGeo.dispose();
      frontPlaneGeo.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      envRT.dispose();
      textures.forEach((tx) => tx.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      role="group"
      aria-label="Interactive Three.js 3D portfolio showcase cards"
      className="relative h-[440px] w-full sm:h-[520px]"
    />
  );
}
