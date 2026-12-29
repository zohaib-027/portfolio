import { useState, useEffect, useRef } from "react";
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
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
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
  const [canTrackPointer, setCanTrackPointer] = useState(false);
  const footerRef = useRef(null);

  // Normalized mouse coordinates (-1 to 1) & % coordinates for spotlight
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const mousePxX = useMotionValue(50);
  const mousePxY = useMotionValue(50);

  // Smooth spring physics for 3D parallax
  const smoothX = useSpring(normX, { stiffness: 110, damping: 24, mass: 0.5 });
  const smoothY = useSpring(normY, { stiffness: 110, damping: 24, mass: 0.5 });

  // Multi-depth 3D parallax transforms
  const gridRotateX = useTransform(smoothY, [-1, 1], [66, 58]);
  const gridX = useTransform(smoothX, [-1, 1], [-16, 16]);

  const shape1X = useTransform(smoothX, [-1, 1], [-26, 26]);
  const shape1Y = useTransform(smoothY, [-1, 1], [-18, 18]);
  const shape1Rot = useTransform(smoothX, [-1, 1], [-12, 12]);

  const shape2X = useTransform(smoothX, [-1, 1], [28, -28]);
  const shape2Y = useTransform(smoothY, [-1, 1], [18, -18]);
  const shape2RotY = useTransform(smoothX, [-1, 1], [-22, 22]);
  const shape2RotX = useTransform(smoothY, [-1, 1], [16, -16]);

  const shape3X = useTransform(smoothX, [-1, 1], [-14, 14]);
  const shape3Y = useTransform(smoothY, [-1, 1], [14, -14]);

  // Interactive Orange Cursor Spotlight
  const cursorSpotlight = useMotionTemplate`radial-gradient(480px circle at ${mousePxX}% ${mousePxY}%, rgba(232, 93, 42, 0.14), rgba(232, 93, 42, 0.035) 42%, transparent 72%)`;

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

  const handlePointerMove = (e) => {
    if (!canTrackPointer || !footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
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
      ref={footerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 overflow-hidden border-t border-zinc-950/10 bg-[#F7F6F2] text-zinc-950 [perspective:1200px]"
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

      {/* Interactive Orange Cursor Spotlight */}
      {canTrackPointer && (
        <motion.div
          aria-hidden="true"
          style={{ background: cursorSpotlight }}
          className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
        />
      )}

      {/* 3D Perspective Architectural Floor Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-15%] bottom-[-18%] z-0 h-[28vh] overflow-hidden opacity-55 [perspective:900px]"
      >
        <motion.div
          style={
            canTrackPointer
              ? { rotateX: gridRotateX, x: gridX }
              : { rotateX: 62 }
          }
          className="h-full w-full origin-bottom bg-[linear-gradient(to_right,rgba(232,93,42,0.13)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.08)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_top,rgba(0,0,0,0.8)_10%,transparent_95%)]"
        />
      </div>

      {/* Floating 3D Geometric Scene (Background Layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden [transform-style:preserve-3d]"
      >
        {/* 3D Wireframe Rotating Cube (Top-Right) */}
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
          className="absolute right-[5%] top-[12%] hidden h-20 w-20 [transform-style:preserve-3d] sm:block lg:right-[8%] lg:h-24 lg:w-24"
        >
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/30 bg-[#E85D2A]/[0.025] [transform:translateZ(40px)] lg:[transform:translateZ(48px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/12 bg-white/10 [transform:translateZ(-40px)] lg:[transform:translateZ(-48px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/20 [transform:rotateY(90deg)_translateZ(40px)] lg:[transform:rotateY(90deg)_translateZ(48px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateY(-90deg)_translateZ(40px)] lg:[transform:rotateY(-90deg)_translateZ(48px)]" />
          <div className="absolute inset-0 rounded-2xl border border-[#E85D2A]/18 [transform:rotateX(90deg)_translateZ(40px)] lg:[transform:rotateX(90deg)_translateZ(48px)]" />
          <div className="absolute inset-0 rounded-2xl border border-zinc-950/10 [transform:rotateX(-90deg)_translateZ(40px)] lg:[transform:rotateX(-90deg)_translateZ(48px)]" />
        </motion.div>

        {/* 3D Tilting Double Orbital Rings (Bottom-Left) */}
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
          className="absolute -left-14 bottom-[4%] hidden h-56 w-56 [transform-style:preserve-3d] sm:block lg:left-[2%] lg:h-64 lg:w-64"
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

        {/* Floating Glassy Orange Slab (Bottom-Right) */}
        <motion.div
          style={canTrackPointer ? { x: shape3X, y: shape3Y } : undefined}
          animate={{ y: [0, -10, 0], rotate: [10, 16, 10] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[18%] right-[4%] hidden h-12 w-12 rounded-2xl border border-[#E85D2A]/30 bg-gradient-to-br from-[#E85D2A]/15 via-white/40 to-transparent shadow-[0_12px_26px_rgba(232,93,42,0.12)] backdrop-blur-sm sm:block lg:h-14 lg:w-14"
        />

        {/* Floating Solid Orange Sphere Dot (Top-Left) */}
        <motion.div
          style={canTrackPointer ? { x: shape2X, y: shape1Y } : undefined}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[18%] h-3 w-3 rounded-full bg-gradient-to-br from-[#ff8c61] to-[#E85D2A] shadow-[0_6px_14px_rgba(232,93,42,0.45)]"
        />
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
                <span className="inline-flex items-center gap-1 rounded-full border border-zinc-950/10 bg-white/95 px-3 py-1 font-medium text-zinc-600 shadow-sm backdrop-blur-sm">
                  <MapPin size={11} className="text-[#E85D2A]" />
                  {personalDetails.location}
                </span>
              )}

              {time && (
                <span className="inline-flex items-center gap-1 rounded-full border border-zinc-950/10 bg-white/95 px-3 py-1 font-mono font-medium text-zinc-600 shadow-sm backdrop-blur-sm">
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
              className="mb-4 inline-flex max-w-full items-center gap-2 rounded-xl border border-zinc-950/15 bg-white/95 px-3.5 py-2 text-xs font-semibold text-zinc-800 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#E85D2A] hover:text-[#E85D2A]"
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
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-950/15 bg-white/95 text-zinc-800 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:bg-[#E85D2A] hover:text-white"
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