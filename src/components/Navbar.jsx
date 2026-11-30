import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";
import { navItems } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(navItems.map((item) => item.href.replace("#", "")));

  // Elevate glass depth & border glow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll & close mobile drawer when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-3.5 pt-3.5 sm:px-6 sm:pt-4"
    >
      <nav
        className={`relative mx-auto flex max-w-7xl items-center justify-between rounded-full border transition-all duration-300 px-3.5 py-2.5 sm:px-5 sm:py-3 ${
          scrolled
            ? "border-cyan-300/20 bg-slate-950/80 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            : "border-white/10 bg-black/45 shadow-neon backdrop-blur-xl"
        }`}
      >
        {/* Top Subtle Highlight Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent"
        />

        {/* Brand Identity & Live Availability Dot */}
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="group flex min-w-0 items-center gap-3"
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-300/40 bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-600 font-display text-sm font-extrabold text-white shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-transform duration-300 group-hover:scale-105">
            ZB
            <span
              title="Available for Opportunities"
              className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-950 bg-emerald-400"
            />
          </div>

          <div className="min-w-0">
            <span className="block truncate font-display text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-white transition-colors group-hover:text-cyan-200">
              Zohaib Butt
            </span>
            <span className="hidden xl:block text-[10px] font-medium tracking-wider text-white/45">
              Software Engineer
            </span>
          </div>
        </a>

        {/* Desktop Floating Pill Navigation with Sliding Active Indicator */}
        <div className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 lg:flex">
          {navItems.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = active === id;

            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-1.5 text-xs xl:text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-cyan-200 font-semibold"
                    : "text-white/65 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-cyan-300/30 bg-cyan-400/15 shadow-[0_0_16px_rgba(34,211,238,0.2)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Actions: Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="group hidden items-center gap-1.5 rounded-full border border-cyan-300/35 bg-cyan-400/10 px-5 py-2 text-xs xl:text-sm font-semibold text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/70 hover:bg-cyan-400/20 hover:text-white lg:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              size={15}
              className="text-cyan-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Mobile / Tablet Drawer Toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/85 transition-all duration-200 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-cyan-200 lg:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Glassmorphic Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-[1.75rem] border border-white/15 bg-slate-950/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl lg:hidden"
          >
            {/* Top Drawer Status Header */}
            <div className="mb-3 flex items-center justify-between border-b border-white/10 px-2 pb-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to Opportunities
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/45">
                <Sparkles size={11} className="text-cyan-300" />
                Navigation
              </span>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = active === id;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                      isActive
                        ? "border border-cyan-300/30 bg-cyan-400/15 font-semibold text-cyan-200"
                        : "text-white/75 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                    )}
                  </a>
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
  );
}