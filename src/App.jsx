import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { ParticleCanvas } from "./components/ParticleCanvas";
import { About } from "./sections/About";
import { Certifications } from "./sections/Certifications";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Journey } from "./sections/Journey";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import ChatWidget from "./sections/ChatWidget";

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let doneTimer;
    let completeTimer;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          doneTimer = setTimeout(() => setIsDone(true), 220);
          completeTimer = setTimeout(() => onComplete?.(), 1300);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => {
      clearInterval(interval);
      clearTimeout(doneTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#F7F6F2] px-5 font-sans text-zinc-950 select-none"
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

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center">
        {!isDone ? (
          <>
            {/* Minimal Spinner Ring */}
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
              <div className="h-24 w-24 rounded-full border-2 border-zinc-950/10 border-t-[#E85D2A] border-r-[#E85D2A] animate-spin" />
              <div className="absolute h-16 w-16 rounded-full border-2 border-zinc-950/10 border-b-zinc-950 animate-spin [animation-direction:reverse]" />
              <span className="absolute font-display text-lg font-black tracking-wider text-zinc-950">
                ZB
              </span>
            </div>

            {/* Percentage Readout */}
            <h1 className="font-display text-4xl font-black tracking-tight text-zinc-950 tabular-nums sm:text-5xl">
              {progress}
              <span className="ml-0.5 text-xl font-black text-[#E85D2A] sm:text-2xl">
                %
              </span>
            </h1>

            {/* Minimal Orange Progress Track */}
            <div className="mt-4 h-1.5 w-52 overflow-hidden rounded-full bg-zinc-950/[0.08] sm:w-60">
              <div
                className="h-full rounded-full bg-[#E85D2A] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500">
              Loading Portfolio...
            </p>
          </>
        ) : (
          /* Editorial Welcome Reveal */
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <h1 className="font-display text-3xl font-black uppercase tracking-tight text-zinc-950 sm:text-5xl">
              WELCOME <span className="text-[#E85D2A]">TO</span>
            </h1>
            <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-[0.26em] text-zinc-500 sm:text-sm">
              M. Zohaib Butt Portfolio
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F2] text-zinc-950">
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Subtle Editorial Particles */}
      <ParticleCanvas />

      <Navbar />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.15 }}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Journey />
        <Contact />
      </motion.main>

      <Footer />

      {!loading && <ChatWidget />}
    </div>
  );
}