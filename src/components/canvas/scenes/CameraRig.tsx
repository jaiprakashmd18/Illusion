"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { MutableRefObject } from "react";
import type { NormalizedPointer } from "@/hooks/useMousePosition";

export function CameraRig({
  pointerRef,
}: {
  pointerRef: MutableRefObject<NormalizedPointer>;
}) {
  const { camera } = useThree();

  useFrame(() => {
    const pointer = pointerRef.current;
    const targetX = pointer.x * 0.9;
    const targetY = pointer.y * 0.5;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
    camera.lookAt(0, 0, -4);
  });

  return null;
}
