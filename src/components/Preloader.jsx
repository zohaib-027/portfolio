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
          doneTimer = setTimeout(() => setIsDone(true), 280);
          completeTimer = setTimeout(() => onComplete(), 1550);
          return 100;
        }
        return prev + 2;
      });
    }, 24);

    return () => {
      clearInterval(interval);
      clearTimeout(doneTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Dynamic technical boot status based on progress
  const getBootStatus = (value) => {
    if (value < 35) return "Loading Core Modules...";
    if (value < 70) return "Mounting MERN Architecture...";
    if (value < 95) return "Compiling Interactive UI...";
    return "Environment Ready";
  };

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#030712] px-5 text-white select-none"
    >
      {/* Subtle Background Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/4 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-cyan-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-1/4 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-indigo-500/12 blur-[120px]"
      />

      {/* Top Subtle Brand Watermark */}
      <div className="absolute top-6 sm:top-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] sm:text-xs text-white/50 backdrop-blur-md">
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
              {/* Concentric Orbital Spinner & Glass Monogram Emblem */}
              <div className="relative mb-8 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center">
                {/* Outer Dashed Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-dashed border-cyan-300/35"
                />

                {/* Primary Cyan Arc Spinner */}
                <div className="absolute inset-1.5 rounded-full border-2 border-cyan-400/15 border-t-cyan-300 border-r-sky-400 animate-spin shadow-[0_0_25px_rgba(34,211,238,0.28)]" />

                {/* Counter-Rotating Indigo Arc Spinner */}
                <div className="absolute inset-4 rounded-full border-2 border-indigo-400/15 border-b-indigo-400 border-l-blue-400 animate-spin [animation-direction:reverse] shadow-[0_0_20px_rgba(99,102,241,0.25)]" />

                {/* Center Frosted Glass ZB Badge */}
                <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-cyan-300/35 bg-gradient-to-br from-white/[0.1] to-white/[0.02] shadow-inner backdrop-blur-xl">
                  <span className="font-display text-base sm:text-lg font-extrabold tracking-wider text-white">
                    ZB
                  </span>
                </div>
              </div>

              {/* Monospace Percentage Readout */}
              <div className="flex items-baseline justify-center font-display">
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent tabular-nums">
                  {progress}
                </span>
                <span className="ml-1 text-xl sm:text-2xl font-bold text-cyan-300">
                  %
                </span>
              </div>

              {/* Sleek Glass Progress Track */}
              <div className="mt-5 w-full max-w-[240px] sm:max-w-[280px]">
                <div className="h-1.5 w-full overflow-hidden rounded-full border border-white/10 bg-white/[0.06] p-[1px]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 transition-all duration-75 shadow-[0_0_14px_rgba(34,211,238,0.85)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Live Boot Status Row */}
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-white/50">
                  <span className="truncate">{getBootStatus(progress)}</span>
                  <span className="shrink-0 text-cyan-300/80">
                    {progress < 100 ? "SYS_INIT" : "OK"}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Editorial Welcome Reveal Stage */
            <motion.div
              key="welcome-stage"
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center px-2"
            >
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
                <Sparkles size={12} className="text-cyan-300" />
                Welcome to my portfolio
              </span>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                M. Zohaib{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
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
      <div className="absolute bottom-6 sm:bottom-8 font-mono text-[10px] sm:text-[11px] tracking-widest uppercase text-white/35">
        Crafted with Precision
      </div>
    </motion.div>
  );
}