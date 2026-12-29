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
    <footer className="relative z-10 overflow-hidden border-t border-zinc-950/10 bg-[#F7F6F2] text-zinc-950">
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

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pb-8 pt-12 sm:px-8 sm:pt-14 lg:px-12">
        {/* Top Editorial Grid */}
        <div className="grid grid-cols-1 gap-8 border-b border-zinc-950/10 pb-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Brand Identity & Status (5 Columns) */}
          <div className="text-center lg:col-span-5 lg:text-left">
            <a
              href="#home"
              className="group inline-flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 text-white transition-colors duration-300 group-hover:bg-[#E85D2A]">
                <Code2 size={18} />
              </div>
              <div className="text-left">
                <span className="block font-display text-base font-black tracking-tight text-zinc-950 transition-colors group-hover:text-[#E85D2A] sm:text-lg">
                  {personalDetails.name}
                </span>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E85D2A]">
                  Full-Stack MERN Engineer
                </span>
              </div>
            </a>

            <p className="mx-auto mt-3.5 max-w-sm text-xs leading-relaxed text-zinc-600 sm:text-sm lg:mx-0">
              Building scalable MERN systems, clean REST APIs, and responsive,
              high-precision digital interfaces with modern web architecture.
            </p>

            {/* Availability, Location & Live Time Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] lg:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E85D2A]/25 bg-[#E85D2A]/10 px-3 py-1 font-semibold text-[#C84A1B]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2A] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E85D2A]" />
                </span>
                Open to Opportunities
              </span>

              {personalDetails.location && (
                <span className="inline-flex items-center gap-1 rounded-full border border-zinc-950/10 bg-white px-3 py-1 font-medium text-zinc-600 shadow-sm">
                  <MapPin size={11} className="text-[#E85D2A]" />
                  {personalDetails.location}
                </span>
              )}

              {time && (
                <span className="inline-flex items-center gap-1 rounded-full border border-zinc-950/10 bg-white px-3 py-1 font-mono font-medium text-zinc-600 shadow-sm">
                  <Clock size={11} className="text-[#E85D2A]" />
                  {time}
                </span>
              )}
            </div>
          </div>

          {/* Center: Quick Navigation Links (4 Columns) */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <h4 className="mb-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E85D2A]">
              <Terminal size={12} />
              Navigation
            </h4>
            <nav
              aria-label="Footer Navigation"
              className="mx-auto grid max-w-xs grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 lg:mx-0 lg:grid-cols-2"
            >
              {quickNavLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group inline-flex items-center justify-center gap-1 text-xs font-semibold text-zinc-600 transition-colors duration-200 hover:text-[#E85D2A] sm:text-sm lg:justify-start"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    size={12}
                    className="-translate-x-1 text-[#E85D2A] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Direct Email Copy, Socials & Back-to-Top (3 Columns) */}
          <div className="flex flex-col items-center lg:col-span-3 lg:items-end">
            <h4 className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E85D2A]">
              Connect
            </h4>

            {/* One-Click Copy Email Pill */}
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Click to copy email"
              className="mb-4 inline-flex max-w-full items-center gap-2 rounded-xl border border-zinc-950/15 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 shadow-sm transition-all duration-200 hover:border-[#E85D2A] hover:text-[#E85D2A]"
            >
              <span className="truncate">{personalDetails.email}</span>
              {copied ? (
                <Check size={13} className="shrink-0 text-emerald-600" />
              ) : (
                <Copy size={13} className="shrink-0 text-[#E85D2A]" />
              )}
            </button>

            {/* Social Icons Row + Top Button */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-950/15 bg-white text-zinc-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:bg-[#E85D2A] hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}

              <div className="mx-0.5 hidden h-5 w-px bg-zinc-950/15 sm:block" />

              {/* Back-to-Top Button */}
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll to top"
                title="Back to Top"
                className="group inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#E85D2A] px-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#cf4f20]"
              >
                <span className="hidden sm:inline">Top</span>
                <ArrowUp
                  size={13}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Stack Row */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2.5 text-center text-xs text-zinc-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-zinc-950">
              {personalDetails.name}
            </span>
            . All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-zinc-500">
            <Sparkles size={12} className="text-[#E85D2A]" />
            <span>Built with React, Tailwind CSS &amp; Framer Motion</span>
          </p>
        </div>

        {/* Subtle Editorial Brand Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-6 select-none overflow-hidden text-center"
        >
          <span className="block font-display text-[clamp(2.2rem,9vw,6rem)] font-black uppercase leading-none tracking-[0.18em] text-zinc-950/[0.04]">
            Zohaib Butt
          </span>
        </div>
      </div>
    </footer>
  );
}