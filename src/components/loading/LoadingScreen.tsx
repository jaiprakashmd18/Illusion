"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const GLYPHS = "01░▒▓█▌▐ILLUSION";

function useScrambledLabel(active: boolean) {
  const [label, setLabel] = useState("INITIALIZING");

  useEffect(() => {
    if (!active) return;
    const words = ["CALIBRATING", "BENDING LIGHT", "RENDERING DEPTH", "ALMOST THERE"];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % words.length;
      setLabel(words[i]);
    }, 650);
    return () => clearInterval(interval);
  }, [active]);

  return label;
}

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [active, setActive] = useState(true);
  const label = useScrambledLabel(active);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let raf: number;
    const start = performance.now();
    const duration = 2000;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setActive(false);
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "";
        }, 500);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Loading experience, ${progress} percent`}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "circle(0% at 50% 50%)",
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          style={{ clipPath: "circle(150% at 50% 50%)" }}
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative h-24 w-24">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-accent/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border-2 border-t-accent-2 border-transparent"
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center font-display text-lg text-accent">
                {progress}%
              </div>
            </div>
            <p className="font-mono text-xs tracking-[0.3em] text-foreground/60">
              {GLYPHS[progress % GLYPHS.length]} {label}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
