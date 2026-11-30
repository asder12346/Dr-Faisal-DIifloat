import { ChevronDown, ChevronUp, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

type FinishPreset = 'sapphire' | 'titanium' | 'obsidian';
type CameraPreset = 'isometric' | 'top' | 'macro';

interface FinishPalette {
  id: FinishPreset;
  label: string;
  swatch: string;
  primaryHex: number;
  accentHex: number;
  coreAttenuation: number;
  roughness: number;
  metalness: number;
}

const FINISH_PALETTES: Record<FinishPreset, FinishPalette> = {
  sapphire: {
    id: 'sapphire',
    label: 'Sapphire Blue',
    swatch: '#1d4ed8',
    primaryHex: 0x1e40af,
    accentHex: 0x3b82f6,
    coreAttenuation: 0x2563eb,
    roughness: 0.22,
    metalness: 0.88,
  },
  titanium: {
    id: 'titanium',
    label: 'Brushed Titanium',
    swatch: '#64748b',
    primaryHex: 0x94a3b8,
    accentHex: 0x1d4ed8,
    coreAttenuation: 0x60a5fa,
    roughness: 0.18,
    metalness: 0.94,
  },
  obsidian: {
    id: 'obsidian',
    label: 'Deep Obsidian',
    swatch: '#0f172a',
    primaryHex: 0x1e293b,
    accentHex: 0x2563eb,
    coreAttenuation: 0x1d4ed8,
    roughness: 0.35,
    metalness: 0.82,
  },
};

const CAMERA_PRESETS: Record<
  CameraPreset,
  { label: string; position: [number, number, number]; target: [number, number, number] }
> = {
  isometric: {
    label: 'Isometric',
    position: [5.6, 4.1, 6.2],
    target: [0, 1.85, 0],
  },
  top: {
    label: 'Top Plan',
    position: [0.01, 8.2, 0.8],
    target: [0, 1.6, 0],
  },
  macro: {
    label: 'Core Macro',
    position: [2.6, 2.5, 3.1],
    target: [0, 2.1, 0],
  },
};

// Module-scope reusable scratch math objects (zero GC in render loop)
const _vec3 = new THREE.Vector3();
const _targetVec = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, 'rgba(11, 21, 40, 0.55)');
    grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.22)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createArchitecturalFloorTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0b1528';
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle radial blueprint glow
    const bgGrad = ctx.createRadialGradient(512, 512, 40, 512, 512, 500);
    bgGrad.addColorStop(0, 'rgba(37, 99, 235, 0.14)');
    bgGrad.addColorStop(0.6, 'rgba(15, 23, 42, 0.05)');
    bgGrad.addColorStop(1, 'rgba(11, 21, 40, 0)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Fine grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    const step = 64;
    for (let i = 0; i <= 1024; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 1024);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(1024, i);
      ctx.stroke();
    }

    // Concentric technical rings
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.22)';
    ctx.lineWidth = 1.5;
    [140, 240, 340, 440].forEach((r) => {
      ctx.beginPath();
      ctx.arc(512, 512, r, 0, Math.PI * 2);
      ctx.stroke();
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

export function Architecture3DScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [explodeFactor, setExplodeFactor] = useState(0.15);
  const [finish, setFinish] = useState<FinishPreset>('sapphire');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('isometric');
  const [autoRotate, setAutoRotate] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglError, setWebglError] = useState(false);

  // Mutable refs read inside render loop without tearing down WebGL context
  const explodeTargetRef = useRef(0.15);
  const autoRotateRef = useRef(true);
  const cameraTransitionRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...CAMERA_PRESETS.isometric.position),
    target: new THREE.Vector3(...CAMERA_PRESETS.isometric.target),
  });
  const finishRefs = useRef<{
    primaryMat: THREE.MeshPhysicalMaterial | null;
    accentMat: THREE.MeshPhysicalMaterial | null;
    coreMat: THREE.MeshPhysicalMaterial | null;
  }>({
    primaryMat: null,
    accentMat: null,
    coreMat: null,
  });

  useEffect(() => {
    explodeTargetRef.current = explodeFactor;
  }, [explodeFactor]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const palette = FINISH_PALETTES[finish];
    const { primaryMat, accentMat, coreMat } = finishRefs.current;
    if (primaryMat) {
      primaryMat.color.setHex(palette.primaryHex);
      primaryMat.roughness = palette.roughness;
      primaryMat.metalness = palette.metalness;
      primaryMat.needsUpdate = true;
    }
    if (accentMat) {
      accentMat.color.setHex(palette.accentHex);
      accentMat.needsUpdate = true;
    }
    if (coreMat) {
      coreMat.attenuationColor.setHex(palette.coreAttenuation);
      coreMat.needsUpdate = true;
    }
  }, [finish]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 'h' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const triggerCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    const cfg = CAMERA_PRESETS[preset];
    cameraTransitionRef.current.pos.set(...cfg.position);
    cameraTransitionRef.current.target.set(...cfg.target);
    cameraTransitionRef.current.active = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL from GPU renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    // Scene & Fog
    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(0x0b1528);
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(0x0b1528, 0.042);

    // Mandatory studio environment reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(...CAMERA_PRESETS.isometric.position);

    // Controls
    const controls = new OrbitControls(camera, canvas);
    controls.target.set(...CAMERA_PRESETS.isometric.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.0;
    controls.maxDistance = 12.5;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minPolarAngle = 0.15;

    controls.addEventListener('start', () => {
      cameraTransitionRef.current.active = false;
    });

    // 3-Point Studio Lighting + RectAreaLight Softboxes (GPU only)
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.1);
    keyLight.position.set(5.5, 8.5, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 24;
    const d = 5.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.45);
    rimLight.position.set(-5.0, 4.0, -5.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxLeft = new THREE.RectAreaLight(0xe0f2fe, 4.0, 4.5, 2.5);
      softboxLeft.position.set(-5.5, 4.2, 2.5);
      softboxLeft.lookAt(0, 1.8, 0);
      scene.add(softboxLeft);

      const softboxRight = new THREE.RectAreaLight(0x60a5fa, 3.2, 4.0, 2.5);
      softboxRight.position.set(5.0, 3.5, -3.5);
      softboxRight.lookAt(0, 1.8, 0);
      scene.add(softboxRight);
    }

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // Ground Stage & Radial Blueprint Floor
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const floorTex = createArchitecturalFloorTexture(maxAniso);
    const contactTex = createContactShadowTexture();
    textures.push(floorTex, contactTex);

    const floorGeo = new THREE.CircleGeometry(18, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.72,
      metalness: 0.25,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.receiveShadow = !isSoftwareGl;
    floorMesh.position.y = 0;
    scene.add(floorMesh);
    geometries.push(floorGeo);
    materials.push(floorMat);

    // Contact shadow plane slightly elevated to avoid Z-fighting
    const shadowGeo = new THREE.PlaneGeometry(5.6, 5.6);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.y = 0.02;
    scene.add(shadowPlane);
    geometries.push(shadowGeo);
    materials.push(shadowMat);

    // Shared PBR Materials with distinct roughness/metalness contrast
    const initialPalette = FINISH_PALETTES[finish];
    const primaryMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.primaryHex,
      roughness: initialPalette.roughness,
      metalness: initialPalette.metalness,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      anisotropy: 0.8,
    });

    const accentMat = new THREE.MeshPhysicalMaterial({
      color: initialPalette.accentHex,
      roughness: 0.2,
      metalness: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const obsidianBaseMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.58,
      metalness: 0.35,
    });

    const brushedSteelMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      roughness: 0.16,
      metalness: 0.96,
      anisotropy: 0.85,
    });

    const coreGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.0,
      transmission: isSoftwareGl ? 0 : 0.92,
      transparent: true,
      opacity: isSoftwareGl ? 0.42 : 1,
      ior: 1.62,
      thickness: 1.4,
      attenuationDistance: 1.8,
      attenuationColor: new THREE.Color(initialPalette.coreAttenuation),
      clearcoat: 1.0,
      depthWrite: false,
    });

    const innerGlowMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x2563eb,
      emissiveIntensity: 1.3,
      roughness: 0.25,
      metalness: 0.5,
    });

    finishRefs.current = {
      primaryMat,
      accentMat,
      coreMat: coreGlassMat,
    };

    materials.push(
      primaryMat,
      accentMat,
      obsidianBaseMat,
      brushedSteelMat,
      coreGlassMat,
      innerGlowMat
    );

    // =========================================================================
    // Composite 9-Part Procedural Sculpture ("Orakzai Sovereign Systems Node")
    // Pivot sits flush at bottom-center (y = 0)
    // =========================================================================
    const rootAssembly = new THREE.Group();
    scene.add(rootAssembly);

    // 1. Hexagonal Chamfered Plinth (ExtrudeGeometry)
    const hexShape = new THREE.Shape();
    const hexRadius = 1.65;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const x = Math.cos(angle) * hexRadius;
      const y = Math.sin(angle) * hexRadius;
      if (i === 0) hexShape.moveTo(x, y);
      else hexShape.lineTo(x, y);
    }
    hexShape.closePath();

    const plinthGeo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 3,
    });
    plinthGeo.rotateX(-Math.PI / 2);
    plinthGeo.computeTangents();
    const plinthMesh = new THREE.Mesh(plinthGeo, obsidianBaseMat);
    plinthMesh.position.y = 0.05;
    plinthMesh.castShadow = !isSoftwareGl;
    plinthMesh.receiveShadow = !isSoftwareGl;
    rootAssembly.add(plinthMesh);
    geometries.push(plinthGeo);

    // 2. Stepped Lathe Core Pedestal Column
    const lathePoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(1.05, 0.0),
      new THREE.Vector2(1.05, 0.14),
      new THREE.Vector2(0.82, 0.24),
      new THREE.Vector2(0.82, 0.42),
      new THREE.Vector2(0.48, 0.56),
      new THREE.Vector2(0.48, 0.92),
      new THREE.Vector2(0.62, 1.02),
      new THREE.Vector2(0.0, 1.02),
    ];
    const columnGeo = new THREE.LatheGeometry(lathePoints, 32);
    const columnMesh = new THREE.Mesh(columnGeo, brushedSteelMat);
    columnMesh.position.y = 0.27;
    columnMesh.castShadow = !isSoftwareGl;
    columnMesh.receiveShadow = !isSoftwareGl;
    rootAssembly.add(columnMesh);
    geometries.push(columnGeo);

    // 3. Settlement Protocol Ring Layer (Explodable Layer 1)
    const settlementLayer = new THREE.Group();
    settlementLayer.position.y = 1.25;
    rootAssembly.add(settlementLayer);

    const ringGeo = new THREE.TorusGeometry(1.18, 0.075, 20, 64);
    ringGeo.rotateX(Math.PI / 2);
    const settlementRing = new THREE.Mesh(ringGeo, primaryMat);
    settlementRing.castShadow = !isSoftwareGl;
    settlementLayer.add(settlementRing);
    geometries.push(ringGeo);

    const innerCollarGeo = new THREE.CylinderGeometry(0.74, 0.78, 0.16, 32);
    const innerCollar = new THREE.Mesh(innerCollarGeo, accentMat);
    innerCollar.castShadow = !isSoftwareGl;
    settlementLayer.add(innerCollar);
    geometries.push(innerCollarGeo);

    // 4. Optical Crystal Core + Inner Lattice (Explodable Layer 2)
    const coreLayer = new THREE.Group();
    coreLayer.position.y = 2.15;
    rootAssembly.add(coreLayer);

    const outerCrystalGeo = new THREE.IcosahedronGeometry(0.68, 0);
    const outerCrystal = new THREE.Mesh(outerCrystalGeo, coreGlassMat);
    outerCrystal.renderOrder = 2;
    outerCrystal.castShadow = !isSoftwareGl;
    coreLayer.add(outerCrystal);
    geometries.push(outerCrystalGeo);

    const innerOctaGeo = new THREE.OctahedronGeometry(0.32, 0);
    const innerOcta = new THREE.Mesh(innerOctaGeo, innerGlowMat);
    coreLayer.add(innerOcta);
    geometries.push(innerOctaGeo);

    // 5. Dual Counter-Rotating Gimbal Rings (Explodable Layer 3)
    const gimbalGroup = new THREE.Group();
    gimbalGroup.position.y = 2.15;
    rootAssembly.add(gimbalGroup);

    const gimbal1Geo = new THREE.TorusGeometry(1.06, 0.032, 16, 72);
    const gimbal1 = new THREE.Mesh(gimbal1Geo, brushedSteelMat);
    gimbal1.rotation.x = Math.PI / 4;
    gimbalGroup.add(gimbal1);

    const gimbal2Geo = new THREE.TorusGeometry(1.26, 0.026, 16, 72);
    const gimbal2 = new THREE.Mesh(gimbal2Geo, accentMat);
    gimbal2.rotation.y = Math.PI / 3;
    gimbal2.rotation.x = -Math.PI / 5;
    gimbalGroup.add(gimbal2);
    geometries.push(gimbal1Geo, gimbal2Geo);

    // 6. Five Venture Satellite Pylons + Curved Conduit Tubes (Explodable Layer 4)
    const satellitesLayer = new THREE.Group();
    satellitesLayer.position.y = 1.65;
    rootAssembly.add(satellitesLayer);

    const satelliteShape = new THREE.Shape();
    const sR = 0.22;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const x = Math.cos(a) * sR;
      const y = Math.sin(a) * sR;
      if (i === 0) satelliteShape.moveTo(x, y);
      else satelliteShape.lineTo(x, y);
    }
    satelliteShape.closePath();

    const pylonGeo = new THREE.ExtrudeGeometry(satelliteShape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    pylonGeo.rotateX(-Math.PI / 2);

    const pylonCapGeo = new THREE.CylinderGeometry(0.11, 0.16, 0.14, 6);
    geometries.push(pylonGeo, pylonCapGeo);

    const satelliteNodes: THREE.Group[] = [];
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const radius = 1.95;
      const nodeGroup = new THREE.Group();
      const sx = Math.cos(angle) * radius;
      const sz = Math.sin(angle) * radius;
      nodeGroup.position.set(sx, 0, sz);

      const body = new THREE.Mesh(pylonGeo, primaryMat);
      body.castShadow = !isSoftwareGl;
      body.receiveShadow = !isSoftwareGl;
      nodeGroup.add(body);

      const cap = new THREE.Mesh(pylonCapGeo, brushedSteelMat);
      cap.position.y = 0.56;
      nodeGroup.add(cap);

      // Curved structural conduit from center ring to satellite
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-sx * 0.48, -0.35, -sz * 0.48),
        new THREE.Vector3(-sx * 0.25, -0.1, -sz * 0.25),
        new THREE.Vector3(0, 0.18, 0),
      ]);
      const tubeGeo = new THREE.TubeGeometry(curve, 18, 0.022, 8, false);
      const tubeMesh = new THREE.Mesh(tubeGeo, accentMat);
      nodeGroup.add(tubeMesh);
      geometries.push(tubeGeo);

      satellitesLayer.add(nodeGroup);
      satelliteNodes.push(nodeGroup);
    }

    // 7. Instanced Constellation of 48 Ledger Nodes
    const nodeCount = 48;
    const nodeGeo = new THREE.OctahedronGeometry(0.045, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.7,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    instancedNodes.frustumCulled = false;

    const nodeOrbits: { angle: number; radius: number; y: number; speed: number; scale: number }[] =
      [];
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.4 + (i % 3) * 0.35;
      const y = 1.0 + Math.sin(i * 1.7) * 1.15;
      const speed = 0.18 + (i % 4) * 0.05;
      const scale = 0.85 + (i % 5) * 0.08; // ±15% subtle scale variation
      nodeOrbits.push({ angle, radius, y, speed, scale });

      _color.setHex(i % 2 === 0 ? 0x60a5fa : 0xe0f2fe);
      instancedNodes.setColorAt(i, _color);
    }
    if (instancedNodes.instanceColor) {
      instancedNodes.instanceColor.needsUpdate = true;
    }
    instancedNodes.computeBoundingSphere();
    rootAssembly.add(instancedNodes);
    geometries.push(nodeGeo);
    materials.push(nodeMat);

    // Pre-warm shaders once on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Animation loop state
    let frameId = 0;
    let disposed = false;
    let currentExplode = explodeTargetRef.current;
    const clock = new THREE.Clock();

    function updateScene(delta: number, elapsed: number) {
      // Smooth exponential damping for exploded layer transitions
      currentExplode = THREE.MathUtils.damp(
        currentExplode,
        explodeTargetRef.current,
        5.5,
        delta
      );

      settlementLayer.position.y = 1.25 + currentExplode * 0.38;
      coreLayer.position.y = 2.15 + currentExplode * 0.85 + Math.sin(elapsed * 1.4) * 0.05;
      gimbalGroup.position.y = 2.15 + currentExplode * 0.85;
      satellitesLayer.position.y = 1.65 + currentExplode * 0.55;

      // Expand satellites radially on explode
      satelliteNodes.forEach((node, idx) => {
        const a = (idx / 5) * Math.PI * 2 + (autoRotateRef.current ? elapsed * 0.12 : 0);
        const r = 1.95 + currentExplode * 0.65;
        node.position.x = Math.cos(a) * r;
        node.position.z = Math.sin(a) * r;
        node.position.y = Math.sin(elapsed * 1.1 + idx) * 0.06;
        node.rotation.y = -a;
      });

      // Gentle gimbal & core rotation
      if (autoRotateRef.current) {
        outerCrystal.rotation.y += delta * 0.35;
        outerCrystal.rotation.x = Math.sin(elapsed * 0.5) * 0.18;
        innerOcta.rotation.y -= delta * 0.65;
        gimbal1.rotation.z += delta * 0.28;
        gimbal2.rotation.y -= delta * 0.22;
        settlementRing.rotation.z += delta * 0.15;
      }

      // Update instanced constellation positions
      for (let i = 0; i < nodeCount; i++) {
        const orbit = nodeOrbits[i];
        const a = orbit.angle + elapsed * (autoRotateRef.current ? orbit.speed : 0.03);
        const r = orbit.radius + currentExplode * 0.4;
        _dummy.position.set(
          Math.cos(a) * r,
          orbit.y + currentExplode * 0.45 + Math.sin(elapsed + i) * 0.06,
          Math.sin(a) * r
        );
        _dummy.rotation.set(elapsed * 0.5 + i, elapsed * 0.7, 0);
        _dummy.scale.setScalar(orbit.scale);
        _dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, _dummy.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;

      // Smooth damped camera preset transitions
      if (cameraTransitionRef.current.active) {
        const factor = 1 - Math.exp(-5.0 * delta);
        camera.position.lerp(cameraTransitionRef.current.pos, factor);
        controls.target.lerp(cameraTransitionRef.current.target, factor);

        const posDist = _vec3
          .copy(camera.position)
          .distanceTo(cameraTransitionRef.current.pos);
        const tgtDist = _targetVec
          .copy(controls.target)
          .distanceTo(cameraTransitionRef.current.target);
        if (posDist < 0.03 && tgtDist < 0.03) {
          cameraTransitionRef.current.active = false;
        }
      }

      controls.update();
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();
      updateScene(delta, elapsed);
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 300);
        const h = Math.max(entry.contentRect.height, 360);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTexture.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <section id="architecture" className="border-b border-slate-200 bg-[#0b1528] text-white">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-blue-400 tabular-nums">
              01. Interactive 3D Systems Architecture
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Multi-Vertical Protocol & Venture Topology
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-300">
            Drag to orbit, scroll to zoom, or expand layers below to inspect how the core
            cryptographic consensus, RWA settlement ring, and five operating ventures interlock.
          </p>
        </div>

        {/* 3D Viewport Container with Zero-Occlusion Bottom Dock */}
        <div className="relative h-[480px] w-full overflow-hidden rounded-xl border border-blue-900/60 bg-[#0b1528] sm:h-[560px]">
          {/* Isolated WebGL Canvas Mount */}
          <div ref={mountRef} className="h-full w-full" />

          {/* Graceful Fallback when WebGL fails */}
          {webglError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0b1528] p-8 text-center">
              <p className="font-display text-xl font-semibold text-white">
                Orakzai Sovereign Architecture Node
              </p>
              <p className="mt-2 max-w-md text-xs text-slate-300">
                Interactive 3D WebGL viewport is unavailable in the current browser context.
                Core consensus, OKBOND settlement, and five venture satellites remain indexed below.
              </p>
            </div>
          )}

          {/* Minimal Top-Left Static Spec Tag (No pulsing dots, no backdrop-blur) */}
          <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-md border border-blue-800/60 bg-[#0f1d36]/90 px-3.5 py-2">
            <p className="font-mono text-[11px] font-medium text-blue-300 tabular-nums">
              Sovereign Node · 5 Venture Satellites · 48 Ledger Nodes
            </p>
          </div>

          {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
          <div className="absolute bottom-4 left-1/2 z-20 flex w-[min(860px,94%)] -translate-x-1/2 flex-col items-center">
            <button
              type="button"
              onClick={() => setDockCollapsed((prev) => !prev)}
              aria-expanded={!dockCollapsed}
              className="mb-1.5 inline-flex items-center gap-1.5 rounded-t-md border border-blue-800/70 bg-[#0f1d36]/95 px-3 py-1 text-[11px] font-medium text-blue-200 transition-colors hover:bg-blue-900/90 hover:text-white cursor-pointer"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  Show Controls (H)
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  Hide Controls (H)
                </>
              )}
            </button>

            {!dockCollapsed && (
              <div className="w-full rounded-lg border border-blue-800/70 bg-[#0f1d36]/95 px-4 py-3 text-xs text-slate-200 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  {/* Exploded Layer Slider */}
                  <div className="flex min-w-[180px] flex-1 items-center gap-3">
                    <label
                      htmlFor="explode-slider"
                      className="font-medium text-blue-200 whitespace-nowrap shrink-0"
                    >
                      Explode Layers
                    </label>
                    <input
                      id="explode-slider"
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={explodeFactor}
                      onChange={(e) => setExplodeFactor(parseFloat(e.target.value))}
                      className="h-1.5 w-full cursor-pointer accent-blue-500"
                    />
                    <span className="w-9 text-right font-mono text-[11px] text-slate-300 tabular-nums">
                      {Math.round(explodeFactor * 100)}%
                    </span>
                  </div>

                  {/* Material Finish Swatches */}
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-slate-400 whitespace-nowrap">
                      Finish
                    </span>
                    {(Object.keys(FINISH_PALETTES) as FinishPreset[]).map((key) => {
                      const pal = FINISH_PALETTES[key];
                      const active = finish === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setFinish(key)}
                          title={pal.label}
                          aria-label={`Select ${pal.label} finish`}
                          className={`h-6 w-6 rounded-full border-2 transition-transform cursor-pointer ${
                            active
                              ? 'scale-110 border-blue-400'
                              : 'border-slate-600 hover:border-slate-400'
                          }`}
                          style={{ backgroundColor: pal.swatch }}
                        />
                      );
                    })}
                  </div>

                  {/* Camera Presets */}
                  <div className="flex items-center gap-1 rounded-md border border-blue-900/70 bg-[#0b1528] p-0.5">
                    {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((presetKey) => {
                      const active = cameraPreset === presetKey;
                      return (
                        <button
                          key={presetKey}
                          type="button"
                          onClick={() => triggerCameraPreset(presetKey)}
                          className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-blue-600 text-white'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {CAMERA_PRESETS[presetKey].label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Auto-Orbit & Reset */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAutoRotate((prev) => !prev)}
                      aria-label={autoRotate ? 'Pause auto-orbit' : 'Resume auto-orbit'}
                      className="inline-flex items-center gap-1 rounded border border-blue-800/80 bg-[#0b1528] px-2.5 py-1 text-[11px] font-medium text-blue-200 hover:border-blue-500 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {autoRotate ? (
                        <>
                          <Pause className="h-3 w-3" />
                          Orbit
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" />
                          Orbit
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExplodeFactor(0.15);
                        triggerCameraPreset('isometric');
                      }}
                      aria-label="Reset 3D view"
                      className="inline-flex h-7 w-7 items-center justify-center rounded border border-blue-800/80 bg-[#0b1528] text-slate-300 hover:border-blue-500 hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
