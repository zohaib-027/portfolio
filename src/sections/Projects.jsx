import { ExternalLink, Github, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Section } from "../components/Section";
import { TiltCard } from "../components/TiltCard";
import { projects } from "../data";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Production-ready MERN systems & software applications."
    >
      <div className="relative">
        {/* Ambient Background Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px]"
        />

        <div className="grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-2">
          {projects.map((project, index) => {
            // Clean display domain for the browser address bar
            const displayUrl = project.demoUrl
              ? project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
              : "live-preview.app";

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.1, ease: "easeOut" }}
                className="h-full"
              >
                <TiltCard
                  glow={project.glow}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-4 sm:p-6 transition-all duration-300 hover:border-cyan-300/35 hover:shadow-[0_18px_50px_rgba(0,0,0,0.5)]"
                >
                  {/* Top Subtle Highlight Line */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Hover Radial Sheen */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_65%)]" />

                  <div className="relative z-10">
                    {/* Browser Frame & Visual Preview Header */}
                    <div className="relative mb-5 sm:mb-6 overflow-hidden rounded-[1.15rem] sm:rounded-[1.35rem] border border-white/15 bg-slate-950/90 shadow-inner">
                      {/* Sleek macOS Browser Top Chrome Bar */}
                      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/50 px-3.5 py-2.5 backdrop-blur-md">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>

                        {/* Pill URL Bar */}
                        <div className="min-w-0 flex-1 max-w-[230px] rounded-md border border-white/[0.07] bg-white/[0.04] px-2.5 py-0.5 text-center font-mono text-[10px] text-white/50 truncate">
                          {displayUrl}
                        </div>

                        {/* Live Status Dot */}
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-300 shrink-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="hidden sm:inline">Live</span>
                        </span>
                      </div>

                      {/* Image Viewport (16:10 Aspect Ratio) */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
                        {project.image ? (
                          <>
                            <img
                              src={project.image}
                              alt={project.title}
                              loading="lazy"
                              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            {/* Bottom Vignette & Hover Quick-Launch Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                            {/* Floating Featured Index Badge */}
                            <div className="absolute bottom-3 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] font-semibold text-cyan-200 backdrop-blur-md">
                              <Sparkles size={11} className="text-cyan-300" />
                              Project 0{index + 1}
                            </div>

                            {/* Quick Top-Right External Trigger on Image Hover */}
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Open ${project.title} live demo`}
                                className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-90 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-cyan-200 sm:opacity-0 sm:group-hover:opacity-100"
                              >
                                <ArrowUpRight size={17} />
                              </a>
                            )}
                          </>
                        ) : (
                          <>
                            <div
                              className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-90`}
                            />
                            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,.22),transparent_32%,rgba(0,0,0,.35)_70%)]" />

                            {/* Fallback Glass Card Inner Mock Content */}
                            <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8 rounded-2xl border border-white/20 bg-black/[0.32] p-4 sm:p-5 backdrop-blur-xl">
                              <div className="mb-3.5 inline-flex items-center rounded-full bg-white/85 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-black/85">
                                {project.tech[0]}
                              </div>
                              <div className="space-y-2">
                                <div className="h-2 rounded bg-white/[0.35]" />
                                <div className="h-2 w-4/5 rounded bg-white/25" />
                                <div className="h-2 w-2/3 rounded bg-white/20" />
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Project Title & Description */}
                    <div className="px-1">
                      <h3 className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-bold leading-snug text-white transition-colors group-hover:text-cyan-100">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] leading-relaxed text-white/[0.68]">
                        {project.description}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        <span className="mr-0.5 inline-flex items-center text-white/40" title="Tech Stack">
                          <Layers size={14} className="text-cyan-300/75" />
                        </span>
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-cyan-300/20 bg-cyan-400/[0.07] px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-cyan-100 backdrop-blur-sm transition-colors group-hover:border-cyan-300/35"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action Bar: Live Demo & Optional GitHub Source */}
                  <div className="relative z-10 mt-6 sm:mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between px-1">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="neon-button inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white/80 transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-cyan-200"
                      >
                        <Github size={16} />
                        <span>Source Code</span>
                      </a>
                    ) : (
                      <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-white/40">
                        Production Deployment
                      </span>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}