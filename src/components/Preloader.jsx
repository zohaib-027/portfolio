import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Terminal } from "lucide-react";

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let doneTimer;
    let completeTimer;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          doneTimer = setTimeout(() => setIsDone(true), 260);
          completeTimer = setTimeout(() => onComplete?.(), 1500);
          return 100;
        }
        // Subtle natural acceleration curve
        const step = prev < 40 ? 3 : prev < 80 ? 2 : 1;
        return Math.min(prev + step, 100);
      });
    }, 24);

    return () => {
      clearInterval(interval);
      clearTimeout(doneTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const getBootStatus = (value) => {
    if (value < 30) return "Initializing Core Modules...";
    if (value < 60) return "Mounting MERN Architecture...";
    if (value < 92) return "Compiling Interactive UI...";
    return "Environment Ready";
  };

  // SVG Ring math
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#030712] px-5 text-white select-none"
    >
      {/* Subtle Masked Blueprint Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-cyan-500/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-indigo-500/14 blur-[130px]"
      />

      {/* Architectural HUD Corner Brackets */}
      <div aria-hidden="true" className="pointer-events-none absolute left-5 top-5 h-6 w-6 border-l border-t border-cyan-300/35 sm:left-8 sm:top-8 sm:h-8 sm:w-8" />
      <div aria-hidden="true" className="pointer-events-none absolute right-5 top-5 h-6 w-6 border-r border-t border-cyan-300/35 sm:right-8 sm:top-8 sm:h-8 sm:w-8" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 h-6 w-6 border-b border-l border-cyan-300/35 sm:bottom-8 sm:left-8 sm:h-8 sm:w-8" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-5 right-5 h-6 w-6 border-b border-r border-cyan-300/35 sm:bottom-8 sm:right-8 sm:h-8 sm:w-8" />

      {/* Top Subtle Terminal Status Badge */}
      <div className="absolute top-6 sm:top-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] sm:text-xs text-white/60 backdrop-blur-xl">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <Terminal size={12} className="text-cyan-300" />
        <span>zohaib.portfolio // v2.6</span>
      </div>

      {/* Main Centered Stage */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <AnimatePresence mode="wait">
          {!isDone ? (
            <motion.div
              key="loading-stage"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex w-full flex-col items-center"
            >
              {/* Concentric Orbital SVG Progress Ring & Glass Monogram Emblem */}
              <div className="relative mb-8 flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center">
                {/* Outer Dashed Orbit */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-dashed border-cyan-300/30"
                />

                {/* SVG Exact Progress Ring */}
                <svg
                  className="absolute inset-0 h-full w-full -rotate-90"
                  viewBox="0 0 132 132"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="preloaderRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="50%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="url(#preloaderRingGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-[stroke-dashoffset] duration-75 ease-out drop-shadow-[0_0_8px_rgba(34,211,238,0.65)]"
                  />
                </svg>

                {/* Center Frosted Glass ZB Badge */}
                <div className="relative flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center rounded-2xl border border-cyan-300/40 bg-gradient-to-br from-white/[0.12] to-white/[0.02] shadow-[0_0_30px_rgba(34,211,238,0.2)] backdrop-blur-xl">
                  <span className="font-display text-lg sm:text-xl font-extrabold tracking-wider text-white">
                    ZB
                  </span>
                </div>
              </div>

              {/* Monospace Percentage Readout */}
              <div className="flex items-baseline justify-center font-display">
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-5xl sm:text-6xl font-extrabold tracking-tight text-transparent tabular-nums">
                  {progress}
                </span>
                <span className="ml-1 text-xl sm:text-2xl font-bold text-cyan-300">
                  %
                </span>
              </div>

              {/* Sleek Glass Progress Track */}
              <div className="mt-5 w-full max-w-[260px] sm:max-w-[300px]">
                <div className="h-1.5 w-full overflow-hidden rounded-full border border-white/10 bg-white/[0.06] p-[1px]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 transition-all duration-75 shadow-[0_0_16px_rgba(34,211,238,0.85)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Live Boot Status Row */}
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-white/55">
                  <span className="truncate">{getBootStatus(progress)}</span>
                  <span
                    className={`shrink-0 font-semibold ${
                      progress < 100 ? "text-cyan-300/90" : "text-emerald-300"
                    }`}
                  >
                    {progress < 100 ? "SYS_INIT" : "READY"}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Editorial Welcome Reveal Stage */
            <motion.div
              key="welcome-stage"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center px-2"
            >
              <span className="mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.18)]">
                <Sparkles size={12} className="text-cyan-300" />
                Welcome to my portfolio
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                M. Zohaib{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                  Butt
                </span>
              </h1>

              <p className="mt-3 text-xs sm:text-sm font-medium uppercase tracking-[0.24em] text-white/55">
                Software Engineer &amp; Full-Stack Developer
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Subtle Signature */}
      <div className="absolute bottom-6 sm:bottom-8 font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-white/35">
        Crafted with Precision
      </div>
    </motion.div>
  );
}