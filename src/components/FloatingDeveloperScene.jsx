import { motion } from "framer-motion";
import {
  Code2,
  Database,
  ServerCog,
  Binary,
  Terminal,
  Sparkles,
} from "lucide-react";

const floatingBadges = [
  {
    icon: Code2,
    position: "left-0 top-8 sm:left-2 sm:top-14",
    label: "React & Tailwind",
  },
  {
    icon: ServerCog,
    position: "right-0 top-14 sm:right-2 sm:top-22",
    label: "Node.js & APIs",
  },
  {
    icon: Database,
    position: "bottom-12 left-0 sm:bottom-16 sm:left-3",
    label: "MongoDB",
  },
  {
    icon: Binary,
    position: "bottom-6 right-1 sm:bottom-12 sm:right-4",
    label: "C++ Advanced",
  },
];

export function FloatingDeveloperScene() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px] select-none sm:max-w-[380px] lg:max-w-[440px]">
      {/* Subtle Orange Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[20%] rounded-full bg-[#E85D2A]/10 blur-[60px]"
      />

      {/* Outer Rotating Dashed Orbital Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[6%] rounded-full border border-dashed border-zinc-950/15"
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#E85D2A]" />
      </motion.div>

      {/* Inner Counter-Rotating Orbital Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[15%] rounded-full border border-zinc-950/10"
      >
        <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-zinc-950" />
      </motion.div>

      {/* Minimal Backplate */}
      <div
        aria-hidden="true"
        className="absolute inset-[19%] rounded-[1.5rem] border border-zinc-950/10 bg-[#F7F6F2] sm:rounded-[2rem]"
      />

      {/* Central Floating Editorial Code Card */}
      <motion.div
        animate={{ y: [-6, 8, -6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-[21%] flex flex-col items-center justify-center rounded-[1.5rem] border border-zinc-950/10 bg-white p-3 shadow-[0_14px_35px_rgba(24,24,27,0.08)] sm:rounded-[1.75rem] sm:p-4"
      >
        {/* Minimal Code Window */}
        <div className="w-full overflow-hidden rounded-xl border border-zinc-950/10 bg-[#F7F6F2]">
          {/* Window Bar */}
          <div className="flex items-center justify-between border-b border-zinc-950/10 bg-white px-2.5 py-1.5 sm:px-3 sm:py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#E85D2A]" />
              <span className="h-2 w-2 rounded-full bg-zinc-300" />
              <span className="h-2 w-2 rounded-full bg-zinc-300" />
            </div>

            <span className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold text-zinc-500 sm:text-[10px]">
              <Terminal size={10} className="text-[#E85D2A]" />
              server.js
            </span>

            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E85D2A]" />
          </div>

          {/* Syntax Code Lines */}
          <div className="space-y-1.5 p-2.5 font-mono text-[9px] leading-tight text-zinc-800 sm:space-y-2 sm:p-3.5 sm:text-[10.5px]">
            <div className="flex items-center gap-2">
              <span className="text-zinc-400">01</span>
              <p className="truncate">
                <span className="font-bold text-zinc-950">const</span>{" "}
                <span className="font-semibold text-[#E85D2A]">stack</span> ={" "}
                <span className="text-zinc-600">&quot;MERN&quot;</span>;
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-zinc-400">02</span>
              <p className="truncate">
                <span className="font-bold text-zinc-950">await</span> api.
                <span className="font-semibold text-[#E85D2A]">deploy</span>
                (app);
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-zinc-400">03</span>
              <div className="flex flex-1 items-center gap-1.5">
                <span className="h-1.5 w-10 rounded-full bg-[#E85D2A]/70 sm:w-12" />
                <span className="h-1.5 w-6 rounded-full bg-zinc-300 sm:w-8" />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-0.5">
              <span className="text-zinc-400">04</span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#E85D2A]/25 bg-[#E85D2A]/10 px-1.5 py-0.5 text-[8px] font-bold text-[#C84A1B] sm:text-[9px]">
                <Sparkles size={8} />
                200 OK • Ready
              </span>
            </div>
          </div>
        </div>

        {/* Minimal Base Accent */}
        <div className="mt-2.5 flex flex-col items-center">
          <div className="h-1.5 w-8 bg-zinc-200 sm:h-2 sm:w-10" />
          <div className="h-1 w-16 rounded-full bg-[#E85D2A] sm:w-24" />
        </div>
      </motion.div>

      {/* Clean Floating Tech Stack Pills */}
      {floatingBadges.map(({ icon: Icon, position, label }, index) => (
        <motion.div
          key={label}
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 3.6 + index * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute ${position} z-20 flex items-center gap-1.5 rounded-xl border border-zinc-950/10 bg-white px-2.5 py-1.5 text-[10px] font-bold text-zinc-900 shadow-[0_8px_20px_rgba(24,24,27,0.08)] transition-colors duration-200 hover:border-[#E85D2A] sm:gap-2 sm:px-3 sm:py-2 sm:text-xs`}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-[#E85D2A]/10 text-[#E85D2A] sm:h-6 sm:w-6">
            <Icon size={12} className="sm:h-3.5 sm:w-3.5" />
          </span>
          <span className="whitespace-nowrap">{label}</span>
        </motion.div>
      ))}
    </div>
  );
}