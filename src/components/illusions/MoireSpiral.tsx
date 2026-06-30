export function MoireSpiral() {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-xl bg-black"
      role="img"
      aria-label="Moiré spiral illusion: two layered radial patterns rotating at different speeds create a pulsing energy field"
    >
      <div
        className="absolute -inset-6 animate-spin"
        style={{
          animationDuration: "10s",
          background:
            "repeating-conic-gradient(from 0deg, #7df9ff 0deg 4deg, transparent 4deg 16deg)",
          opacity: 0.55,
        }}
      />
      <div
        className="absolute -inset-6 animate-spin"
        style={{
          animationDuration: "16s",
          animationDirection: "reverse",
          background:
            "repeating-conic-gradient(from 0deg, #ff5ec4 0deg 3deg, transparent 3deg 14deg)",
          opacity: 0.45,
          mixBlendMode: "screen",
        }}
      />
      <div className="absolute inset-0 [background:radial-gradient(circle,transparent_30%,black_72%)]" />
    </div>
  );
}
