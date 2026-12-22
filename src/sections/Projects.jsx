import { useState, useMemo } from "react";
import {
  ExternalLink,
  ArrowUpRight,
  Layers,
  Sparkles,
  Github,
  Globe,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import { Section } from "../components/Section";
import { TiltCard } from "../components/TiltCard";
import { projects } from "../data";

const FILTER_TABS = ["All", "Full-Stack", "Frontend / UI"];

function getProjectCategory(project) {
  const stack = (project.tech || []).join(" ").toLowerCase();
  if (
    stack.includes("mern") ||
    stack.includes("node") ||
    stack.includes("express") ||
    stack.includes("mongo")
  ) {
    return "Full-Stack";
  }
  return "Frontend / UI";
}

function ProjectCard({ project, index, isFeatured }) {
  const displayUrl = project.demoUrl
    ? project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "live-preview.app";

  // Interactive cursor-following spotlight per card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.14), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.07, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-full ${isFeatured ? "lg:col-span-2" : ""}`}
    >
      <TiltCard
        glow={project.glow}
        onMouseMove={handleMouseMove}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-slate-950/70 p-4 sm:p-6 shadow-[0_20px_55px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-all duration-300 hover:border-cyan-300/40 hover:shadow-[0_24px_65px_rgba(0,0,0,0.65)] ${
          isFeatured ? "lg:p-7" : ""
        }`}
      >
        {/* Interactive Cursor Spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Subtle Blueprint Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:28px_28px]"
        />

        {/* Top Gradient Hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div
          className={`relative z-10 flex h-full flex-col ${
            isFeatured ? "lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center" : ""
          }`}
        >
          {/* Browser Frame & Visual Preview */}
          <div
            className={`relative overflow-hidden rounded-[1.25rem] border border-white/15 bg-slate-950/90 shadow-inner ${
              isFeatured ? "mb-5 lg:mb-0 lg:col-span-7" : "mb-5 sm:mb-6"
            }`}
          >
            {/* Sleek macOS Browser Top Chrome Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-3.5 py-2.5 backdrop-blur-md">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
              </div>

              {/* Pill URL Bar */}
              <div className="min-w-0 flex-1 max-w-[260px] flex items-center justify-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/55">
                <Globe size={10} className="shrink-0 text-cyan-300/70" />
                <span className="truncate">{displayUrl}</span>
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
                  {/* Bottom Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                  {/* Floating Featured Index Badge */}
                  <div className="absolute bottom-3 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10px] font-semibold text-cyan-200 backdrop-blur-md">
                    <Sparkles size={11} className="text-cyan-300" />
                    {isFeatured ? "Featured • " : ""}Project 0{index + 1}
                  </div>

                  {/* Quick Top-Right External Trigger on Image Hover */}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} live demo`}
                      className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white opacity-90 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-cyan-300/70 hover:bg-cyan-400/20 hover:text-cyan-200 sm:opacity-0 sm:group-hover:opacity-100"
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

          {/* Right / Bottom Content Area */}
          <div
            className={`flex flex-1 flex-col justify-between px-1 ${
              isFeatured ? "lg:col-span-5 lg:h-full lg:py-2" : ""
            }`}
          >
            <div>
              {/* Category Micro-Tag */}
              <div className="mb-2.5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/60">
                  {getProjectCategory(project)}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold leading-snug tracking-tight text-white transition-colors group-hover:text-cyan-100">
                {project.title}
              </h3>

              <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] leading-relaxed text-white/[0.7]">
                {project.description}
              </p>

              {/* Tech Stack Pills */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span
                  className="mr-0.5 inline-flex items-center text-white/40"
                  title="Tech Stack"
                >
                  <Layers size={14} className="text-cyan-300/80" />
                </span>
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-cyan-300/20 bg-cyan-400/[0.08] px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-cyan-100 backdrop-blur-sm transition-colors group-hover:border-cyan-300/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/btn relative overflow-hidden neon-button inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(34,211,238,0.35)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"
                    />
                    <ExternalLink size={15} className="relative" />
                    <span className="relative">Live Demo</span>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-cyan-200"
                  >
                    <Github size={15} />
                    <span>Code</span>
                  </a>
                )}
              </div>

              <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/40">
                Production Build
              </span>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export function Projects() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeTab === "All") return projects;
    return projects.filter((project) => getProjectCategory(project) === activeTab);
  }, [activeTab]);

  // Make the 1st card full-width when showing an odd number of projects (>1) so the grid stays perfectly symmetrical
  const hasOddFeatured =
    activeTab === "All" && filteredProjects.length > 1 && filteredProjects.length % 2 === 1;

  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Production-ready MERN systems & software applications."
    >
      <div className="relative">
        {/* Ambient Contained Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px]"
        />

        {/* Top Filter Utility Bar */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-xl">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-xl sm:rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                    isSelected
                      ? "text-cyan-100"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl sm:rounded-full border border-cyan-300/35 bg-gradient-to-r from-cyan-400/20 to-indigo-400/20 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-white/65">
            <Sparkles size={12} className="text-cyan-300" />
            Showing{" "}
            <span className="font-bold text-cyan-200">{filteredProjects.length}</span>{" "}
            of {projects.length} live builds
          </span>
        </div>

        {/* Balanced Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                isFeatured={hasOddFeatured && index === 0}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}