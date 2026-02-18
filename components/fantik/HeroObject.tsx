"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function HeroObject() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current || !wireframeRef.current) return;

    // Constant slow rotation
    meshRef.current.rotation.x += delta * 0.1;
    meshRef.current.rotation.y += delta * 0.15;
    
    wireframeRef.current.rotation.x = meshRef.current.rotation.x;
    wireframeRef.current.rotation.y = meshRef.current.rotation.y;

    // Mouse interaction (Parallax/Tilt)
    // The object itself stays at 0,0,0 generally, but tilts towards mouse
    const targetRotX = state.mouse.y * 0.5;
    const targetRotY = state.mouse.x * 0.5;

    meshRef.current.rotation.x += (targetRotX - meshRef.current.rotation.x) * 0.02;
    meshRef.current.rotation.y += (targetRotY - meshRef.current.rotation.y) * 0.02;
  });

  return (
    <group position={[0, 0, -20]}> 
      {/* Inner Black Core to block stars behind it */}
      <mesh ref={meshRef} scale={2}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="black" />
      </mesh>

      {/* Outer Wireframe - The "Tech" Look */}
      <mesh ref={wireframeRef} scale={2.05}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="white" wireframe wireframeLinewidth={2} transparent opacity={0.3} />
      </mesh>
    </group>
  );
}
