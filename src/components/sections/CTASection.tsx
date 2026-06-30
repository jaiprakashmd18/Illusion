"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenisInstance } from "@/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lenis = useLenisInstance();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        portalRef.current,
        { clipPath: "circle(6% at 50% 55%)" },
        {
          clipPath: "circle(85% at 50% 50%)",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 15%",
            scrub: 0.6,
          },
        },
      );
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 60, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "top 25%",
            scrub: 0.6,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const replay = () => {
    const target = document.querySelector("#hero");
    if (!target) return;
    if (lenis) lenis.scrollTo(target as HTMLElement, { duration: 1.6 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="cta"
      ref={sectionRef}
      aria-labelledby="cta-heading"
      className="relative isolate flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-32 sm:px-10"
    >
      <div
        ref={portalRef}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_srgb,var(--accent-2)_35%,var(--background))_0%,var(--background)_70%)]"
      />

      <div ref={contentRef} className="relative z-10 max-w-2xl text-center">
        <span className="font-mono text-xs tracking-[0.3em] text-accent">
          END OF THE TUNNEL
        </span>
        <h2
          id="cta-heading"
          className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl"
        >
          Ready to <span className="text-gradient">Bend Reality</span> Again?
        </h2>
        <p className="mt-5 text-foreground/65">
          The tunnel loops back on itself. Go find what you missed the first
          time through.
        </p>
        <button
          type="button"
          data-cursor="view"
          onClick={replay}
          className="neon-ring mt-10 rounded-full bg-accent px-9 py-4 font-semibold text-black transition-transform hover:scale-105 active:scale-95"
        >
          Replay the Illusion
        </button>
      </div>
    </section>
  );
}
