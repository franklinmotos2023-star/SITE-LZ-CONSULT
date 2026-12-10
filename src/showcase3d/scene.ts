import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export interface ShowcaseSceneController {
  setEntrance: (progress: number) => void;
  setSpin: (progress: number) => void;
  setExit: (progress: number) => void;
  setVisible: (visible: boolean) => void;
  setTilt: (x: number, y: number) => void;
  setReducedMotion: (reduced: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

export interface ShowcaseSceneOptions {
  container: HTMLElement;
  baseColor?: number;
  modelUrl?: string;
  frontTextureUrl?: string;
  backTextureUrl?: string;
  reducedMotion?: boolean;
}

const DEFAULT_BASE_COLOR = 0xf4f4f5;
const PEEK_Y = -2.42;
const EXIT_Y = 3.35;
const PEEK_SCALE = 0.72;
const CENTER_SCALE = 1.0;
const EXIT_PUNCH_SCALE = 1.14;
const EXIT_PUNCH_PORTION = 0.25;

function easeOutCubic(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutSine(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

function easeOutQuad(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return 1 - (1 - x) * (1 - x);
}

function easeInCubic(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x * x * x;
}

function detectSoftwareWebGL(): boolean {
  const probe = document.createElement("canvas");
  const gl = probe.getContext("webgl2");
  if (!gl) return true;
  const ext = gl.getExtension("WEBGL_debug_renderer_info");
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

/**
 * Creates a rounded rectangle shape centered at (0, 0).
 */
function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

/**
 * Builds a flat rounded-rectangle BufferGeometry with normalized [0..1] UVs
 * matching glTF top-left texture orientation (flipY = false).
 */
function createFaceGeometry(width: number, height: number, radius: number): THREE.ShapeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geom = new THREE.ShapeGeometry(shape, 24);
  const pos = geom.attributes.position;
  const uv = new Float32Array(pos.count * 2);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // glTF UV convention: u goes left->right (0..1), v goes top->bottom (0..1)
    uv[i * 2] = (x + width / 2) / width;
    uv[i * 2 + 1] = 1 - (y + height / 2) / height;
  }

  geom.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Generates procedural alpha-channel CanvasTextures for Front and Back
 * when /textures/front.webp or /textures/back.webp are not yet provided.
 * Transparent background allows the shader's base-color mix rule to shine.
 */
function createProceduralFaceTexture(
  side: "front" | "back",
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1360;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Subtle crisp architectural corner marks
    ctx.strokeStyle = "#09090b";
    ctx.lineWidth = 6;
    const pad = 76;
    const tick = 54;

    // Top-left corner
    ctx.beginPath();
    ctx.moveTo(pad, pad + tick);
    ctx.lineTo(pad, pad);
    ctx.lineTo(pad + tick, pad);
    ctx.stroke();

    // Top-right corner
    ctx.beginPath();
    ctx.moveTo(canvas.width - pad - tick, pad);
    ctx.lineTo(canvas.width - pad, pad);
    ctx.lineTo(canvas.width - pad, pad + tick);
    ctx.stroke();

    // Bottom-left corner
    ctx.beginPath();
    ctx.moveTo(pad, canvas.height - pad - tick);
    ctx.lineTo(pad, canvas.height - pad);
    ctx.lineTo(pad + tick, canvas.height - pad);
    ctx.stroke();

    // Bottom-right corner
    ctx.beginPath();
    ctx.moveTo(canvas.width - pad - tick, canvas.height - pad);
    ctx.lineTo(canvas.width - pad, canvas.height - pad);
    ctx.lineTo(canvas.width - pad, canvas.height - pad - tick);
    ctx.stroke();

    // Fine top hairline metadata
    ctx.fillStyle = "#18181b";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText(
      side === "front" ? "01 · IDENTIDADE DE MARCA" : "02 · ESTRATÉGIA & RESULTADO",
      canvas.width / 2,
      146
    );

    if (side === "front") {
      // Bold architectural LZ monogram emblem
      ctx.fillStyle = "#09090b";
      ctx.font = '900 390px "Plus Jakarta Sans", -apple-system, sans-serif';
      ctx.fillText("LZ", canvas.width / 2, 585);

      // Geometric divider
      ctx.fillRect(canvas.width / 2 - 140, 770, 100, 6);
      ctx.fillRect(canvas.width / 2 + 40, 770, 100, 6);
      ctx.save();
      ctx.translate(canvas.width / 2, 773);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-14, -14, 28, 28);
      ctx.restore();

      ctx.font = '800 56px "Plus Jakarta Sans", -apple-system, sans-serif';
      ctx.fillText("LZ CONSULT", canvas.width / 2, 890);

      ctx.fillStyle = "#52525b";
      ctx.font = '600 28px "JetBrains Mono", monospace';
      ctx.fillText("CONSULTORIA DE MARKETING", canvas.width / 2, 960);

      // Bottom edition badge (unboxed typographic line)
      ctx.fillStyle = "#09090b";
      ctx.fillRect(pad + 20, canvas.height - 190, canvas.width - (pad + 20) * 2, 3);
      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillText("PORTFÓLIO 2026  ·  FRENTE", canvas.width / 2, canvas.height - 132);
    } else {
      // Back artwork: editorial manifesto & geometric grid mark
      ctx.strokeStyle = "#09090b";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(canvas.width / 2, 470, 155, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(canvas.width / 2, 470, 112, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#09090b";
      ctx.font = '900 112px "Plus Jakarta Sans", -apple-system, sans-serif';
      ctx.fillText("LZ", canvas.width / 2, 476);

      ctx.font = '800 44px "Plus Jakarta Sans", -apple-system, sans-serif';
      ctx.fillText("BRANDING & PERFORMANCE", canvas.width / 2, 745);

      ctx.fillStyle = "#3f3f46";
      ctx.font = '600 28px "JetBrains Mono", monospace';
      ctx.fillText("INFOPRODUTOS · SOCIAL MEDIA", canvas.width / 2, 825);
      ctx.fillText("COORD. MARKETING · AUDIOVISUAL", canvas.width / 2, 875);

      ctx.fillStyle = "#09090b";
      ctx.fillRect(pad + 20, canvas.height - 190, canvas.width - (pad + 20) * 2, 3);
      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillText("LZ CONSULT  ·  VERSO", canvas.width / 2, canvas.height - 132);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = false;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Rule 1 & Rule 2 Material:
 * - Art comes strictly from `material.map` on Front and Back faces.
 * - Texture alpha blends smoothly over the product base color in the fragment shader
 *   via `mix(uBaseColor, sampledDiffuseColor.rgb, sampledDiffuseColor.a)` with `alpha = 1.0`,
 *   so transparent texture areas reveal the solid product base color without punching holes in the mesh.
 */
function createAlphaMixFaceMaterial(
  map: THREE.Texture,
  baseColor: THREE.Color
): THREE.MeshPhysicalMaterial {
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map,
    roughness: 0.32,
    metalness: 0.05,
    clearcoat: 0.25,
    clearcoatRoughness: 0.28,
    transparent: false,
    depthWrite: true,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  material.userData.uBaseColor = { value: baseColor.clone() };
  material.customProgramCacheKey = () => "showcase-product-face-alpha-mix-v1";

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uBaseColor = material.userData.uBaseColor;

    shader.fragmentShader =
      "uniform vec3 uBaseColor;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
        #ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D( map, vMapUv );
          #ifdef DECODE_VIDEO_TEXTURE
            sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
          #endif
          diffuseColor.rgb = mix( uBaseColor, sampledDiffuseColor.rgb, sampledDiffuseColor.a );
          diffuseColor.a = 1.0;
        #else
          diffuseColor.rgb = uBaseColor;
          diffuseColor.a = 1.0;
        #endif
        `
      );
  };

  return material;
}

/**
 * Builds a composite multi-part procedural 3D product fallback containing
 * distinct named `Front` and `Back` UV-mapped meshes until `/models/product.glb` is supplied.
 */
function buildProceduralProductModel(
  baseColor: THREE.Color,
  frontMaterial: THREE.Material,
  backMaterial: THREE.Material
): {
  root: THREE.Group;
  disposables: { geometries: THREE.BufferGeometry[]; materials: THREE.Material[] };
} {
  const root = new THREE.Group();
  root.name = "ProceduralProduct";

  const width = 1.72;
  const height = 2.28;
  const radius = 0.16;
  const bodyDepth = 0.16;
  const bevelThickness = 0.032;
  const bevelSize = 0.028;

  // 1. Primary Satin Body
  const bodyShape = createRoundedRectShape(width, height, radius);
  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: bodyDepth,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize,
    bevelThickness,
    curveSegments: 24,
  });
  bodyGeo.center();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: baseColor,
    roughness: 0.36,
    metalness: 0.05,
    clearcoat: 0.28,
    clearcoatRoughness: 0.3,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.name = "Body";
  root.add(bodyMesh);

  // 2. Dark Brushed Metallic Outer Frame (Bezel Trim)
  const outerShape = createRoundedRectShape(width + 0.095, height + 0.095, radius + 0.035);
  const innerHole = createRoundedRectShape(width - 0.015, height - 0.015, radius - 0.005);
  outerShape.holes.push(innerHole);

  const frameGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: bodyDepth + 0.015,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.014,
    bevelThickness: 0.018,
    curveSegments: 24,
  });
  frameGeo.center();

  const frameMat = new THREE.MeshPhysicalMaterial({
    color: 0x111113,
    roughness: 0.22,
    metalness: 0.88,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
  });
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  frameMesh.name = "Frame";
  root.add(frameMesh);

  // 3. Precision Machined Side Accent Pins (Top & Bottom Hardware)
  const pinGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.06, 16);
  const pinMat = new THREE.MeshStandardMaterial({
    color: 0xe4e4e7,
    roughness: 0.14,
    metalness: 0.94,
  });

  const pinOffsets: [number, number, number][] = [
    [-0.45, height / 2 + 0.055, 0],
    [0.45, height / 2 + 0.055, 0],
    [-0.45, -(height / 2 + 0.055), 0],
    [0.45, -(height / 2 + 0.055), 0],
  ];
  pinOffsets.forEach(([x, y, z], idx) => {
    const pin = new THREE.Mesh(pinGeo, pinMat);
    pin.name = `AccentPin_${idx}`;
    pin.position.set(x, y, z);
    root.add(pin);
  });

  // 4. Front Mesh (UV-mapped, flush on +Z)
  const faceZ = bodyDepth / 2 + bevelThickness + 0.003;
  const frontGeo = createFaceGeometry(width - 0.02, height - 0.02, radius - 0.01);
  const frontMesh = new THREE.Mesh(frontGeo, frontMaterial);
  frontMesh.name = "Front";
  frontMesh.position.set(0, 0, faceZ);
  root.add(frontMesh);

  // 5. Back Mesh (UV-mapped, flush on -Z, rotated 180deg Y so text reads right-side-up)
  const backGeo = createFaceGeometry(width - 0.02, height - 0.02, radius - 0.01);
  const backMesh = new THREE.Mesh(backGeo, backMaterial);
  backMesh.name = "Back";
  backMesh.position.set(0, 0, -faceZ);
  backMesh.rotation.y = Math.PI;
  root.add(backMesh);

  return {
    root,
    disposables: {
      geometries: [bodyGeo, frameGeo, pinGeo, frontGeo, backGeo],
      materials: [bodyMat, frameMat, pinMat],
    },
  };
}

function disposeObjectResources(root: THREE.Object3D, keepMaterials: Set<THREE.Material>) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.geometry?.dispose();
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    mats.forEach((m) => {
      if (m && !keepMaterials.has(m)) {
        m.dispose();
      }
    });
  });
}

export function createShowcaseScene(options: ShowcaseSceneOptions): ShowcaseSceneController {
  const {
    container,
    baseColor: baseColorHex = DEFAULT_BASE_COLOR,
    modelUrl = "/models/product.glb",
    frontTextureUrl = "/textures/front.webp",
    backTextureUrl = "/textures/back.webp",
    reducedMotion: initialReducedMotion = false,
  } = options;

  const isSoftwareGl = detectSoftwareWebGL();
  const baseColor = new THREE.Color(baseColorHex);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    34,
    Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
    0.1,
    50
  );
  camera.position.set(0, 0, 6.2);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const canvas = renderer.domElement;
  canvas.style.display = "block";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = "none";

  container.innerHTML = "";
  container.appendChild(canvas);

  const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  // Studio Environment Map (RoomEnvironment) for crisp monochrome reflections
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  pmremGenerator.dispose();

  // Balanced 3-Point Studio Lighting Rig
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd4d4d8, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfffdf8, 1.95);
  keyLight.position.set(3.8, 5.2, 5.6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xe4e4e7, 1.45);
  rimLight.position.set(-4.2, 2.8, -3.6);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xf4f4f5, 0.65);
  fillLight.position.set(-2.5, -3.2, 4.0);
  scene.add(fillLight);

  // Root 3D Group (Rule 3: Textures stay fixed; ONLY this group moves/rotates/scales)
  const productGroup = new THREE.Group();
  productGroup.name = "ProductShowcaseGroup";
  scene.add(productGroup);

  // Initial procedural textures & alpha-mix face materials
  let frontTexture: THREE.Texture = createProceduralFaceTexture("front", maxAnisotropy);
  let backTexture: THREE.Texture = createProceduralFaceTexture("back", maxAnisotropy);

  const frontMaterial = createAlphaMixFaceMaterial(frontTexture, baseColor);
  const backMaterial = createAlphaMixFaceMaterial(backTexture, baseColor);
  const managedMaterials = new Set<THREE.Material>([frontMaterial, backMaterial]);

  // Mount procedural fallback immediately so the first frame is complete with zero blank delay
  let activeModelRoot: THREE.Object3D | null = null;
  let proceduralDisposables: { geometries: THREE.BufferGeometry[]; materials: THREE.Material[] } | null = null;

  const fallbackBuild = buildProceduralProductModel(baseColor, frontMaterial, backMaterial);
  activeModelRoot = fallbackBuild.root;
  proceduralDisposables = fallbackBuild.disposables;
  productGroup.add(activeModelRoot);

  // State controlled exclusively by setters (scroll only sends progress; scene only lerps)
  let targetEntrance = 0;
  let targetSpin = 0;
  let targetExit = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;

  let curEntrance = 0;
  let curSpin = 0;
  let curExit = 0;
  let curTiltX = 0;
  let curTiltY = 0;

  let isVisible = true;
  let isReducedMotion = initialReducedMotion;
  let isDisposed = false;
  let isLoopRunning = false;
  let frameId = 0;
  let lastTime = performance.now();

  // Reusable box helpers (zero per-frame GC)
  const _box = new THREE.Box3();
  const _size = new THREE.Vector3();
  const _center = new THREE.Vector3();

  function applyTransform() {
    if (isReducedMotion) {
      // Rule 5: prefers-reduced-motion = static centered product
      productGroup.position.set(0, 0, 0);
      productGroup.scale.setScalar(CENTER_SCALE);
      productGroup.rotation.set(0.04, -0.18, 0);
      productGroup.visible = isVisible;
      return;
    }

    // Exact scroll-driven rotation formula:
    // halfTurns = entrance * 1 + spin * 3
    // group.rotation.y = halfTurns * Math.PI
    const halfTurns = curEntrance * 1 + curSpin * 3;
    productGroup.rotation.y = halfTurns * Math.PI + curTiltX * 0.16;
    productGroup.rotation.x =
      THREE.MathUtils.lerp(0.14, 0.03, curEntrance) - curTiltY * 0.12 + curExit * 0.18;
    productGroup.rotation.z = -curTiltX * 0.045;

    // Position Y: entrance lifts from bottom peek to center, exit lifts smoothly upward
    const entranceEase = easeInOutSine(curEntrance);
    const entranceY = THREE.MathUtils.lerp(PEEK_Y, 0, entranceEase);
    const exitY = THREE.MathUtils.lerp(0, EXIT_Y, easeInCubic(curExit));
    productGroup.position.set(0, entranceY + exitY, 0);

    // Scale: entrance scales up to center; exit punches scale up, then shrinks to vanish
    const entranceScale = THREE.MathUtils.lerp(PEEK_SCALE, CENTER_SCALE, easeOutCubic(curEntrance));
    let exitScaleFactor = 1.0;
    if (curExit > 0) {
      if (curExit <= EXIT_PUNCH_PORTION) {
        const t = curExit / EXIT_PUNCH_PORTION;
        exitScaleFactor = THREE.MathUtils.lerp(1.0, EXIT_PUNCH_SCALE, easeOutQuad(t));
      } else {
        const t = (curExit - EXIT_PUNCH_PORTION) / (1 - EXIT_PUNCH_PORTION);
        exitScaleFactor = THREE.MathUtils.lerp(EXIT_PUNCH_SCALE, 0.0, easeInCubic(t));
      }
    }

    const finalScale = Math.max(0.0001, entranceScale * exitScaleFactor);
    productGroup.scale.setScalar(finalScale);
    productGroup.visible = finalScale > 0.002 && isVisible;
  }

  function renderFrame() {
    if (isDisposed) return;
    applyTransform();
    renderer.render(scene, camera);
  }

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== "function") {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (isDisposed || !isLoopRunning) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function tick() {
    if (isDisposed || !isLoopRunning) return;

    const now = performance.now();
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    // Frame-rate independent smooth lerp toward target progress values
    const lerpLambda = isSoftwareGl ? 18 : 12;
    curEntrance = THREE.MathUtils.damp(curEntrance, targetEntrance, lerpLambda, dt);
    curSpin = THREE.MathUtils.damp(curSpin, targetSpin, lerpLambda, dt);
    curExit = THREE.MathUtils.damp(curExit, targetExit, lerpLambda, dt);
    curTiltX = THREE.MathUtils.damp(curTiltX, targetTiltX, 6, dt);
    curTiltY = THREE.MathUtils.damp(curTiltY, targetTiltY, 6, dt);

    renderFrame();

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  function stopLoop() {
    isLoopRunning = false;
    cancelAnimationFrame(frameId);
    clearTimeout(frameId);
    frameId = 0;
  }

  function startLoop() {
    if (isDisposed || isLoopRunning || !isVisible || document.hidden) return;
    if (isReducedMotion) {
      renderFrame();
      return;
    }
    isLoopRunning = true;
    lastTime = performance.now();
    tick();
  }

  // Pause RAF automatically when browser tab is hidden
  const handleVisibilityChange = () => {
    if (document.hidden) {
      stopLoop();
    } else if (isVisible) {
      startLoop();
    }
  };
  document.addEventListener("visibilitychange", handleVisibilityChange);

  // Load real /models/product.glb, /textures/front.webp, /textures/back.webp when present
  async function loadExternalAssets() {
    let manifest = {
      hasModel: false,
      hasFrontTexture: false,
      hasBackTexture: false,
    };

    try {
      const res = await fetch("/api/showcase-assets", { cache: "no-store" });
      if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
        manifest = await res.json();
      }
    } catch {
      // Static fallback if API isn't mounted
    }

    if (isDisposed) return;

    const textureLoader = new THREE.TextureLoader();

    const loadTex = (url: string) =>
      new Promise<THREE.Texture>((resolve, reject) => {
        textureLoader.load(
          url,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.flipY = false;
            tex.wrapS = THREE.ClampToEdgeWrapping;
            tex.wrapT = THREE.ClampToEdgeWrapping;
            tex.anisotropy = maxAnisotropy;
            tex.needsUpdate = true;
            resolve(tex);
          },
          undefined,
          reject
        );
      });

    if (manifest.hasFrontTexture) {
      try {
        const loadedFront = await loadTex(frontTextureUrl);
        if (isDisposed) {
          loadedFront.dispose();
          return;
        }
        const prev = frontTexture;
        frontTexture = loadedFront;
        frontMaterial.map = frontTexture;
        frontMaterial.needsUpdate = true;
        prev.dispose();
        if (isReducedMotion && isVisible) renderFrame();
      } catch {
        // Keep procedural fallback texture
      }
    }

    if (manifest.hasBackTexture) {
      try {
        const loadedBack = await loadTex(backTextureUrl);
        if (isDisposed) {
          loadedBack.dispose();
          return;
        }
        const prev = backTexture;
        backTexture = loadedBack;
        backMaterial.map = backTexture;
        backMaterial.needsUpdate = true;
        prev.dispose();
        if (isReducedMotion && isVisible) renderFrame();
      } catch {
        // Keep procedural fallback texture
      }
    }

    if (manifest.hasModel) {
      try {
        const gltfLoader = new GLTFLoader();
        const gltf = await gltfLoader.loadAsync(modelUrl);
        if (isDisposed) {
          disposeObjectResources(gltf.scene, managedMaterials);
          return;
        }

        const loadedModel = gltf.scene;

        // Assign alpha-mix materials to Front and Back meshes (both with UV)
        loadedModel.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (!mesh.isMesh) return;
          const lower = mesh.name.trim().toLowerCase();
          if (lower === "front" || lower.startsWith("front_") || lower.includes("front")) {
            mesh.material = frontMaterial;
          } else if (lower === "back" || lower.startsWith("back_") || lower.includes("back")) {
            mesh.material = backMaterial;
          }
        });

        // Normalize and center the loaded GLB cleanly inside productGroup
        _box.setFromObject(loadedModel);
        _box.getCenter(_center);
        _box.getSize(_size);
        const maxDim = Math.max(_size.x, _size.y, _size.z, 0.001);
        const targetSize = 2.45;
        const normalizeScale = targetSize / maxDim;

        const normalizedWrapper = new THREE.Group();
        normalizedWrapper.name = "LoadedGLBWrapper";
        loadedModel.position.sub(_center);
        normalizedWrapper.add(loadedModel);
        normalizedWrapper.scale.setScalar(normalizeScale);

        // Swap out procedural fallback cleanly
        if (activeModelRoot) {
          productGroup.remove(activeModelRoot);
          if (proceduralDisposables) {
            proceduralDisposables.geometries.forEach((g) => g.dispose());
            proceduralDisposables.materials.forEach((m) => m.dispose());
            proceduralDisposables = null;
          } else {
            disposeObjectResources(activeModelRoot, managedMaterials);
          }
        }

        activeModelRoot = normalizedWrapper;
        productGroup.add(activeModelRoot);

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }
        if (isReducedMotion && isVisible) renderFrame();
      } catch {
        // Keep procedural fallback model
      }
    }
  }

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  void loadExternalAssets();

  function resize() {
    if (isDisposed) return;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    if (width <= 0 || height <= 0) return;

    camera.aspect = width / height;
    // Slightly pull camera back on narrow mobile viewports so the 3D object fits comfortably
    camera.position.z = width < 640 ? 7.4 : 6.2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);

    if (isReducedMotion && isVisible) {
      renderFrame();
    }
  }

  resize();

  const controller: ShowcaseSceneController = {
    setEntrance(progress: number) {
      targetEntrance = THREE.MathUtils.clamp(progress, 0, 1);
    },
    setSpin(progress: number) {
      targetSpin = THREE.MathUtils.clamp(progress, 0, 1);
    },
    setExit(progress: number) {
      targetExit = THREE.MathUtils.clamp(progress, 0, 1);
    },
    setVisible(visible: boolean) {
      if (isVisible === visible && (isLoopRunning || !visible)) return;
      isVisible = visible;
      canvas.style.visibility = visible ? "visible" : "hidden";
      canvas.style.opacity = visible ? "1" : "0";

      if (visible) {
        // Snap current values when re-entering after being hidden to prevent awkward jumps
        if (!isLoopRunning) {
          curEntrance = targetEntrance;
          curSpin = targetSpin;
          curExit = targetExit;
        }
        startLoop();
      } else {
        stopLoop();
        renderer.clear();
      }
    },
    setTilt(x: number, y: number) {
      targetTiltX = THREE.MathUtils.clamp(x, -1, 1);
      targetTiltY = THREE.MathUtils.clamp(y, -1, 1);
    },
    setReducedMotion(reduced: boolean) {
      isReducedMotion = reduced;
      if (reduced) {
        stopLoop();
        if (isVisible) renderFrame();
      } else if (isVisible) {
        startLoop();
      }
    },
    resize,
    dispose() {
      isDisposed = true;
      stopLoop();
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      if (activeModelRoot) {
        productGroup.remove(activeModelRoot);
        if (proceduralDisposables) {
          proceduralDisposables.geometries.forEach((g) => g.dispose());
          proceduralDisposables.materials.forEach((m) => m.dispose());
          proceduralDisposables = null;
        } else {
          disposeObjectResources(activeModelRoot, managedMaterials);
        }
        activeModelRoot = null;
      }

      frontTexture.dispose();
      backTexture.dispose();
      frontMaterial.dispose();
      backMaterial.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    },
  };

  // Start in initial visible state (scroll.ts immediately syncs true scroll visibility)
  if (isReducedMotion) {
    renderFrame();
  } else {
    startLoop();
  }

  return controller;
}
