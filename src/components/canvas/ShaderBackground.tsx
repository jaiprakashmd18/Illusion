"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { auroraFragmentShader, auroraVertexShader } from "@/shaders/aurora";
import { useMousePosition, type NormalizedPointer } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { MutableRefObject } from "react";

const DARK_PALETTE = {
  a: "#05050d",
  b: "#1c0c46",
  c: "#7df9ff",
  intensity: 1,
};

const LIGHT_PALETTE = {
  a: "#e6ecff",
  b: "#cdb8ff",
  c: "#0099aa",
  intensity: 0.55,
};

function AuroraMesh({
  pointerRef,
}: {
  pointerRef: MutableRefObject<NormalizedPointer>;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport, size } = useThree();
  const { resolvedTheme } = useTheme();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uColorA: { value: new THREE.Color(DARK_PALETTE.a) },
      uColorB: { value: new THREE.Color(DARK_PALETTE.b) },
      uColorC: { value: new THREE.Color(DARK_PALETTE.c) },
      uIntensity: { value: DARK_PALETTE.intensity },
    }),
    [],
  );

  useEffect(() => {
    const palette = resolvedTheme === "light" ? LIGHT_PALETTE : DARK_PALETTE;
    uniforms.uColorA.value.set(palette.a);
    uniforms.uColorB.value.set(palette.b);
    uniforms.uColorC.value.set(palette.c);
    uniforms.uIntensity.value = palette.intensity;
  }, [resolvedTheme, uniforms]);

  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
    const pointer = pointerRef.current;
    uniforms.uMouse.value.set((pointer.x + 1) / 2, (pointer.y + 1) / 2);
    uniforms.uResolution.value.set(size.width, size.height);
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={auroraVertexShader}
        fragmentShader={auroraFragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export function ShaderBackground() {
  const pointerRef = useMousePosition();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-gradient-to-br from-[#05050d] via-[#1c0c46] to-[#05050d] dark:opacity-100"
      />
    );
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10">
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], zoom: 1 }}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <AuroraMesh pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
