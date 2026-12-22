import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import { useState, useEffect } from "react";
import { navItems } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";

// Keep static outside component to prevent hook re-runs
const sectionIds = navItems.map((item) => item.href.replace("#", ""));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const active = useActiveSection(sectionIds);

  // Smooth Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  // Mouse-following spotlight effect on desktop navbar
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightBackground = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.14), transparent 75%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  // Elevate glass depth & border glow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close mobile drawer when resizing to desktop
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
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3.5 pt-3.5 sm:px-6 sm:pt-4"
      >
        <nav
          onMouseMove={handleMouseMove}
          className={`group/nav relative mx-auto flex max-w-7xl items-center justify-between overflow-hidden rounded-full border transition-all duration-500 px-3.5 py-2 sm:px-5 sm:py-2.5 ${
            scrolled
              ? "border-cyan-300/25 bg-slate-950/80 shadow-[0_16px_50px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
              : "border-white/12 bg-slate-950/45 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          }`}
        >
          {/* Interactive Cursor Spotlight Glow (Desktop) */}
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBackground }}
            className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-500 group-hover/nav:opacity-100 lg:block"
          />

          {/* Top Subtle Glass Highlight Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
          />

          {/* Bottom Live Scroll Progress Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-500 shadow-[0_0_12px_rgba(34,211,238,0.85)]"
          />

          {/* Brand Identity & Live Availability Dot */}
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="group relative z-10 flex min-w-0 items-center gap-3"
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-300/50 bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-600 font-display text-sm font-extrabold text-white shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_28px_rgba(34,211,238,0.6)]">
              ZB
              <span
                title="Available for Opportunities"
                className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-slate-950 bg-emerald-400" />
              </span>
            </div>

            <div className="min-w-0">
              <span className="block truncate font-display text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-white transition-colors group-hover:text-cyan-200">
                Zohaib Butt
              </span>
              <span className="hidden xl:flex items-center gap-1.5 text-[10px] font-medium tracking-wider text-white/50">
                <span className="h-1 w-1 rounded-full bg-cyan-400/80" />
                Full-Stack Engineer
              </span>
            </div>
          </a>

          {/* Desktop Floating Pill Navigation with Sliding Active & Hover Pills */}
          <div
            onMouseLeave={() => setHoveredId(null)}
            className="relative z-10 hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;
              const isHovered = hoveredId === id;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredId(id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs xl:text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-cyan-100 font-semibold"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {/* Soft Hover Track */}
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      className="absolute inset-0 -z-20 rounded-full bg-white/[0.06]"
                    />
                  )}

                  {/* Active Sliding Neon Pill */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-300/40 bg-gradient-to-r from-cyan-400/20 via-sky-400/15 to-indigo-400/20 shadow-[0_0_20px_rgba(34,211,238,0.28)]"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.95)]" />
                    )}
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Right Actions: Shimmer Desktop CTA & Mobile Menu Toggle */}
          <div className="relative z-10 flex items-center gap-2.5">
            <a
              href="#contact"
              className="group relative hidden overflow-hidden rounded-full border border-cyan-300/40 bg-cyan-400/10 px-5 py-2 text-xs xl:text-sm font-semibold text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/80 hover:bg-cyan-400/20 hover:text-white hover:shadow-[0_0_28px_rgba(34,211,238,0.38)] lg:inline-flex items-center gap-1.5"
            >
              {/* Diagonal Sheen Sweep on Hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative">Let&apos;s Talk</span>
              <ArrowUpRight
                size={15}
                className="relative text-cyan-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* Mobile / Tablet Drawer Toggle */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/90 transition-all duration-200 hover:border-cyan-300/50 hover:bg-cyan-400/15 hover:text-cyan-200 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X size={19} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu size={19} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* Mobile & Tablet Glassmorphic Navigation Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-[1.75rem] border border-cyan-300/20 bg-slate-950/95 p-4 shadow-[0_28px_70px_rgba(0,0,0,0.9)] backdrop-blur-2xl lg:hidden"
            >
              {/* Top Drawer Status Header */}
              <div className="mb-3 flex items-center justify-between border-b border-white/10 px-2 pb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Open to Opportunities
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/50">
                  <Sparkles size={11} className="text-cyan-300" />
                  Navigation
                </span>
              </div>

              {/* Staggered Navigation Links */}
              <div className="flex flex-col gap-1.5">
                {navItems.map((item, idx) => {
                  const id = item.href.replace("#", "");
                  const isActive = active === id;

                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.25 }}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                        isActive
                          ? "border border-cyan-300/35 bg-gradient-to-r from-cyan-400/20 to-indigo-400/10 font-semibold text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.12)]"
                          : "text-white/75 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.95)]" />
                      ) : (
                        <ArrowUpRight size={14} className="text-white/25" />
                      )}
                    </motion.a>
                  );
                })}
              </div>

              {/* Mobile Primary CTA Button */}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="neon-button mt-4 flex w-full items-center justify-center gap-2 py-3 text-sm font-semibold"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={16} />
              </a>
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
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}