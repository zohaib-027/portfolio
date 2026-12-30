import { ArrowUpRight, Sparkles, MapPin } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { navItems } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";

const sectionIds = navItems.map((item) => item.href.replace("#", ""));

// Bespoke Animated 3-Line -> X Morphing Hamburger
function MorphingHamburger({ open }) {
  return (
    <div className="relative flex h-4 w-5 flex-col items-end justify-between">
      <motion.span
        animate={
          open
            ? { rotate: 45, y: 7, width: "20px" }
            : { rotate: 0, y: 0, width: "20px" }
        }
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="block h-[2px] rounded-full bg-current origin-center"
      />
      <motion.span
        animate={
          open
            ? { opacity: 0, x: 8, width: "12px" }
            : { opacity: 1, x: 0, width: "14px" }
        }
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="block h-[2px] rounded-full bg-[#E85D2A] group-hover:bg-current transition-colors"
      />
      <motion.span
        animate={
          open
            ? { rotate: -45, y: -7, width: "20px" }
            : { rotate: 0, y: 0, width: "17px" }
        }
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="block h-[2px] rounded-full bg-current origin-center"
      />
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [canTrackPointer, setCanTrackPointer] = useState(false);
  const navRef = useRef(null);
  const active = useActiveSection(sectionIds);

  // Smooth Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  // Normalized mouse coordinates (-1 to 1) & % for interactive orange spotlight
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePxX = useMotionValue(50);
  const mousePxY = useMotionValue(50);

  const smoothX = useSpring(normX, { stiffness: 180, damping: 24, mass: 0.4 });
  const smoothY = useSpring(normY, { stiffness: 180, damping: 24, mass: 0.4 });

  // Subtle 3D tilt for the floating capsule
  const rotateX = useTransform(smoothY, [-1, 1], [3, -3]);
  const rotateY = useTransform(smoothX, [-1, 1], [-2, 2]);
  const gridX = useTransform(smoothX, [-1, 1], [-12, 12]);

  // Interactive Orange Cursor Spotlight
  const cursorSpotlight = useMotionTemplate`radial-gradient(300px circle at ${mousePxX}% ${mousePxY}%, rgba(232, 93, 42, 0.16), rgba(232, 93, 42, 0.04) 45%, transparent 72%)`;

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
    if (!canTrackPointer || !navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 [perspective:1200px] sm:px-6 sm:pt-4"
      >
        <motion.nav
          ref={navRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            canTrackPointer
              ? { rotateX, rotateY, transformStyle: "preserve-3d" }
              : undefined
          }
          className={`relative mx-auto flex max-w-[1320px] items-center justify-between overflow-hidden rounded-full border transition-all duration-300 px-3 py-2 sm:px-5 ${
            scrolled
              ? "border-zinc-950/15 bg-white/95 shadow-[0_16px_40px_rgba(24,24,27,0.1)] backdrop-blur-md"
              : "border-zinc-950/10 bg-[#F7F6F2]/85 shadow-[0_8px_24px_rgba(24,24,27,0.04)] backdrop-blur-md"
          }`}
        >
          {/* Subtle Architectural Micro-Grid Backdrop */}
          <motion.div
            aria-hidden="true"
            style={canTrackPointer ? { x: gridX } : undefined}
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(232,93,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.035)_1px,transparent_1px)] bg-[size:24px_24px]"
          />

          {/* Interactive Orange Cursor Spotlight */}
          {canTrackPointer && (
            <motion.div
              aria-hidden="true"
              style={{ background: cursorSpotlight }}
              className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
            />
          )}

          {/* Bottom Live Orange Scroll Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] origin-left bg-[#E85D2A]"
          />

          {/* Brand Identity */}
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="group relative z-10 flex min-w-0 items-center gap-2.5"
          >
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-950 font-display text-xs font-black text-white shadow-[0_6px_14px_rgba(24,24,27,0.22)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#E85D2A]">
              ZB
              <span
                title="Available for Opportunities"
                className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2A] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-white bg-[#E85D2A]" />
              </span>
            </div>

            <div className="min-w-0">
              <span className="block truncate font-display text-xs font-black uppercase tracking-[0.18em] text-zinc-950 transition-colors group-hover:text-[#E85D2A] sm:text-sm">
                Zohaib Butt
              </span>
              <span className="hidden items-center gap-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-zinc-500 xl:flex">
                <span className="h-1 w-1 rounded-full bg-[#E85D2A]" />
                Full-Stack Engineer
              </span>
            </div>
          </a>

          {/* Desktop Editorial Pill Navigation */}
          <div className="relative z-10 hidden items-center gap-1 rounded-full border border-zinc-950/10 bg-white/95 p-1 shadow-[inset_0_1px_2px_rgba(24,24,27,0.04)] backdrop-blur-sm lg:flex">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 z-0 rounded-full bg-[#E85D2A] shadow-[0_6px_16px_rgba(232,93,42,0.28)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Actions: Desktop CTA & Bespoke Morphing Hamburger */}
          <div className="relative z-10 flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-[0_6px_16px_rgba(24,24,27,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E85D2A] hover:shadow-[0_10px_22px_rgba(232,93,42,0.3)] lg:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* Bespoke Mobile / Tablet Morphing Hamburger Toggle */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className={`group flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-250 lg:hidden ${
                open
                  ? "border-[#E85D2A] bg-[#E85D2A] text-white shadow-[0_8px_20px_rgba(232,93,42,0.35)]"
                  : "border-zinc-950/15 bg-white text-zinc-900 shadow-sm hover:border-[#E85D2A] hover:bg-zinc-950 hover:text-white"
              }`}
            >
              <MorphingHamburger open={open} />
            </motion.button>
          </div>
        </motion.nav>

        {/* Mobile & Tablet Numbered Editorial 3D Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.96, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: -10, scale: 0.96, rotateX: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2.5 max-w-[1320px] origin-top overflow-hidden rounded-3xl border border-zinc-950/12 bg-white/98 p-4 shadow-[0_24px_60px_rgba(24,24,27,0.18)] backdrop-blur-md lg:hidden"
            >
              {/* Top Drawer Status Header */}
              <div className="mb-3 flex items-center justify-between border-b border-zinc-950/10 px-2 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E85D2A]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E85D2A]" />
                  Open to Opportunities
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-zinc-500">
                  <Sparkles size={11} className="text-[#E85D2A]" />
                  Menu
                </span>
              </div>

              {/* Numbered Navigation Links */}
              <div className="flex flex-col gap-1">
                {navItems.map((item, idx) => {
                  const id = item.href.replace("#", "");
                  const isActive = active === id;
                  const num = String(idx + 1).padStart(2, "0");

                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.035, duration: 0.22 }}
                      onClick={() => setOpen(false)}
                      className={`group flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-bold transition-all ${
                        isActive
                          ? "bg-[#E85D2A] text-white shadow-[0_8px_18px_rgba(232,93,42,0.28)]"
                          : "text-zinc-700 hover:bg-[#F7F6F2] hover:text-zinc-950"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-[10px] font-bold tracking-widest ${
                            isActive ? "text-white/85" : "text-[#E85D2A]"
                          }`}
                        >
                          {num}
                        </span>
                        <span>{item.label}</span>
                      </div>

                      <ArrowUpRight
                        size={15}
                        className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-white" : "text-zinc-400"
                        }`}
                      />
                    </motion.a>
                  );
                })}
              </div>

              {/* Mobile Primary CTA Button */}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#E85D2A]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={15} />
              </a>

              {/* Subtle Location Footer inside Drawer */}
              <div className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[10px] font-semibold text-zinc-400">
                <MapPin size={11} className="text-[#E85D2A]" />
                <span>Gujrat, Punjab, Pakistan</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Dimmed Backdrop Overlay when Mobile Drawer is Open */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-zinc-950/30 backdrop-blur-[3px] lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}