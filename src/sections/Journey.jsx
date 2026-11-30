import {
  GraduationCap,
  Briefcase,
  Award,
  Calendar,
  Building2,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Section } from "../components/Section";
import { timeline } from "../data";

export function Journey() {
  return (
    <Section
      id="journey"
      eyebrow="Education & Experience"
      title="A focused path through software engineering & full-stack development."
    >
      <div className="relative mx-auto max-w-5xl overflow-hidden py-2">
        {/* Ambient Background Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]"
        />

        {/* Vertical Timeline Spine (Left on Mobile/SM, Center on MD+) */}
        <div
          aria-hidden="true"
          className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-300 via-indigo-400/60 to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-7 sm:space-y-10">
          {timeline.map((item, index) => {
            const isEven = index % 2 === 0;
            const isCurrent = item.year.toLowerCase().includes("present");

            // Smart category detection for icons & badges
            const isEducation =
              item.title.includes("BS") || item.title.includes("Intermediate");
            const isExperience =
              item.title.includes("Intern") ||
              item.title.includes("Developer") ||
              item.title.includes("Training");

            const categoryLabel = isEducation
              ? "Education"
              : isExperience
              ? "Experience"
              : "Milestone";

            return (
              <motion.div
                key={`${item.title}-${item.year}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
                className={`relative flex flex-col pl-13 sm:pl-15 md:flex-row md:items-center md:pl-0 ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Center / Left Timeline Node */}
                <div className="absolute left-0 top-1.5 z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-cyan-300/40 bg-slate-950/95 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.28)] backdrop-blur-xl md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute -inset-1 rounded-full border border-emerald-400/50 animate-ping opacity-40"
                    />
                  )}
                  {isEducation ? (
                    <GraduationCap size={18} />
                  ) : isExperience ? (
                    <Briefcase size={17} />
                  ) : (
                    <Award size={18} />
                  )}
                </div>

                {/* Timeline Content Card */}
                <div
                  className={`group relative w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-5 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/35 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)] md:w-[calc(50%-2.5rem)] ${
                    isEven ? "md:ml-auto" : "md:mr-auto"
                  }`}
                >
                  {/* Top Subtle Highlight Line */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Subtle Radial Hover Sheen */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_65%)]" />

                  <div className="relative z-10">
                    {/* Top Row: Year Pill & Category / Active Tag */}
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wider ${
                          isCurrent
                            ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                            : "border-cyan-300/20 bg-cyan-400/[0.08] text-cyan-200"
                        }`}
                      >
                        {isCurrent ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        ) : (
                          <Calendar size={11} className="text-cyan-300" />
                        )}
                        {item.year}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-white/55">
                        {isCurrent && (
                          <Sparkles size={10} className="text-emerald-300" />
                        )}
                        {isCurrent ? "Current Role" : categoryLabel}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-white transition-colors group-hover:text-cyan-100">
                      {item.title}
                    </h3>

                    {/* Organization / Institution Subtitle */}
                    {item.subtitle && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan-300">
                        <Building2 size={14} className="shrink-0 text-cyan-400/80" />
                        <span className="leading-snug">{item.subtitle}</span>
                      </p>
                    )}

                    {/* Description */}
                    <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-white/[0.68]">
                      {item.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}