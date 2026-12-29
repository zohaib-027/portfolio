import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Code2, Cpu, Globe } from "lucide-react";
import { stats } from "../data";

const coreHighlights = [
  {
    index: "01",
    icon: Code2,
    title: "Frontend Architecture",
    detail: "React, Tailwind CSS & Framer Motion",
  },
  {
    index: "02",
    icon: Cpu,
    title: "Full-Stack Systems",
    detail: "Node.js, Express, MongoDB & REST APIs",
  },
  {
    index: "03",
    icon: Globe,
    title: "Industry Experience",
    detail: "Full Stack @ Aasitech & Intern @ Septem Systems",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function About() {
  return (
    <section
      id="about"
      className="relative z-10 overflow-x-hidden bg-[#F7F6F2] px-4 py-14 text-zinc-950 sm:px-8 sm:py-20 lg:px-12"
    >
      {/* Editorial Grid Lines */}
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
        {/* Editorial Header Row (Compact Two-Tone Style) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0}
          className="mb-8 border-b border-zinc-950/10 pb-6 sm:mb-10 sm:pb-8"
        >
          <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E85D2A]">
            01 / About Me
          </p>
          <h2 className="font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
            MY IMPACT THROUGH{" "}
            <span className="text-[#E85D2A]">FULL-STACK CODE</span>
          </h2>
        </motion.div>

        {/* Main Responsive Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left Column: Clean Narrative (No Photo) + 3 Pillars */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              custom={0.08}
              className="rounded-2xl border border-zinc-950/10 bg-white p-5 shadow-[0_14px_35px_rgba(24,24,27,0.05)] sm:p-7"
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E85D2A]/25 bg-[#E85D2A]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#C84A1B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A]" />
                BS Software Engineering
              </div>

              <h3 className="font-display text-xl font-extrabold leading-snug text-zinc-950 sm:text-2xl">
                Bridging clean UI/UX with{" "}
                <span className="text-[#E85D2A]">scalable MERN systems.</span>
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                I&apos;m a{" "}
                <span className="font-semibold text-zinc-950">
                  Software Engineering graduate
                </span>{" "}
                from the University of Gujrat, currently working as a{" "}
                <span className="font-semibold text-zinc-950">
                  Full Stack Developer at Aasitech
                </span>{" "}
                and{" "}
                <span className="font-semibold text-zinc-950">
                  Frontend Developer Intern at Septem Systems
                </span>
                . Backed by HackerRank certifications in Software Engineering
                &amp; Node.js, I turn complex workflows into fast, reliable web
                applications.
              </p>
            </motion.div>

            {/* 3 Numbered Core Pillars */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {coreHighlights.map(({ index, icon: Icon, title, detail }, i) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  custom={0.14 + i * 0.06}
                  className="group rounded-2xl border border-zinc-950/10 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:shadow-[0_12px_26px_rgba(232,93,42,0.1)]"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E85D2A]/10 text-[#E85D2A] transition-colors group-hover:bg-[#E85D2A] group-hover:text-white">
                      <Icon size={16} />
                    </div>
                    <span className="font-mono text-[11px] font-bold tracking-widest text-zinc-400 group-hover:text-[#E85D2A]">
                      {index}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-zinc-950">
                    {title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    {detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Compact Editorial Stat Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {stats.map(({ label, value, icon: Icon }, index) => (
              <motion.div
                key={label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                custom={0.1 + index * 0.07}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-950/10 bg-white p-4 shadow-[0_10px_24px_rgba(24,24,27,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:shadow-[0_14px_32px_rgba(232,93,42,0.12)] sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white transition-colors duration-300 group-hover:bg-[#E85D2A]">
                    <Icon size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">
                      {value}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-600">
                      <CheckCircle2 size={13} className="shrink-0 text-[#E85D2A]" />
                      <span className="break-words">{label}</span>
                    </p>
                  </div>
                </div>

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-950/10 bg-[#F7F6F2] text-zinc-500 transition-all duration-300 group-hover:border-[#E85D2A] group-hover:bg-[#E85D2A] group-hover:text-white">
                  <ArrowUpRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}