import { useState } from "react";
import {
  ArrowUpRight,
  Download,
  Mail,
  Check,
  Copy,
  Sparkles,
} from "lucide-react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { TypingText } from "../components/TypingText";
import { personalDetails, socialLinks } from "../data";

const words = [
  "Full-Stack MERN Developer",
  "Frontend Engineer",
  "REST API & JWT Specialist",
  "React & Node.js Architect",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  const [copied, setCopied] = useState(false);

  // Subtle interactive cursor spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.08), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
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
      id="home"
      onMouseMove={handleMouseMove}
      className="group/hero relative z-10 flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-28 lg:px-12"
    >
      {/* Interactive Cursor Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/hero:opacity-100"
      />

      {/* Full-Screen Editorial Grid Lines (Video Style) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-2 lg:grid-cols-4"
      >
        <div className="border-r border-white/[0.06]" />
        <div className="border-r border-white/[0.06]" />
        <div className="hidden border-r border-white/[0.06] lg:block" />
        <div className="hidden lg:block" />
      </div>

      {/* Ambient Neon Radial Glows (Old Midnight Theme) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/12 blur-[140px] sm:h-[560px] sm:w-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-indigo-500/12 blur-[130px]"
      />

      {/* Giant Background Watermark Text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[24%] sm:top-[20%] lg:top-[16%] z-0 select-none overflow-hidden text-center"
      >
        <span className="block font-display text-[22vw] font-black uppercase leading-none tracking-[-0.04em] text-white/[0.035] sm:text-[19vw]">
          ZOHAIB
        </span>
      </div>

      {/* Center Cut-Out Portrait Photo */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-10 mx-auto mt-4 flex h-[320px] w-[260px] items-end justify-center sm:h-[400px] sm:w-[340px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[82vh] lg:w-[46vw] lg:max-w-[600px] lg:-translate-x-1/2"
      >
        <img
          src="/profile.png"
          alt="M. Zohaib Butt"
          className="h-full w-full object-contain object-bottom drop-shadow-[0_0_45px_rgba(34,211,238,0.22)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
        />
      </motion.div>

      {/* Main Content Layer (Top Row: Left Intro + Right Floating Cards) */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Side: Status, Bio, Actions */}
        <div className="flex flex-col items-start lg:col-span-4">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.05}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200 backdrop-blur-xl"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Open to Full-Time &amp; Remote</span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.12}
            className="max-w-sm text-sm leading-relaxed text-white/75 sm:text-base"
          >
            Software Engineer &amp;{" "}
            <span className="font-semibold text-cyan-300">
              <TypingText words={words} />
            </span>{" "}
            crafting responsive web apps, secure REST APIs, and scalable digital
            products from Gujrat, Pakistan.
          </motion.p>

          {/* Compact CTA Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="/resume.pdf"
              download="M_Zohaib_Butt_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 to-indigo-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              <Download size={14} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white/85 backdrop-blur-md transition-all duration-300 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} className="text-cyan-300" />
                  <span>{personalDetails.email}</span>
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Center Spacer for Desktop Portrait */}
        <div className="hidden lg:col-span-4 lg:block" />

        {/* Right Side: Two Floating Editorial Cards (Video Style) */}
        <div className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
          {/* Card 1: Featured Project Card */}
          <motion.a
            href="#projects"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.25}
            className="group relative w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/15 bg-slate-950/70 p-4 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
          >
            <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Sparkles size={11} />
                Featured Work
              </span>
              <ArrowUpRight
                size={15}
                className="text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
              />
            </div>

            <div className="rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-indigo-700/25 p-4">
              <p className="font-display text-lg font-bold text-white">
                SettleIn Platform
              </p>
              <p className="mt-1 text-xs text-white/65">
                MERN Stack • JWT Auth • REST APIs
              </p>
            </div>
          </motion.a>

          {/* Card 2: Let's Talk CTA Card */}
          <motion.a
            href="#contact"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.33}
            className="group flex w-full max-w-[300px] items-center justify-between rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/15 to-indigo-600/20 p-4 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/60"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Have a project?
              </p>
              <p className="mt-0.5 font-display text-lg font-bold text-white">
                Let&apos;s Talk
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 text-slate-950 transition-transform duration-300 group-hover:rotate-12">
              <Mail size={18} />
            </div>
          </motion.a>
        </div>
      </div>

      {/* Bottom Editorial Row: Huge ©2026 ZOHAIB + Social Links */}
      <div className="relative z-20 mx-auto mt-10 flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end lg:mt-0">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.38}
        >
          <p className="text-[10px] font-mono uppercase tracking-[0.28em] text-cyan-300/80">
            Full-Stack Engineer @ Aasitech &amp; Septem Systems
          </p>
          <h1 className="mt-1 font-display text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-[5.5rem] xl:text-[6.8rem]">
            ©2026{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              ZOHAIB
            </span>
          </h1>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.44}
          className="flex items-center gap-2.5 pb-1"
        >
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/75 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-400/15 hover:text-cyan-200"
            >
              <Icon size={17} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}