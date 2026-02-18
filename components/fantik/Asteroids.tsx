"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Float } from "@react-three/drei";

function Asteroid({ position, scale, rotationSpeed }: { position: [number, number, number], scale: number, rotationSpeed: number }) {
  const mesh = useRef<THREE.Mesh>(null!);
  
  // Random rotation axis
  const rotationAxis = useMemo(() => new THREE.Vector3(Math.random(), Math.random(), Math.random()).normalize(), []);

  useFrame((state, delta) => {
    mesh.current.rotateOnAxis(rotationAxis, rotationSpeed * delta);
  });

  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={mesh} position={position} scale={scale}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial 
          color="#333333" 
          roughness={0.8} 
          metalness={0.2} 
          flatShading={true}
        />
      </mesh>
    </Float>
  );
}

export default function Asteroids() {
  // Generate random asteroids at various Z-depths
  // We want them to appear from "deep space" (negative Z) to closer (near 0)
  const asteroids = useMemo(() => {
    const temp = [];
    const count = 40;
    
    for (let i = 0; i < count; i++) {
      const z = -Math.random() * 800 - 50; // Z from -50 to -850
      
      // The further away (more negative Z), the wider the spread X/Y needs to be to be seen
      // field of view projection means distant objects need larger X/Y coords
      const spread = Math.abs(z) * 0.5 + 20; 
      
      const x = (Math.random() - 0.5) * spread * 2;
      const y = (Math.random() - 0.5) * spread * 1.5;
      const scale = Math.random() * 3 + 0.5;
      const rotationSpeed = Math.random() * 0.5 + 0.1;

      temp.push({ position: [x, y, z] as [number, number, number], scale, rotationSpeed });
    }
    return temp;
  }, []);

  return (
    <group>
      {asteroids.map((asteroid, i) => (
        <Asteroid 
            key={i} 
            position={asteroid.position} 
            scale={asteroid.scale} 
            rotationSpeed={asteroid.rotationSpeed}
        />
      ))}
    </group>
  );
}
