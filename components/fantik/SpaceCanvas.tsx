"use client";

import React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo, Suspense, useEffect } from "react";
import * as THREE from "three";

/* ================================================================
   Pre-allocated temp vectors (avoids GC pressure in animation loop)
   ================================================================ */
const _worldPos = new THREE.Vector3();
const _toAsteroid = new THREE.Vector3();
const _closestOnRay = new THREE.Vector3();
const _pushDir = new THREE.Vector3();
const _mouseNDC = new THREE.Vector2();

/* ================================================================
   STAR GLOW TEXTURE — soft radial gradient (created once)
   ================================================================ */
let _starTexture: THREE.Texture | null = null;
function getStarTexture() {
  if (_starTexture) return _starTexture;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const half = size / 2;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.15, "rgba(255,255,255,0.85)");
  gradient.addColorStop(0.4, "rgba(255,255,255,0.25)");
  gradient.addColorStop(0.7, "rgba(255,255,255,0.06)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  _starTexture = new THREE.CanvasTexture(canvas);
  return _starTexture;
}

/* ================================================================
   CUSTOM STAR SHADER — round glowing dots with per-star twinkling
   ================================================================ */
const starVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aBrightness;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vBrightness;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

    // Smooth twinkling — each star has its own phase & speed
    float twinkle = 0.55 + 0.45 * sin(uTime * (1.2 + aPhase * 1.5) + aPhase * 6.2831);

    gl_PointSize = aSize * twinkle * uPixelRatio * (280.0 / -mvPosition.z);
    gl_PointSize = clamp(gl_PointSize, 0.5, 40.0);
    gl_Position = projectionMatrix * mvPosition;

    vAlpha = twinkle;
    vBrightness = aBrightness;
  }
`;

const starFragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  varying float vAlpha;
  varying float vBrightness;

  void main() {
    vec4 texColor = texture2D(uTexture, gl_PointCoord);
    // Warm-white to blue-white color based on brightness
    vec3 warmWhite = vec3(1.0, 0.95, 0.85);
    vec3 coolWhite = vec3(0.85, 0.92, 1.0);
    vec3 color = mix(warmWhite, coolWhite, vBrightness);
    gl_FragColor = vec4(color, texColor.a * vAlpha * 0.92);
  }
`;

/* ================================================================
   WARP STARS — real glowing dots that twinkle, fly toward viewer
   ================================================================ */
const STAR_COUNT = 8000;
const STAR_DEPTH = 350;

function WarpStars({
  scrollRef,
}: {
  scrollRef: React.MutableRefObject<number>;
}) {
  const ref = useRef<THREE.Points>(null!);
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const prevScroll = useRef(0);

  const { positions, sizes, phases, brightness, speeds } = useMemo(() => {
    const pos = new Float32Array(STAR_COUNT * 3);
    const sz = new Float32Array(STAR_COUNT);
    const ph = new Float32Array(STAR_COUNT);
    const br = new Float32Array(STAR_COUNT);
    const spd = new Float32Array(STAR_COUNT);
    for (let i = 0; i < STAR_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1 + Math.random() * 100;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = -Math.random() * STAR_DEPTH;
      // Varied sizes — mostly small, some medium, few large bright stars
      const r = Math.random();
      sz[i] = r < 0.7 ? 0.6 + Math.random() * 0.8 : r < 0.93 ? 1.5 + Math.random() * 1.5 : 3.0 + Math.random() * 2.5;
      ph[i] = Math.random(); // Twinkle phase
      br[i] = Math.random(); // Color warmth
      spd[i] = 0.3 + Math.random() * 2.0;
    }
    return { positions: pos, sizes: sz, phases: ph, brightness: br, speeds: spd };
  }, []);

  const starTexture = useMemo(() => getStarTexture(), []);

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    g.setAttribute("aBrightness", new THREE.BufferAttribute(brightness, 1));
    return g;
  }, [positions, sizes, phases, brightness]);

  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: starVertexShader,
        fragmentShader: starFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uTexture: { value: starTexture },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [starTexture]
  );

  useFrame((state, delta) => {
    if (!ref.current) return;

    // Update time uniform for twinkling
    shaderMat.uniforms.uTime.value = state.clock.elapsedTime;

    const posAttr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    // Scroll velocity for warp boost
    const scrollDelta = scrollRef.current - prevScroll.current;
    prevScroll.current = scrollRef.current;
    const warpBoost = Math.abs(scrollDelta) * 1000;
    const baseSpeed = 0.3;

    for (let i = 0; i < STAR_COUNT; i++) {
      const idx = i * 3;
      arr[idx + 2] += (baseSpeed + warpBoost * speeds[i]) * delta;

      if (arr[idx + 2] > 40) {
        arr[idx + 2] = -STAR_DEPTH - Math.random() * 60;
        const angle = Math.random() * Math.PI * 2;
        const radius = 1 + Math.random() * 100;
        arr[idx] = Math.cos(angle) * radius;
        arr[idx + 1] = Math.sin(angle) * radius;
      }
    }
    posAttr.needsUpdate = true;

    ref.current.rotation.z += delta * 0.0015;
  });

  return (
    <points ref={ref} geometry={geom} material={shaderMat} frustumCulled={false} />
  );
}

