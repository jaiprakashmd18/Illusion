export function SimultaneousContrast() {
  return (
    <div
      className="grid h-full w-full grid-cols-2 overflow-hidden rounded-xl"
      role="img"
      aria-label="Simultaneous contrast illusion: the two center squares are the exact same grey, yet appear different shades"
    >
      <div className="flex items-center justify-center bg-[#161616]">
        <div className="h-12 w-12 rounded bg-[#8a8a8a] sm:h-16 sm:w-16" />
      </div>
      <div className="flex items-center justify-center bg-[#e8e8e8]">
        <div className="h-12 w-12 rounded bg-[#8a8a8a] sm:h-16 sm:w-16" />
      </div>
    </div>
  );
}
