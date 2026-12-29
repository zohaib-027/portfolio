import { useEffect, useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { Sparkles, Terminal } from "lucide-react";

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [canTrackPointer, setCanTrackPointer] = useState(false);
  const containerRef = useRef(null);

  // Normalized mouse coordinates (-1 to 1) & % coordinates for spotlight
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePxX = useMotionValue(50);
  const mousePxY = useMotionValue(50);

  // Smooth spring physics for 3D parallax
  const smoothX = useSpring(normX, { stiffness: 110, damping: 24, mass: 0.5 });
  const smoothY = useSpring(normY, { stiffness: 110, damping: 24, mass: 0.5 });

  // Multi-depth 3D parallax transforms
  const gridRotateX = useTransform(smoothY, [-1, 1], [66, 58]);
  const gridX = useTransform(smoothX, [-1, 1], [-16, 16]);

  const shape1X = useTransform(smoothX, [-1, 1], [-26, 26]);
  const shape1Y = useTransform(smoothY, [-1, 1], [-20, 20]);
  const shape1Rot = useTransform(smoothX, [-1, 1], [-12, 12]);

  const shape2X = useTransform(smoothX, [-1, 1], [30, -30]);
  const shape2Y = useTransform(smoothY, [-1, 1], [22, -22]);
  const shape2RotY = useTransform(smoothX, [-1, 1], [-22, 22]);
  const shape2RotX = useTransform(smoothY, [-1, 1], [16, -16]);

  const shape3X = useTransform(smoothX, [-1, 1], [-16, 16]);
  const shape3Y = useTransform(smoothY, [-1, 1], [18, -18]);

  // 3D Stage Parallax + Tilt for Welcome & Loading stages
  const stageX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const stageY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const stageRotX = useTransform(smoothY, [-1, 1], [8, -8]);
  const stageRotY = useTransform(smoothX, [-1, 1], [-10, 10]);

  // Interactive Orange Cursor Spotlight
  const cursorSpotlight = useMotionTemplate`radial-gradient(500px circle at ${mousePxX}% ${mousePxY}%, rgba(232, 93, 42, 0.16), rgba(232, 93, 42, 0.04) 42%, transparent 72%)`;

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setCanTrackPointer(hoverQuery.matches && !motionQuery.matches);
    };

    update();
    hoverQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);

    return () => {
      hoverQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (!canTrackPointer || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    mousePxX.set(relX * 100);
    mousePxY.set(relY * 100);
    normX.set(relX * 2 - 1);
    normY.set(relY * 2 - 1);
  };

  const handlePointerLeave = () => {
    normX.set(0);
    normY.set(0);
    mousePxX.set(50);
    mousePxY.set(50);
  };

  useEffect(() => {
    let doneTimer;
    let completeTimer;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          doneTimer = setTimeout(() => setIsDone(true), 220);
          completeTimer = setTimeout(() => onComplete?.(), 1650);
          return 100;
        }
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

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(4px)" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F7F6F2] px-5 text-zinc-950 select-none [perspective:1200px]"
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

      {/* Interactive Orange Cursor Spotlight */}
      {canTrackPointer && (
        <motion.div
          aria-hidden="true"
          style={{ background: cursorSpotlight }}
          className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
        />
      )}

      {/* 3D Perspective Architectural Floor Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-15%] bottom-[-12%] z-0 h-[40vh] overflow-hidden opacity-60 [perspective:900px]"
      >
        <motion.div
          style={
            canTrackPointer
              ? { rotateX: gridRotateX, x: gridX }
              : { rotateX: 64 }
          }
          className="h-full w-full origin-bottom bg-[linear-gradient(to_right,rgba(232,93,42,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.09)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_top,rgba(0,0,0,0.85)_10%,transparent_95%)]"
        />
      </div>

      {/* Floating 3D Geometric Scene (Background Layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden [transform-style:preserve-3d]"
      >
        {/* 3D Wireframe Rotating Cube (Top-Right) */}
        <motion.div
          style={
            canTrackPointer
              ? { x: shape1X, y: shape1Y, rotateZ: shape1Rot }
              : undefined
          }
          animate={{ rotateX: [16, 32, 16], rotateY: [0, 360] }}
          transition={{
            rotateX: { duration: 11, repeat: Infinity, ease: "easeInOut" },
            rotateY: { duration: 30, repeat: Infinity, ease: "linear" },
          }}
          className="absolute right-[6%] top-[14%] hidden h-24 w-24 [transform-style:preserve-3d] sm:block lg:right-[10%] lg:top-[16%] lg:h-32 lg:w-32"
        >
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/35 bg-[#E85D2A]/[0.03] [transform:translateZ(48px)] lg:[transform:translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/15 bg-white/10 [transform:translateZ(-48px)] lg:[transform:translateZ(-64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/25 [transform:rotateY(90deg)_translateZ(48px)] lg:[transform:rotateY(90deg)_translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateY(-90deg)_translateZ(48px)] lg:[transform:rotateY(-90deg)_translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/20 [transform:rotateX(90deg)_translateZ(48px)] lg:[transform:rotateX(90deg)_translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateX(-90deg)_translateZ(48px)] lg:[transform:rotateX(-90deg)_translateZ(64px)]" />
        </motion.div>

        {/* 3D Tilting Double Orbital Rings (Bottom-Left) */}
        <motion.div
          style={
            canTrackPointer
              ? {
                  x: shape2X,
                  y: shape2Y,
                  rotateY: shape2RotY,
                  rotateX: shape2RotX,
                }
              : undefined
          }
          className="absolute -left-16 bottom-[10%] hidden h-64 w-64 [transform-style:preserve-3d] sm:block lg:left-[4%] lg:h-80 lg:w-80"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-[#E85D2A]/35 [transform:rotateX(65deg)]"
          >
            <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#E85D2A] shadow-[0_0_12px_rgba(232,93,42,0.75)]" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[12%] rounded-full border border-zinc-950/15 [transform:rotateX(68deg)_rotateY(18deg)]"
          >
            <span className="absolute -bottom-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-zinc-950" />
          </motion.div>
        </motion.div>

        {/* Floating Glassy Orange Slab (Bottom-Right) */}
        <motion.div
          style={canTrackPointer ? { x: shape3X, y: shape3Y } : undefined}
          animate={{ y: [0, -14, 0], rotate: [12, 18, 12] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[18%] right-[6%] hidden h-14 w-14 rounded-2xl border border-[#E85D2A]/30 bg-gradient-to-br from-[#E85D2A]/15 via-white/40 to-transparent shadow-[0_14px_30px_rgba(232,93,42,0.12)] backdrop-blur-sm sm:block lg:h-16 lg:w-16"
        />

        {/* Floating Solid Orange Sphere Dot (Top-Left) */}
        <motion.div
          style={canTrackPointer ? { x: shape2X, y: shape1Y } : undefined}
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[10%] top-[20%] h-3 w-3 rounded-full bg-gradient-to-br from-[#ff8c61] to-[#E85D2A] shadow-[0_6px_16px_rgba(232,93,42,0.45)] sm:h-4 sm:w-4"
        />
      </div>

      {/* Minimal Editorial Corner Brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 z-10 h-5 w-5 border-l-2 border-t-2 border-zinc-950/20 sm:left-8 sm:top-8 sm:h-7 sm:w-7"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 z-10 h-5 w-5 border-r-2 border-t-2 border-zinc-950/20 sm:right-8 sm:top-8 sm:h-7 sm:w-7"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 z-10 h-5 w-5 border-b-2 border-l-2 border-zinc-950/20 sm:bottom-8 sm:left-8 sm:h-7 sm:w-7"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-5 z-10 h-5 w-5 border-b-2 border-r-2 border-zinc-950/20 sm:bottom-8 sm:right-8 sm:h-7 sm:w-7"
      />

      {/* Top Subtle Status Pill */}
      <div className="absolute top-6 z-10 flex items-center gap-2 rounded-full border border-zinc-950/10 bg-white/95 px-3.5 py-1.5 font-mono text-[10px] font-semibold text-zinc-600 shadow-sm backdrop-blur-sm sm:top-8 sm:text-xs">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2A] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E85D2A]" />
        </span>
        <Terminal size={12} className="text-[#E85D2A]" />
        <span>zohaib.portfolio // v2.6</span>
      </div>

      {/* Main Centered 3D Stage */}
      <motion.div
        style={
          canTrackPointer
            ? {
                x: stageX,
                y: stageY,
                rotateX: stageRotX,
                rotateY: stageRotY,
                transformStyle: "preserve-3d",
              }
            : { transformStyle: "preserve-3d" }
        }
        className="relative z-10 flex w-full max-w-xl flex-col items-center [perspective:1200px]"
      >
        <AnimatePresence mode="wait">
          {!isDone ? (
            <motion.div
              key="loading-stage"
              initial={{ opacity: 0, y: 12, rotateX: -12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{
                opacity: 0,
                rotateX: 55,
                y: -36,
                scale: 0.88,
                transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex w-full flex-col items-center [transform-style:preserve-3d]"
            >
              {/* Minimal Concentric Progress Ring & ZB Emblem */}
              <div className="relative mb-7 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-dashed border-zinc-950/15"
                />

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

                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950 text-white shadow-[0_12px_24px_rgba(24,24,27,0.22)] [transform:translateZ(20px)] sm:h-16 sm:w-16">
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
            /* 3D Extruded Welcome Reveal Stage */
            <motion.div
              key="welcome-stage"
              initial={{ opacity: 0, rotateX: -55, y: 42, scale: 0.86 }}
              animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
              transition={{
                duration: 0.72,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col items-center px-3 text-center [transform-style:preserve-3d]"
            >
              {/* Floating 3D Pill Badge */}
              <motion.span
                initial={{ opacity: 0, y: 18, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#E85D2A]/30 bg-white/95 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C84A1B] shadow-[0_12px_28px_rgba(232,93,42,0.16)] backdrop-blur-sm [transform:translateZ(35px)] sm:text-[11px]"
              >
                <Sparkles size={12} className="text-[#E85D2A]" />
                Welcome to my portfolio
              </motion.span>

              {/* 3D Extruded Main Title */}
              <motion.h1
                initial={{ opacity: 0, rotateX: -70, y: 24 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ delay: 0.16, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  textShadow:
                    "0 1px 0 rgba(24,24,27,0.12), 0 3px 0 rgba(24,24,27,0.08), 0 6px 0 rgba(24,24,27,0.05), 0 18px 34px rgba(24,24,27,0.14)",
                }}
                className="font-display text-4xl font-black uppercase tracking-tight text-zinc-950 [transform:translateZ(60px)] sm:text-6xl"
              >
                M. Zohaib{" "}
                <span
                  style={{
                    textShadow:
                      "0 1px 0 #c94819, 0 3px 0 #b13b11, 0 6px 0 rgba(177,59,17,0.4), 0 18px 32px rgba(232,93,42,0.32)",
                  }}
                  className="text-[#E85D2A]"
                >
                  Butt
                </span>
              </motion.h1>

              {/* 3D Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-600 [transform:translateZ(25px)] sm:text-xs"
              >
                Software Engineer &amp; Full-Stack Developer
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Subtle Signature */}
      <div className="absolute bottom-6 z-10 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400 sm:bottom-8 sm:text-[11px]">
        Crafted with Precision
      </div>
    </motion.div>
  );
}