"use client";

import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export default function TunnelParticles() {
  const count = 2000;
  const mesh = useRef<THREE.InstancedMesh>(null);

  // Generate particles in a long cylinder/tunnel shape
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
        // Z range extended to cover the full scroll path and beyond
      const z = Math.random() * -1200; 
      const radius = 20 + Math.random() * 50; 
      const angle = Math.random() * Math.PI * 2;
      
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      
      const scale = Math.random();
      
      temp.push({ x, y, z, scale });
    }
    return temp;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Update matrices only ONCE
  useMemo(() => {
      // We use useMemo or useLayoutEffect to set initial positions. 
      // But we need 'mesh.current' which is available after render.
      // Actually, standard pattern is useEffect.
  }, []);

  // Use a ref to track if we initialized
  const initialized = useRef(false);

  useFrame((state, delta) => {
    if (!mesh.current) return;

    // Initialize positions once
    if (!initialized.current) {
        particles.forEach((particle, i) => {
            dummy.position.set(particle.x, particle.y, particle.z);
            dummy.scale.set(particle.scale, particle.scale, particle.scale);
            dummy.updateMatrix();
            mesh.current!.setMatrixAt(i, dummy.matrix);
        });
        mesh.current.instanceMatrix.needsUpdate = true;
        initialized.current = true;
    }

    // Rotate the whole tunnel for a warp speed feel
    mesh.current.rotation.z += delta * 0.05;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <dodecahedronGeometry args={[0.2, 0]} />
      <meshBasicMaterial color="#888888" transparent opacity={0.6} />
    </instancedMesh>
  );
}
