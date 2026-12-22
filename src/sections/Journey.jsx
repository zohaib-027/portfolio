import { useState, useRef, useMemo } from "react";
import {
  GraduationCap,
  Briefcase,
  Award,
  Calendar,
  Building2,
  Sparkles,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import { Section } from "../components/Section";
import { timeline } from "../data";

const FILTER_TABS = ["All", "Experience", "Education", "Milestone"];

function getCategory(item) {
  const title = (item.title || "").toLowerCase();
  if (title.includes("bs") || title.includes("intermediate") || title.includes("degree")) {
    return "Education";
  }
  if (
    title.includes("intern") ||
    title.includes("developer") ||
    title.includes("engineer") ||
    title.includes("training")
  ) {
    return "Experience";
  }
  return "Milestone";
}

function TimelineCard({ item, index }) {
  const isEven = index % 2 === 0;
  const isCurrent = item.year.toLowerCase().includes("present");
  const categoryLabel = getCategory(item);
  const isEducation = categoryLabel === "Education";
  const isExperience = categoryLabel === "Experience";

  // Interactive cursor-following spotlight per card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.14), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative flex flex-col pl-14 sm:pl-16 md:flex-row md:items-center md:pl-0 ${
        isEven ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Horizontal Branch Connector Line (Desktop Only) */}
      <div
        aria-hidden="true"
        className={`hidden md:block absolute top-1/2 h-px w-10 -translate-y-1/2 ${
          isEven
            ? "left-1/2 bg-gradient-to-r from-cyan-300/60 to-transparent"
            : "right-1/2 bg-gradient-to-l from-cyan-300/60 to-transparent"
        }`}
      />

      {/* Center / Left Timeline Node */}
      <div
        className={`absolute left-0 top-1.5 z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border backdrop-blur-xl transition-transform duration-300 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 ${
          isCurrent
            ? "border-emerald-400/60 bg-slate-950 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.35)]"
            : "border-cyan-300/45 bg-slate-950/95 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.28)]"
        }`}
      >
        {isCurrent && (
          <span
            aria-hidden="true"
            className="absolute -inset-1 rounded-full border border-emerald-400/50 animate-ping opacity-45"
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
        onMouseMove={handleMouseMove}
        className={`group relative w-full overflow-hidden rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-slate-950/70 p-5 sm:p-7 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-all duration-300 hover:border-cyan-300/40 hover:shadow-[0_22px_60px_rgba(0,0,0,0.6)] md:w-[calc(50%-2.5rem)] ${
          isEven ? "md:ml-auto" : "md:mr-auto"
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
          className="pointer-events-none absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:26px_26px]"
        />

        {/* Top Gradient Hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10">
          {/* Top Row: Year Pill, Category & Index */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wider ${
                isCurrent
                  ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.12)]"
                  : "border-cyan-300/25 bg-cyan-400/[0.08] text-cyan-200"
              }`}
            >
              {isCurrent ? (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ) : (
                <Calendar size={11} className="text-cyan-300" />
              )}
              {item.year}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-white/60">
              {isCurrent && <Sparkles size={10} className="text-emerald-300" />}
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
              <Building2 size={14} className="shrink-0 text-cyan-400/90" />
              <span className="leading-snug">{item.subtitle}</span>
            </p>
          )}

          {/* Description */}
          <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-white/[0.7]">
            {item.text}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function Journey() {
  const [activeTab, setActiveTab] = useState("All");
  const containerRef = useRef(null);

  // Scroll-drawn timeline beam progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const filteredItems = useMemo(() => {
    if (activeTab === "All") return timeline;
    return timeline.filter((item) => getCategory(item) === activeTab);
  }, [activeTab]);

  return (
    <Section
      id="journey"
      eyebrow="Education & Experience"
      title="A focused path through software engineering & full-stack development."
    >
      <div className="relative mx-auto max-w-5xl py-2">
        {/* Ambient Contained Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1/4 right-0 h-64 w-64 rounded-full bg-indigo-500/10 blur-[120px]"
        />

        {/* Top Filter Bar */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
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
                      layoutId="journey-filter-pill"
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
            <span className="font-bold text-cyan-200">{filteredItems.length}</span>{" "}
            milestones
          </span>
        </div>

        {/* Timeline Wrapper */}
        <div ref={containerRef} className="relative py-2">
          {/* Static Background Spine Track */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-2 bottom-2 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Live Scroll-Drawn Glowing Progress Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute left-5 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_14px_rgba(34,211,238,0.75)] md:left-1/2 md:-translate-x-1/2"
          />

          <motion.div layout className="space-y-7 sm:space-y-10">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <TimelineCard
                  key={`${item.title}-${item.year}`}
                  item={item}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}