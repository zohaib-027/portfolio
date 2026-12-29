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
          doneTimer = setTimeout(() => setIsDone(true), 220);
          completeTimer = setTimeout(() => onComplete?.(), 1350);
          return 100;
        }
        // Smooth natural acceleration curve
        const step = prev < 40 ? 3 : prev < 80 ? 2 : 1;
        return Math.min(prev + step, 100);
      });
    }, 22);

    return () => {
      clearInterval(interval);
      clearTimeout(doneTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const getBootStatus = (value) => {
    if (value < 30) return "Initializing Core Modules...";
    if (value < 60) return "Mounting MERN Architecture...";
    if (value < 92) return "Compiling Editorial UI...";
    return "Environment Ready";
  };

  // SVG Ring math
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F7F6F2] px-5 text-zinc-950 select-none"
    >
      {/* Editorial Vertical Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-2 lg:grid-cols-4"
      >
        <div className="border-r border-zinc-950/[0.06]" />
        <div className="border-r border-zinc-950/[0.06]" />
        <div className="hidden border-r border-zinc-950/[0.06] lg:block" />
        <div className="hidden lg:block" />
      </div>

      {/* Minimal Editorial Corner Brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l-2 border-t-2 border-zinc-950/20 sm:left-8 sm:top-8 sm:h-7 sm:w-7"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 h-5 w-5 border-r-2 border-t-2 border-zinc-950/20 sm:right-8 sm:top-8 sm:h-7 sm:w-7"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b-2 border-l-2 border-zinc-950/20 sm:bottom-8 sm:left-8 sm:h-7 sm:w-7"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b-2 border-r-2 border-zinc-950/20 sm:bottom-8 sm:right-8 sm:h-7 sm:w-7"
      />

      {/* Top Subtle Status Pill */}
      <div className="absolute top-6 flex items-center gap-2 rounded-full border border-zinc-950/10 bg-white px-3.5 py-1.5 font-mono text-[10px] font-semibold text-zinc-600 shadow-sm sm:top-8 sm:text-xs">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2A] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E85D2A]" />
        </span>
        <Terminal size={12} className="text-[#E85D2A]" />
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
              exit={{ opacity: 0, y: -14, scale: 0.96 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex w-full flex-col items-center"
            >
              {/* Minimal Concentric Progress Ring & ZB Emblem */}
              <div className="relative mb-7 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
                {/* Outer Rotating Dashed Orbit */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-dashed border-zinc-950/15"
                />

                {/* SVG Exact Orange Progress Ring */}
                <svg
                  className="absolute inset-0 h-full w-full -rotate-90"
                  viewBox="0 0 132 132"
                  aria-hidden="true"
                >
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="rgba(24,24,27,0.08)"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="#E85D2A"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-[stroke-dashoffset] duration-75 ease-out"
                  />
                </svg>

                {/* Center Clean ZB Badge */}
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950 text-white shadow-sm sm:h-16 sm:w-16">
                  <span className="font-display text-lg font-black tracking-wider sm:text-xl">
                    ZB
                  </span>
                </div>
              </div>

              {/* Compact Percentage Readout */}
              <div className="flex items-baseline justify-center font-display">
                <span className="text-4xl font-black tracking-tight text-zinc-950 tabular-nums sm:text-5xl">
                  {progress}
                </span>
                <span className="ml-1 text-lg font-black text-[#E85D2A] sm:text-xl">
                  %
                </span>
              </div>

              {/* Minimal Editorial Progress Bar */}
              <div className="mt-4 w-full max-w-[240px] sm:max-w-[280px]">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-950/[0.08]">
                  <div
                    className="h-full rounded-full bg-[#E85D2A] transition-all duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Live Status Row */}
                <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] font-medium text-zinc-500 sm:text-[11px]">
                  <span className="truncate">{getBootStatus(progress)}</span>
                  <span
                    className={`shrink-0 font-bold ${
                      progress < 100 ? "text-zinc-950" : "text-[#E85D2A]"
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
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center px-2 text-center"
            >
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#E85D2A]/25 bg-[#E85D2A]/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C84A1B] sm:text-[11px]">
                <Sparkles size={11} className="text-[#E85D2A]" />
                Welcome to my portfolio
              </span>

              <h1 className="font-display text-3xl font-black uppercase tracking-tight text-zinc-950 sm:text-5xl">
                M. Zohaib <span className="text-[#E85D2A]">Butt</span>
              </h1>

              <p className="mt-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 sm:text-xs">
                Software Engineer &amp; Full-Stack Developer
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Subtle Signature */}
      <div className="absolute bottom-6 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400 sm:bottom-8 sm:text-[11px]">
        Crafted with Precision
      </div>
    </motion.div>
  );
}