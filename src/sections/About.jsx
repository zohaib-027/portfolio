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
    detail: "Frontend Developer Intern @ Septem Systems",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Engineering thoughtful software with polish, performance, and purpose."
    >
      <div className="relative grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Ambient Background Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-[110px]"
        />

        {/* Left Main Editorial Narrative Card (7 Columns) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="glass-panel relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-7 sm:p-10 lg:col-span-7 flex flex-col justify-between shadow-2xl"
        >
          {/* Top Subtle Highlight Line */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

          <div>
            {/* Status Pill & Role Tag */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Frontend Developer Intern @ Septem Systems
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/60">
                <Sparkles size={12} className="text-cyan-300" />
                BS Software Engineering
              </span>
            </div>

            {/* Lead Statement */}
            <h3 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
              Bridging clean UI/UX craftsmanship with{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                scalable MERN architecture.
              </span>
            </h3>

            {/* Refined Bio Copy */}
            <div className="mt-5 space-y-4 text-base leading-7 text-white/[0.72] sm:text-[17px] sm:leading-8">
              <p>
                I am a{" "}
                <span className="font-semibold text-white">
                  Software Engineering Graduate
                </span>{" "}
                from the University of Gujrat and a dedicated{" "}
                <span className="font-semibold text-cyan-300">
                  MERN Stack & Frontend Developer
                </span>{" "}
                currently contributing to production interfaces at{" "}
                <span className="font-semibold text-white">Septem Systems</span>.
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

          {/* Bottom Mini Pillar Strip */}
          <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
            {coreHighlights.map(({ icon: HighlightIcon, title, detail }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/[0.07] bg-black/25 p-3.5 transition-colors hover:border-cyan-300/30 hover:bg-white/[0.04]"
              >
                <div className="mb-2 flex items-center gap-2 text-cyan-300">
                  <HighlightIcon size={16} />
                  <span className="text-xs font-semibold tracking-wide text-white">
                    {title}
                  </span>
                </div>
                <p className="text-xs leading-5 text-white/55">{detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Metric Cards Stack (5 Columns) */}
        <div className="grid gap-5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {stats.map(({ label, value, icon: Icon }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="h-full"
            >
              <TiltCard className="group relative flex h-full items-center justify-between overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015] p-6 transition-all duration-300 hover:border-cyan-300/35">
                {/* Subtle Hover Sheen */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.14),transparent_65%)]" />

                <div className="relative z-10 flex items-center gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-200 shadow-neon transition-transform duration-300 group-hover:scale-105 group-hover:bg-cyan-400/20">
                    <Icon size={24} />
                  </div>

                  <div>
                    <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                      {value}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white/[0.62]">
                      <CheckCircle2 size={13} className="text-cyan-400/80 shrink-0" />
                      <span>{label}</span>
                    </p>
                  </div>
                </div>

                {/* Decorative Corner Index / Arrow */}
                <div className="relative z-10 hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/40 transition-all duration-300 group-hover:border-cyan-300/30 group-hover:text-cyan-200">
                  <ArrowUpRight size={16} />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}