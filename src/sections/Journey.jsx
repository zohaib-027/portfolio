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
} from "framer-motion";
import { timeline } from "../data";

const FILTER_TABS = ["All", "Experience", "Education", "Milestone"];

function getCategory(item) {
  const title = (item.title || "").toLowerCase();
  if (
    title.includes("bs") ||
    title.includes("intermediate") ||
    title.includes("degree")
  ) {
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

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

function TimelineCard({ item, index }) {
  const isEven = index % 2 === 0;
  const isCurrent = item.year.toLowerCase().includes("present");
  const categoryLabel = getCategory(item);
  const isEducation = categoryLabel === "Education";
  const isExperience = categoryLabel === "Experience";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative flex flex-col pl-12 sm:pl-14 md:flex-row md:items-center md:pl-0 ${
        isEven ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Horizontal Connector Line (Desktop Only) */}
      <div
        aria-hidden="true"
        className={`hidden md:block absolute top-1/2 h-px w-8 -translate-y-1/2 bg-zinc-950/15 ${
          isEven ? "left-1/2" : "right-1/2"
        }`}
      />

      {/* Timeline Node */}
      <div
        className={`absolute left-0 top-1.5 z-10 flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 ${
          isCurrent
            ? "border-[#E85D2A] bg-[#E85D2A] text-white shadow-[0_0_0_4px_rgba(232,93,42,0.18)]"
            : "border-zinc-950/15 bg-white text-zinc-900 shadow-sm"
        }`}
      >
        {isEducation ? (
          <GraduationCap size={16} />
        ) : isExperience ? (
          <Briefcase size={15} />
        ) : (
          <Award size={16} />
        )}
      </div>

      {/* Editorial Card */}
      <article
        className={`group w-full rounded-2xl border border-zinc-950/10 bg-white p-4 shadow-[0_8px_24px_rgba(24,24,27,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:shadow-[0_14px_32px_rgba(232,93,42,0.1)] sm:p-5 md:w-[calc(50%-2rem)] ${
          isEven ? "md:ml-auto" : "md:mr-auto"
        }`}
      >
        {/* Top Row: Year Pill & Category */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
              isCurrent
                ? "bg-[#E85D2A] text-white"
                : "border border-[#E85D2A]/25 bg-[#E85D2A]/10 text-[#C84A1B]"
            }`}
          >
            {isCurrent ? (
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            ) : (
              <Calendar size={10} />
            )}
            {item.year}
          </span>

          <span className="rounded-full border border-zinc-950/10 bg-[#F7F6F2] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
            {isCurrent ? "Current" : categoryLabel}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-base font-extrabold leading-snug text-zinc-950 transition-colors group-hover:text-[#E85D2A] sm:text-lg">
          {item.title}
        </h3>

        {/* Organization / Institution Subtitle */}
        {item.subtitle && (
          <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
            <Building2 size={13} className="shrink-0 text-[#E85D2A]" />
            <span className="leading-snug">{item.subtitle}</span>
          </p>
        )}

        {/* Description */}
        <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
          {item.text}
        </p>
      </article>
    </motion.div>
  );
}

export function Journey() {
  const [activeTab, setActiveTab] = useState("All");
  const containerRef = useRef(null);

  // Scroll-drawn orange timeline progress line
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
    <section
      id="journey"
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
            05 / Education &amp; Experience
          </p>
          <h2 className="font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
            MY <span className="text-[#E85D2A]">JOURNEY</span>
          </h2>
        </motion.div>

        {/* Filter Bar */}
        <div className="mb-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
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
                      layoutId="journey-filter-pill"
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
              <strong className="text-zinc-950">{filteredItems.length}</strong>{" "}
              milestones
            </span>
          </span>
        </div>

        {/* Timeline Wrapper */}
        <div ref={containerRef} className="relative mx-auto max-w-5xl py-2">
          {/* Static Background Spine Track */}
          <div
            aria-hidden="true"
            className="absolute left-[17px] sm:left-[19px] top-2 bottom-2 w-px bg-zinc-950/15 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Live Scroll-Drawn Orange Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute left-[17px] sm:left-[19px] top-2 bottom-2 w-[2px] origin-top bg-[#E85D2A] md:left-1/2 md:-translate-x-1/2"
          />

          <motion.div layout className="space-y-6 sm:space-y-8">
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
    </section>
  );
}