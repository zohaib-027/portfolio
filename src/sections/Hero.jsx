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
import { motion } from "framer-motion";
import { TypingText } from "../components/TypingText";
import { personalDetails, socialLinks } from "../data";

const words = [
  "Full-Stack MERN Developer",
  "Frontend Engineer",
  "REST API & JWT Specialist",
  "React & Node.js Architect",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  const [copied, setCopied] = useState(false);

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
      className="relative z-10 flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#F7F6F2] px-4 pb-8 pt-24 text-zinc-950 sm:px-8 sm:pb-10 sm:pt-28 lg:px-12"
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

      {/* Subtle Orange Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#E85D2A]/15 blur-[110px] sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[#E85D2A]/10 blur-[120px] sm:h-96 sm:w-96"
      />

      {/* Giant Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[18%] z-0 select-none overflow-hidden text-center"
      >
        <span className="block font-display text-[22vw] font-black uppercase leading-none tracking-[-0.04em] text-zinc-950/[0.03] sm:text-[18vw]">
          ZOHAIB
        </span>
      </div>

      {/* Main Responsive Content Grid */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Intro, Bio, CTAs & Proof Strip */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.05}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E85D2A]/30 bg-[#E85D2A]/10 px-3.5 py-1.5 text-xs font-semibold text-[#C84A1B]"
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
            className="font-display text-3xl font-black leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem]"
          >
            Software Engineer &amp;{" "}
            <span className="text-[#E85D2A]">MERN Developer</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.16}
            className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-lg"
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
            className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href="/resume.pdf"
              download="M_Zohaib_Butt_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E85D2A] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_10px_25px_rgba(232,93,42,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#cf4f20] sm:w-auto"
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-950/15 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-zinc-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:text-[#E85D2A] sm:w-auto"
            >
              <Eye size={15} />
              <span>View Projects</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-950/15 bg-white px-4 py-3.5 text-xs font-medium text-zinc-700 shadow-sm transition-all duration-300 hover:border-[#E85D2A] hover:text-[#E85D2A] sm:w-auto"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} className="text-[#E85D2A]" />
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
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            <div className="flex items-center gap-2 rounded-xl border border-zinc-950/10 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 shadow-sm">
              <Briefcase size={14} className="text-[#E85D2A]" />
              <span>Aasitech &amp; Septem Systems</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-zinc-950/10 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 shadow-sm">
              <ShieldCheck size={14} className="text-[#E85D2A]" />
              <span>HackerRank Certified</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-zinc-950/10 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 shadow-sm">
              <Terminal size={14} className="text-[#E85D2A]" />
              <span>MERN &amp; REST APIs</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Clean Portrait Photo (Zero Overlap) */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 relative mx-auto w-full max-w-[290px] sm:max-w-[340px] lg:order-2 lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[390px]"
        >
          {/* Orange Offset Accent Frame */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] bg-[#E85D2A]"
          />

          <div className="relative overflow-hidden rounded-[2rem] border-2 border-zinc-950/10 bg-white p-2 shadow-[0_24px_55px_rgba(24,24,27,0.14)]">
            <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[1.5rem] bg-zinc-100">
              <img
                src="/profile.png"
                alt="M. Zohaib Butt"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Editorial Row: ©2026 ZOHAIB + Social Links */}
      <div className="relative z-20 mx-auto mt-10 flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 border-t border-zinc-950/10 pt-5 sm:flex-row sm:items-end">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.34}
        >
          <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.26em] text-[#E85D2A]">
            Full-Stack Engineer @ Aasitech &amp; Septem Systems
          </p>
          <h1 className="mt-1 font-display text-4xl font-black uppercase leading-[0.9] tracking-tight text-zinc-950 sm:text-6xl lg:text-[5rem] xl:text-[6rem]">
            ©2026 <span className="text-[#E85D2A]">ZOHAIB</span>
          </h1>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
          className="flex flex-wrap items-center gap-2.5 pb-1"
        >
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-950/15 bg-white text-zinc-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:bg-[#E85D2A] hover:text-white"
            >
              <Icon size={17} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}