"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { tunnelFragmentShader, tunnelVertexShader } from "@/shaders/tunnel";
import type { MutableRefObject } from "react";
import type { NormalizedPointer } from "@/hooks/useMousePosition";

const DARK = { a: "#090318", b: "#3a0d6e", c: "#7df9ff" };
const LIGHT = { a: "#dfe6ff", b: "#b9a3ff", c: "#0099aa" };

export function InfiniteTunnel({
  pointerRef,
}: {
  pointerRef: MutableRefObject<NormalizedPointer>;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { resolvedTheme } = useTheme();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color(DARK.a) },
      uColorB: { value: new THREE.Color(DARK.b) },
      uColorC: { value: new THREE.Color(DARK.c) },
    }),
    [],
  );

  useEffect(() => {
    const palette = resolvedTheme === "light" ? LIGHT : DARK;
    uniforms.uColorA.value.set(palette.a);
    uniforms.uColorB.value.set(palette.b);
    uniforms.uColorC.value.set(palette.c);
  }, [resolvedTheme, uniforms]);

  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
    uniforms.uMouse.value.set(pointerRef.current.x, pointerRef.current.y);
  });

  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -10]}>
      <cylinderGeometry args={[6, 6, 80, 48, 80, true]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={tunnelVertexShader}
        fragmentShader={tunnelFragmentShader}
        uniforms={uniforms}
        side={THREE.BackSide}
      />
    </mesh>
  );
}
