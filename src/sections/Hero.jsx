import { useState, useEffect, useRef } from "react";
import {
  Download,
  Eye,
  Check,
  Copy,
  Briefcase,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { TypingText } from "../components/TypingText";
import { personalDetails, socialLinks } from "../data";

const words = [
  "Full-Stack MERN Developer",
  "Frontend Engineer",
  "REST API & JWT Specialist",
  "React & Node.js Architect",
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [canTrackPointer, setCanTrackPointer] = useState(false);
  const sectionRef = useRef(null);

  // Normalized mouse coordinates (-1 to 1) & raw px coordinates for spotlight
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePxX = useMotionValue(50);
  const mousePxY = useMotionValue(50);

  // Smooth spring physics for 3D parallax feel
  const smoothX = useSpring(normX, { stiffness: 110, damping: 24, mass: 0.5 });
  const smoothY = useSpring(normY, { stiffness: 110, damping: 24, mass: 0.5 });

  // Multi-depth 3D parallax transforms
  const gridRotateX = useTransform(smoothY, [-1, 1], [68, 60]);
  const gridX = useTransform(smoothX, [-1, 1], [-18, 18]);

  const shape1X = useTransform(smoothX, [-1, 1], [-28, 28]);
  const shape1Y = useTransform(smoothY, [-1, 1], [-22, 22]);
  const shape1Rot = useTransform(smoothX, [-1, 1], [-14, 14]);

  const shape2X = useTransform(smoothX, [-1, 1], [34, -34]);
  const shape2Y = useTransform(smoothY, [-1, 1], [24, -24]);
  const shape2RotY = useTransform(smoothX, [-1, 1], [-25, 25]);
  const shape2RotX = useTransform(smoothY, [-1, 1], [18, -18]);

  const shape3X = useTransform(smoothX, [-1, 1], [-18, 18]);
  const shape3Y = useTransform(smoothY, [-1, 1], [20, -20]);

  const portraitX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const portraitY = useTransform(smoothY, [-1, 1], [-6, 6]);

  // Interactive Orange Cursor Spotlight
  const cursorSpotlight = useMotionTemplate`radial-gradient(520px circle at ${mousePxX}% ${mousePxY}%, rgba(232, 93, 42, 0.16), rgba(232, 93, 42, 0.04) 40%, transparent 72%)`;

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
    if (!canTrackPointer || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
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

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!personalDetails?.email) return;
    try {
      await navigator.clipboard.writeText(personalDetails.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored silently
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 flex min-h-screen flex-col justify-between overflow-hidden bg-[#F7F6F2] px-4 pb-6 pt-20 text-zinc-950 [perspective:1200px] sm:px-8 sm:pb-8 sm:pt-24 lg:px-12"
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
        className="pointer-events-none absolute inset-x-[-15%] bottom-[-12%] z-0 h-[42vh] overflow-hidden opacity-60 [perspective:900px]"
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
        {/* 3D Wireframe Rotating Cube (Top-Right Area) */}
        <motion.div
          style={
            canTrackPointer
              ? { x: shape1X, y: shape1Y, rotateZ: shape1Rot }
              : undefined
          }
          animate={{ rotateX: [18, 34, 18], rotateY: [0, 360] }}
          transition={{
            rotateX: { duration: 10, repeat: Infinity, ease: "easeInOut" },
            rotateY: { duration: 28, repeat: Infinity, ease: "linear" },
          }}
          className="absolute right-[6%] top-[16%] hidden h-28 w-28 [transform-style:preserve-3d] sm:block lg:right-[10%] lg:top-[18%] lg:h-36 lg:w-36"
        >
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/35 bg-[#E85D2A]/[0.03] [transform:translateZ(56px)] lg:[transform:translateZ(72px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/15 bg-white/10 [transform:translateZ(-56px)] lg:[transform:translateZ(-72px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/25 [transform:rotateY(90deg)_translateZ(56px)] lg:[transform:rotateY(90deg)_translateZ(72px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateY(-90deg)_translateZ(56px)] lg:[transform:rotateY(-90deg)_translateZ(72px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/20 [transform:rotateX(90deg)_translateZ(56px)] lg:[transform:rotateX(90deg)_translateZ(72px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateX(-90deg)_translateZ(56px)] lg:[transform:rotateX(-90deg)_translateZ(72px)]" />
        </motion.div>

        {/* 3D Tilting Double Orbital Rings (Center-Right behind portrait) */}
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
          className="absolute right-[2%] top-[24%] h-64 w-64 [transform-style:preserve-3d] sm:right-[6%] sm:h-80 sm:w-80 lg:right-[8%] lg:top-[20%] lg:h-[420px] lg:w-[420px]"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-[#E85D2A]/35 [transform:rotateX(65deg)]"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#E85D2A] shadow-[0_0_14px_rgba(232,93,42,0.75)]" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[10%] rounded-full border border-zinc-950/15 [transform:rotateX(68deg)_rotateY(20deg)]"
          >
            <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-zinc-950" />
          </motion.div>
        </motion.div>

        {/* Floating 3D Glassy Orange Slab (Bottom-Left) */}
        <motion.div
          style={canTrackPointer ? { x: shape3X, y: shape3Y } : undefined}
          animate={{ y: [0, -14, 0], rotate: [12, 18, 12] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[18%] left-[4%] hidden h-16 w-16 rounded-2xl border border-[#E85D2A]/30 bg-gradient-to-br from-[#E85D2A]/15 via-white/40 to-transparent shadow-[0_14px_30px_rgba(232,93,42,0.12)] backdrop-blur-sm sm:block lg:h-20 lg:w-20"
        />

        {/* Floating Solid Orange Sphere Dot (Top-Left) */}
        <motion.div
          style={canTrackPointer ? { x: shape2X, y: shape1Y } : undefined}
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[10%] top-[18%] h-3 w-3 rounded-full bg-gradient-to-br from-[#ff8c61] to-[#E85D2A] shadow-[0_6px_16px_rgba(232,93,42,0.45)] sm:h-4 sm:w-4"
        />

        {/* Floating Dark Architectural Cross/Accent (Mid-Left) */}
        <motion.div
          style={canTrackPointer ? { x: shape1X, y: shape3Y } : undefined}
          animate={{ rotate: [0, 90, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[3%] top-[46%] hidden h-6 w-6 opacity-25 md:block"
        >
          <span className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-zinc-950" />
          <span className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-[#E85D2A]" />
        </motion.div>
      </div>

      {/* Subtle Ambient Corner Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-60 w-60 rounded-full bg-[#E85D2A]/12 blur-[110px] sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-60 w-60 rounded-full bg-[#E85D2A]/10 blur-[120px] sm:h-80 sm:w-80"
      />

      {/* Compact Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[22%] z-0 select-none overflow-hidden text-center"
      >
        <span className="block font-display text-[16vw] font-black uppercase leading-none tracking-[-0.04em] text-zinc-950/[0.025] sm:text-[13vw]">
          ZOHAIB
        </span>
      </div>

      {/* Main Responsive Content Grid */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Intro, Bio, CTAs & Proof Strip */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.05}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E85D2A]/30 bg-[#E85D2A]/10 px-3 py-1 text-[11px] font-semibold text-[#C84A1B]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2A] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E85D2A]" />
            </span>
            <span>Open to Full-Time &amp; Remote Opportunities</span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="font-display text-2xl font-black leading-[1.12] tracking-tight text-zinc-950 sm:text-3xl lg:text-4xl"
          >
            Software Engineer &amp;{" "}
            <span className="text-[#E85D2A]">MERN Developer</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.16}
            className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base"
          >
            Crafting responsive web applications, secure REST APIs, and scalable
            digital products as a{" "}
            <span className="font-bold text-[#E85D2A]">
              <TypingText words={words} />
            </span>{" "}
            from Gujrat, Pakistan.
          </motion.p>

          {/* Responsive Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.22}
            className="mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href="/resume.pdf"
              download="M_Zohaib_Butt_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E85D2A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(232,93,42,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#cf4f20] sm:w-auto"
            >
              <Download size={14} />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-950/15 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:text-[#E85D2A] sm:w-auto"
            >
              <Eye size={14} />
              <span>View Projects</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-950/15 bg-white px-4 py-2.5 text-xs font-medium text-zinc-700 shadow-sm transition-all duration-300 hover:border-[#E85D2A] hover:text-[#E85D2A] sm:w-auto"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={13} className="text-[#E85D2A]" />
                  <span className="truncate">{personalDetails.email}</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Clean Proof Strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.28}
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            <div className="flex items-center gap-2 rounded-lg border border-zinc-950/10 bg-white px-3 py-1.5 text-[11px] font-semibold text-zinc-800 shadow-sm">
              <Briefcase size={13} className="text-[#E85D2A]" />
              <span>Aasitech &amp; Septem Systems</span>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-zinc-950/10 bg-white px-3 py-1.5 text-[11px] font-semibold text-zinc-800 shadow-sm">
              <ShieldCheck size={13} className="text-[#E85D2A]" />
              <span>HackerRank Certified</span>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-zinc-950/10 bg-white px-3 py-1.5 text-[11px] font-semibold text-zinc-800 shadow-sm">
              <Terminal size={13} className="text-[#E85D2A]" />
              <span>MERN &amp; REST APIs</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Clean Standalone Portrait Image with Subtle 3D Parallax */}
        <motion.div
          style={canTrackPointer ? { x: portraitX, y: portraitY } : undefined}
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 mx-auto flex w-full max-w-[240px] items-end justify-center sm:max-w-[300px] lg:order-2 lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[380px]"
        >
          <img
            src="/profile.png"
            alt="M. Zohaib Butt"
            className="h-auto w-full object-contain object-bottom drop-shadow-[0_24px_38px_rgba(24,24,27,0.12)]"
          />
        </motion.div>
      </div>

      {/* Bottom Editorial Row: Compact ©2026 ZOHAIB + Social Links */}
      <div className="relative z-20 mx-auto mt-8 flex w-full max-w-[1320px] flex-col items-start justify-between gap-4 border-t border-zinc-950/10 pt-4 sm:flex-row sm:items-end">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.34}
        >
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E85D2A]">
            Full-Stack Engineer @ Aasitech &amp; Septem Systems
          </p>
          <h1 className="mt-1 font-display text-2xl font-black uppercase leading-none tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
            ©2026 <span className="text-[#E85D2A]">ZOHAIB</span>
          </h1>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
          className="flex flex-wrap items-center gap-2"
        >
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-950/15 bg-white text-zinc-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:bg-[#E85D2A] hover:text-white"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}