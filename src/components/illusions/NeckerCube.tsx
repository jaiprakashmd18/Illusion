"use client";

import { useState } from "react";

const FRONT = [
  [25, 35],
  [65, 35],
  [65, 75],
  [25, 75],
] as const;

const BACK = [
  [40, 20],
  [80, 20],
  [80, 60],
  [40, 60],
] as const;

export function NeckerCube() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="flex h-full w-full cursor-pointer items-center justify-center rounded-xl bg-[#0b0b14]"
      role="button"
      tabIndex={0}
      data-cursor="view"
      aria-pressed={flipped}
      aria-label="Necker cube illusion: click to flip which face appears to be in front"
      onClick={() => setFlipped((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((v) => !v);
        }
      }}
    >
      <svg viewBox="0 0 100 100" className="h-32 w-32 sm:h-40 sm:w-40">
        {FRONT.map((p, i) => {
          const n = FRONT[(i + 1) % 4];
          return (
            <line
              key={`f${i}`}
              x1={p[0]}
              y1={p[1]}
              x2={n[0]}
              y2={n[1]}
              stroke={flipped ? "#7df9ff" : "#b388ff"}
              strokeWidth={flipped ? 1.3 : 2.4}
              opacity={flipped ? 0.55 : 1}
            />
          );
        })}
        {BACK.map((p, i) => {
          const n = BACK[(i + 1) % 4];
          return (
            <line
              key={`b${i}`}
              x1={p[0]}
              y1={p[1]}
              x2={n[0]}
              y2={n[1]}
              stroke={flipped ? "#b388ff" : "#7df9ff"}
              strokeWidth={flipped ? 2.4 : 1.3}
              opacity={flipped ? 1 : 0.55}
            />
          );
        })}
        {FRONT.map((p, i) => (
          <line
            key={`c${i}`}
            x1={p[0]}
            y1={p[1]}
            x2={BACK[i][0]}
            y2={BACK[i][1]}
            stroke="#ff5ec4"
            strokeWidth={1.4}
            opacity={0.8}
          />
        ))}
      </svg>
    </div>
  );
}
