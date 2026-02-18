"use client";

import { useRef, useEffect } from "react";
import { Html } from "@react-three/drei";

interface SectionTitleProps {
  children: string;
  position?: [number, number, number];
  size?: number; // Used as a scale multiplier for the HTML wrapper
  color?: string;
  subtitle?: string;
}

export default function SectionTitle({ children, position = [0, 0, 0], size = 1, color = "white", subtitle }: SectionTitleProps) {
  // size=1 -> scale-100 (normal). size=2 -> scale-200.
  // We use CSS transform for text scaling to keep it crisp.
  
  const bodyRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    bodyRef.current = document.body;
  }, []);

  return (
    <group position={position}>
      <Html 
        transform 
        position={[0, 0, 0]} 
        style={{ pointerEvents: "none" }}
        portal={bodyRef as any} // Cast to any to avoid strict type issues with MutableRefObject vs RefObject
      >
         <div className="flex flex-col items-center justify-center text-center select-none w-[50vw]">
            <h2 
                className="font-[Inter] font-bold leading-none tracking-tighter"
                style={{ 
                    color: color, 
                    fontSize: `${size * 4}rem`, // Base size scaled by prop
                }}
            >
                {children}
            </h2>
            
            {subtitle && (
                <p 
                    className="font-light tracking-[0.2em] mt-4 uppercase opacity-60"
                    style={{ 
                        color: color,
                        fontSize: `${size * 0.8}rem`
                    }}
                >
                    {subtitle}
                </p>
            )}
         </div>
      </Html>
    </group>
  );
}
