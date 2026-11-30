import { ArrowUp, Code2, Sparkles, MapPin } from "lucide-react";
import { personalDetails, socialLinks } from "../data";

const quickNavLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 mt-16 overflow-hidden border-t border-white/10 bg-gradient-to-b from-black/50 via-black/75 to-black/95 backdrop-blur-2xl">
      {/* Top Glowing Gradient Border Accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
      />

      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[100px]"
      />

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
        {/* Top Row: Brand Identity, Quick Navigation & Social Hub */}
        <div className="grid grid-cols-1 gap-8 pb-8 border-b border-white/10 md:grid-cols-12 md:items-center">
          {/* Left: Brand & Role Signature (5 Columns) */}
          <div className="text-center md:col-span-5 md:text-left">
            <div className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-300 shadow-neon">
                <Code2 size={18} />
              </div>
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
                {personalDetails.name}
              </span>
            </div>

            <p className="mt-3 max-w-sm mx-auto md:mx-0 text-xs sm:text-sm leading-relaxed text-white/60">
              Full-Stack & Frontend Engineer crafting scalable MERN systems and high-precision digital interfaces.
            </p>

            {/* Availability & Location Micro-Strip */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center md:justify-start gap-2.5 text-[11px] text-white/50">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to Opportunities
              </span>
              {personalDetails.location && (
                <span className="inline-flex items-center gap-1 text-white/45">
                  <MapPin size={12} className="text-cyan-300/70" />
                  {personalDetails.location}
                </span>
              )}
            </div>
          </div>

          {/* Center: Quick Section Navigation (4 Columns) */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 md:col-span-4"
          >
            {quickNavLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs sm:text-sm font-medium text-white/60 transition-colors duration-200 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Social Buttons & Back-to-Top Action (3 Columns) */}
          <div className="flex items-center justify-center gap-3 md:col-span-3 md:justify-end">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-cyan-300"
              >
                <Icon size={17} />
              </a>
            ))}

            <div className="mx-1 h-5 w-px bg-white/15" />

            {/* Back to Top Pill Button */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              title="Back to Top"
              className="group inline-flex h-10 items-center gap-1.5 rounded-xl border border-cyan-300/25 bg-cyan-400/10 px-3.5 text-xs font-semibold text-cyan-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white"
            >
              <span className="hidden sm:inline">Top</span>
              <ArrowUp
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Tech Signature Row */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-white/45 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-white/75">{personalDetails.name}</span>. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/45">
            <Sparkles size={12} className="text-cyan-300/80" />
            <span>Engineered with React, Tailwind CSS & Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}