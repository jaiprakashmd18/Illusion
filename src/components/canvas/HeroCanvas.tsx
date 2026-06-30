"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette } from "@react-three/postprocessing";
import { Vector2 } from "three";
import { useTheme } from "next-themes";
import { InfiniteTunnel } from "./scenes/InfiniteTunnel";
import { ImpossibleCore } from "./scenes/ImpossibleCore";
import { CameraRig } from "./scenes/CameraRig";
import { FloatingParticles } from "./FloatingParticles";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const chromaticOffset = new Vector2(0.0008, 0.0008);

function SceneFallback() {
  return null;
}

export function HeroCanvas() {
  const pointerRef = useMousePosition();
  const reducedMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 70, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.75]}
    >
      <color attach="background" args={[isLight ? "#dfe6ff" : "#050508"]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 2, 4]} intensity={2} color="#7df9ff" />
      <pointLight position={[-3, -2, -2]} intensity={1.4} color="#ff5ec4" />

      <Suspense fallback={<SceneFallback />}>
        <InfiniteTunnel pointerRef={pointerRef} />
        <ImpossibleCore pointerRef={pointerRef} />
        <FloatingParticles count={140} color="#b388ff" scale={10} size={3} />
      </Suspense>

      {!reducedMotion && <CameraRig pointerRef={pointerRef} />}

      {!reducedMotion && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.9}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.4}
            mipmapBlur
          />
          <ChromaticAberration offset={chromaticOffset} />
          <Noise opacity={0.025} />
          <Vignette eskil={false} offset={0.15} darkness={0.9} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
