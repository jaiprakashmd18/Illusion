"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface Particle {
  x: number;
  y: number;
  life: number;
  vx: number;
  vy: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor]';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const lastSpawn = useRef(0);
  const [supportsHover, setSupportsHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setSupportsHover(mq.matches);
    const listener = (e: MediaQueryListEvent) => setSupportsHover(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    if (!supportsHover) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    const canvas = canvasRef.current;
    if (!dot || !ring || !canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const setDotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const setDotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const setRingX = gsap.quickTo(ring, "x", { duration: 0.5, ease: "elastic.out(1, 0.6)" });
    const setRingY = gsap.quickTo(ring, "y", { duration: 0.5, ease: "elastic.out(1, 0.6)" });

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setDotX(mouseX);
      setDotY(mouseY);
      setRingX(mouseX);
      setRingY(mouseY);

      if (!prefersReduced && performance.now() - lastSpawn.current > 28) {
        lastSpawn.current = performance.now();
        particles.current.push({
          x: mouseX,
          y: mouseY,
          life: 1,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
        });
        if (particles.current.length > 60) particles.current.shift();
      }
    };

    const handleDown = () => {
      gsap.to(ring, { scale: 0.75, duration: 0.25, ease: "power2.out" });
    };
    const handleUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.5)" });
    };

    let currentTarget: Element | null = null;
    const handleOver = (e: PointerEvent) => {
      const target = (e.target as Element)?.closest(INTERACTIVE_SELECTOR);
      if (!target || target === currentTarget) return;
      currentTarget = target;
      const cursorType = target.getAttribute("data-cursor");
      gsap.to(ring, {
        scale: cursorType === "view" ? 2.6 : 1.8,
        duration: 0.4,
        ease: "power3.out",
      });
      ring.classList.add("cursor-active");
      if (label) {
        label.textContent =
          cursorType === "view" ? "VIEW" : cursorType === "drag" ? "DRAG" : "";
        gsap.to(label, { opacity: cursorType ? 1 : 0, duration: 0.3 });
      }
    };
    const handleOut = (e: PointerEvent) => {
      const related = e.relatedTarget as Element | null;
      if (related?.closest(INTERACTIVE_SELECTOR)) return;
      currentTarget = null;
      gsap.to(ring, { scale: 1, duration: 0.4, ease: "power3.out" });
      ring.classList.remove("cursor-active");
      if (label) gsap.to(label, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointerover", handleOver, true);
    window.addEventListener("pointerout", handleOut, true);

    let rafId: number;
    const renderParticles = () => {
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.current.forEach((p) => {
          p.life -= 0.025;
          p.x += p.vx;
          p.y += p.vy;
          if (p.life <= 0) return;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.5 * p.life, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(125, 249, 255, ${p.life * 0.5})`;
          ctx.fill();
        });
        particles.current = particles.current.filter((p) => p.life > 0);
      }
      rafId = requestAnimationFrame(renderParticles);
    };
    if (!prefersReduced) rafId = requestAnimationFrame(renderParticles);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointerover", handleOver, true);
      window.removeEventListener("pointerout", handleOut, true);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [supportsHover]);

  if (!supportsHover) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none">
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[90] pointer-events-none mix-blend-screen"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 z-[91] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/70 pointer-events-none [&.cursor-active]:border-accent [&.cursor-active]:bg-accent/10"
        style={{ boxShadow: "0 0 16px var(--accent), 0 0 4px var(--accent) inset" }}
      >
        <span
          ref={labelRef}
          className="absolute inset-0 flex items-center justify-center text-[9px] font-mono tracking-widest text-accent opacity-0"
        />
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 z-[92] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent pointer-events-none"
      />
    </div>
  );
}
