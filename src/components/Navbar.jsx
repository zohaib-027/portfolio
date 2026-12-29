import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useState, useEffect } from "react";
import { navItems } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";

// Keep static outside component to prevent hook re-runs
const sectionIds = navItems.map((item) => item.href.replace("#", ""));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  // Smooth Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  // Subtle border & shadow elevation on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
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
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <nav
          className={`relative mx-auto flex max-w-[1320px] items-center justify-between overflow-hidden rounded-full border transition-all duration-300 px-3.5 py-2 sm:px-5 ${
            scrolled
              ? "border-zinc-950/15 bg-white/95 shadow-[0_10px_30px_rgba(24,24,27,0.08)] backdrop-blur-md"
              : "border-zinc-950/10 bg-[#F7F6F2]/85 shadow-sm backdrop-blur-md"
          }`}
        >
          {/* Bottom Live Orange Scroll Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#E85D2A]"
          />

          {/* Brand Identity */}
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="group relative z-10 flex min-w-0 items-center gap-2.5"
          >
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-950 font-display text-xs font-black text-white transition-colors duration-300 group-hover:bg-[#E85D2A]">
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
          <div className="relative z-10 hidden items-center gap-1 rounded-full border border-zinc-950/10 bg-white p-1 shadow-sm lg:flex">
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
                      className="absolute inset-0 z-0 rounded-full bg-[#E85D2A] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Actions: Desktop CTA & Mobile Menu Toggle */}
          <div className="relative z-10 flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E85D2A] lg:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* Mobile / Tablet Drawer Toggle */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-950/15 bg-white text-zinc-900 transition-colors hover:border-[#E85D2A] hover:bg-[#E85D2A] hover:text-white lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <X size={17} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Menu size={17} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* Mobile & Tablet Clean Editorial Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2.5 max-w-[1320px] overflow-hidden rounded-2xl border border-zinc-950/10 bg-white p-4 shadow-[0_20px_50px_rgba(24,24,27,0.14)] lg:hidden"
            >
              {/* Top Drawer Status Header */}
              <div className="mb-3 flex items-center justify-between border-b border-zinc-950/10 px-2 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E85D2A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A] animate-pulse" />
                  Open to Opportunities
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-zinc-500">
                  <Sparkles size={11} className="text-[#E85D2A]" />
                  Navigation
                </span>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-1">
                {navItems.map((item, idx) => {
                  const id = item.href.replace("#", "");
                  const isActive = active === id;

                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.2 }}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                        isActive
                          ? "bg-[#E85D2A] text-white"
                          : "text-zinc-700 hover:bg-[#F7F6F2] hover:text-zinc-950"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        size={14}
                        className={isActive ? "text-white" : "text-zinc-400"}
                      />
                    </motion.a>
                  );
                })}
              </div>

              {/* Mobile Primary CTA Button */}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#E85D2A]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={15} />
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
            className="fixed inset-0 z-40 bg-zinc-950/30 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}