import { useState, useMemo } from "react";
import {
  Award,
  CheckCircle2,
  Calendar,
  UserCheck,
  ShieldCheck,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import { Section } from "../components/Section";
import { TiltCard } from "../components/TiltCard";
import { certifications } from "../data";

const FILTER_TABS = ["All", "HackerRank", "Cisco", "Experience & Training"];

function getCategory(cert) {
  const org = (cert.organization || "").toLowerCase();
  if (org.includes("hackerrank")) return "HackerRank";
  if (org.includes("cisco")) return "Cisco";
  return "Experience & Training";
}

function CertCard({ cert, index }) {
  const [copied, setCopied] = useState(false);

  // Interactive cursor-following spotlight per card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.14), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleCopyDetails = async () => {
    if (!cert.details) return;
    try {
      await navigator.clipboard.writeText(cert.details);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const cardNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <TiltCard
        onMouseMove={handleMouseMove}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-slate-950/70 p-5 sm:p-6 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-all duration-300 hover:border-cyan-300/40 hover:shadow-[0_22px_60px_rgba(0,0,0,0.6)]"
      >
        {/* Interactive Cursor Spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Subtle Blueprint Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:26px_26px]"
        />

        {/* Top Gradient Highlight Line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative z-10">
          {/* Header Badge Row */}
          <div className="mb-5 flex items-start justify-between gap-3">
            <div className="relative">
              <div
                aria-hidden="true"
                className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${cert.color} opacity-35 blur-md transition-opacity duration-300 group-hover:opacity-65`}
              />
              <div
                className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br ${cert.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-105`}
              >
                <Award size={22} />
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.12)]">
                <CheckCircle2 size={12} className="shrink-0" />
                Verified
              </span>
              <span className="font-mono text-[10px] font-bold tracking-widest text-white/25 group-hover:text-cyan-300/70 transition-colors">
                CERT #{cardNumber}
              </span>
            </div>
          </div>

          {/* Title & Organization */}
          <h3 className="font-display text-lg sm:text-[1.2rem] font-bold leading-snug text-white transition-colors group-hover:text-cyan-100">
            {cert.title}
          </h3>

          <p className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan-300">
            <ShieldCheck size={14} className="shrink-0 text-cyan-400/90" />
            <span className="truncate">{cert.organization}</span>
          </p>

          <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-white/[0.7]">
            {cert.description}
          </p>
        </div>

        {/* Metadata & Credential Footer */}
        <div className="relative z-10 mt-6 space-y-2.5 border-t border-white/10 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/65">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Calendar size={13} className="shrink-0 text-cyan-300" />
              {cert.date}
            </span>

            <span className="rounded-lg border border-cyan-300/25 bg-cyan-400/[0.08] px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
              {cert.type}
            </span>
          </div>

          {cert.details && (
            <button
              type="button"
              onClick={handleCopyDetails}
              title="Click to copy credential details"
              className="group/copy flex w-full items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-black/35 px-3 py-2 text-left font-mono text-[11px] text-white/60 transition-all duration-200 hover:border-cyan-300/35 hover:bg-cyan-400/[0.06] hover:text-cyan-200"
            >
              <span className="flex min-w-0 items-start gap-1.5">
                <UserCheck size={13} className="mt-0.5 shrink-0 text-cyan-300/80" />
                <span className="break-all leading-tight">{cert.details}</span>
              </span>

              <span className="shrink-0 text-white/40 transition-colors group-hover/copy:text-cyan-300">
                {copied ? (
                  <Check size={13} className="text-emerald-400" />
                ) : (
                  <Copy size={13} />
                )}
              </span>
            </button>
          )}
        </div>
      </TiltCard>
    </motion.div>
  );
}

export function Certifications() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredCerts = useMemo(() => {
    if (activeTab === "All") return certifications;
    return certifications.filter((cert) => getCategory(cert) === activeTab);
  }, [activeTab]);

  return (
    <Section
      id="certificates"
      eyebrow="Verified Credentials"
      title="Certificates"
    >
      <div className="relative">
        {/* Ambient Contained Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px]"
        />

        {/* Top Header Utility Bar: Filter Tabs + Live Count */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-xl">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-xl sm:rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                    isSelected
                      ? "text-cyan-100"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="cert-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl sm:rounded-full border border-cyan-300/35 bg-gradient-to-r from-cyan-400/20 to-indigo-400/20 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-white/65">
            <Sparkles size={12} className="text-cyan-300" />
            Showing{" "}
            <span className="font-bold text-cyan-200">{filteredCerts.length}</span>{" "}
            of {certifications.length} verified
          </span>
        </div>

        {/* Interactive Certificate Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, index) => (
              <CertCard key={`${cert.title}-${cert.organization}`} cert={cert} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}