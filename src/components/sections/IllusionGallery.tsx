"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { CafeWallIllusion } from "@/components/illusions/CafeWallIllusion";
import { ScintillatingGrid } from "@/components/illusions/ScintillatingGrid";
import { InfiniteMirrorTunnel } from "@/components/illusions/InfiniteMirrorTunnel";
import { SimultaneousContrast } from "@/components/illusions/SimultaneousContrast";
import { NeckerCube } from "@/components/illusions/NeckerCube";
import { MoireSpiral } from "@/components/illusions/MoireSpiral";

const ILLUSIONS = [
  {
    title: "Café Wall",
    description: "Perfectly straight rows that your brain insists are slanted.",
    node: <CafeWallIllusion />,
  },
  {
    title: "Scintillating Grid",
    description: "Phantom dots flicker in your peripheral vision, never head-on.",
    node: <ScintillatingGrid />,
  },
  {
    title: "Infinite Mirror",
    description: "Concentric frames spinning toward a vanishing point that never arrives.",
    node: <InfiniteMirrorTunnel />,
  },
  {
    title: "Simultaneous Contrast",
    description: "Two identical greys, two completely different stories.",
    node: <SimultaneousContrast />,
  },
  {
    title: "Necker Cube",
    description: "Click to flip which face your mind decides is in front.",
    node: <NeckerCube />,
  },
  {
    title: "Moiré Field",
    description: "Two rotating gratings interfere into a pulsing energy ring.",
    node: <MoireSpiral />,
  },
];

export function IllusionGallery() {
  return (
    <section
      id="illusions"
      aria-labelledby="illusions-heading"
      className="relative px-6 py-28 sm:px-10"
    >
      <SectionHeading
        eyebrow="PERCEPTION ENGINE"
        title="Your Eyes Will Disagree With Your Brain"
        description="Six classic optical illusions, rebuilt for the web. Hover, tilt, and click — nothing here is what it seems."
      />

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ILLUSIONS.map((illusion, i) => (
          <motion.div
            key={illusion.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltCard className="glass overflow-hidden rounded-2xl p-4" intensity={8}>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                {illusion.node}
              </div>
              <div className="mt-4 px-1 pb-1">
                <h3 className="font-display text-lg font-semibold">
                  {illusion.title}
                </h3>
                <p className="mt-1 text-sm text-foreground/55">
                  {illusion.description}
                </p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
