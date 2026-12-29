import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
      id="skills"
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
            02 / Skills &amp; Stack
          </p>
          <h2 className="font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
            TECHNICAL <span className="text-[#E85D2A]">EXPERTISE</span>
          </h2>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-950/10 bg-white p-1.5 shadow-sm">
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

          <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/10 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-600 shadow-sm">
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
                          className="group rounded-2xl border border-zinc-950/10 bg-white p-4 shadow-[0_6px_18px_rgba(24,24,27,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:shadow-[0_12px_26px_rgba(232,93,42,0.1)]"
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
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-950/10 bg-white px-4 py-1.5 font-mono text-[11px] font-medium text-zinc-600 shadow-sm">
            <Sparkles size={12} className="text-[#E85D2A]" />
            Continuously expanding into TypeScript, Next.js &amp; Cloud Deployment
          </span>
        </div>
      </div>
    </section>
  );
}