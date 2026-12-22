import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import {
  Sparkles,
  Code2,
  Cpu,
  Globe,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Terminal,
} from "lucide-react";
import { Section } from "../components/Section";
import { TiltCard } from "../components/TiltCard";
import { stats } from "../data";

const coreHighlights = [
  {
    index: "01",
    icon: Code2,
    title: "Frontend Architecture",
    detail: "React, Tailwind CSS & Framer Motion",
    accent: "from-cyan-400/20 to-sky-500/10",
  },
  {
    index: "02",
    icon: Cpu,
    title: "Full-Stack Systems",
    detail: "Node.js, Express, MongoDB & REST APIs",
    accent: "from-indigo-400/20 to-blue-500/10",
  },
  {
    index: "03",
    icon: Globe,
    title: "Industry Experience",
    detail: "Full Stack @ Aasitech & Intern @ Septem Systems",
    accent: "from-emerald-400/20 to-teal-500/10",
  },
];

export function About() {
  // Interactive cursor-following spotlight for the main narrative card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.12), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Engineering thoughtful software with polish, performance, and purpose."
    >
      <div className="relative grid gap-5 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Ambient Contained Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-cyan-500/10 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-4 sm:right-10 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-indigo-500/10 blur-[110px]"
        />

        {/* Left Main Editorial Bento Card (7 Columns on Desktop) */}
        <motion.div
          onMouseMove={handleMouseMove}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="group/card glass-panel relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-slate-950/60 p-6 sm:p-8 lg:p-10 lg:col-span-7 flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
        >
          {/* Interactive Cursor Spotlight Overlay */}
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
          />

          {/* Top Gradient Hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
          />

          {/* Subtle Decorative Background Grid Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px]"
          />

          <div className="relative z-10">
            {/* Status Pill & Degree Badge Row */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.12)]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="truncate">
                  Full Stack @ Aasitech • Intern @ Septem Systems
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] text-white/70">
                <Sparkles size={12} className="text-cyan-300 shrink-0" />
                BS Software Engineering
              </span>
            </div>

            {/* Editorial Headline */}
            <h3 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-extrabold leading-tight tracking-tight text-white">
              Bridging clean UI/UX craftsmanship with{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                scalable MERN architecture.
              </span>
            </h3>

            {/* Executive Narrative Copy */}
            <div className="mt-5 space-y-4 text-sm sm:text-base lg:text-[16.5px] leading-relaxed sm:leading-7 lg:leading-8 text-white/[0.74]">
              <p>
                I am a{" "}
                <span className="font-semibold text-white">
                  Software Engineering Graduate
                </span>{" "}
                from the University of Gujrat and a dedicated{" "}
                <span className="font-semibold text-cyan-300">
                  MERN Stack &amp; Frontend Developer
                </span>{" "}
                currently working as a{" "}
                <span className="font-semibold text-white">
                  Full Stack Developer at Aasitech
                </span>{" "}
                and a{" "}
                <span className="font-semibold text-white">
                  Frontend Developer Intern at Septem Systems
                </span>
                .
              </p>
              <p>
                Backed by{" "}
                <span className="font-medium text-white/95">
                  HackerRank certifications in Software Engineering &amp; Node.js
                </span>
                , full-stack internship experience at Progree, and Cisco training
                in C++ and modern JavaScript, I turn complex business workflows
                into fast, intuitive, and maintainable web applications.
              </p>
            </div>

            {/* Subtle Stack / Philosophy Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-mono text-white/55">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-black/30 px-2.5 py-1">
                <Terminal size={12} className="text-cyan-300" />
                Clean Code
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-black/30 px-2.5 py-1">
                <Layers size={12} className="text-indigo-300" />
                RESTful APIs
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-black/30 px-2.5 py-1">
                <Sparkles size={12} className="text-emerald-300" />
                Responsive UI
              </span>
            </div>
          </div>

          {/* Bottom Numbered Pillar Cards */}
          <div className="relative z-10 mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/10 pt-6">
            {coreHighlights.map(({ index, icon: HighlightIcon, title, detail, accent }) => (
              <div
                key={title}
                className="group/pillar relative overflow-hidden rounded-2xl border border-white/[0.08] bg-black/30 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-white/[0.04]"
              >
                {/* Hover Top Accent Glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent} opacity-0 transition-opacity duration-300 group-hover/pillar:opacity-100`}
                />

                <div className="relative z-10">
                  <div className="mb-2.5 flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300">
                      <HighlightIcon size={15} />
                    </div>
                    <span className="font-mono text-[10px] font-bold tracking-widest text-white/30 group-hover/pillar:text-cyan-300/80 transition-colors">
                      {index}
                    </span>
                  </div>

                  <p className="text-xs font-bold tracking-wide text-white">
                    {title}
                  </p>
                  <p className="mt-1 text-[11px] leading-4 text-white/60">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Metric Cards Stack (5 Columns on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 gap-4 sm:gap-5">
          {stats.map(({ label, value, icon: Icon }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
              className="h-full"
            >
              <TiltCard className="group relative flex h-full items-center justify-between gap-4 overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.02] to-slate-950/60 p-5 sm:p-6 transition-all duration-300 hover:border-cyan-300/40 hover:shadow-[0_16px_45px_rgba(0,0,0,0.5)]">
                {/* Hover Top Highlight Line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Hover Radial Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.16),transparent_65%)]"
                />

                <div className="relative z-10 flex min-w-0 items-center gap-4 sm:gap-5">
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,0.2)] transition-all duration-300 group-hover:scale-105 group-hover:border-cyan-300/50 group-hover:bg-cyan-400/20">
                    <Icon size={22} className="sm:w-6 sm:h-6" />
                  </div>

                  <div className="min-w-0">
                    <p className="font-display text-3xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white group-hover:text-cyan-100 transition-colors">
                      {value}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/[0.65]">
                      <CheckCircle2 size={13} className="text-cyan-400/90 shrink-0" />
                      <span className="break-words leading-snug">{label}</span>
                    </p>
                  </div>
                </div>

                {/* Decorative Corner Arrow Badge */}
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/40 transition-all duration-300 group-hover:border-cyan-300/40 group-hover:bg-cyan-400/10 group-hover:text-cyan-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={15} />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}