"use client";

import { useSound } from "@/providers/SoundProvider";

export function SoundToggle() {
  const { enabled, toggle } = useSound();

  return (
    <button
      type="button"
      data-cursor="pointer"
      aria-label={enabled ? "Mute ambient sound" : "Play ambient sound"}
      aria-pressed={enabled}
      onClick={toggle}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border-soft glass transition-colors hover:border-accent/60"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-4 w-4 text-foreground"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z"
        />
        {enabled ? (
          <path
            strokeLinecap="round"
            d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"
          />
        ) : (
          <path strokeLinecap="round" d="M16 9.5 19.5 13M19.5 9.5 16 13" />
        )}
      </svg>
      {enabled && (
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-pulse rounded-full bg-accent" />
      )}
    </button>
  );
}
