import { useState, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import { Sparkles, Layers } from "lucide-react";
import { Section } from "../components/Section";
import { TiltCard } from "../components/TiltCard";
import { skills } from "../data";

// Smart category fallback if a skill in data.js doesn't specify `category`
function getSkillCategory(skill) {
  if (skill.category) return skill.category;
  const name = (skill.name || "").toLowerCase();
  if (name.includes("react") || name.includes("tailwind") || name.includes("html") || name.includes("css")) {
    return "Frontend";
  }
  if (name.includes("node") || name.includes("express") || name.includes("mongo") || name.includes("mysql") || name.includes("rest") || name.includes("jwt")) {
    return "Backend & APIs";
  }
  if (name.includes("javascript") || name.includes("c++") || name.includes("python") || name.includes("java")) {
    return "Languages";
  }
  return "Tools & Systems";
}

function getProficiencyTier(level) {
  if (level >= 90) return { label: "Expert", dot: "bg-emerald-400" };
  if (level >= 80) return { label: "Advanced", dot: "bg-cyan-400" };
  return { label: "Proficient", dot: "bg-indigo-400" };
}

function SkillCard({ skill, index }) {
  const { name, level, icon: Icon, color } = skill;
  const category = getSkillCategory(skill);
  const tier = getProficiencyTier(level);
  const cardIndex = String(index + 1).padStart(2, "0");

  // Interactive cursor-following spotlight per card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.16), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.035, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <TiltCard
        onMouseMove={handleMouseMove}
        className="group relative flex h-full min-h-[205px] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-slate-950/70 p-5 shadow-[0_16px_45px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-all duration-300 hover:border-cyan-300/40 hover:shadow-[0_20px_55px_rgba(0,0,0,0.6)]"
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
          className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:22px_22px]"
        />

        {/* Top Gradient Hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10">
          {/* Header: Glowing Icon Badge & Index / Category */}
          <div className="mb-4 flex items-start justify-between gap-2">
            <div className="relative">
              <div
                aria-hidden="true"
                className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${color} opacity-35 blur-md transition-opacity duration-300 group-hover:opacity-70`}
              />
              <div
                className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br ${color} text-white shadow-lg transition-transform duration-300 group-hover:scale-105`}
              >
                <Icon size={22} />
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span className="truncate rounded-lg border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-cyan-200/80">
                {category}
              </span>
              <span className="font-mono text-[10px] font-bold tracking-widest text-white/25 transition-colors group-hover:text-cyan-300/70">
                #{cardIndex}
              </span>
            </div>
          </div>

          {/* Skill Name & Proficiency Tier */}
          <div className="mt-2">
            <h3 className="font-display text-base sm:text-[1.05rem] font-bold leading-snug text-white transition-colors group-hover:text-cyan-100">
              {name}
            </h3>

            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/55">
                <span className={`h-1.5 w-1.5 rounded-full ${tier.dot}`} />
                {tier.label}
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold text-cyan-300">
                {level}%
              </span>
            </div>
          </div>
        </div>

        {/* Animated Glowing Progress Bar */}
        <div className="relative z-10 mt-5">
          <div className="h-2 w-full overflow-hidden rounded-full border border-white/[0.07] bg-black/50 p-[1px]">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${level}%` }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 1.0,
                delay: 0.08 + Math.min(index * 0.025, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`h-full rounded-full bg-gradient-to-r ${color} shadow-[0_0_12px_rgba(34,211,238,0.4)]`}
            />
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Extract unique categories dynamically (with smart fallback)
  const categories = useMemo(() => {
    const unique = Array.from(new Set(skills.map((skill) => getSkillCategory(skill))));
    return ["All", ...unique];
  }, []);

  // Filter skills based on selected tab
  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") return skills;
    return skills.filter((skill) => getSkillCategory(skill) === activeCategory);
  }, [activeCategory]);

  return (
    <Section
      id="skills"
      eyebrow="Technical Proficiency"
      title="A modern stack for scalable web apps & robust software engineering."
    >
      <div className="relative">
        {/* Ambient Contained Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-6 h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-cyan-500/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-6 h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-indigo-500/10 blur-[120px]"
        />

        {/* Interactive Sliding-Pill Category Filter Bar */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-xl">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl sm:rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-cyan-100"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl sm:rounded-full border border-cyan-300/35 bg-gradient-to-r from-cyan-400/20 to-indigo-400/20 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-white/65">
            <Layers size={12} className="text-cyan-300" />
            <span>
              Showing{" "}
              <strong className="text-cyan-200">{filteredSkills.length}</strong>{" "}
              of {skills.length} skills
            </span>
          </div>
        </div>

        {/* Responsive Bento Skill Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Subtle Stack Note */}
        <div className="mt-8 flex items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-1.5 text-[11px] font-mono text-white/45">
            <Sparkles size={12} className="text-cyan-300/80" />
            Continuously expanding into TypeScript, Next.js &amp; Cloud Deployment
          </span>
        </div>
      </div>
    </Section>
  );
}