/* ================================================================
   INTERACTIVE ASTEROIDS — GLB Models, InstancedMesh
   ================================================================ */
import { useGLTF } from "@react-three/drei";

const ASTEROID_COUNT = 40;
const ASTEROID_DEPTH = 60;
const ASTEROID_RECYCLE_Z = 35;

const ROCK_COLORS = [
  "#2a2a2a", // dark charcoal (base)
  "#363636", // charcoal
  "#404040", // medium dark grey
  "#4d4d4d", // distinct grey
  "#595959", // medium grey
  "#333333", // dark grey
  "#262626", // very dark grey
];

interface AsteroidInfo {
  basePos: [number, number, number];
  scale: number;
  rotSpeed: number;
  rotAxis: THREE.Vector3;
  driftSpeed: number;
  type: 0 | 1;
  instanceIndex: number;
  color: THREE.Color;
}

function Asteroids({
  mouseRef,
  scrollRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}) {
  // Load Models
  const glb1 = useGLTF("/models/asteroid_1.glb") as any;
  const glb2 = useGLTF("/models/asteroid_2.glb") as any;

  // Extract geometry and material
  const mesh1 = useMemo(() => {
    let m: THREE.Mesh | null = null;
    glb1.scene.traverse((child: any) => {
      if (!m && child.isMesh) m = child;
    });
    return m;
  }, [glb1]);

  const mesh2 = useMemo(() => {
    let m: THREE.Mesh | null = null;
    glb2.scene.traverse((child: any) => {
      if (!m && child.isMesh) m = child;
    });
    return m;
  }, [glb2]);

  // Instanced Meshes
  const meshRef1 = useRef<THREE.InstancedMesh>(null!);
  const meshRef2 = useRef<THREE.InstancedMesh>(null!);
  
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const prevScroll = useRef(0);
  const displacements = useRef<THREE.Vector3[]>([]);
  const currentZ = useRef<number[]>([]);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Initialize Data
  const { data, count1, count2 } = useMemo(() => {
    const d: AsteroidInfo[] = [];
    displacements.current = [];
    currentZ.current = [];
    let c1 = 0;
    let c2 = 0;

    for (let i = 0; i < ASTEROID_COUNT; i++) {
      const type = Math.random() < 0.5 ? 0 : 1;
      const instanceIndex = type === 0 ? c1++ : c2++;

      // Distribute them more widely and deeper
      const depth = Math.random(); 
      // Increased spread factors to reduce clustering
      const spreadX = 50 + depth * 80; 
      const spreadY = 30 + depth * 50; 
      // Push start Z back a bit so they don't spawn in face
      const z = -10 - Math.random() * ASTEROID_DEPTH;
      
      const colorHex = ROCK_COLORS[Math.floor(Math.random() * ROCK_COLORS.length)];
      
      d.push({
        basePos: [
          (Math.random() - 0.5) * spreadX * 2,
          (Math.random() - 0.5) * spreadY * 2,
          z,
        ],
        // Varied scale, but avoid too many giant ones
        scale: Math.random() * 2.5 + 0.5, // Larger scale for impact
        rotSpeed: Math.random() * 0.2 + 0.05, // Slower, heavier feel
        rotAxis: new THREE.Vector3(
          Math.random() - 0.5,
          Math.random() - 0.5,
          Math.random() - 0.5
        ).normalize(),
        driftSpeed: 0.4 + Math.random() * 1.2,
        type,
        instanceIndex,
        color: new THREE.Color(colorHex),
      });
      displacements.current.push(new THREE.Vector3());
      currentZ.current.push(z);
    }
    return { data: d, count1: c1, count2: c2 };
  }, []);

  // Apply colors once on mount (or when mesh refs are ready)
  useEffect(() => {
    if (meshRef1.current && meshRef2.current) {
      data.forEach((info) => {
        if (info.type === 0) {
           meshRef1.current.setColorAt(info.instanceIndex, info.color);
        } else {
           meshRef2.current.setColorAt(info.instanceIndex, info.color);
        }
      });
      meshRef1.current.instanceColor!.needsUpdate = true;
      meshRef2.current.instanceColor!.needsUpdate = true;
    }
  }, [data, mesh1, mesh2]);

  useFrame((state, delta) => {
    if (!meshRef1.current || !meshRef2.current) return;

    // Mouse ray (once)
    _mouseNDC.set(mouseRef.current.x, -mouseRef.current.y);
    raycaster.setFromCamera(_mouseNDC, state.camera);
    const rayOrigin = raycaster.ray.origin;
    const rayDir = raycaster.ray.direction;

    // Scroll velocity
    const scrollDelta = scrollRef.current - prevScroll.current;
    prevScroll.current = scrollRef.current;
    const scrollSpeed = Math.abs(scrollDelta) * 400;

    // Update each asteroid
    for (let i = 0; i < ASTEROID_COUNT; i++) {
      const info = data[i];
      const disp = displacements.current[i];
      
      const time = state.clock.elapsedTime;
      
      // Move Z
      currentZ.current[i] += (0.05 + scrollSpeed * info.driftSpeed) * delta;

      // Recycle - further back and wider
      if (currentZ.current[i] > ASTEROID_RECYCLE_Z) {
        currentZ.current[i] = -ASTEROID_DEPTH - Math.random() * 30; // Recycle further back
        const spreadX = 50 + Math.random() * 80;
        const spreadY = 30 + Math.random() * 50;
        info.basePos[0] = (Math.random() - 0.5) * spreadX * 2;
        info.basePos[1] = (Math.random() - 0.5) * spreadY * 2;
        disp.set(0, 0, 0);
      }

      // World position
      _worldPos.set(
        info.basePos[0] + disp.x,
        info.basePos[1] + disp.y,
        currentZ.current[i] + disp.z
      );

      // Mouse repulsion
      _toAsteroid.copy(_worldPos).sub(rayOrigin);
      const projLength = _toAsteroid.dot(rayDir);
      if (projLength > 0) {
        _closestOnRay.copy(rayDir).multiplyScalar(projLength).add(rayOrigin);
        const distToRay = _worldPos.distanceTo(_closestOnRay);
        const repulsionRadius = 8 + info.scale * 3.0; // Slightly larger repulsion
        if (distToRay < repulsionRadius) {
          _pushDir.copy(_worldPos).sub(_closestOnRay).normalize();
          const strength = (1 - distToRay / repulsionRadius) * 10;
          disp.x += _pushDir.x * strength * delta * 60;
          disp.y += _pushDir.y * strength * delta * 60;
          disp.z += _pushDir.z * strength * delta * 60;
        }
      }

      // Spring back
      disp.x *= 0.96;
      disp.y *= 0.96;
      disp.z *= 0.96;

      // Update Dummy Object
      dummy.position.copy(_worldPos);
      dummy.rotation.set(
          info.rotAxis.x * time * info.rotSpeed,
          info.rotAxis.y * time * info.rotSpeed,
          info.rotAxis.z * time * info.rotSpeed
      );
      dummy.scale.setScalar(info.scale);
      dummy.updateMatrix();

      // Set Matrix
      if (info.type === 0) {
        meshRef1.current.setMatrixAt(info.instanceIndex, dummy.matrix);
      } else {
        meshRef2.current.setMatrixAt(info.instanceIndex, dummy.matrix);
      }
    }

    meshRef1.current.instanceMatrix.needsUpdate = true;
    meshRef2.current.instanceMatrix.needsUpdate = true;
  });

  if (!mesh1 || !mesh2) return null;

  const rockMaterial = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 0.6, // More specular to show surface detail
      metalness: 0.1,
      flatShading: false, // Ensure smooth falloff if geometry allows
  });

  return (
    <group>
      <instancedMesh
        ref={meshRef1}
        args={[(mesh1 as THREE.Mesh).geometry, rockMaterial, count1]}
      />
      <instancedMesh
        ref={meshRef2}
        args={[(mesh2 as THREE.Mesh).geometry, rockMaterial, count2]}
      />
    </group>
  );
}

