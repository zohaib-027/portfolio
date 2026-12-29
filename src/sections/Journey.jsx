import { useState, useRef, useMemo, useEffect } from "react";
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
  useTransform,
  useMotionTemplate,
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
        className={`group w-full rounded-2xl border border-zinc-950/10 bg-white/95 p-4 shadow-[0_8px_24px_rgba(24,24,27,0.04)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:shadow-[0_14px_32px_rgba(232,93,42,0.1)] sm:p-5 md:w-[calc(50%-2rem)] ${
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
  const [canTrackPointer, setCanTrackPointer] = useState(false);
  const containerRef = useRef(null);
  const sectionRef = useRef(null);

  // Normalized mouse coordinates (-1 to 1) & % coordinates for spotlight
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePxX = useMotionValue(50);
  const mousePxY = useMotionValue(50);

  // Smooth spring physics for 3D parallax
  const smoothX = useSpring(normX, { stiffness: 110, damping: 24, mass: 0.5 });
  const smoothY = useSpring(normY, { stiffness: 110, damping: 24, mass: 0.5 });

  // Multi-depth 3D parallax transforms
  const gridRotateX = useTransform(smoothY, [-1, 1], [66, 58]);
  const gridX = useTransform(smoothX, [-1, 1], [-16, 16]);

  const shape1X = useTransform(smoothX, [-1, 1], [-26, 26]);
  const shape1Y = useTransform(smoothY, [-1, 1], [-20, 20]);
  const shape1Rot = useTransform(smoothX, [-1, 1], [-12, 12]);

  const shape2X = useTransform(smoothX, [-1, 1], [30, -30]);
  const shape2Y = useTransform(smoothY, [-1, 1], [22, -22]);
  const shape2RotY = useTransform(smoothX, [-1, 1], [-22, 22]);
  const shape2RotX = useTransform(smoothY, [-1, 1], [16, -16]);

  const shape3X = useTransform(smoothX, [-1, 1], [-16, 16]);
  const shape3Y = useTransform(smoothY, [-1, 1], [18, -18]);

  // Interactive Orange Cursor Spotlight
  const cursorSpotlight = useMotionTemplate`radial-gradient(500px circle at ${mousePxX}% ${mousePxY}%, rgba(232, 93, 42, 0.14), rgba(232, 93, 42, 0.035) 42%, transparent 72%)`;

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setCanTrackPointer(hoverQuery.matches && !motionQuery.matches);
    };

    update();
    hoverQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);

    return () => {
      hoverQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (!canTrackPointer || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    mousePxX.set(relX * 100);
    mousePxY.set(relY * 100);
    normX.set(relX * 2 - 1);
    normY.set(relY * 2 - 1);
  };

  const handlePointerLeave = () => {
    normX.set(0);
    normY.set(0);
    mousePxX.set(50);
    mousePxY.set(50);
  };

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
      ref={sectionRef}
      id="journey"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 overflow-hidden bg-[#F7F6F2] px-4 py-14 text-zinc-950 [perspective:1200px] sm:px-8 sm:py-20 lg:px-12"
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

      {/* Interactive Orange Cursor Spotlight */}
      {canTrackPointer && (
        <motion.div
          aria-hidden="true"
          style={{ background: cursorSpotlight }}
          className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
        />
      )}

      {/* 3D Perspective Architectural Floor Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-15%] bottom-[-14%] z-0 h-[36vh] overflow-hidden opacity-55 [perspective:900px]"
      >
        <motion.div
          style={
            canTrackPointer
              ? { rotateX: gridRotateX, x: gridX }
              : { rotateX: 62 }
          }
          className="h-full w-full origin-bottom bg-[linear-gradient(to_right,rgba(232,93,42,0.13)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.08)_1px,transparent_1px)] bg-[size:46px_46px] [mask-image:linear-gradient(to_top,rgba(0,0,0,0.8)_10%,transparent_95%)]"
        />
      </div>

      {/* Floating 3D Geometric Scene (Background Layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden [transform-style:preserve-3d]"
      >
        {/* 3D Wireframe Rotating Cube (Top-Right) */}
        <motion.div
          style={
            canTrackPointer
              ? { x: shape1X, y: shape1Y, rotateZ: shape1Rot }
              : undefined
          }
          animate={{ rotateX: [16, 32, 16], rotateY: [0, 360] }}
          transition={{
            rotateX: { duration: 11, repeat: Infinity, ease: "easeInOut" },
            rotateY: { duration: 30, repeat: Infinity, ease: "linear" },
          }}
          className="absolute right-[4%] top-[8%] hidden h-24 w-24 [transform-style:preserve-3d] sm:block lg:right-[7%] lg:top-[10%] lg:h-32 lg:w-32"
        >
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/30 bg-[#E85D2A]/[0.025] [transform:translateZ(48px)] lg:[transform:translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/12 bg-white/10 [transform:translateZ(-48px)] lg:[transform:translateZ(-64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/20 [transform:rotateY(90deg)_translateZ(48px)] lg:[transform:rotateY(90deg)_translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateY(-90deg)_translateZ(48px)] lg:[transform:rotateY(-90deg)_translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/18 [transform:rotateX(90deg)_translateZ(48px)] lg:[transform:rotateX(90deg)_translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateX(-90deg)_translateZ(48px)] lg:[transform:rotateX(-90deg)_translateZ(64px)]" />
        </motion.div>

        {/* 3D Tilting Double Orbital Rings (Bottom-Left) */}
        <motion.div
          style={
            canTrackPointer
              ? {
                  x: shape2X,
                  y: shape2Y,
                  rotateY: shape2RotY,
                  rotateX: shape2RotX,
                }
              : undefined
          }
          className="absolute -left-16 bottom-[6%] hidden h-64 w-64 [transform-style:preserve-3d] sm:block lg:left-[2%] lg:h-80 lg:w-80"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-[#E85D2A]/30 [transform:rotateX(65deg)]"
          >
            <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#E85D2A] shadow-[0_0_12px_rgba(232,93,42,0.7)]" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[12%] rounded-full border border-zinc-950/12 [transform:rotateX(68deg)_rotateY(18deg)]"
          >
            <span className="absolute -bottom-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-zinc-950" />
          </motion.div>
        </motion.div>

        {/* Floating Glassy Orange Slab (Bottom-Right) */}
        <motion.div
          style={canTrackPointer ? { x: shape3X, y: shape3Y } : undefined}
          animate={{ y: [0, -12, 0], rotate: [10, 16, 10] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[12%] right-[3%] hidden h-14 w-14 rounded-2xl border border-[#E85D2A]/30 bg-gradient-to-br from-[#E85D2A]/15 via-white/40 to-transparent shadow-[0_12px_26px_rgba(232,93,42,0.12)] backdrop-blur-sm sm:block lg:h-16 lg:w-16"
        />

        {/* Floating Solid Orange Sphere Dot (Top-Left) */}
        <motion.div
          style={canTrackPointer ? { x: shape2X, y: shape1Y } : undefined}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[7%] top-[12%] h-3 w-3 rounded-full bg-gradient-to-br from-[#ff8c61] to-[#E85D2A] shadow-[0_6px_14px_rgba(232,93,42,0.45)] sm:h-3.5 sm:w-3.5"
        />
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
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-950/10 bg-white/95 p-1.5 shadow-sm backdrop-blur-sm">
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

          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/10 bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-600 shadow-sm backdrop-blur-sm">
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