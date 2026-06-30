export function ScintillatingGrid() {
  return (
    <div
      className="h-full w-full rounded-xl"
      role="img"
      aria-label="Scintillating grid illusion: ghostly grey dots appear to flicker at the white line intersections"
      style={{
        backgroundColor: "#0a0a0a",
        backgroundImage: `
          linear-gradient(#d8d8d8 2px, transparent 2px),
          linear-gradient(90deg, #d8d8d8 2px, transparent 2px),
          radial-gradient(circle at center, #555 0%, #555 35%, transparent 36%)
        `,
        backgroundSize: "32px 32px, 32px 32px, 32px 32px",
        backgroundPosition: "0 0, 0 0, -16px -16px",
      }}
    />
  );
}
