import { useState, useMemo, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { Layers, Sparkles } from "lucide-react";
import { skills } from "../data";

// Smart category fallback if a skill in data.js doesn't specify `category`
function getSkillCategory(skill) {
  if (skill.category) return skill.category;
  const name = (skill.name || "").toLowerCase();
  if (
    name.includes("react") ||
    name.includes("tailwind") ||
    name.includes("html") ||
    name.includes("css")
  ) {
    return "Frontend";
  }
  if (
    name.includes("node") ||
    name.includes("express") ||
    name.includes("mongo") ||
    name.includes("mysql") ||
    name.includes("rest") ||
    name.includes("jwt")
  ) {
    return "Backend & APIs";
  }
  if (
    name.includes("javascript") ||
    name.includes("c++") ||
    name.includes("python") ||
    name.includes("java")
  ) {
    return "Languages";
  }
  return "Tools & Systems";
}

function getProficiencyTier(level) {
  if (level >= 90) return "Expert";
  if (level >= 80) return "Advanced";
  return "Proficient";
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [canTrackPointer, setCanTrackPointer] = useState(false);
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

  // Extract unique categories dynamically
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(skills.map((skill) => getSkillCategory(skill)))
    );
    return ["All", ...unique];
  }, []);

  // Filter skills based on selected tab
  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") return skills;
    return skills.filter((skill) => getSkillCategory(skill) === activeCategory);
  }, [activeCategory]);

  // Group filtered skills by category for the editorial numbered rows
  const groupedSkills = useMemo(() => {
    const groups = {};
    filteredSkills.forEach((skill) => {
      const cat = getSkillCategory(skill);
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(skill);
    });
    return Object.entries(groups);
  }, [filteredSkills]);

  return (
    <section
      ref={sectionRef}
      id="skills"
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
            02 / Skills &amp; Stack
          </p>
          <h2 className="font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
            TECHNICAL <span className="text-[#E85D2A]">EXPERTISE</span>
          </h2>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-950/10 bg-white/95 p-1.5 shadow-sm backdrop-blur-sm">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-xl bg-[#E85D2A] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/10 bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-600 shadow-sm backdrop-blur-sm">
            <Layers size={13} className="text-[#E85D2A]" />
            <span>
              <strong className="text-zinc-950">{filteredSkills.length}</strong>{" "}
              of {skills.length} skills
            </span>
          </div>
        </div>

        {/* Video-Style Numbered Editorial Rows */}
        <div className="divide-y divide-zinc-950/10 border-t border-b border-zinc-950/10">
          <AnimatePresence mode="popLayout">
            {groupedSkills.map(([category, items], groupIndex) => {
              const rowNumber = String(groupIndex + 1).padStart(3, "0");
              return (
                <motion.div
                  key={category}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 gap-6 py-7 sm:py-9 lg:grid-cols-12 lg:items-start lg:gap-8"
                >
                  {/* Left: Number + Category Heading */}
                  <div className="lg:col-span-4">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#E85D2A]">
                      {rowNumber}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-black uppercase tracking-tight text-zinc-950 sm:text-2xl">
                      {category}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-zinc-500">
                      {items.length}{" "}
                      {items.length === 1 ? "technology" : "technologies"}
                    </p>
                  </div>

                  {/* Right: Clean Responsive Skill Cards Grid */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
                    {items.map((skill, index) => {
                      const { name, level, icon: Icon } = skill;
                      const tier = getProficiencyTier(level);
                      return (
                        <motion.div
                          key={name}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{
                            duration: 0.4,
                            delay: Math.min(index * 0.04, 0.2),
                          }}
                          className="group rounded-2xl border border-zinc-950/10 bg-white/95 p-4 shadow-[0_6px_18px_rgba(24,24,27,0.03)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:shadow-[0_12px_26px_rgba(232,93,42,0.1)]"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white transition-colors duration-300 group-hover:bg-[#E85D2A]">
                                <Icon size={18} />
                              </div>
                              <div className="min-w-0">
                                <h4 className="truncate font-display text-sm font-bold text-zinc-950">
                                  {name}
                                </h4>
                                <p className="text-[11px] font-medium text-zinc-500">
                                  {tier}
                                </p>
                              </div>
                            </div>

                            <span className="shrink-0 font-mono text-xs font-bold text-[#E85D2A]">
                              {level}%
                            </span>
                          </div>

                          {/* Minimal Orange Progress Bar */}
                          <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-950/[0.07]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${level}%` }}
                              viewport={{ once: true, amount: 0.1 }}
                              transition={{
                                duration: 0.8,
                                delay: 0.08 + Math.min(index * 0.03, 0.2),
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="h-full rounded-full bg-[#E85D2A]"
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Subtle Stack Note */}
        <div className="mt-8 flex items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-950/10 bg-white/95 px-4 py-1.5 font-mono text-[11px] font-medium text-zinc-600 shadow-sm backdrop-blur-sm">
            <Sparkles size={12} className="text-[#E85D2A]" />
            Continuously expanding into TypeScript, Next.js &amp; Cloud Deployment
          </span>
        </div>
      </div>
    </section>
  );
}