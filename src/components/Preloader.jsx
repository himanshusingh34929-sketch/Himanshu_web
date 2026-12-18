import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Custom animated brand loading screen with flame crest & kinetic counter.
 */
export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;

    let rafId;
    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 280);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0908] px-6 select-none"
        >
          {/* Ambient radial heat glow */}
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#FF5A1F]/15 blur-[110px]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative flex flex-col items-center"
          >
            {/* Custom SVG Flame Crest Logo */}
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#FF5A1F]/40 bg-[#14110F] shadow-[0_0_50px_-10px_rgba(255,90,31,0.6)]">
              <svg
                viewBox="0 0 64 64"
                className="h-11 w-11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M32 6C32 6 47 18.5 47 34.5C47 44.7173 40.2843 53 32 53C23.7157 53 17 44.7173 17 34.5C17 28.5 19.8 23.2 23 19.5C23 24.5 26 27 28.5 27C27.5 20 32 6 32 6Z"
                  stroke="#FF5A1F"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, fill: "rgba(255,90,31,0)" }}
                  animate={{ pathLength: 1, fill: "rgba(255,90,31,0.2)" }}
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                />
                <motion.path
                  d="M32 28C32 28 38 33.5 38 40C38 43.866 35.3137 47 32 47C28.6863 47 26 43.866 26 40C26 36.2 28.8 32 32 28Z"
                  fill="#FFB800"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.35, duration: 0.45 }}
                />
              </svg>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.22em] text-[#FBF7F2]"
              >
                CRAVE <span className="text-[#FF5A1F]">HOUSE</span>
              </motion.h1>
            </div>

            <p className="mt-2 text-xs uppercase tracking-[0.35em] text-[#B8ADA1]">
              Firing Up The Grill
            </p>

            {/* Progress bar + percentage */}
            <div className="mt-8 w-56 sm:w-64">
              <div className="mb-2 flex justify-between text-xs font-semibold tracking-widest text-[#B8ADA1]">
                <span>KITCHEN PREP</span>
                <span className="font-mono text-[#FF8A00]">{progress}%</span>
              </div>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E62E2D] via-[#FF5A1F] to-[#FFB800] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
