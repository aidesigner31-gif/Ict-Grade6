import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Award, ChevronDown, ChevronUp, FileCheck2, Sparkles } from 'lucide-react';
import { Language, Lesson, LessonProgress, QuizQuestion } from '../types/academy';
import { UI_COPY, t } from '../data/translations';
import { getLessonCompletionPct } from '../utils/storage';

interface World3DViewProps {
  lang: Language;
  lessons: Lesson[];
  lessonProgress: Record<number, LessonProgress>;
  onOpenLesson: (lessonId: number) => void;
  onOpenGames: () => void;
  onOpenExams: () => void;
  onReward: (stars: number, xp: number) => void;
  onSfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

type CameraZone = 'overview' | 'unit1' | 'unit2' | 'games' | 'exams';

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

function shuffleOpts(opts: Array<{ ar: string; en: string }>, correctIdx: number) {
  const pairs = opts.map((text, idx) => ({ text, isCorrect: idx === correctIdx }));
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return {
    opts: pairs.map((p) => p.text),
    ans: pairs.findIndex((p) => p.isCorrect),
  };
}

export const World3DView: React.FC<World3DViewProps> = ({
  lang,
  lessons,
  lessonProgress,
  onOpenLesson,
  onOpenGames,
  onOpenExams,
  onReward,
  onSfx,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const cameraZoneRef = useRef<CameraZone>('overview');
  const [activeZone, setActiveZone] = useState<CameraZone>('overview');
  const [robotMsg, setRobotMsg] = useState<string>('');
  const [dockOpen, setDockOpen] = useState(true);

  const [treasure, setTreasure] = useState<{
    lessonTitle: { ar: string; en: string };
    item: QuizQuestion;
    shuffled: ReturnType<typeof shuffleOpts>;
    chosen: number | null;
  } | null>(null);

  const callbacksRef = useRef({ onOpenLesson, onOpenGames, onOpenExams, onSfx });
  callbacksRef.current = { onOpenLesson, onOpenGames, onOpenExams, onSfx };

  const zoneLabel = (zone: CameraZone) => {
    if (zone === 'unit1') return t(UI_COPY.world.zoneUnit1, lang);
    if (zone === 'unit2') return t(UI_COPY.world.zoneUnit2, lang);
    if (zone === 'games') return t(UI_COPY.world.zoneGames, lang);
    if (zone === 'exams') return t(UI_COPY.world.zoneExams, lang);
    return t(UI_COPY.world.zoneOverview, lang);
  };

  const focusZone = (zone: CameraZone) => {
    cameraZoneRef.current = zone;
    setActiveZone(zone);
    onSfx('click');
    if (zone === 'unit1') setRobotMsg(t(UI_COPY.world.robotUnit1, lang));
    else if (zone === 'unit2') setRobotMsg(t(UI_COPY.world.robotUnit2, lang));
    else if (zone === 'games') setRobotMsg(t(UI_COPY.world.robotGames, lang));
    else if (zone === 'exams') setRobotMsg(t(UI_COPY.world.robotExams, lang));
    else setRobotMsg(t(UI_COPY.world.robotWelcome, lang));
  };

  const openRandomTreasure = () => {
    onSfx('click');
    const lesson = lessons[Math.floor(Math.random() * lessons.length)];
    const pool = [...lesson.quiz, ...lesson.frequentQuestions];
    const item = pool[Math.floor(Math.random() * pool.length)];
    setTreasure({
      lessonTitle: lesson.title,
      item,
      shuffled: shuffleOpts(item.opts, item.ans),
      chosen: null,
    });
  };

  const openRandomTreasureRef = useRef(openRandomTreasure);
  openRandomTreasureRef.current = openRandomTreasure;

  useEffect(() => {
    setRobotMsg(t(UI_COPY.world.robotWelcome, lang));
  }, [lang]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = mount.clientWidth || 720;
    const height = mount.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x160f2b);
    scene.fog = new THREE.FogExp2(0x160f2b, 0.015);

    const camera = new THREE.PerspectiveCamera(46, width / Math.max(height, 1), 0.1, 200);
    camera.position.set(6, 15, 25);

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
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Lighting rig (warm key + cool sky/ground fill + accent rim)
    const hemi = new THREE.HemisphereLight(0xecd4ff, 0x1c1230, 1.0);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5ea, 1.35);
    keyLight.position.set(16, 26, 14);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -26;
    keyLight.shadow.camera.right = 26;
    keyLight.shadow.camera.top = 26;
    keyLight.shadow.camera.bottom = -26;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const pinkPt = new THREE.PointLight(0xc2207f, 2.2, 34);
    pinkPt.position.set(-10, 6, -2);
    scene.add(pinkPt);

    const skyPt = new THREE.PointLight(0x0096cc, 2.2, 34);
    skyPt.position.set(10, 6, -2);
    scene.add(skyPt);

    const goldPt = new THREE.PointLight(0xf59e0b, 1.8, 22);
    goldPt.position.set(0, 5, 11);
    scene.add(goldPt);

    // Terrain extending into fog so there is no floating slab
    const outerTerrain = new THREE.Mesh(
      new THREE.CylinderGeometry(85, 85, 0.8, 48),
      new THREE.MeshStandardMaterial({ color: 0x1b1233, roughness: 0.9, metalness: 0.05 })
    );
    outerTerrain.position.y = -0.62;
    scene.add(outerTerrain);

    const plazaBase = new THREE.Mesh(
      new THREE.CylinderGeometry(24, 25.5, 0.5, 48),
      new THREE.MeshStandardMaterial({ color: 0x261844, roughness: 0.72, metalness: 0.15 })
    );
    plazaBase.position.y = -0.25;
    plazaBase.receiveShadow = true;
    scene.add(plazaBase);

    const grid = new THREE.GridHelper(44, 22, 0xc2207f, 0x3b255e);
    grid.position.y = 0.02;
    scene.add(grid);

    // Instanced starfield
    const starGeo = new THREE.SphereGeometry(0.18, 6, 6);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xf8dcff });
    const stars = new THREE.InstancedMesh(starGeo, starMat, 180);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 180; i++) {
      dummy.position.set((Math.random() - 0.5) * 110, Math.random() * 38 + 12, (Math.random() - 0.5) * 110);
      const s = 0.6 + Math.random() * 1.1;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      stars.setMatrixAt(i, dummy.matrix);
    }
    stars.computeBoundingSphere();
    scene.add(stars);

    // Stylized perimeter trees/pillars framing the outdoor plaza
    const treeCount = 16;
    for (let i = 0; i < treeCount; i++) {
      const ang = (i / treeCount) * Math.PI * 2;
      if (Math.abs(Math.sin(ang)) < 0.22 && Math.cos(ang) > 0) continue; // keep front open
      const tx = Math.sin(ang) * 23;
      const tz = Math.cos(ang) * 23;
      const tree = new THREE.Group();
      tree.position.set(tx, 0, tz);
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.34, 2.0, 8),
        new THREE.MeshStandardMaterial({ color: 0x4b2f58, roughness: 0.85 })
      );
      trunk.position.y = 1.0;
      const crown = new THREE.Mesh(
        new THREE.ConeGeometry(1.35, 3.0, 7),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x3b2868 : 0x26486e, roughness: 0.65 })
      );
      crown.position.y = 3.1;
      tree.add(trunk, crown);
      scene.add(tree);
    }

    const interactives: THREE.Object3D[] = [];

    // Unit 1: Tech & Networks Tower (composite multi-part)
    const u1Group = new THREE.Group();
    u1Group.position.set(-10.5, 0, -4);
    const u1Plinth = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.8, 7.2), new THREE.MeshStandardMaterial({ color: 0xf8eef8, roughness: 0.5 }));
    u1Plinth.position.y = 0.4;
    const u1Body = new THREE.Mesh(new THREE.BoxGeometry(5.2, 8.2, 5.2), new THREE.MeshStandardMaterial({ color: 0xc2207f, roughness: 0.35, metalness: 0.35 }));
    u1Body.position.y = 4.9;
    u1Body.castShadow = !isSoftwareGl;
    const u1Trim = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.5, 5.8), new THREE.MeshStandardMaterial({ color: 0xf080c0, roughness: 0.3, metalness: 0.4 }));
    u1Trim.position.y = 8.9;
    const u1Orb = new THREE.Mesh(new THREE.OctahedronGeometry(1.9, 0), new THREE.MeshStandardMaterial({ color: 0xf7c7e2, emissive: 0x6a1145, roughness: 0.2, metalness: 0.65 }));
    u1Orb.position.y = 11.1;
    const u1Ring = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.14, 10, 28), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.2, metalness: 0.85 }));
    u1Ring.position.y = 11.1;
    u1Ring.rotation.x = Math.PI / 2.2;
    u1Group.add(u1Plinth, u1Body, u1Trim, u1Orb, u1Ring);
    u1Group.userData = { type: 'unit', unit: 1 };
    scene.add(u1Group);
    interactives.push(u1Group);

    // Unit 2: Cyber Safety Fortress (composite multi-part)
    const u2Group = new THREE.Group();
    u2Group.position.set(10.5, 0, -4);
    const u2Plinth = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 5.1, 0.8, 8), new THREE.MeshStandardMaterial({ color: 0xf8eef8, roughness: 0.5 }));
    u2Plinth.position.y = 0.4;
    const u2Body = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.7, 7.8, 6), new THREE.MeshStandardMaterial({ color: 0x0096cc, roughness: 0.32, metalness: 0.4 }));
    u2Body.position.y = 4.7;
    u2Body.castShadow = !isSoftwareGl;
    const u2Crown = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.1, 0.8, 6), new THREE.MeshStandardMaterial({ color: 0x7c52aa, roughness: 0.3, metalness: 0.45 }));
    u2Crown.position.y = 8.9;
    const u2Shield = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.28, 12, 24), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x004466, roughness: 0.25, metalness: 0.6 }));
    u2Shield.position.y = 10.6;
    u2Group.add(u2Plinth, u2Body, u2Crown, u2Shield);
    u2Group.userData = { type: 'unit', unit: 2 };
    scene.add(u2Group);
    interactives.push(u2Group);

    // Game Island (Back center)
    const gameIsland = new THREE.Group();
    gameIsland.position.set(0, 0, -12.5);
    const gBase = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.9, 1.0, 20), new THREE.MeshStandardMaterial({ color: 0x7c52aa, roughness: 0.4 }));
    gBase.position.y = 0.5;
    const gStem = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 1.8, 16), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.2 }));
    gStem.position.y = 1.9;
    const gCup = new THREE.Mesh(new THREE.ConeGeometry(1.75, 2.8, 6), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0x6b3500, metalness: 0.8, roughness: 0.22 }));
    gCup.rotation.x = Math.PI;
    gCup.position.y = 3.9;
    gameIsland.add(gBase, gStem, gCup);
    gameIsland.userData = { type: 'games' };
    scene.add(gameIsland);
    interactives.push(gameIsland);

    // Final Exams Monument (Front center-north plaza)
    const examsMonument = new THREE.Group();
    examsMonument.position.set(0, 0, 10.5);
    const eBase = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 0.5, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 }));
    eBase.position.y = 0.25;
    const ePillar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 1.2), new THREE.MeshStandardMaterial({ color: 0xc2207f, roughness: 0.35, metalness: 0.3 }));
    ePillar.position.y = 1.6;
    const eBookL = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 1.7), new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.5 }));
    eBookL.position.set(-0.6, 3.1, 0);
    eBookL.rotation.z = 0.28;
    const eBookR = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 1.7), new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.5 }));
    eBookR.position.set(0.6, 3.1, 0);
    eBookR.rotation.z = -0.28;
    const eStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0x78350f, metalness: 0.85, roughness: 0.2 }));
    eStar.position.y = 4.35;
    examsMonument.add(eBase, ePillar, eBookL, eBookR, eStar);
    examsMonument.userData = { type: 'exams' };
    scene.add(examsMonument);
    interactives.push(examsMonument);

    // 12 Lesson Portals
    lessons.forEach((lesson, idx) => {
      const isU1 = lesson.unit === 1;
      const localIdx = isU1 ? idx : idx - 6;
      const angle = (localIdx / 5) * Math.PI * 0.9 - Math.PI * 0.45;
      const cx = isU1 ? -10.5 : 10.5;
      const cz = -2;
      const r = 6.7;
      const px = cx + Math.sin(angle) * r;
      const pz = cz + Math.cos(angle) * r + 3.2;

      const pGroup = new THREE.Group();
      pGroup.position.set(px, 0, pz);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.92, 0.36, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 }));
      ped.position.y = 0.18;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.92, 0.15, 12, 28),
        new THREE.MeshStandardMaterial({
          color: isU1 ? 0xf080c0 : 0x38bdf8,
          emissive: isU1 ? 0x6e1046 : 0x003c5a,
          roughness: 0.25,
          metalness: 0.55,
        })
      );
      ring.position.y = 1.55;
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0x713f12, roughness: 0.2 })
      );
      core.position.y = 1.55;
      pGroup.add(ped, ring, core);
      pGroup.userData = { type: 'lesson', lessonId: lesson.id, lessonTitle: lesson.title };
      scene.add(pGroup);
      interactives.push(pGroup);
    });

    // 3 Treasure Chests
    const chestCoords: Array<[number, number]> = [
      [-3.2, 6.2],
      [3.4, 6.2],
      [0, -3.5],
    ];
    chestCoords.forEach(([x, z], idx) => {
      const chest = new THREE.Group();
      chest.position.set(x, 0, z);
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 0.95), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.55 }));
      box.position.y = 0.425;
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.24, 1.02), new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0x713f12, roughness: 0.22, metalness: 0.78 }));
      lid.position.y = 0.88;
      chest.add(box, lid);
      chest.userData = { type: 'treasure', idx };
      scene.add(chest);
      interactives.push(chest);
    });

    // Guide Robot "Bito"
    const robot = new THREE.Group();
    robot.position.set(-2.2, 1.5, 2.2);
    const rBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 0.7, 8, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 }));
    const rHead = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.72, 0.78), new THREE.MeshStandardMaterial({ color: 0x0096cc, roughness: 0.25, metalness: 0.3 }));
    rHead.position.y = 1.05;
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15 });
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), eyeMat);
    eyeL.position.set(-0.22, 1.08, 0.41);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.22;
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0xc2207f }));
    ant.position.y = 1.6;
    const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706 }));
    antTip.position.y = 1.85;
    robot.add(rBody, rHead, eyeL, eyeR, ant, antTip);
    scene.add(robot);

    // Student Avatar
    const student = new THREE.Group();
    student.position.set(2.2, 0, 2.2);
    const sTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 1.1, 12), new THREE.MeshStandardMaterial({ color: 0xc2207f, roughness: 0.4 }));
    sTorso.position.y = 0.75;
    const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.55 }));
    sHead.position.y = 1.72;
    student.add(sTorso, sHead);
    scene.add(student);

    // Controls state
    let orbitAngle = 0.22;
    let orbitRadius = 27;
    let orbitHeight = 14.5;
    const lookTarget = new THREE.Vector3(0, 2, 0);
    const desiredLook = new THREE.Vector3(0, 2, 0);
    let dragging = false;
    let dragDist = 0;
    let prevX = 0;
    let prevY = 0;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const applyZonePreset = (zone: CameraZone) => {
      if (zone === 'unit1') {
        desiredLook.set(-10.5, 3, -2);
        orbitRadius = 18;
        orbitAngle = -0.35;
        orbitHeight = 11.5;
      } else if (zone === 'unit2') {
        desiredLook.set(10.5, 3, -2);
        orbitRadius = 18;
        orbitAngle = 0.35;
        orbitHeight = 11.5;
      } else if (zone === 'games') {
        desiredLook.set(0, 2.2, -12.5);
        orbitRadius = 14;
        orbitAngle = 0;
        orbitHeight = 9.5;
      } else if (zone === 'exams') {
        desiredLook.set(0, 2.2, 10.5);
        orbitRadius = 13;
        orbitAngle = 0.25;
        orbitHeight = 8.5;
      } else {
        desiredLook.set(0, 2, 0);
        orbitRadius = 27;
        orbitAngle = 0.22;
        orbitHeight = 14.5;
      }
    };

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.cursor = 'grab';
    canvas.style.display = 'block';

    const onDown = (e: PointerEvent) => {
      dragging = true;
      dragDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragDist += Math.hypot(dx, dy);
      orbitAngle -= dx * 0.007;
      orbitHeight = Math.max(5.5, Math.min(25, orbitHeight + dy * 0.06));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (dragDist < 8) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactives, true);
        if (hits.length > 0) {
          let obj: THREE.Object3D | null = hits[0].object;
          while (obj && !obj.userData?.type) obj = obj.parent;
          if (obj?.userData) {
            const d = obj.userData;
            if (d.type === 'lesson') {
              callbacksRef.current.onSfx('click');
              callbacksRef.current.onOpenLesson(d.lessonId as number);
            } else if (d.type === 'unit') {
              const nextZ: CameraZone = d.unit === 1 ? 'unit1' : 'unit2';
              cameraZoneRef.current = nextZ;
              setActiveZone(nextZ);
              applyZonePreset(nextZ);
              callbacksRef.current.onSfx('click');
            } else if (d.type === 'games') {
              callbacksRef.current.onSfx('click');
              callbacksRef.current.onOpenGames();
            } else if (d.type === 'exams') {
              callbacksRef.current.onSfx('click');
              callbacksRef.current.onOpenExams();
            } else if (d.type === 'treasure') {
              openRandomTreasureRef.current();
            }
          }
        }
      }
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      orbitRadius = Math.max(11, Math.min(38, orbitRadius + e.deltaY * 0.02));
    };

    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    const onResize = () => {
      if (disposed || !mount) return;
      const nw = mount.clientWidth || 720;
      const nh = mount.clientHeight || 500;
      camera.aspect = nw / Math.max(nh, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    let lastZone: CameraZone = cameraZoneRef.current;
    let frameId = 0;
    let disposed = false;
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
      const elapsed = clock.elapsedTime;

      if (cameraZoneRef.current !== lastZone) {
        lastZone = cameraZoneRef.current;
        applyZonePreset(lastZone);
      }

      robot.position.y = 1.55 + Math.sin(elapsed * 2.4) * 0.22;
      robot.rotation.y = Math.sin(elapsed * 1.1) * 0.35;
      student.rotation.y = elapsed * 0.45;
      u1Orb.rotation.y = elapsed * 0.8;
      u1Ring.rotation.z = elapsed * 0.5;
      u2Shield.rotation.y = elapsed * 0.7;
      eStar.rotation.y = elapsed * 0.9;
      eStar.position.y = 4.35 + Math.sin(elapsed * 2.2) * 0.16;

      interactives.forEach((o, i) => {
        if (o.userData?.type === 'lesson' && o.children[1]) {
          o.children[1].rotation.y = elapsed + i * 0.4;
        }
        if (o.userData?.type === 'treasure') {
          o.rotation.y = Math.sin(elapsed + i) * 0.2;
        }
      });

      lookTarget.x = THREE.MathUtils.damp(lookTarget.x, desiredLook.x, 5, dt);
      lookTarget.y = THREE.MathUtils.damp(lookTarget.y, desiredLook.y, 5, dt);
      lookTarget.z = THREE.MathUtils.damp(lookTarget.z, desiredLook.z, 5, dt);

      const desX = lookTarget.x + Math.sin(orbitAngle) * orbitRadius;
      const desZ = lookTarget.z + Math.cos(orbitAngle) * orbitRadius;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, desX, 5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, orbitHeight, 5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, desZ, 5, dt);
      camera.lookAt(lookTarget);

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
      canvas.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      envTex.dispose();
      renderer.dispose();
    };
  }, [lessons]);

  const answerTreasure = (idx: number) => {
    if (!treasure || treasure.chosen !== null) return;
    const isOk = idx === treasure.shuffled.ans;
    setTreasure({ ...treasure, chosen: idx });
    if (isOk) {
      onSfx('win');
      onReward(3, 40);
    } else {
      onSfx('bad');
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* 3D Canvas Stage */}
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden bg-[#160f2b] shadow-[0_10px_28px_rgb(194_32_127_/_0.26)]" style={{ height: webglUnavailable ? 165 : undefined }}>
          <div ref={mountRef} className={webglUnavailable ? "h-full w-full" : "w-full h-[460px] sm:h-[520px]"} />

          {/* Minimal Top Overlay (no backdrop-blur over WebGL) */}
          {!webglUnavailable && <div className="absolute top-4 inset-x-4 flex flex-wrap items-start justify-between gap-2 pointer-events-none">
            <div className="bg-white/95 text-[#2e1a28] rounded-2xl px-4 py-2.5 shadow-lg max-w-sm pointer-events-auto text-sm leading-snug">
              <div className="text-xs font-bold text-[#c2207f] mb-0.5">{t(UI_COPY.world.robotName, lang)}</div>
              <div className="font-semibold">{robotMsg}</div>
            </div>
            <div className="bg-[#15803d] text-white rounded-full px-3.5 py-1.5 text-xs font-bold shadow pointer-events-auto whitespace-nowrap">
              {zoneLabel(activeZone)}
            </div>
          </div>}

          {webglUnavailable && (
            <div className="absolute inset-x-5 top-1/2 -translate-y-1/2 rounded-2xl bg-white/95 px-5 py-4 text-center font-bold text-[#2e1a28]">
              {lang === 'ar' ? 'العرض ثلاثي الأبعاد غير متاح على متصفحك. يمكنك فتح الدروس والألعاب والاختبارات من القائمة.' : '3D is unavailable in this browser. You can still open lessons, games, and exams from the menu.'}
            </div>
          )}

          {/* Collapsible Bottom Control Dock */}
          {!webglUnavailable && <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 max-w-[94%] z-10">
            <button
              type="button"
              onClick={() => setDockOpen((v) => !v)}
              className="bg-[#2e1a28]/95 text-white text-xs font-bold px-3.5 py-1 rounded-full inline-flex items-center gap-1 hover:bg-[#c2207f] transition-colors whitespace-nowrap"
            >
              {dockOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
              <span>{dockOpen ? t(UI_COPY.world.hideControls, lang) : t(UI_COPY.world.showControls, lang)}</span>
            </button>
            {dockOpen && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 bg-[#2e1a28]/95 px-2.5 py-2 rounded-2xl shadow-xl">
                <button type="button" onClick={() => focusZone('unit1')} className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#c2207f] text-white hover:opacity-90 transition whitespace-nowrap">
                  {t(UI_COPY.world.zoneUnit1, lang)}
                </button>
                <button type="button" onClick={() => focusZone('unit2')} className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#0096cc] text-white hover:opacity-90 transition whitespace-nowrap">
                  {t(UI_COPY.world.zoneUnit2, lang)}
                </button>
                <button type="button" onClick={() => focusZone('games')} className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#7c52aa] text-white hover:opacity-90 transition whitespace-nowrap">
                  {t(UI_COPY.world.zoneGames, lang)}
                </button>
                <button type="button" onClick={() => focusZone('exams')} className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#d96a00] text-white hover:opacity-90 transition whitespace-nowrap">
                  {t(UI_COPY.world.zoneExams, lang)}
                </button>
                <button type="button" onClick={() => focusZone('overview')} className="px-3 py-1.5 rounded-full text-xs font-bold bg-white text-[#2e1a28] hover:bg-[#f8eef8] transition whitespace-nowrap">
                  {t(UI_COPY.world.zoneOverview, lang)}
                </button>
              </div>
            )}
          </div>}
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="sticker-card-sky p-5">
            <h2 className="text-lg font-extrabold text-[#2e1a28] m-0">{t(UI_COPY.world.portalsTitle, lang)}</h2>
            <p className="text-sm text-[#604868] mt-1 mb-3">{webglUnavailable ? (lang === 'ar' ? 'اختَر أي درس من القائمة.' : 'Choose any lesson from the list.') : t(UI_COPY.world.portalsDesc, lang)}</p>
            <div className="space-y-1.5 max-h-[290px] overflow-y-auto pe-1">
              {lessons.map((l) => {
                const pct = getLessonCompletionPct(lessonProgress[l.id]);
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onOpenLesson(l.id)}
                    className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#f8eef8] hover:bg-[#f2e2f3] text-[#2e1a28] text-sm font-bold transition text-start cursor-pointer"
                  >
                    <span className="truncate">
                      {lang === 'ar' ? `و${l.unit} · د${l.num}: ` : `U${l.unit} · L${l.num}: `}
                      {t(l.title, lang)}
                    </span>
                    <span
                      className={`text-xs font-extrabold tabular-nums shrink-0 ${
                        pct === 100 ? 'text-[#15803d]' : 'text-[#c2207f]'
                      }`}
                    >
                      {pct}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sticker-card-grape p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#7c52aa]">
              <Sparkles className="w-5 h-5 shrink-0" />
              <h3 className="text-base font-extrabold text-[#2e1a28] m-0">{t(UI_COPY.world.treasureMission, lang)}</h3>
            </div>
            <p className="text-sm text-[#604868] m-0">{t(UI_COPY.world.treasureDesc, lang)}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={openRandomTreasure}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#c2207f] text-white text-sm font-bold hover:opacity-95 transition cursor-pointer whitespace-nowrap"
              >
                <Award className="w-4 h-4 shrink-0" />
                <span>{t(UI_COPY.world.openTreasure, lang)}</span>
              </button>
              <button
                type="button"
                onClick={onOpenExams}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#d96a00] text-white text-sm font-bold hover:opacity-95 transition cursor-pointer whitespace-nowrap"
              >
                <FileCheck2 className="w-4 h-4 shrink-0" />
                <span>{t(UI_COPY.world.openFinalExams, lang)}</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Inline Treasure Trivia Card */}
      {treasure && (
        <div className="sticker-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <div className="text-xs font-bold text-[#d96a00]">{t(UI_COPY.world.treasureTitle, lang)} · {t(treasure.lessonTitle, lang)}</div>
              <h3 className="text-lg font-extrabold text-[#2e1a28] m-0 mt-1">{t(treasure.item.q, lang)}</h3>
            </div>
            <button
              type="button"
              onClick={() => setTreasure(null)}
              className="px-4 py-2 rounded-full bg-[#f8eef8] text-[#2e1a28] text-sm font-bold hover:bg-[#ead8ec] transition cursor-pointer"
            >
              {t(UI_COPY.world.close, lang)}
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {treasure.shuffled.opts.map((opt, idx) => {
              const answered = treasure.chosen !== null;
              const isCorrect = idx === treasure.shuffled.ans;
              const isChosen = idx === treasure.chosen;
              let cls = 'bg-[#f8eef8] text-[#2e1a28] hover:bg-[#f0def2]';
              if (answered && isCorrect) cls = 'bg-[#dcfce7] text-[#15803d] ring-2 ring-[#15803d]';
              else if (answered && isChosen && !isCorrect) cls = 'bg-[#fee2e2] text-[#c53030] ring-2 ring-[#c53030]';
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => answerTreasure(idx)}
                  className={`w-full text-start px-4 py-3 rounded-xl font-bold text-sm transition cursor-pointer disabled:cursor-default ${cls}`}
                >
                  {t(opt, lang)}
                </button>
              );
            })}
          </div>
          {treasure.chosen !== null && (
            <div
              className={`rounded-xl p-4 font-bold text-sm ${
                treasure.chosen === treasure.shuffled.ans
                  ? 'bg-[#dcfce7] text-[#15803d]'
                  : 'bg-[#fee2e2] text-[#c53030]'
              }`}
            >
              {treasure.chosen === treasure.shuffled.ans
                ? `${t(UI_COPY.world.treasureWin, lang)} ${t(treasure.item.exp, lang)}`
                : `${t(UI_COPY.world.treasureMiss, lang)} ${t(treasure.item.exp, lang)}`}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
