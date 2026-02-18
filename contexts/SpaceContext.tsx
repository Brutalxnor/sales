"use client";

import React, {
  createContext,
  useContext,
  useRef,
  useEffect,
  useState,
  type ReactNode,
  type MutableRefObject,
} from "react";

/* ----------------------------------------------------------------
   Types
   ---------------------------------------------------------------- */
interface SpaceContextValue {
  scrollRef: MutableRefObject<number>;
  mouseRef: MutableRefObject<{ x: number; y: number }>;
  targetScroll: MutableRefObject<number>;
  /** Replace the current target scroll (0–1) from a page */
  setTargetScroll: (v: number) => void;
  /** Number of sections the current page has registered */
  sectionCount: MutableRefObject<number>;
  loaded: boolean;
}

const SpaceContext = createContext<SpaceContextValue | null>(null);

export function useSpace() {
  const ctx = useContext(SpaceContext);
  if (!ctx) throw new Error("useSpace must be used inside SpaceProvider");
  return ctx;
}

/* ----------------------------------------------------------------
   Constants — snap-to-section scroll system
   ---------------------------------------------------------------- */
const WHEEL_SENSITIVITY = 0.00018;   // Slower than before — prevents skipping
const TOUCH_SENSITIVITY = 0.001;
const MAX_DELTA = 0.04;              // Max scroll per single wheel event
const IDLE_MS = 300;                 // ms of no input before snap engages
const SNAP_LERP = 0.045;            // Lerp speed when snapping to section
const ACTIVE_LERP = 0.07;           // Lerp speed during active scrolling
const SNAP_THRESHOLD = 0.005;       // Close enough = snapped

/* ----------------------------------------------------------------
   Provider — manages scroll, mouse, snap-to-section animation
   ---------------------------------------------------------------- */
export function SpaceProvider({ children }: { children: ReactNode }) {
  const targetScroll = useRef(0);
  const currentScroll = useRef(0);
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const sectionCount = useRef(5);
  const touchStartY = useRef(0);
  const animFrameRef = useRef(0);
  const lastInputTime = useRef(0);
  const isSnapping = useRef(false);
  const [loaded, setLoaded] = useState(false);

  const setTargetScroll = (v: number) => {
    targetScroll.current = Math.max(0, Math.min(1, v));
    currentScroll.current = Math.max(0, Math.min(1, v));
    scrollRef.current = currentScroll.current;
    lastInputTime.current = 0;
    isSnapping.current = false;
  };

  /** Find the nearest section center (0–1) for the given scroll value */
  const nearestCenter = (scroll: number, count: number): number => {
    if (count <= 1) return 0;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < count; i++) {
      const c = i / (count - 1);
      const d = Math.abs(scroll - c);
      if (d < bestDist) {
        bestDist = d;
        best = c;
      }
    }
    return best;
  };

  // Mark loaded after mount
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Mouse tracking
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Scroll input (wheel + touch + keyboard) — with velocity clamping
  useEffect(() => {
    const markActive = () => {
      lastInputTime.current = performance.now();
      isSnapping.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      markActive();
      // Clamp delta so fast scrolling can't skip sections
      const raw = e.deltaY * WHEEL_SENSITIVITY;
      const clamped = Math.max(-MAX_DELTA, Math.min(MAX_DELTA, raw));
      targetScroll.current = Math.max(
        0,
        Math.min(1, targetScroll.current + clamped)
      );
    };
    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
      markActive();
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      markActive();
      const dy = touchStartY.current - e.touches[0].clientY;
      touchStartY.current = e.touches[0].clientY;
      const raw = dy * TOUCH_SENSITIVITY;
      const clamped = Math.max(-MAX_DELTA, Math.min(MAX_DELTA, raw));
      targetScroll.current = Math.max(
        0,
        Math.min(1, targetScroll.current + clamped)
      );
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        markActive();
        // Jump to next section center
        const N = sectionCount.current;
        const curr = nearestCenter(currentScroll.current, N);
        const idx = Math.round(curr * (N - 1));
        const next = Math.min(N - 1, idx + 1) / (N - 1);
        targetScroll.current = next;
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        markActive();
        const N = sectionCount.current;
        const curr = nearestCenter(currentScroll.current, N);
        const idx = Math.round(curr * (N - 1));
        const prev = Math.max(0, idx - 1) / (N - 1);
        targetScroll.current = prev;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Animation loop — smooth lerp + magnetic snap-to-section
  useEffect(() => {
    const tick = () => {
      const now = performance.now();
      const timeSinceInput = now - lastInputTime.current;
      const idle = lastInputTime.current > 0 && timeSinceInput > IDLE_MS;

      // When idle, snap targetScroll to nearest section center
      if (idle && !isSnapping.current) {
        const snap = nearestCenter(currentScroll.current, sectionCount.current);
        targetScroll.current = snap;
        isSnapping.current = true;
      }

      // Choose lerp speed — slower for snapping (smooth glide), faster while scrolling
      const lerp = isSnapping.current ? SNAP_LERP : ACTIVE_LERP;

      currentScroll.current +=
        (targetScroll.current - currentScroll.current) * lerp;

      // Snap exactly when close enough (prevent infinite tiny movements)
      if (Math.abs(targetScroll.current - currentScroll.current) < SNAP_THRESHOLD * 0.1) {
        currentScroll.current = targetScroll.current;
      }

      scrollRef.current = currentScroll.current;
      animFrameRef.current = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  return (
    <SpaceContext.Provider
      value={{
        scrollRef,
        mouseRef,
        targetScroll,
        setTargetScroll,
        sectionCount,
        loaded,
      }}
    >
      {children}
    </SpaceContext.Provider>
  );
}
