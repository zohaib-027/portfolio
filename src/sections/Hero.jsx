import { useState } from "react";
import {
  Download,
  Eye,
  Mail,
  Sparkles,
  Terminal,
  ShieldCheck,
  Briefcase,
  Copy,
  Check,
  ArrowDown,
} from "lucide-react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { FloatingDeveloperScene } from "../components/FloatingDeveloperScene";
import { TypingText } from "../components/TypingText";
import { personalDetails, socialLinks } from "../data";

const words = [
  "Full-Stack MERN Developer",
  "Frontend Engineer",
  "REST API & JWT Specialist",
  "React & Node.js Architect",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const [copied, setCopied] = useState(false);

  // Interactive cursor-following spotlight across Hero section
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.09), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!personalDetails.email) return;
    try {
      await navigator.clipboard.writeText(personalDetails.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="group/hero relative z-10 flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32 lg:px-10"
    >
      {/* Interactive Cursor Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/hero:opacity-100"
      />

      {/* Subtle Masked Blueprint Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-cyan-500/12 blur-[125px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-indigo-500/12 blur-[125px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Executive Identity, Bio, CTAs & Social Hub (7 Columns) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="min-w-0 lg:col-span-7"
        >
          {/* Top Status & Current Role Pill */}
          <motion.div
            variants={itemVariants}
            className="mb-6 flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.12)] backdrop-blur-xl">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
              </span>
              <span className="truncate">
                Full Stack @ Aasitech • Intern @ Septem Systems
              </span>
            </span>

            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-cyan-400/[0.08] px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-xl">
              <Sparkles size={13} className="text-cyan-300" />
              Open to Full-Time &amp; Remote
            </span>
          </motion.div>

          {/* Avatar & Editorial Welcome Row */}
          <motion.div
            variants={itemVariants}
            className="mb-6 flex items-center gap-4 sm:gap-5"
          >
            {/* Avatar Frame with Concentric Glow Ring */}
            <div className="group/avatar relative h-20 w-20 sm:h-24 sm:w-24 shrink-0">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 opacity-70 blur-sm transition-opacity duration-500 group-hover/avatar:opacity-100"
              />
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-cyan-300/85 bg-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.35)]">
                <img
                  src="/profile.png"
                  alt="M. Zohaib Butt"
                  className="absolute inset-0 block h-full w-full rounded-full object-cover object-top transform-gpu transition-transform duration-500 group-hover/avatar:scale-105"
                  style={{
                    imageRendering: "crisp-edges",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    if (e.currentTarget.nextSibling) {
                      e.currentTarget.nextSibling.style.display = "flex";
                    }
                  }}
                />
                {/* Fallback Monogram Badge */}
                <span className="hidden h-full w-full items-center justify-center bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-700 font-display text-xl sm:text-2xl font-bold text-white">
                  ZB
                </span>
              </div>
            </div>

            {/* Greeting Subtitle */}
            <div className="min-w-0">
              <p className="font-display text-sm sm:text-lg font-semibold uppercase tracking-[0.22em] text-cyan-300">
                Welcome to my
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-white/55">
                Digital Portfolio &amp; Engineering Showcase
              </p>
            </div>
          </motion.div>

          {/* Main Name Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[5rem] font-extrabold leading-[1.02] tracking-tight text-white"
          >
            M. Zohaib{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              Butt
            </span>
          </motion.h1>

          {/* Role Headline */}
          <motion.p
            variants={itemVariants}
            className="mt-4 sm:mt-5 max-w-2xl text-lg sm:text-2xl font-semibold text-white/90"
          >
            Software Engineer &amp; Full-Stack MERN Developer
          </motion.p>

          {/* Dynamic Typing Sub-heading */}
          <motion.div
            variants={itemVariants}
            className="mt-3.5 sm:mt-4 max-w-2xl text-sm sm:text-lg leading-relaxed text-white/[0.7]"
          >
            Building responsive web applications, secure REST APIs, and scalable
            software systems as a{" "}
            <span className="font-semibold text-cyan-300">
              <TypingText words={words} />
            </span>
            .
          </motion.div>

          {/* Primary & Secondary CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-7 sm:mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="/resume.pdf"
              download="M_Zohaib_Butt_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative overflow-hidden neon-button inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-7 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
            >
              {/* Diagonal Sheen Sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"
              />
              <Download size={18} className="relative" />
              <span className="relative">Download Resume</span>
            </a>

            <a
              href="#projects"
              className="secondary-button inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-7 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/45 hover:bg-cyan-400/10"
            >
              <Eye size={18} />
              <span>View Projects</span>
            </a>
          </motion.div>

          {/* Social Links & Direct Email Copy Pill */}
          <motion.div
            variants={itemVariants}
            className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3"
          >
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="icon-button flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-400/15 hover:text-cyan-200 hover:shadow-[0_0_18px_rgba(34,211,238,0.2)]"
              >
                <Icon size={18} />
              </a>
            ))}

            <div className="mx-1 hidden h-6 w-px bg-white/15 sm:block" />

            <div className="inline-flex max-w-full items-center gap-1 rounded-xl border border-white/10 bg-black/40 p-1 backdrop-blur-md transition-all duration-300 hover:border-cyan-300/40">
              <a
                href={`mailto:${personalDetails.email}`}
                className="inline-flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-white/80 transition-colors hover:text-cyan-200"
              >
                <Mail size={14} className="shrink-0 text-cyan-300" />
                <span className="truncate">{personalDetails.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                aria-label="Copy email address"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/50 transition-colors hover:border-cyan-300/40 hover:text-cyan-200"
              >
                {copied ? (
                  <Check size={13} className="text-emerald-400" />
                ) : (
                  <Copy size={13} />
                )}
              </button>
            </div>
          </motion.div>

          {/* Bottom Credential Proof Strip */}
          <motion.div
            variants={itemVariants}
            className="mt-8 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-3"
          >
            <div className="group flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 transition-all duration-300 hover:border-cyan-300/35 hover:bg-white/[0.05]">
              <Briefcase size={15} className="shrink-0 text-cyan-300" />
              <span className="truncate text-xs font-medium text-white/80">
                Aasitech &amp; Septem Systems
              </span>
            </div>

            <div className="group flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 transition-all duration-300 hover:border-emerald-400/35 hover:bg-white/[0.05]">
              <ShieldCheck size={15} className="shrink-0 text-emerald-300" />
              <span className="truncate text-xs font-medium text-white/80">
                HackerRank Certified
              </span>
            </div>

            <div className="group flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 transition-all duration-300 hover:border-indigo-400/35 hover:bg-white/[0.05]">
              <Terminal size={15} className="shrink-0 text-indigo-300" />
              <span className="truncate text-xs font-medium text-white/80">
                MERN &amp; REST APIs
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Developer Scene (5 Columns) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none"
        >
          <FloatingDeveloperScene />
        </motion.div>
      </div>

      {/* Subtle Scroll Cue Indicator (Desktop) */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.25em] text-white/40 transition-colors hover:text-cyan-300 lg:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-cyan-300/80" />
        </motion.span>
      </motion.a>
    </section>
  );
}