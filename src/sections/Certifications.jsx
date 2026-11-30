import { Award, CheckCircle, Calendar, UserCheck, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Section } from "../components/Section";
import { TiltCard } from "../components/TiltCard";
import { certifications } from "../data";

export function Certifications() {
  return (
    <Section
      id="certificates"
      eyebrow="Verified Credentials"
      title="Certificates"
    >
      <div className="relative">
        {/* Subtle Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/3 h-64 w-64 rounded-full bg-cyan-500/10 blur-[110px]"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="h-full"
            >
              <TiltCard className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-5 sm:p-6 transition-all duration-300 hover:border-cyan-300/35">
                {/* Top Subtle Highlight Line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Hover Radial Sheen */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_65%)]" />

                <div className="relative z-10">
                  {/* Header Badge Row */}
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${cert.color} text-white shadow-neon transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Award size={22} />
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[11px] sm:text-xs font-semibold tracking-wide text-emerald-300">
                      <CheckCircle size={12} className="shrink-0" />
                      Verified
                    </span>
                  </div>

                  {/* Title & Organization */}
                  <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-white group-hover:text-cyan-100 transition-colors">
                    {cert.title}
                  </h3>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan-300">
                    <ShieldCheck size={14} className="shrink-0 text-cyan-400/80" />
                    <span className="truncate">{cert.organization}</span>
                  </p>

                  <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-white/[0.68]">
                    {cert.description}
                  </p>
                </div>

                {/* Metadata Footer */}
                <div className="relative z-10 mt-6 space-y-2.5 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/60">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Calendar size={13} className="shrink-0 text-cyan-300" />
                      {cert.date}
                    </span>

                    <span className="rounded-lg border border-cyan-300/20 bg-cyan-300/[0.08] px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                      {cert.type}
                    </span>
                  </div>

                  {cert.details && (
                    <div className="flex items-start gap-1.5 rounded-lg bg-black/25 px-2.5 py-1.5 font-mono text-[11px] text-white/50 border border-white/[0.05]">
                      <UserCheck size={12} className="mt-0.5 shrink-0 text-cyan-300/70" />
                      <span className="break-all leading-tight">{cert.details}</span>
                    </div>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}