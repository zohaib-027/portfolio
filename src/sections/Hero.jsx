import { useState } from "react";
import {
  Download,
  Eye,
  Check,
  Copy,
  Briefcase,
  ShieldCheck,
  Terminal,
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
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.09), transparent 72%)`;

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

      {/* Full-Screen Editorial Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-2 lg:grid-cols-4"
      >
        <div className="border-r border-white/[0.06]" />
        <div className="border-r border-white/[0.06]" />
        <div className="hidden border-r border-white/[0.06] lg:block" />
        <div className="hidden lg:block" />
      </div>

      {/* Ambient Neon Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-cyan-500/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-indigo-500/15 blur-[150px]"
      />

      {/* Giant Background Watermark Text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[22%] z-0 select-none overflow-hidden text-center"
      >
        <span className="block font-display text-[22vw] font-black uppercase leading-none tracking-[-0.04em] text-white/[0.03] sm:text-[18vw]">
          ZOHAIB
        </span>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Intro, Bio, CTAs & Proof Strip (7 Columns) */}
        <div className="flex flex-col items-start lg:col-span-7">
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
            <span>Open to Full-Time &amp; Remote Opportunities</span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Software Engineer &amp;{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
              MERN Developer
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.16}
            className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-lg"
          >
            Crafting responsive web applications, secure REST APIs, and scalable
            digital products as a{" "}
            <span className="font-semibold text-cyan-300">
              <TypingText words={words} />
            </span>{" "}
            from Gujrat, Pakistan.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.22}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="/resume.pdf"
              download="M_Zohaib_Butt_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 to-indigo-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              <Eye size={15} />
              <span>View Projects</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-3 text-xs font-medium text-white/80 backdrop-blur-md transition-all duration-300 hover:border-cyan-300/45 hover:text-cyan-200"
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

          {/* Clean Proof Strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.28}
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-white/80 backdrop-blur-md">
              <Briefcase size={14} className="text-cyan-300" />
              <span>Aasitech &amp; Septem Systems</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-white/80 backdrop-blur-md">
              <ShieldCheck size={14} className="text-emerald-300" />
              <span>HackerRank Certified</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-white/80 backdrop-blur-md">
              <Terminal size={14} className="text-indigo-300" />
              <span>MERN &amp; REST APIs</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Clean Unobstructed Portrait Photo Frame (5 Columns) */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[400px]"
        >
          {/* Ambient Neon Halo Behind Frame */}
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-tr from-cyan-400/35 via-blue-500/20 to-indigo-600/35 blur-2xl"
          />

          {/* Framed Portrait Card */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-slate-800/80 to-slate-950/90 p-2.5 shadow-[0_25px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl">
            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[1.5rem] bg-slate-100">
              <img
                src="/profile.png"
                alt="M. Zohaib Butt"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
              {/* Subtle Bottom Fade for Polish */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/45 to-transparent"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Editorial Row: Huge ©2026 ZOHAIB + Social Links */}
      <div className="relative z-20 mx-auto mt-10 flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.34}
        >
          <p className="text-[10px] font-mono uppercase tracking-[0.28em] text-cyan-300/80">
            Full-Stack Engineer @ Aasitech &amp; Septem Systems
          </p>
          <h1 className="mt-1 font-display text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-[5.2rem] xl:text-[6.2rem]">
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
          custom={0.4}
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