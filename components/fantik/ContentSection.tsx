"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface ContentSectionProps {
  children: React.ReactNode;
  z: number; // Z-depth position
  className?: string; // Unused now in pure 3D but kept for compat
}

export default function ContentSection({ children, z }: ContentSectionProps) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    
    // Distance from camera to this section
    const dist = Math.abs(camera.position.z - z);
    
    // Visibility Range
    const fadeStart = 50;    // Full visibility
    const fadeEnd = 800;     // Fade out boundary
    
    let opacity = 0;
    let scale = 1;
    
    if (dist < fadeStart) {
        opacity = 1;
        scale = 1;
    } else if (dist < fadeEnd) {
        const progress = 1 - (dist - fadeStart) / (fadeEnd - fadeStart);
        opacity = progress;
        scale = 0.8 + (0.2 * progress);
    } else {
        opacity = 0;
        scale = 0.8;
    }
    
    // Apply to Group
    groupRef.current.visible = opacity > 0.01;
    groupRef.current.scale.setScalar(scale);
    
    // Apply opacity to children materials if possible (Hard in generic group)
    // For 3D Text, we might need to drill props, but 'scale' and 'visible' are good enough for the "Pop in" effect.
    // If we want true fade, we'd need to update materials. 
    // For now, let's rely on Fog to hide them in the distance!
    // The scale effect is the primary interaction.
  });

  return (
    <group ref={groupRef} position={[0, 0, z]}>
        {children}
    </group>
  );
}


