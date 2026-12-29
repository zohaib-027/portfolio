import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Navbar } from "./components/Navbar";
import { ParticleCanvas } from "./components/ParticleCanvas";
import { About } from "./sections/About";
import { Certifications } from "./sections/Certifications";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Journey } from "./sections/Journey";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import ChatWidget from "./sections/ChatWidget";

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [canTrackPointer, setCanTrackPointer] = useState(false);
  const containerRef = useRef(null);

  // Normalized mouse coordinates (-1 to 1) & % for orange spotlight
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePxX = useMotionValue(50);
  const mousePxY = useMotionValue(50);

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

  // 3D Stage Tilt for Loading & Welcome Reveal
  const stageX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const stageY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const stageRotX = useTransform(smoothY, [-1, 1], [8, -8]);
  const stageRotY = useTransform(smoothX, [-1, 1], [-10, 10]);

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
          completeTimer = setTimeout(() => onComplete?.(), 1600);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => {
      clearInterval(interval);
      clearTimeout(doneTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(4px)" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#F7F6F2] px-5 font-sans text-zinc-950 select-none [perspective:1200px]"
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

      {/* Floating 3D Geometric Scene */}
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
        className="relative z-10 flex w-full max-w-lg flex-col items-center [perspective:1200px]"
      >
        <AnimatePresence mode="wait">
          {!isDone ? (
            <motion.div
              key="loader-spinner"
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
              className="flex flex-col items-center [transform-style:preserve-3d]"
            >
              {/* Minimal Spinner Ring */}
              <div className="relative mb-6 flex h-24 w-24 items-center justify-center [transform:translateZ(20px)]">
                <div className="h-24 w-24 animate-spin rounded-full border-2 border-zinc-950/10 border-r-[#E85D2A] border-t-[#E85D2A]" />
                <div className="absolute h-16 w-16 animate-spin rounded-full border-2 border-zinc-950/10 border-b-zinc-950 [animation-direction:reverse]" />
                <span className="absolute font-display text-lg font-black tracking-wider text-zinc-950">
                  ZB
                </span>
              </div>

              {/* Percentage Readout */}
              <h1 className="font-display text-4xl font-black tracking-tight text-zinc-950 tabular-nums sm:text-5xl">
                {progress}
                <span className="ml-0.5 text-xl font-black text-[#E85D2A] sm:text-2xl">
                  %
                </span>
              </h1>

              {/* Minimal Orange Progress Track */}
              <div className="mt-4 h-1.5 w-52 overflow-hidden rounded-full bg-zinc-950/[0.08] sm:w-60">
                <div
                  className="h-full rounded-full bg-[#E85D2A] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500">
                Loading Portfolio...
              </p>
            </motion.div>
          ) : (
            /* 3D Extruded Welcome Reveal */
            <motion.div
              key="loader-welcome"
              initial={{ opacity: 0, rotateX: -55, y: 42, scale: 0.86 }}
              animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="text-center [transform-style:preserve-3d]"
            >
              <motion.h1
                initial={{ opacity: 0, rotateX: -70, y: 24 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{
                  delay: 0.1,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  textShadow:
                    "0 1px 0 rgba(24,24,27,0.12), 0 3px 0 rgba(24,24,27,0.08), 0 6px 0 rgba(24,24,27,0.05), 0 18px 34px rgba(24,24,27,0.14)",
                }}
                className="font-display text-4xl font-black uppercase tracking-tight text-zinc-950 [transform:translateZ(55px)] sm:text-6xl"
              >
                WELCOME{" "}
                <span
                  style={{
                    textShadow:
                      "0 1px 0 #c94819, 0 3px 0 #b13b11, 0 6px 0 rgba(177,59,17,0.4), 0 18px 32px rgba(232,93,42,0.32)",
                  }}
                  className="text-[#E85D2A]"
                >
                  TO
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.24,
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-zinc-600 [transform:translateZ(25px)] sm:text-sm"
              >
                M. Zohaib Butt Portfolio
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F2] text-zinc-950">
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Subtle Editorial Particles */}
      <ParticleCanvas />

      <Navbar />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.15 }}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Journey />
        <Contact />
      </motion.main>

      <Footer />

      {!loading && <ChatWidget />}
    </div>
  );
}