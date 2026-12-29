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
import { motion, AnimatePresence } from "framer-motion";
import { certifications } from "../data";

const FILTER_TABS = ["All", "HackerRank", "Cisco", "Experience & Training"];

function getCategory(cert) {
  const org = (cert.organization || "").toLowerCase();
  if (org.includes("hackerrank")) return "HackerRank";
  if (org.includes("cisco")) return "Cisco";
  return "Experience & Training";
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

function CertCard({ cert, index }) {
  const [copied, setCopied] = useState(false);
  const cardNumber = String(index + 1).padStart(2, "0");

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

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-950/10 bg-white p-5 shadow-[0_8px_24px_rgba(24,24,27,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E85D2A] hover:shadow-[0_14px_34px_rgba(232,93,42,0.12)]"
    >
      <div>
        {/* Header Badge Row */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white transition-colors duration-300 group-hover:bg-[#E85D2A]">
            <Award size={19} />
          </div>

          <div className="flex flex-col items-end gap-1">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E85D2A]/25 bg-[#E85D2A]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C84A1B]">
              <CheckCircle2 size={11} className="shrink-0" />
              Verified
            </span>
            <span className="font-mono text-[10px] font-bold tracking-widest text-zinc-400 group-hover:text-[#E85D2A]">
              #{cardNumber}
            </span>
          </div>
        </div>

        {/* Title & Organization */}
        <h3 className="font-display text-base font-extrabold leading-snug text-zinc-950 transition-colors group-hover:text-[#E85D2A] sm:text-lg">
          {cert.title}
        </h3>

        <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
          <ShieldCheck size={13} className="shrink-0 text-[#E85D2A]" />
          <span className="truncate">{cert.organization}</span>
        </p>

        <p className="mt-3 text-xs leading-relaxed text-zinc-600 sm:text-sm">
          {cert.description}
        </p>
      </div>

      {/* Metadata & Credential Footer */}
      <div className="mt-5 space-y-2.5 border-t border-zinc-950/10 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-zinc-600">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={12} className="shrink-0 text-[#E85D2A]" />
            {cert.date}
          </span>

          <span className="rounded-lg border border-zinc-950/10 bg-[#F7F6F2] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-700">
            {cert.type}
          </span>
        </div>

        {cert.details && (
          <button
            type="button"
            onClick={handleCopyDetails}
            title="Click to copy credential ID"
            className="group/copy flex w-full items-center justify-between gap-2 rounded-xl border border-zinc-950/10 bg-[#F7F6F2] px-3 py-2 text-left font-mono text-[10px] text-zinc-600 transition-all duration-200 hover:border-[#E85D2A] hover:bg-[#E85D2A]/5 hover:text-zinc-950 sm:text-[11px]"
          >
            <span className="flex min-w-0 items-start gap-1.5">
              <UserCheck
                size={12}
                className="mt-0.5 shrink-0 text-[#E85D2A]"
              />
              <span className="break-all leading-tight">{cert.details}</span>
            </span>

            <span className="shrink-0 text-zinc-400 transition-colors group-hover/copy:text-[#E85D2A]">
              {copied ? (
                <Check size={13} className="text-emerald-600" />
              ) : (
                <Copy size={13} />
              )}
            </span>
          </button>
        )}
      </div>
    </motion.article>
  );
}

export function Certifications() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredCerts = useMemo(() => {
    if (activeTab === "All") return certifications;
    return certifications.filter((cert) => getCategory(cert) === activeTab);
  }, [activeTab]);

  return (
    <section
      id="certificates"
      className="relative z-10 overflow-x-hidden bg-[#F7F6F2] px-4 py-14 text-zinc-950 sm:px-8 sm:py-20 lg:px-12"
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

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        {/* Compact Editorial Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0}
          className="mb-8 border-b border-zinc-950/10 pb-6 sm:mb-10 sm:pb-8"
        >
          <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E85D2A]">
            04 / Verified Credentials
          </p>
          <h2 className="font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
            CERTIFICATES &amp; <span className="text-[#E85D2A]">TRAINING</span>
          </h2>
        </motion.div>

        {/* Filter Bar */}
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-950/10 bg-white p-1.5 shadow-sm">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors duration-200 ${
                    isSelected
                      ? "text-white"
                      : "text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="cert-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-xl bg-[#E85D2A] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-950/10 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-600 shadow-sm">
            <Sparkles size={12} className="text-[#E85D2A]" />
            <span>
              <strong className="text-zinc-950">{filteredCerts.length}</strong>{" "}
              of {certifications.length} verified
            </span>
          </span>
        </div>

        {/* Responsive Editorial Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, index) => (
              <CertCard
                key={`${cert.title}-${cert.organization}`}
                cert={cert}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}