"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "next-themes";
import type { MutableRefObject } from "react";
import type { NormalizedPointer } from "@/hooks/useMousePosition";

const DARK = {
  core: "#7df9ff",
  coreEmissive: "#1a3aff",
  wire: "#b388ff",
  ringA: "#7df9ff",
  ringB: "#ff5ec4",
};
const LIGHT = {
  core: "#0099aa",
  coreEmissive: "#3a0d6e",
  wire: "#6a3fd6",
  ringA: "#0099aa",
  ringB: "#c2185b",
};

export function ImpossibleCore({
  pointerRef,
}: {
  pointerRef: MutableRefObject<NormalizedPointer>;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringGroupRef = useRef<THREE.Group>(null);
  const { resolvedTheme } = useTheme();
  const palette = resolvedTheme === "light" ? LIGHT : DARK;

  useFrame((state, delta) => {
    const pointer = pointerRef.current;

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25;
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        pointer.y * 0.4,
        0.04,
      );
    }
    if (wireRef.current) {
      wireRef.current.rotation.x -= delta * 0.15;
      wireRef.current.rotation.z += delta * 0.1;
      wireRef.current.rotation.y = THREE.MathUtils.lerp(
        wireRef.current.rotation.y,
        pointer.x * 0.5,
        0.04,
      );
    }
    if (ringGroupRef.current) {
      ringGroupRef.current.rotation.z = state.clock.elapsedTime * 0.12;
      ringGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        ringGroupRef.current.rotation.x,
        -pointer.y * 0.3,
        0.03,
      );
    }
  });

  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.6, 12]} />
          <MeshDistortMaterial
            color={palette.core}
            emissive={palette.coreEmissive}
            emissiveIntensity={0.4}
            roughness={0.15}
            metalness={0.6}
            distort={0.42}
            speed={1.8}
          />
        </mesh>
      </Float>

      <mesh ref={wireRef} scale={1.9}>
        <torusKnotGeometry args={[1, 0.3, 220, 24, 2, 3]} />
        <meshBasicMaterial color={palette.wire} wireframe transparent opacity={0.35} />
      </mesh>

      <group ref={ringGroupRef}>
        {[2.6, 3.2, 3.8].map((radius, i) => (
          <mesh key={radius} rotation={[Math.PI / 2 + i * 0.3, i * 0.4, 0]}>
            <torusGeometry args={[radius, 0.015, 16, 120]} />
            <meshBasicMaterial
              color={i === 1 ? palette.ringB : palette.ringA}
              transparent
              opacity={0.55 - i * 0.1}
            />
          </mesh>
        ))}
      </group>

      <mesh>
        <sphereGeometry args={[1.05, 64, 64]} />
        <MeshTransmissionMaterial
          thickness={0.4}
          roughness={0.05}
          transmission={1}
          ior={1.3}
          chromaticAberration={0.04}
          backside
        />
      </mesh>
    </group>
  );
}
