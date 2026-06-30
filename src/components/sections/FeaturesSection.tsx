"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FEATURES = [
  {
    title: "WebGL at Full Tilt",
    description: "Custom GLSL shaders, bloom, and chromatic aberration tuned for high frame rates.",
    icon: (
      <path d="M12 2 2 7l10 5 10-5-10-5Zm0 8L2 15l10 5 10-5-10-5Z" />
    ),
  },
  {
    title: "Built to Reach Everyone",
    description: "Reduced-motion fallbacks, semantic markup, and keyboard-navigable interactions.",
    icon: <path d="M12 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 10c-4.4 0-8 2.2-8 5v3h16v-3c0-2.8-3.6-5-8-5Z" />,
  },
  {
    title: "Responsive to the Pixel",
    description: "Fluid layouts and typography that hold up from a watch to an ultrawide.",
    icon: <path d="M4 4h16v12H4V4Zm3 16h10v2H7v-2Z" />,
  },
  {
    title: "Dark by Default",
    description: "A theme system tuned for both an obsidian void and a daylight palette.",
    icon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />,
  },
  {
    title: "Discoverable",
    description: "Structured metadata, Open Graph, and semantic headings out of the box.",
    icon: <path d="m12 2 2.9 6.6L22 9.3l-5 4.9 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-4.9 7.1-.7L12 2Z" />,
  },
  {
    title: "Composable Architecture",
    description: "Scenes, shaders, hooks, and UI primitives — each piece reusable on its own.",
    icon: <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" />,
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative px-6 py-28 sm:px-10"
    >
      <SectionHeading
        eyebrow="UNDER THE HOOD"
        title="Premium Everywhere, Not Just on the Surface"
        description="A production-grade build: fast, accessible, and tuned for every screen — not just the demo reel."
      />

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass group rounded-2xl p-6 transition-colors hover:border-accent/40"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-8 w-8 text-accent transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            >
              {feature.icon}
            </svg>
            <h3 className="mt-4 font-display text-lg font-semibold">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm text-foreground/55">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
