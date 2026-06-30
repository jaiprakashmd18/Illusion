const ROWS = 9;
const COLS = 14;

export function CafeWallIllusion() {
  return (
    <div
      className="h-full w-full overflow-hidden rounded-xl bg-neutral-500"
      role="img"
      aria-label="Café wall illusion: straight rows that appear to slant due to offset tile shading"
    >
      {Array.from({ length: ROWS }).map((_, row) => (
        <div
          key={row}
          className="flex border-y border-neutral-500"
          style={{
            transform: `translateX(${row % 2 === 0 ? 0 : -12}px)`,
          }}
        >
          {Array.from({ length: COLS + 1 }).map((_, col) => (
            <div
              key={col}
              className={(col + row) % 2 === 0 ? "bg-white" : "bg-black"}
              style={{ height: 18, width: 24, flexShrink: 0 }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
