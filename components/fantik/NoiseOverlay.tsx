"use client";

import { useEffect, useState } from "react";

export default function NoiseOverlay() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="noise-bg fixed inset-0 w-full h-full pointer-events-none z-[9999] opacity-[0.07]" />
  );
}
