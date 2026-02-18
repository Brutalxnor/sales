"use client";

import { useEffect, useState } from "react";
import { Rocket } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollRocket() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  // Transform scroll progress (0-1) to percentage string for top position
  const yRange = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 h-[400px] w-[2px] bg-white/10 hidden lg:block z-50">
        {/* Progress Bar */}
        <motion.div 
            style={{ scaleY, originY: 0 }} 
            className="absolute top-0 left-0 w-full bg-white h-full"
        />

        {/* Rocket Icon following scroll */}
        <motion.div 
            className="absolute -left-[11px] w-6 h-6 text-white"
            style={{ top: yRange }} 
        >
            <Rocket size={24} className="-rotate-45" />
        </motion.div>

        {/* Section Dots */}
        {[0, 0.25, 0.5, 0.75, 1].map((pos, i) => (
            <div 
                key={i} 
                className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full transition-transform hover:scale-150 cursor-pointer opacity-50 hover:opacity-100"
                style={{ top: `${pos * 100}%` }}
                title={`Section ${i + 1}`}
            />
        ))}
    </div>
  );
}
