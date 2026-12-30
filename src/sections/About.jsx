import { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  MapPin,
  ShieldCheck,
  Languages,
} from "lucide-react";
import { stats } from "../data";

const coreHighlights = [
  {
    index: "01",
    icon: Code2,
    title: "Frontend Architecture",
    detail: "React.js, HTML5, CSS3, Tailwind CSS & Responsive UI",
  },
  {
    index: "02",
    icon: Cpu,
    title: "Full-Stack & Auth",
    detail: "Node.js, Express, MongoDB, MySQL, REST APIs & JWT",
  },
  {
    index: "03",
    icon: ShieldCheck,
    title: "CS Core & Experience",
    detail: "OOP, DSA, Git • Aasitech, Septem Systems & Progree",
  },
];

const quickMeta = [
  { icon: MapPin, text: "Gujrat, Punjab, Pakistan" },
  { icon: Globe, text: "BS Software Engineering (2022–2026)" },
  { icon: Languages, text: "Urdu (Native) • English (Professional)" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

// Interactive 3D Tilt Wrapper for Cards
function Tilt3DCard({ children, className = "", canTrack = true }) {
  const cardRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smX = useSpring(mx, { stiffness: 180, damping: 24, mass: 0.4 });
  const smY = useSpring(my, { stiffness: 180, damping: 24, mass: 0.4 });

  const rotX = useTransform(smY, [-0.5, 0.5], [5, -5]);
  const rotY = useTransform(smX, [-0.5, 0.5], [-5, 5]);

  const handleMove = (e) => {
    if (!canTrack || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        canTrack
          ? {
              rotateX: rotX,
              rotateY: rotY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function About() {
  const [canTrackPointer, setCanTrackPointer] = useState(false);
  const sectionRef = useRef(null);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePxX = useMotionValue(50);
  const mousePxY = useMotionValue(50);

  const smoothX = useSpring(normX, { stiffness: 110, damping: 24, mass: 0.5 });
  const smoothY = useSpring(normY, { stiffness: 110, damping: 24, mass: 0.5 });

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

  return (
    <section
      ref={sectionRef}
      id="about"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 overflow-hidden bg-[#F7F6F2] px-4 py-14 text-zinc-950 [perspective:1200px] sm:px-8 sm:py-20 lg:px-12"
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

      {/* Interactive Orange Cursor Spotlight */}
      {canTrackPointer && (
        <motion.div
          aria-hidden="true"
          style={{ background: cursorSpotlight }}
          className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
        />
      )}

      {/* 3D Perspective Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-15%] bottom-[-16%] z-0 h-[38vh] overflow-hidden opacity-55 [perspective:900px]"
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

      {/* Floating 3D Geometric Scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden [transform-style:preserve-3d]"
      >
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
          className="absolute right-[5%] top-[10%] hidden h-24 w-24 [transform-style:preserve-3d] sm:block lg:right-[8%] lg:top-[12%] lg:h-32 lg:w-32"
        >
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/30 bg-[#E85D2A]/[0.025] [transform:translateZ(48px)] lg:[transform:translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/12 bg-white/10 [transform:translateZ(-48px)] lg:[transform:translateZ(-64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/20 [transform:rotateY(90deg)_translateZ(48px)] lg:[transform:rotateY(90deg)_translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateY(-90deg)_translateZ(48px)] lg:[transform:rotateY(-90deg)_translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/18 [transform:rotateX(90deg)_translateZ(48px)] lg:[transform:rotateX(90deg)_translateZ(64px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateX(-90deg)_translateZ(48px)] lg:[transform:rotateX(-90deg)_translateZ(64px)]" />
        </motion.div>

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
          className="absolute -left-16 bottom-[8%] hidden h-64 w-64 [transform-style:preserve-3d] sm:block lg:left-[2%] lg:h-80 lg:w-80"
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

        <motion.div
          style={canTrackPointer ? { x: shape3X, y: shape3Y } : undefined}
          animate={{ y: [0, -12, 0], rotate: [10, 16, 10] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[14%] right-[4%] hidden h-14 w-14 rounded-2xl border border-[#E85D2A]/30 bg-gradient-to-br from-[#E85D2A]/15 via-white/40 to-transparent shadow-[0_12px_26px_rgba(232,93,42,0.12)] backdrop-blur-sm sm:block lg:h-16 lg:w-16"
        />

        <motion.div
          style={canTrackPointer ? { x: shape2X, y: shape1Y } : undefined}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[14%] h-3 w-3 rounded-full bg-gradient-to-br from-[#ff8c61] to-[#E85D2A] shadow-[0_6px_14px_rgba(232,93,42,0.45)] sm:h-3.5 sm:w-3.5"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        {/* Editorial Header */}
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
          <h2
            style={{
              textShadow:
                "0 1px 0 rgba(24,24,27,0.08), 0 8px 20px rgba(24,24,27,0.06)",
            }}
            className="font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]"
          >
            MY IMPACT THROUGH{" "}
            <span className="text-[#E85D2A]">FULL-STACK CODE</span>
          </h2>
        </motion.div>

        {/* Main Responsive Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left Column: 3D Tilt Bio Card + 3 Core Pillars */}
          <div className="flex flex-col gap-5 lg:col-span-7 [perspective:1000px]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              custom={0.08}
            >
              <Tilt3DCard
                canTrack={canTrackPointer}
                className="group relative rounded-2xl border border-zinc-950/10 bg-white/95 p-5 shadow-[0_16px_40px_rgba(24,24,27,0.06)] backdrop-blur-sm transition-colors duration-300 hover:border-[#E85D2A]/60 sm:p-7"
              >
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E85D2A]/25 bg-[#E85D2A]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#C84A1B] [transform:translateZ(20px)]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E85D2A]" />
                  Full Stack &amp; MERN Developer
                </div>

                <h3 className="font-display text-xl font-extrabold leading-snug text-zinc-950 [transform:translateZ(28px)] sm:text-2xl">
                  Bridging clean UI/UX with{" "}
                  <span className="text-[#E85D2A]">scalable MERN systems.</span>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 [transform:translateZ(16px)] sm:text-[15px]">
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
                  . Comfortable working from{" "}
                  <span className="font-semibold text-zinc-950">
                    database schema design, RESTful APIs &amp; JWT auth
                  </span>{" "}
                  to responsive front-end interfaces, backed by HackerRank
                  certifications (Software Engineer &amp; Node.js) and a
                  virtual internship certificate from{" "}
                  <span className="font-semibold text-zinc-950">Progree</span>.
                </p>

                {/* Resume Meta Strip */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-950/10 pt-4 [transform:translateZ(14px)]">
                  {quickMeta.map(({ icon: Icon, text }) => (
                    <span
                      key={text}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/10 bg-[#F7F6F2] px-3 py-1 font-mono text-[10px] font-semibold text-zinc-700 sm:text-[11px]"
                    >
                      <Icon size={12} className="text-[#E85D2A]" />
                      {text}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>
            </motion.div>

            {/* 3 Numbered 3D Core Pillars */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {coreHighlights.map(({ index, icon: Icon, title, detail }, i) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  custom={0.14 + i * 0.06}
                >
                  <Tilt3DCard
                    canTrack={canTrackPointer}
                    className="group h-full rounded-2xl border border-zinc-950/10 bg-white/95 p-4 shadow-[0_10px_24px_rgba(24,24,27,0.04)] backdrop-blur-sm transition-all duration-300 hover:border-[#E85D2A] hover:shadow-[0_14px_30px_rgba(232,93,42,0.12)]"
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
                  </Tilt3DCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Compact 3D Tilt Stat Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 [perspective:1000px]">
            {stats.map(({ label, value, icon: Icon }, index) => (
              <motion.div
                key={label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                custom={0.1 + index * 0.07}
              >
                <Tilt3DCard
                  canTrack={canTrackPointer}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-950/10 bg-white/95 p-4 shadow-[0_10px_24px_rgba(24,24,27,0.04)] backdrop-blur-sm transition-all duration-300 hover:border-[#E85D2A] hover:shadow-[0_16px_34px_rgba(232,93,42,0.14)] sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white shadow-sm transition-colors duration-300 group-hover:bg-[#E85D2A]">
                      <Icon size={19} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">
                        {value}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-600">
                        <CheckCircle2
                          size={13}
                          className="shrink-0 text-[#E85D2A]"
                        />
                        <span className="break-words">{label}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-950/10 bg-[#F7F6F2] text-zinc-500 transition-all duration-300 group-hover:border-[#E85D2A] group-hover:bg-[#E85D2A] group-hover:text-white">
                    <ArrowUpRight size={14} />
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}