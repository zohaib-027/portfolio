import { Download, Eye, Mail, Sparkles, Terminal, ShieldCheck, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { FloatingDeveloperScene } from "../components/FloatingDeveloperScene";
import { TypingText } from "../components/TypingText";
import { personalDetails, socialLinks } from "../data";

const words = [
  "Full-Stack MERN Developer",
  "Frontend Engineer",
  "REST API & JWT Specialist",
  "React & Node.js Architect",
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32 lg:px-10"
    >
      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-cyan-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-indigo-500/12 blur-[120px]"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Executive Identity, Bio, CTAs & Social Hub (7 Columns) */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="min-w-0 lg:col-span-7"
        >
          {/* Top Status & Current Role Pill */}
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-emerald-200 backdrop-blur-xl">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)] animate-pulse" />
              <span className="truncate">Full Stack @ Aasitech • Intern @ Septem Systems</span>
            </span>

            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-cyan-300/20 bg-cyan-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-xl">
              <Sparkles size={13} className="text-cyan-300" />
              Open to Full-Time &amp; Remote
            </span>
          </div>

          {/* Avatar & Editorial Welcome Row */}
          <div className="mb-6 flex items-center gap-4 sm:gap-5">
            {/* Avatar Frame with Concentric Glow Ring */}
            <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 opacity-65 blur-sm"
              />
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-cyan-300/80 bg-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.35)]">
                <img
                  src="/profile.png"
                  alt="M. Zohaib Butt"
                  className="absolute inset-0 block h-full w-full rounded-full object-cover object-top transform-gpu"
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
              <p className="mt-1 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-white/50">
                Digital Portfolio &amp; Engineering Showcase
              </p>
            </div>
          </div>

          {/* Main Name Heading (Responsive & Balanced Scale) */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[5rem] font-extrabold leading-[1.02] tracking-tight text-white">
            M. Zohaib{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              Butt
            </span>
          </h1>

          {/* Role Headline */}
          <p className="mt-4 sm:mt-5 max-w-2xl text-lg sm:text-2xl font-semibold text-white/90">
            Software Engineer &amp; Full-Stack MERN Developer
          </p>

          {/* Dynamic Typing Sub-heading */}
          <div className="mt-3.5 sm:mt-4 max-w-2xl text-sm sm:text-lg leading-relaxed text-white/[0.68]">
            Building responsive web applications, secure REST APIs, and scalable software systems as a{" "}
            <span className="font-semibold text-cyan-300">
              <TypingText words={words} />
            </span>
            .
          </div>

          {/* Primary & Secondary CTA Buttons */}
          <div className="mt-7 sm:mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="/resume.pdf"
              download="M_Zohaib_Butt_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="neon-button inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-7 py-3.5 font-semibold transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="secondary-button inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-7 py-3.5 font-semibold transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Eye size={18} />
              <span>View Projects</span>
            </a>
          </div>

          {/* Social Links & Direct Email Pill */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="icon-button flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-300"
              >
                <Icon size={18} />
              </a>
            ))}

            <div className="mx-1 hidden h-6 w-px bg-white/15 sm:block" />

            <a
              href={`mailto:${personalDetails.email}`}
              className="inline-flex max-w-full items-center gap-2 rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-xs font-medium text-white/80 backdrop-blur-md transition-all duration-300 hover:border-cyan-300/40 hover:bg-white/[0.05] hover:text-cyan-300"
            >
              <Mail size={14} className="shrink-0 text-cyan-300" />
              <span className="truncate">{personalDetails.email}</span>
            </a>
          </div>

          {/* Bottom Credential Proof Strip */}
          <div className="mt-8 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-6 sm:grid-cols-3 sm:gap-3">
            <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
              <Briefcase size={15} className="shrink-0 text-cyan-300" />
              <span className="truncate text-xs font-medium text-white/75">
                Aasitech &amp; Septem Systems
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
              <ShieldCheck size={15} className="shrink-0 text-emerald-300" />
              <span className="truncate text-xs font-medium text-white/75">
                HackerRank Certified
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
              <Terminal size={15} className="shrink-0 text-indigo-300" />
              <span className="truncate text-xs font-medium text-white/75">
                MERN &amp; REST APIs
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Developer Scene (5 Columns) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none"
        >
          <FloatingDeveloperScene />
        </motion.div>
      </div>
    </section>
  );
}
```[cite: 15]