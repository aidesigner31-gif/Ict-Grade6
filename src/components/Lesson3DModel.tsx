import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LessonModelType } from '../types/academy';

interface Lesson3DModelProps {
  modelType: LessonModelType;
  label: string;
  lang: 'ar' | 'en';
}

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const Lesson3DModel: React.FC<Lesson3DModelProps> = ({ modelType, label, lang }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = mount.clientWidth || 340;
    const height = mount.clientHeight || 260;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1b102d);
    scene.fog = new THREE.FogExp2(0x1b102d, 0.06);

    const camera = new THREE.PerspectiveCamera(44, width / Math.max(height, 1), 0.1, 80);
    camera.position.set(0, 2.1, 6.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }
    setWebglUnavailable(false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xf6dcff, 0x241438, 1.0);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight(0xfff4e8, 1.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.8);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const pinkMat = new THREE.MeshStandardMaterial({ color: 0xc2207f, roughness: 0.35, metalness: 0.25 });
    const skyMat = new THREE.MeshStandardMaterial({ color: 0x0096cc, roughness: 0.28, metalness: 0.35 });
    const grapeMat = new THREE.MeshStandardMaterial({ color: 0x7c52aa, roughness: 0.32, metalness: 0.3 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.2, metalness: 0.85 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfaf5ff, roughness: 0.55, metalness: 0.05 });

    const root = new THREE.Group();

    // Base pedestal grounded at y = -1.35
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.0, 0.22, 32), grapeMat);
    pedestal.position.y = -1.35;
    scene.add(pedestal);
    const trimRing = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.04, 10, 40), goldMat);
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.y = -1.24;
    scene.add(trimRing);

    if (modelType === 'network' || modelType === 'search') {
      const hub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 0), pinkMat);
      root.add(hub);
      const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.05, 10, 36), goldMat);
      orbitRing.rotation.x = Math.PI / 2.6;
      root.add(orbitRing);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const node = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), skyMat);
        node.position.set(Math.cos(a) * 1.55, Math.sin(a * 2) * 0.35, Math.sin(a) * 1.55);
        root.add(node);
        const link = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.5, 8), whiteMat);
        link.position.copy(node.position).multiplyScalar(0.5);
        link.lookAt(node.position);
        link.rotateX(Math.PI / 2);
        root.add(link);
      }
    } else if (modelType === 'vr' || modelType === 'gaming') {
      const visor = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.92, 0.95), whiteMat);
      const lens = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.56, 0.2), skyMat);
      lens.position.z = 0.44;
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.11, 10, 28, Math.PI * 1.35), pinkMat);
      strap.rotation.set(Math.PI / 2, 0, Math.PI * 0.82);
      const sideL = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.2, 16), goldMat);
      sideL.rotation.z = Math.PI / 2;
      sideL.position.set(-1.12, 0, 0);
      const sideR = sideL.clone();
      sideR.position.x = 1.12;
      root.add(visor, lens, strap, sideL, sideR);
    } else if (modelType === 'security' || modelType === 'shield') {
      const lockBody = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.4, 0.65), grapeMat);
      lockBody.position.y = -0.25;
      const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.13, 12, 24, Math.PI), goldMat);
      shackle.position.y = 0.45;
      const keyhole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 16), pinkMat);
      keyhole.rotation.x = Math.PI / 2;
      keyhole.position.set(0, -0.15, 0.34);
      const keySlot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.35, 0.16), pinkMat);
      keySlot.position.set(0, -0.42, 0.34);
      root.add(lockBody, shackle, keyhole, keySlot);
    } else if (modelType === 'cloud' || modelType === 'drive') {
      const puffs: Array<[number, number, number]> = [
        [-0.78, 0.05, 0.65],
        [0, 0.38, 0.88],
        [0.82, 0.04, 0.68],
      ];
      puffs.forEach(([x, y, r]) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 18), skyMat);
        puff.position.set(x, y, 0);
        root.add(puff);
      });
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.56, 0.92), whiteMat);
      base.position.y = -0.28;
      const arrowStem = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.5, 0.24), pinkMat);
      arrowStem.position.set(0, -0.65, 0.5);
      const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.4, 4), goldMat);
      arrowHead.position.set(0, -0.25, 0.5);
      root.add(base, arrowStem, arrowHead);
    } else if (modelType === 'stocks') {
      const heights = [0.7, 1.25, 1.0, 1.95];
      heights.forEach((bh, i) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, bh, 0.42), i === 3 ? goldMat : i % 2 === 0 ? pinkMat : skyMat);
        bar.position.set(-0.92 + i * 0.62, bh / 2 - 0.95, 0);
        root.add(bar);
      });
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 0.72), whiteMat);
      base.position.y = -0.95;
      root.add(base);
    } else if (modelType === 'html') {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.5, 0.2), grapeMat);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.22, 0.08), whiteMat);
      screen.position.z = 0.09;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.2, 0.1), pinkMat);
      bar.position.set(0, 0.52, 0.12);
      const leftAngle = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 8, 3), skyMat);
      leftAngle.position.set(-0.52, -0.08, 0.18);
      leftAngle.rotation.z = Math.PI;
      const rightAngle = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 8, 3), goldMat);
      rightAngle.position.set(0.52, -0.08, 0.18);
      root.add(frame, screen, bar, leftAngle, rightAngle);
    } else if (modelType === 'assistive') {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 1.2), whiteMat);
      root.add(pad);
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
          const dot = new THREE.Mesh(
            new THREE.SphereGeometry(0.11, 12, 12),
            (r + c) % 2 === 0 ? pinkMat : skyMat
          );
          dot.position.set(-0.72 + c * 0.48, 0.16, -0.26 + r * 0.52);
          root.add(dot);
        }
      }
      const arch = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.06, 10, 28, Math.PI), goldMat);
      arch.position.y = 0.12;
      root.add(arch);
    } else {
      const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.16, 1.3), whiteMat);
      laptopBase.position.y = -0.5;
      const laptopLid = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.3, 0.14), pinkMat);
      laptopLid.position.set(0, 0.14, -0.62);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(1.86, 1.08, 0.05), skyMat);
      screen.position.set(0, 0.14, -0.54);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.06, 10, 32), goldMat);
      ring.rotation.x = Math.PI / 2.4;
      root.add(laptopBase, laptopLid, screen, ring);
    }

    scene.add(root);

    let dragging = false;
    let prevX = 0;
    let targetRotY = 0;
    let frameId = 0;
    let disposed = false;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      targetRotY += (e.clientX - prevX) * 0.015;
      prevX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.cursor = 'grab';
    canvas.setAttribute('aria-label', label);
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (disposed || !mount) return;
      const nw = mount.clientWidth || 340;
      const nh = mount.clientHeight || 260;
      camera.aspect = nw / Math.max(nh, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!dragging) targetRotY += dt * 0.7;
      root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, 6, dt);
      root.position.y = Math.sin(clock.elapsedTime * 2) * 0.08;
      camera.lookAt(0, -0.1, 0);
      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      envTex.dispose();
      renderer.dispose();
    };
  }, [modelType, label]);

  return (
    <div className="relative w-full h-full min-h-[240px] rounded-2xl overflow-hidden bg-[#1b102d]">
      <div ref={mountRef} className="w-full h-full" />
      {webglUnavailable && <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 p-5 text-center text-white">
        {lang === 'ar' ? 'العرض ثلاثي الأبعاد غير متاح على متصفحك.' : '3D is unavailable in this browser.'}
      </p>}
    </div>
  );
};
