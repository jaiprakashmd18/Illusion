"use client";

import { useEffect, useRef } from "react";

export interface NormalizedPointer {
  x: number;
  y: number;
  clientX: number;
  clientY: number;
}

/**
 * Tracks pointer position in a ref (not state) so high-frequency mouse
 * movement never triggers a React re-render. Consumers read `.current`
 * inside rAF loops (R3F useFrame, GSAP tickers, shader uniforms).
 */
export function useMousePosition() {
  const pointer = useRef<NormalizedPointer>({
    x: 0,
    y: 0,
    clientX: 0,
    clientY: 0,
  });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
        clientX: e.clientX,
        clientY: e.clientY,
      };
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return pointer;
}
