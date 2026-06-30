const RING_COUNT = 14;

export function InfiniteMirrorTunnel() {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-xl bg-black"
      role="img"
      aria-label="Infinite mirror tunnel illusion: concentric frames receding endlessly toward a glowing vanishing point"
    >
      <div className="absolute inset-0 flex items-center justify-center [perspective:600px]">
        <div className="animate-mirror-spin relative h-[10px] w-[10px] [transform-style:preserve-3d]">
          {Array.from({ length: RING_COUNT }).map((_, i) => {
            const scale = 1 + i * 1.6;
            const hue = 180 + i * 9;
            return (
              <div
                key={i}
                className="absolute left-1/2 top-1/2 rounded-md border"
                style={{
                  width: 18 * scale,
                  height: 18 * scale,
                  marginLeft: -(9 * scale),
                  marginTop: -(9 * scale),
                  borderColor: `hsla(${hue}, 90%, 65%, ${0.85 - i * 0.05})`,
                  boxShadow: `0 0 ${10 + i}px hsla(${hue}, 90%, 65%, 0.35)`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
