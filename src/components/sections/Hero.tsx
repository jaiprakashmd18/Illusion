"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";
import { useLenisInstance } from "@/providers/SmoothScrollProvider";

const HeroCanvas = dynamic(
  () => import("@/components/canvas/HeroCanvas").then((m) => m.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 animate-pulse bg-gradient-to-b from-[#090318] via-[#1c0c46] to-[#050508]" />
    ),
  },
);

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  const lenis = useLenisInstance();

  const scrollToNext = () => {
    const target = document.querySelector("#illusions");
    if (!target) return;
    if (lenis) lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      aria-label="Hero — an impossible dimension"
      className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <HeroCanvas />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <motion.span
          variants={item}
          className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-[11px] tracking-[0.25em] text-accent"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          REALITY.EXE HAS STOPPED RESPONDING
        </motion.span>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
        >
          Step Into an
          <br />
          <span className="text-gradient">Impossible</span> Dimension
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-balance text-base text-foreground/65 sm:text-lg"
        >
          Move your cursor. Bend the geometry. An infinite tunnel of light,
          impossible shapes, and reactive shaders — built to make you question
          what&rsquo;s actually there.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            data-cursor="view"
            onClick={scrollToNext}
            className="neon-ring group relative overflow-hidden rounded-full bg-accent px-8 py-3.5 font-semibold text-black transition-transform hover:scale-105 active:scale-95"
          >
            Enter the Illusion
          </button>
          <a
            href="#hologram"
            data-cursor="pointer"
            onClick={(e) => {
              e.preventDefault();
              const target = document.querySelector("#hologram");
              if (!target) return;
              if (lenis) lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
              else target.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-full border border-border-soft glass px-8 py-3.5 font-semibold text-foreground/80 transition-colors hover:text-foreground"
          >
            View Dimensions
          </a>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        data-cursor="pointer"
        aria-label="Scroll to next section"
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-foreground/50"
        >
          <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="8" cy="7" r="2" fill="currentColor" />
          </svg>
        </motion.div>
      </motion.button>
    </section>
  );
}
