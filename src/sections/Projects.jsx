import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Sparkles } from "lucide-react";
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

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

function ProjectCard({ project, index, isFeatured }) {
  const category = getProjectCategory(project);
  const projectNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-950/10 bg-white p-4 shadow-[0_10px_30px_rgba(24,24,27,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E85D2A] hover:shadow-[0_16px_40px_rgba(232,93,42,0.12)] sm:p-5 ${
        isFeatured ? "lg:col-span-2" : ""
      }`}
    >
      <div
        className={`flex h-full flex-col ${
          isFeatured ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-7" : ""
        }`}
      >
        {/* Clean Editorial Image Frame */}
        <div
          className={`relative overflow-hidden rounded-xl border border-zinc-950/10 bg-zinc-100 ${
            isFeatured ? "mb-4 lg:col-span-7 lg:mb-0" : "mb-4"
          }`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-5 text-white">
                <span className="inline-flex w-fit rounded-full bg-[#E85D2A] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  {project.tech?.[0] || "Project"}
                </span>
                <p className="font-display text-xl font-black tracking-tight">
                  {project.title}
                </p>
              </div>
            )}

            {/* Minimal Top-Left Number Tag */}
            <span className="absolute left-3 top-3 rounded-full bg-zinc-950/85 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-white backdrop-blur-sm">
              {isFeatured ? `FEATURED • ${projectNumber}` : projectNumber}
            </span>

            {/* Quick Top-Right Link Trigger */}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title}`}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-950 shadow-md transition-all duration-300 hover:bg-[#E85D2A] hover:text-white"
              >
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Project Details */}
        <div
          className={`flex flex-1 flex-col justify-between ${
            isFeatured ? "lg:col-span-5 lg:py-1" : ""
          }`}
        >
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E85D2A]">
              {category}
            </p>

            <h3 className="mt-1 font-display text-lg font-black leading-snug tracking-tight text-zinc-950 transition-colors group-hover:text-[#E85D2A] sm:text-xl">
              {project.title}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
              {project.description}
            </p>

            {/* Minimal Tech Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {(project.tech || []).map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-zinc-950/10 bg-[#F7F6F2] px-2.5 py-1 text-[10px] font-semibold text-zinc-700 sm:text-[11px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-950/10 pt-4">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E85D2A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#cf4f20] sm:flex-none"
              >
                <ExternalLink size={13} />
                <span>Live Demo</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-zinc-950/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:text-[#E85D2A] sm:flex-none"
              >
                <Github size={13} />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeTab === "All") return projects;
    return projects.filter(
      (project) => getProjectCategory(project) === activeTab
    );
  }, [activeTab]);

  const hasOddFeatured =
    activeTab === "All" &&
    filteredProjects.length > 1 &&
    filteredProjects.length % 2 === 1;

  return (
    <section
      id="projects"
      className="relative z-10 overflow-x-hidden bg-[#F7F6F2] px-4 py-14 text-zinc-950 sm:px-8 sm:py-20 lg:px-12"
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

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        {/* Compact Editorial Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0}
          className="mb-8 border-b border-zinc-950/10 pb-6 sm:mb-10 sm:pb-8"
        >
          <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E85D2A]">
            03 / Selected Work
          </p>
          <h2 className="font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
            FEATURED <span className="text-[#E85D2A]">PROJECTS</span>
          </h2>
        </motion.div>

        {/* Filter Bar */}
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-950/10 bg-white p-1.5 shadow-sm">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors duration-200 ${
                    isSelected
                      ? "text-white"
                      : "text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-xl bg-[#E85D2A] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/10 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-600 shadow-sm">
            <Sparkles size={12} className="text-[#E85D2A]" />
            <span>
              <strong className="text-zinc-950">
                {filteredProjects.length}
              </strong>{" "}
              of {projects.length} live builds
            </span>
          </span>
        </div>

        {/* Responsive Editorial Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2"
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
    </section>
  );
}