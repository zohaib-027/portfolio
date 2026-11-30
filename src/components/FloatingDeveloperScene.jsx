import { motion } from "framer-motion";
import { Code2, Database, ServerCog, Binary, Terminal, Sparkles } from "lucide-react";

const floatingBadges = [
  {
    icon: Code2,
    position: "left-1 top-10 sm:left-3 sm:top-16",
    label: "React & Tailwind",
    accent: "text-cyan-300",
    glow: "border-cyan-300/30",
  },
  {
    icon: ServerCog,
    position: "right-1 top-16 sm:right-2 sm:top-24",
    label: "Node.js & APIs",
    accent: "text-emerald-300",
    glow: "border-emerald-300/30",
  },
  {
    icon: Database,
    position: "bottom-14 left-1 sm:bottom-20 sm:left-4",
    label: "MongoDB",
    accent: "text-sky-300",
    glow: "border-sky-300/30",
  },
  {
    icon: Binary,
    position: "bottom-8 right-2 sm:bottom-14 sm:right-6",
    label: "C++ Advanced",
    accent: "text-indigo-300",
    glow: "border-indigo-300/30",
  },
];

export function FloatingDeveloperScene() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[520px] select-none">
      {/* Ambient Radial Core Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[16%] rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-indigo-500/20 blur-[55px] sm:blur-[75px]"
      />

      {/* Outer Rotating Orbital Ring with Glowing Node */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[6%] rounded-full border border-dashed border-cyan-300/25"
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.95)]" />
      </motion.div>

      {/* Inner Counter-Rotating Orbital Ring with Glowing Node */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[15%] rounded-full border border-indigo-300/20"
      >
        <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.9)]" />
      </motion.div>

      {/* Frosted Glass Backplate */}
      <div className="absolute inset-[18%] rounded-[1.75rem] sm:rounded-[2.25rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015] shadow-2xl backdrop-blur-2xl" />

      {/* Central Floating Workstation / IDE Window */}
      <motion.div
        animate={{ y: [-8, 10, -8], rotateX: [0, 5, 0], rotateY: [-5, 5, -5] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformPerspective: 1000 }}
        className="absolute inset-[21%] flex flex-col items-center justify-center rounded-[1.6rem] sm:rounded-[2rem] border border-cyan-300/25 bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-black/95 p-3.5 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
      >
        {/* Top Subtle Highlight Line */}
        <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

        {/* IDE Window Container */}
        <div className="w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-black/60 shadow-inner">
          {/* Window Chrome Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-rose-400/90" />
              <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-amber-300/90" />
              <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-400/90" />
            </div>

            <span className="inline-flex items-center gap-1 font-mono text-[9px] sm:text-[10px] font-medium text-white/45">
              <Terminal size={10} className="text-cyan-300" />
              server.js
            </span>

            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>

          {/* Realistic Syntax-Highlighted Code Block */}
          <div className="space-y-1.5 sm:space-y-2 p-3 sm:p-4 font-mono text-[9px] sm:text-[11px] leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-white/25">01</span>
              <p className="truncate">
                <span className="text-indigo-400">const</span>{" "}
                <span className="text-cyan-300">stack</span>{" "}
                <span className="text-white/60">=</span>{" "}
                <span className="text-amber-200">&quot;MERN&quot;</span>;
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-white/25">02</span>
              <p className="truncate">
                <span className="text-indigo-400">await</span>{" "}
                <span className="text-sky-300">api</span>.
                <span className="text-emerald-300">deploy</span>(
                <span className="text-white/75">app</span>);
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-white/25">03</span>
              <div className="flex flex-1 items-center gap-1.5">
                <span className="h-1.5 w-10 sm:w-14 rounded-full bg-cyan-400/70" />
                <span className="h-1.5 w-6 sm:w-10 rounded-full bg-indigo-400/60" />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-0.5">
              <span className="text-white/25">04</span>
              <span className="inline-flex items-center gap-1 rounded bg-emerald-400/10 px-1.5 py-0.5 text-[8px] sm:text-[9px] font-semibold text-emerald-300 border border-emerald-400/20">
                <Sparkles size={8} />
                200 OK • Ready
              </span>
            </div>
          </div>
        </div>

        {/* Sleek Monitor Stand / Base Accent */}
        <div className="mt-2.5 flex flex-col items-center">
          <div className="h-2 w-10 sm:w-12 bg-white/10" />
          <div className="h-1.5 w-20 sm:w-28 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_16px_rgba(34,211,238,0.6)]" />
        </div>
      </motion.div>

      {/* Dynamic Floating Tech Stack Pills */}
      {floatingBadges.map(({ icon: Icon, position, label, accent, glow }, index) => (
        <motion.div
          key={label}
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3.8 + index * 0.45,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute ${position} z-20 flex items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border ${glow} bg-slate-950/85 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-xs font-semibold text-white shadow-[0_10px_28px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-transform duration-300 hover:scale-105`}
        >
          <span className={`flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-lg bg-white/[0.06] ${accent}`}>
            <Icon size={13} className="sm:w-3.5 sm:h-3.5" />
          </span>
          <span className="whitespace-nowrap">{label}</span>
        </motion.div>
      ))}
    </div>
  );
}