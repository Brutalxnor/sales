"use client";

import { useEffect, useRef, useCallback } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const ringX = useRef(0);
  const ringY = useRef(0);
  const hovering = useRef(false);
  const animFrame = useRef<number>(0);

  const onMouseMove = useCallback((e: MouseEvent) => {
    mouseX.current = e.clientX;
    mouseY.current = e.clientY;

    if (dotRef.current) {
      dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    }
  }, []);

  const onMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const isInteractive =
      target.tagName === "A" ||
      target.tagName === "BUTTON" ||
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.tagName === "LABEL" ||
      target.closest("a") ||
      target.closest("button") ||
      target.classList.contains("interactive");

    if (isInteractive && !hovering.current) {
      hovering.current = true;
      dotRef.current?.classList.add("hovering");
      ringRef.current?.classList.add("hovering");
    } else if (!isInteractive && hovering.current) {
      hovering.current = false;
      dotRef.current?.classList.remove("hovering");
      ringRef.current?.classList.remove("hovering");
    }
  }, []);

  useEffect(() => {
    const animate = () => {
      ringX.current += (mouseX.current - ringX.current) * 0.08;
      ringY.current += (mouseY.current - ringY.current) * 0.08;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX.current - 20}px, ${ringY.current - 20}px)`;
      }

      animFrame.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(animFrame.current);
    };
  }, [onMouseMove, onMouseOver]);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
