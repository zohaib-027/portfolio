import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Layers } from "lucide-react";
import { Section } from "../components/Section";
import { TiltCard } from "../components/TiltCard";
import { skills } from "../data";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Extract unique categories dynamically from data.js
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(skills.map((skill) => skill.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, []);

  // Filter skills based on selected tab
  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") return skills;
    return skills.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  // Helper for proficiency tier badge
  const getProficiencyTier = (level) => {
    if (level >= 90) return "Expert";
    if (level >= 80) return "Advanced";
    return "Proficient";
  };

  return (
    <Section
      id="skills"
      eyebrow="Technical Proficiency"
      title="A modern stack for scalable web apps & robust software engineering."
    >
      <div className="relative">
        {/* Ambient Background Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-6 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-cyan-500/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-6 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-indigo-500/10 blur-[120px]"
        />

        {/* Interactive Category Filter Bar (Responsive Horizontal Scroll on Mobile) */}
        {categories.length > 1 && (
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
                      isActive
                        ? "border-cyan-300/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                        : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-white/50">
              <Layers size={12} className="text-cyan-300" />
              <span>
                Showing <strong className="text-white">{filteredSkills.length}</strong> Technologies
              </span>
            </div>
          </div>
        )}

        {/* Responsive Bento Skill Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map(({ name, level, category, icon: Icon, color }, index) => (
              <motion.div
                layout
                key={name}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: index * 0.03, ease: "easeOut" }}
                className="h-full"
              >
                <TiltCard className="group relative flex h-full min-h-[195px] flex-col justify-between overflow-hidden rounded-[1.4rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-5 transition-all duration-300 hover:border-cyan-300/35 hover:shadow-[0_14px_38px_rgba(0,0,0,0.45)]">
                  {/* Top Subtle Highlight Line */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Hover Radial Sheen */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_65%)]" />

                  <div className="relative z-10">
                    {/* Header: Icon & Category Tag */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-neon transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon size={22} />
                      </div>

                      {category && (
                        <span className="truncate rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-200/75">
                          {category}
                        </span>
                      )}
                    </div>

                    {/* Skill Name & Proficiency Tier */}
                    <div className="mt-2">
                      <h3 className="font-display text-base sm:text-lg font-bold leading-snug text-white transition-colors group-hover:text-cyan-100">
                        {name}
                      </h3>

                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-white/45">
                          <Sparkles size={10} className="text-cyan-300/70" />
                          {getProficiencyTier(level)}
                        </span>
                        <span className="font-mono text-xs sm:text-sm font-bold text-cyan-300">
                          {level}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Animated Glowing Progress Bar */}
                  <div className="relative z-10 mt-5">
                    <div className="h-2 w-full overflow-hidden rounded-full border border-white/[0.06] bg-black/40 p-[1px]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.05,
                          delay: 0.1 + index * 0.02,
                          ease: "easeOut",
                        }}
                        className={`h-full rounded-full bg-gradient-to-r ${color} shadow-[0_0_12px_rgba(34,211,238,0.35)]`}
                      />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}