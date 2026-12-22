import { motion } from "framer-motion";
import { Sparkles, Code2, Cpu, Globe, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Section } from "../components/Section";
import { TiltCard } from "../components/TiltCard";
import { stats } from "../data";

const coreHighlights = [
  {
    icon: Code2,
    title: "Frontend Architecture",
    detail: "React, Tailwind CSS & Framer Motion",
  },
  {
    icon: Cpu,
    title: "Full-Stack Systems",
    detail: "Node.js, Express, MongoDB & REST APIs",
  },
  {
    icon: Globe,
    title: "Industry Experience",
    detail: "Full Stack @ Aasitech & Intern @ Septem Systems",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Engineering thoughtful software with polish, performance, and purpose."
    >
      <div className="relative overflow-hidden rounded-[1.75rem] grid gap-5 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Ambient Background Glow (contained so it never causes mobile horizontal scroll) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-cyan-500/10 blur-[90px] sm:blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-4 sm:right-10 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-indigo-500/10 blur-[90px] sm:blur-[110px]"
        />

        {/* Left Main Editorial Narrative Card (7 Columns on Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="glass-panel relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-5 sm:p-8 lg:p-10 lg:col-span-7 flex flex-col justify-between shadow-2xl"
        >
          {/* Top Subtle Highlight Line */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

          <div>
            {/* Status Pill & Role Tag */}
            <div className="mb-5 sm:mb-6 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-semibold tracking-wide text-emerald-300">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                <span className="truncate">Full Stack @ Aasitech • Intern @ Septem Systems</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] sm:text-[11px] text-white/60">
                <Sparkles size={12} className="text-cyan-300 shrink-0" />
                BS Software Engineering
              </span>
            </div>

            {/* Lead Statement */}
            <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold leading-snug text-white">
              Bridging clean UI/UX craftsmanship with{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                scalable MERN architecture.
              </span>
            </h3>

            {/* Refined Bio Copy */}
            <div className="mt-4 sm:mt-5 space-y-3.5 sm:space-y-4 text-sm sm:text-base lg:text-[17px] leading-relaxed sm:leading-7 lg:leading-8 text-white/[0.72]">
              <p>
                I am a{" "}
                <span className="font-semibold text-white">
                  Software Engineering Graduate
                </span>{" "}
                from the University of Gujrat and a dedicated{" "}
                <span className="font-semibold text-cyan-300">
                  MERN Stack & Frontend Developer
                </span>{" "}
                currently working as a{" "}
                <span className="font-semibold text-white">Full Stack Developer at Aasitech</span>{" "}
                and a{" "}
                <span className="font-semibold text-white">Frontend Developer Intern at Septem Systems</span>.
              </p>
              <p>
                Backed by{" "}
                <span className="font-medium text-white/90">
                  HackerRank certifications in Software Engineering & Node.js
                </span>
                , full-stack internship experience at Progree, and Cisco training in C++ and modern JavaScript, I turn complex business workflows into fast, intuitive, and maintainable web applications.
              </p>
            </div>
          </div>

          {/* Bottom Mini Pillar Strip (1 col mobile -> 3 cols tablet & desktop) */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:pt-6">
            {coreHighlights.map(({ icon: HighlightIcon, title, detail }) => (
              <div
                key={title}
                className="rounded-xl sm:rounded-2xl border border-white/[0.07] bg-black/25 p-3.5 transition-colors hover:border-cyan-300/30 hover:bg-white/[0.04]"
              >
                <div className="mb-1.5 sm:mb-2 flex items-center gap-2 text-cyan-300">
                  <HighlightIcon size={16} className="shrink-0" />
                  <span className="text-xs font-semibold tracking-wide text-white">
                    {title}
                  </span>
                </div>
                <p className="text-xs leading-5 text-white/55">{detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Metric Cards Stack (1 col mobile -> 3 cols md tablet -> 1 col lg desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:col-span-5 lg:grid-cols-1 gap-4 sm:gap-5">
          {stats.map(({ label, value, icon: Icon }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="h-full"
            >
              <TiltCard className="group relative flex h-full items-center justify-between gap-3 overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015] p-5 sm:p-6 transition-all duration-300 hover:border-cyan-300/35">
                {/* Subtle Hover Sheen */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.14),transparent_65%)]" />

                <div className="relative z-10 flex min-w-0 items-center gap-4 sm:gap-5">
                  <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-200 shadow-neon transition-transform duration-300 group-hover:scale-105 group-hover:bg-cyan-400/20">
                    <Icon size={22} className="sm:w-6 sm:h-6" />
                  </div>

                  <div className="min-w-0">
                    <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                      {value}
                    </p>
                    <p className="mt-1 flex items-start sm:items-center gap-1.5 text-xs sm:text-sm font-medium text-white/[0.62]">
                      <CheckCircle2 size={13} className="mt-0.5 sm:mt-0 text-cyan-400/80 shrink-0" />
                      <span className="break-words leading-snug">{label}</span>
                    </p>
                  </div>
                </div>

                {/* Decorative Corner Index / Arrow */}
                <div className="relative z-10 flex md:hidden lg:flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/40 transition-all duration-300 group-hover:border-cyan-300/30 group-hover:text-cyan-200">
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