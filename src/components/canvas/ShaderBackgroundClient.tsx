"use client";

import dynamic from "next/dynamic";

const ShaderBackground = dynamic(
  () =>
    import("./ShaderBackground").then((m) => m.ShaderBackground),
  { ssr: false },
);

export function ShaderBackgroundClient() {
  return <ShaderBackground />;
}