// Preload models
useGLTF.preload("/models/asteroid_1.glb");
useGLTF.preload("/models/asteroid_2.glb");

/* ================================================================
   DUST / MICRO PARTICLES — drift toward viewer with scroll
   ================================================================ */
const DUST_COUNT = 4000;

function DustParticles({
  scrollRef,
}: {
  scrollRef: React.MutableRefObject<number>;
}) {
  const ref = useRef<THREE.Points>(null!);
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const prevScroll = useRef(0);

  const positions = useMemo(() => {
    const pos = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 220;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 220;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 350;
    }
    return pos;
  }, []);

  const dustTexture = useMemo(() => getStarTexture(), []);

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [positions]);

  useFrame((_, delta) => {
    if (!ref.current) return;

    const scrollDelta = scrollRef.current - prevScroll.current;
    prevScroll.current = scrollRef.current;
    const driftSpeed = Math.abs(scrollDelta) * 250 + 0.12;

    const posAttr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < DUST_COUNT; i++) {
      const idx = i * 3;
      arr[idx + 2] += driftSpeed * delta;
      if (arr[idx + 2] > 120) {
        arr[idx + 2] = -180;
        arr[idx] = (Math.random() - 0.5) * 220;
        arr[idx + 1] = (Math.random() - 0.5) * 220;
      }
    }
    posAttr.needsUpdate = true;
    ref.current.rotation.z += delta * 0.003;
  });

  return (
    <points ref={ref} geometry={geom} frustumCulled={false}>
      <pointsMaterial
        map={dustTexture}
        size={0.15}
        color="#aabbcc"
        transparent
        opacity={0.25}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Scene({
  scrollRef,
  mouseRef,
}: {
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  useFrame((state) => {
    // ... Parallax ...
    const mp = mouseRef.current;
    const scroll = scrollRef.current;

    state.camera.rotation.y = THREE.MathUtils.lerp(
      state.camera.rotation.y,
      mp.x * 0.035,
      0.03
    );
    state.camera.rotation.x = THREE.MathUtils.lerp(
      state.camera.rotation.x,
      mp.y * -0.025,
      0.03
    );

    state.camera.position.z = 20 - scroll * 10;
    state.camera.rotation.z = THREE.MathUtils.lerp(
      state.camera.rotation.z,
      scroll * 0.06,
      0.05
    );
  });

  return (
    <>
      <color attach="background" args={["#030308"]} />

      {/* Low ambient to keep shadows dark and dramatic */}
      <ambientLight intensity={0.2} />

      {/* POWERFUL Key light to reveal shape */}
      <pointLight position={[40, 30, 40]} intensity={4.0} color="#fffcf5" distance={100} decay={2} />

      {/* Strong Rim light for silhouette definition */}
      <spotLight position={[-40, 20, -20]} angle={0.6} penumbra={0.5} intensity={5.0} color="#dae6f5" distance={100} />
      
      {/* Secondary Rim/Fill */}
      <pointLight position={[-20, -30, -20]} intensity={2.0} color="#cfd8e3" />

      {/* Directional light to graze surfaces (brings out normal/geo detail) */}
      <directionalLight position={[10, 0, 10]} intensity={2.5} castShadow={false} />

      {/* Distance fog */}
      <fog attach="fog" args={["#030308", 30, 200]} />

      <WarpStars scrollRef={scrollRef} />
      <Asteroids mouseRef={mouseRef} scrollRef={scrollRef} />
      <DustParticles scrollRef={scrollRef} />
    </>
  );
}

/* ================================================================
   MAIN EXPORT
   ================================================================ */
export default function SpaceCanvas({
  scrollRef,
  mouseRef,
}: {
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 55, near: 0.1, far: 500 }}
        gl={{
          antialias: true,
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.4,
        }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Scene scrollRef={scrollRef} mouseRef={mouseRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}
