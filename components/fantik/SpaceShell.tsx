"use client";

import { useSpace } from "@/contexts/SpaceContext";
import SpaceCanvas from "./SpaceCanvas";
import CustomCursor from "./CustomCursor";

export default function SpaceShell({ children }: { children: React.ReactNode }) {
  const { scrollRef, mouseRef, loaded } = useSpace();

  return (
    <div className="fixed inset-0 bg-[#030308] overflow-hidden select-none">
      {/* 3D Background — persists across page navigations */}
      <SpaceCanvas scrollRef={scrollRef} mouseRef={mouseRef} />

      {/* Page content slot */}
      <div
        className="relative z-10 w-full h-full"
        style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.8s ease" }}
      >
        {children}
      </div>

      {/* Vignette overlay */}
      <div className="vignette" />

      {/* Noise overlay */}
      <div className="noise-layer" />

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Copyright */}
      <div className="copyright">© {new Date().getFullYear()}</div>
    </div>
  );
}
