import { useState, useEffect } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  Sparkles,
  MapPin,
  Clock,
  Copy,
  Check,
  Terminal,
} from "lucide-react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { personalDetails, socialLinks } from "../data";

const quickNavLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  // Interactive cursor-following spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.09), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  // Live PKT Clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTime(`${formatted} PKT`);
      } catch {
        setTime("PKT (GMT+5)");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    if (!personalDetails.email) return;
    try {
      await navigator.clipboard.writeText(personalDetails.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      onMouseMove={handleMouseMove}
      className="group/footer relative z-10 mt-20 overflow-hidden border-t border-white/10 bg-gradient-to-b from-slate-950/60 via-slate-950/90 to-black backdrop-blur-2xl"
    >
      {/* Interactive Cursor Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/footer:opacity-100"
      />

      {/* Subtle Blueprint Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px]"
      />

      {/* Top Glowing Gradient Border Line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
      />

      {/* Ambient Bottom Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/4 h-56 w-80 rounded-full bg-cyan-500/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-1/4 h-56 w-80 rounded-full bg-indigo-500/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-8 sm:pt-14">
        {/* Top Executive Grid */}
        <div className="grid grid-cols-1 gap-10 pb-10 border-b border-white/10 lg:grid-cols-12 lg:items-start">
          {/* Left: Brand Identity & Live Status (5 Columns) */}
          <div className="text-center lg:col-span-5 lg:text-left">
            <a
              href="#home"
              className="group/brand inline-flex items-center gap-3"
            >
              <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/35 bg-gradient-to-br from-cyan-400/20 via-blue-600/20 to-indigo-600/20 text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,0.2)] transition-transform duration-300 group-hover/brand:scale-105">
                <Code2 size={20} />
              </div>
              <div className="text-left">
                <span className="block font-display text-lg sm:text-xl font-extrabold tracking-tight text-white group-hover/brand:text-cyan-200 transition-colors">
                  {personalDetails.name}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/80">
                  Full-Stack MERN Engineer
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm mx-auto lg:mx-0 text-xs sm:text-sm leading-relaxed text-white/65">
              Building scalable MERN systems, clean REST APIs, and responsive,
              high-precision digital interfaces with modern web architecture.
            </p>

            {/* Availability, Location & Live Time Badges */}
            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-semibold text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Open to Opportunities
              </span>

              {personalDetails.location && (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-white/55">
                  <MapPin size={11} className="text-cyan-300/80" />
                  {personalDetails.location}
                </span>
              )}

              {time && (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-white/55">
                  <Clock size={11} className="text-indigo-300/80" />
                  {time}
                </span>
              )}
            </div>
          </div>

          {/* Center: Quick Navigation Links (4 Columns) */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <h4 className="mb-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              <Terminal size={12} className="text-cyan-300" />
              Navigation
            </h4>
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-x-6 gap-y-2.5 max-w-xs mx-auto lg:mx-0"
            >
              {quickNavLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group/link inline-flex items-center justify-center lg:justify-start gap-1 text-xs sm:text-sm font-medium text-white/65 transition-colors duration-200 hover:text-cyan-200"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 -translate-x-1 transition-all duration-200 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-cyan-300"
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Direct Email Copy, Socials & Back-to-Top (3 Columns) */}
          <div className="flex flex-col items-center lg:col-span-3 lg:items-end">
            <h4 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Connect
            </h4>

            {/* One-Click Copy Email Pill */}
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Click to copy email"
              className="mb-4 inline-flex max-w-full items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2 text-xs font-medium text-white/75 transition-all duration-200 hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              <span className="truncate">{personalDetails.email}</span>
              {copied ? (
                <Check size={13} className="shrink-0 text-emerald-400" />
              ) : (
                <Copy size={13} className="shrink-0 text-white/45" />
              )}
            </button>

            {/* Social Icons Row + Top Button */}
            <div className="flex items-center justify-center gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-400/15 hover:text-cyan-200 hover:shadow-[0_0_18px_rgba(34,211,238,0.2)]"
                >
                  <Icon size={17} />
                </a>
              ))}

              <div className="mx-0.5 h-5 w-px bg-white/15" />

              {/* Shimmering Back-to-Top Button */}
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll to top"
                title="Back to Top"
                className="group/top relative overflow-hidden inline-flex h-10 items-center gap-1.5 rounded-xl border border-cyan-300/35 bg-cyan-400/10 px-3.5 text-xs font-semibold text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/70 hover:bg-cyan-400/20 hover:text-white"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/top:translate-x-full"
                />
                <span className="relative hidden sm:inline">Top</span>
                <ArrowUp
                  size={14}
                  className="relative transition-transform duration-300 group-hover/top:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Stack Row */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-white/45 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white/80">
              {personalDetails.name}
            </span>
            . All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/50">
            <Sparkles size={12} className="text-cyan-300/80" />
            <span>Engineered with React, Tailwind CSS &amp; Framer Motion</span>
          </p>
        </div>

        {/* Subtle Architectural Brand Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-8 select-none overflow-hidden text-center"
        >
          <span className="block font-display text-[clamp(2.5rem,9vw,6.5rem)] font-black uppercase leading-none tracking-[0.22em] text-transparent bg-gradient-to-b from-white/[0.06] via-white/[0.025] to-transparent bg-clip-text">
            Zohaib Butt
          </span>
        </div>
      </div>
    </footer>
  );
}