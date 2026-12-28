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
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function About() {
  return (
    <section
      id="about"
      className="relative z-10 overflow-x-hidden bg-[#F7F6F2] px-4 py-16 text-zinc-950 sm:px-8 sm:py-24 lg:px-12"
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

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* Editorial Header Row (Two-Tone Video Style) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0}
          className="mb-10 border-b border-zinc-950/10 pb-8 sm:mb-14 sm:pb-10"
        >
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#E85D2A]">
            01 / About Me
          </p>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.98] tracking-tight text-zinc-950 sm:text-6xl lg:text-[4.5rem]">
            MY IMPACT THROUGH{" "}
            <span className="text-[#E85D2A]">FULL-STACK CODE</span>
          </h2>
        </motion.div>

        {/* Main Responsive Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column: Portrait + Editorial Narrative (7 Columns) */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              custom={0.08}
              className="grid grid-cols-1 gap-6 rounded-[2rem] border border-zinc-950/10 bg-white p-6 shadow-[0_18px_45px_rgba(24,24,27,0.06)] sm:grid-cols-12 sm:items-center sm:p-8"
            >
              {/* Compact Portrait Thumbnail */}
              <div className="relative mx-auto w-full max-w-[200px] sm:col-span-4 sm:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2 -right-2 h-full w-full rounded-2xl bg-[#E85D2A]"
                />
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-zinc-950/10 bg-zinc-100">
                  <img
                    src="/profile.png"
                    alt="M. Zohaib Butt"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Bio Copy */}
              <div className="sm:col-span-8">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E85D2A]/25 bg-[#E85D2A]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C84A1B]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A]" />
                  BS Software Engineering
                </div>

                <h3 className="font-display text-2xl font-extrabold leading-tight text-zinc-950 sm:text-3xl">
                  Bridging clean UI/UX with{" "}
                  <span className="text-[#E85D2A]">scalable MERN systems.</span>
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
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
                  &amp; Node.js, I turn complex workflows into fast, reliable
                  web applications.
                </p>
              </div>
            </motion.div>

            {/* 3 Numbered Core Pillars */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {coreHighlights.map(({ index, icon: Icon, title, detail }, i) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  custom={0.14 + i * 0.06}
                  className="group rounded-2xl border border-zinc-950/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E85D2A] hover:shadow-[0_14px_30px_rgba(232,93,42,0.12)]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E85D2A]/10 text-[#E85D2A] transition-colors group-hover:bg-[#E85D2A] group-hover:text-white">
                      <Icon size={18} />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-widest text-zinc-400 group-hover:text-[#E85D2A]">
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

          {/* Right Column: Clean Editorial Stat Cards (5 Columns) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {stats.map(({ label, value, icon: Icon }, index) => (
              <motion.div
                key={label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                custom={0.1 + index * 0.07}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-zinc-950/10 bg-white p-5 shadow-[0_12px_30px_rgba(24,24,27,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:shadow-[0_16px_38px_rgba(232,93,42,0.14)] sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 text-white transition-colors duration-300 group-hover:bg-[#E85D2A] sm:h-14 sm:w-14">
                    <Icon size={22} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-3xl font-black tracking-tight text-zinc-950 sm:text-4xl">
                      {value}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-zinc-600 sm:text-sm">
                      <CheckCircle2 size={14} className="shrink-0 text-[#E85D2A]" />
                      <span className="break-words">{label}</span>
                    </p>
                  </div>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-950/10 bg-[#F7F6F2] text-zinc-500 transition-all duration-300 group-hover:border-[#E85D2A] group-hover:bg-[#E85D2A] group-hover:text-white">
                  <ArrowUpRight size={15} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}