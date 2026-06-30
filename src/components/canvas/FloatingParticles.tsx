"use client";

import { Sparkles } from "@react-three/drei";

interface FloatingParticlesProps {
  count?: number;
  color?: string;
  size?: number;
  scale?: number | [number, number, number];
  speed?: number;
}

export function FloatingParticles({
  count = 180,
  color = "#7df9ff",
  size = 2.4,
  scale = 16,
  speed = 0.25,
}: FloatingParticlesProps) {
  return (
    <Sparkles
      count={count}
      scale={scale}
      size={size}
      speed={speed}
      color={color}
      noise={1.2}
    />
  );
}
