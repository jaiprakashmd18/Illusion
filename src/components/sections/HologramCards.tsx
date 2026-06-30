"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";

const DIMENSIONS = [
  {
    id: "tunnel",
    title: "The Tunnel",
    glyph: "01",
    summary: "Infinite recursion, rendered in real time.",
    detail:
      "A cylindrical shader scrolls energy rings toward you forever without ever moving the geometry — depth that costs nothing, distance that never ends.",
    color: "#7df9ff",
  },
  {
    id: "core",
    title: "The Core",
    glyph: "02",
    summary: "Liquid geometry that refuses to hold still.",
    detail:
      "A distorted icosahedron wrapped in a refractive shell, bending light through itself while wireframe knots fold around it in defiance of Euclid.",
    color: "#b388ff",
  },
  {
    id: "mirror",
    title: "The Mirror",
    glyph: "03",
    summary: "A reflection that reflects itself.",
    detail:
      "Concentric frames spiral toward a vanishing point that's always one ring further away — recursion you can actually feel scrolling past you.",
    color: "#ff5ec4",
  },
  {
    id: "field",
    title: "The Field",
    glyph: "04",
    summary: "Particles suspended in impossible light.",
    detail:
      "Thousands of floating points drift through volumetric glow, reacting to bloom and chromatic aberration as if light itself were unstable here.",
    color: "#7df9ff",
  },
];

export function HologramCards() {
  const [active, setActive] = useState<(typeof DIMENSIONS)[number] | null>(null);

  return (
    <section
      id="hologram"
      aria-labelledby="hologram-heading"
      className="relative px-6 py-28 sm:px-10"
    >
      <SectionHeading
        eyebrow="OPEN A DIMENSION"
        title="Holographic Fragments"
        description="Each card is a window. Tilt to catch the light, click to step through."
      />

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {DIMENSIONS.map((dim) => (
          <TiltCard key={dim.id} intensity={16} className="rounded-2xl">
            <button
              type="button"
              data-cursor="view"
              onClick={() => setActive(dim)}
              aria-haspopup="dialog"
              className="relative flex h-64 w-full flex-col justify-between overflow-hidden rounded-2xl border border-border-soft p-5 text-left"
              style={{
                background: `linear-gradient(155deg, color-mix(in srgb, ${dim.color} 18%, var(--surface)) 0%, var(--surface) 60%)`,
              }}
            >
              <div
                className="pointer-events-none absolute -inset-10 opacity-40 blur-2xl"
                style={{
                  background: `radial-gradient(circle at 30% 20%, ${dim.color}, transparent 60%)`,
                }}
              />
              <span
                className="relative font-mono text-xs tracking-[0.3em]"
                style={{ color: dim.color }}
              >
                {dim.glyph}
              </span>
              <div className="relative">
                <h3 className="font-display text-xl font-semibold">{dim.title}</h3>
                <p className="mt-2 text-sm text-foreground/55">{dim.summary}</p>
              </div>
            </button>
          </TiltCard>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dimension-title"
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotateX: 12 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotateX: -12 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-lg rounded-3xl p-8"
              style={{ boxShadow: `0 0 60px ${active.color}55` }}
            >
              <button
                type="button"
                data-cursor="pointer"
                aria-label="Close dimension"
                onClick={() => setActive(null)}
                className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-border-soft text-foreground/60 hover:text-foreground"
              >
                ✕
              </button>
              <span
                className="font-mono text-xs tracking-[0.3em]"
                style={{ color: active.color }}
              >
                {active.glyph}
              </span>
              <h3
                id="dimension-title"
                className="mt-3 font-display text-3xl font-semibold"
              >
                {active.title}
              </h3>
              <p className="mt-4 text-foreground/70">{active.detail}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
