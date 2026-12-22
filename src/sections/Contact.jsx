import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Sparkles,
  MessageSquare,
  Copy,
  Check,
  Clock,
  ShieldCheck,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import { Section } from "../components/Section";
import { personalDetails, socialLinks } from "../data";

const INQUIRY_TOPICS = [
  "Job Opportunity",
  "Freelance Project",
  "Collaboration",
  "Technical Consultation",
];

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [subject, setSubject] = useState("");
  const [copiedField, setCopiedField] = useState(null);

  // Interactive cursor-following spotlight for Left Hub
  const hubX = useMotionValue(0);
  const hubY = useMotionValue(0);
  const hubSpotlight = useMotionTemplate`radial-gradient(320px circle at ${hubX}px ${hubY}px, rgba(34, 211, 238, 0.13), transparent 72%)`;

  // Interactive cursor-following spotlight for Right Form
  const formX = useMotionValue(0);
  const formY = useMotionValue(0);
  const formSpotlight = useMotionTemplate`radial-gradient(360px circle at ${formX}px ${formY}px, rgba(99, 102, 241, 0.13), transparent 72%)`;

  const handleSpotMove = (e, xVal, yVal) => {
    const rect = e.currentTarget.getBoundingClientRect();
    xVal.set(e.clientX - rect.left);
    yVal.set(e.clientY - rect.top);
  };

  const handleCopy = async (e, value, fieldName) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(false);

    const formData = new FormData(event.target);
    formData.append("access_key", "10ba42cb-2fd9-401e-a7e2-97918bd3e1db");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        setSubject("");
        event.target.reset();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Get In Touch"
      title="Let’s build something sharp, scalable, and memorable."
    >
      <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Ambient Contained Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-cyan-500/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-indigo-500/10 blur-[120px]"
        />

        {/* Left Side: Executive Contact Hub (5 Columns) */}
        <motion.div
          onMouseMove={(e) => handleSpotMove(e, hubX, hubY)}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="group/hub glass-panel relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-slate-950/70 p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
        >
          {/* Cursor Spotlight */}
          <motion.div
            aria-hidden="true"
            style={{ background: hubSpotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/hub:opacity-100"
          />

          {/* Subtle Blueprint Grid Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:28px_28px]"
          />

          {/* Top Gradient Hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
          />

          <div className="relative z-10">
            {/* Availability Status Pill */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.12)]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for Opportunities
            </div>

            <h3 className="font-display text-2xl sm:text-[1.65rem] font-extrabold leading-snug tracking-tight text-white">
              Open to full-time roles, internships, and{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                high-impact collaborations.
              </span>
            </h3>
            <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-white/[0.7]">
              Reach out for MERN Stack applications, responsive React frontends,
              REST APIs, authentication systems, or custom software solutions.
            </p>

            {/* Direct Contact Cards with 1-Click Copy */}
            <div className="mt-7 space-y-3.5">
              {/* Email Card */}
              <a
                href={`mailto:${personalDetails.email}`}
                className="group/item flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 p-3.5 sm:p-4 transition-all duration-300 hover:border-cyan-300/40 hover:bg-white/[0.05]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.15)] transition-transform duration-300 group-hover/item:scale-105">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-white/45">
                      Email
                    </div>
                    <div className="truncate text-sm font-semibold text-white group-hover/item:text-cyan-200 transition-colors">
                      {personalDetails.email}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, personalDetails.email, "email")}
                    title="Copy email"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/50 transition hover:border-cyan-300/40 hover:text-cyan-200"
                  >
                    {copiedField === "email" ? (
                      <Check size={14} className="text-emerald-400" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                  <ArrowUpRight
                    size={16}
                    className="text-white/30 transition-all duration-300 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-cyan-300"
                  />
                </div>
              </a>

              {/* Phone Card */}
              <a
                href={`tel:${personalDetails.phone.replace(/\s+/g, "")}`}
                className="group/item flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 p-3.5 sm:p-4 transition-all duration-300 hover:border-cyan-300/40 hover:bg-white/[0.05]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.15)] transition-transform duration-300 group-hover/item:scale-105">
                    <Phone size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-white/45">
                      Phone
                    </div>
                    <div className="truncate text-sm font-semibold text-white group-hover/item:text-cyan-200 transition-colors">
                      {personalDetails.phone}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, personalDetails.phone, "phone")}
                    title="Copy phone number"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/50 transition hover:border-cyan-300/40 hover:text-cyan-200"
                  >
                    {copiedField === "phone" ? (
                      <Check size={14} className="text-emerald-400" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                  <ArrowUpRight
                    size={16}
                    className="text-white/30 transition-all duration-300 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-cyan-300"
                  />
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 p-3.5 sm:p-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-300">
                    <MapPin size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-white/45">
                      Location
                    </div>
                    <div className="truncate text-sm font-semibold text-white">
                      {personalDetails.location}
                    </div>
                  </div>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/55">
                  <Clock size={11} className="text-cyan-300" />
                  PKT (GMT+5)
                </span>
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="relative z-10 mt-8 border-t border-white/10 pt-6">
            <div className="mb-3.5 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-white/45">
                Connect With Me
              </span>
              <span className="font-mono text-[11px] text-cyan-300/80">
                @zohaib-027
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="icon-button flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-400/15 hover:text-cyan-200 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Interactive Web3Forms Message Panel (7 Columns) */}
        <motion.form
          onMouseMove={(e) => handleSpotMove(e, formX, formY)}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="group/form glass-panel relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-slate-950/70 p-6 sm:p-8 lg:p-10 lg:col-span-7 flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
          onSubmit={onSubmit}
        >
          {/* Cursor Spotlight */}
          <motion.div
            aria-hidden="true"
            style={{ background: formSpotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/form:opacity-100"
          />

          {/* Top Gradient Hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent"
          />

          <div className="relative z-10 flex h-full flex-col justify-between">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="flex min-h-[380px] flex-col items-center justify-center text-center px-4"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-400/10 text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                    <CheckCircle2 size={34} />
                  </div>
                  <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    Message Delivered!
                  </h4>
                  <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-white/70">
                    Thank you for reaching out! Your message has been sent directly to{" "}
                    <span className="font-semibold text-cyan-300">
                      {personalDetails.email}
                    </span>
                    . I will review it and get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-6 py-3 text-xs font-semibold text-white transition-all hover:border-cyan-300/45 hover:bg-cyan-400/15"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    {/* Form Header */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-300">
                          <MessageSquare size={18} />
                        </div>
                        <div>
                          <h4 className="font-display text-base sm:text-lg font-bold text-white">
                            Send a Direct Message
                          </h4>
                          <p className="text-xs text-white/55">
                            Typical response time: within 24 hours
                          </p>
                        </div>
                      </div>

                      <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/60">
                        <Sparkles size={11} className="text-cyan-300" />
                        Direct Inbox
                      </span>
                    </div>

                    {/* Quick Topic Selector Chips */}
                    <div className="mb-5">
                      <span className="mb-2 block text-[11px] font-semibold uppercase tracking-widest text-white/50">
                        Quick Topic (Optional)
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {INQUIRY_TOPICS.map((topic) => {
                          const activeTopic = subject === topic;
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => setSubject(topic)}
                              className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all duration-200 ${
                                activeTopic
                                  ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-100 shadow-[0_0_14px_rgba(34,211,238,0.2)]"
                                  : "border-white/10 bg-white/[0.03] text-white/60 hover:border-cyan-300/30 hover:text-white"
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Form Inputs Grid */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                      <label className="block space-y-2">
                        <span className="block text-[11px] font-semibold uppercase tracking-widest text-white/70">
                          Your Name
                        </span>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="M. Zohaib"
                          className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-cyan-400/60 focus:bg-black/60 focus:ring-2 focus:ring-cyan-400/15"
                        />
                      </label>

                      <label className="block space-y-2">
                        <span className="block text-[11px] font-semibold uppercase tracking-widest text-white/70">
                          Email Address
                        </span>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-cyan-400/60 focus:bg-black/60 focus:ring-2 focus:ring-cyan-400/15"
                        />
                      </label>

                      <label className="block space-y-2 sm:col-span-2">
                        <span className="block text-[11px] font-semibold uppercase tracking-widest text-white/70">
                          Subject (Optional)
                        </span>
                        <input
                          type="text"
                          name="subject"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Project Inquiry / Job Opportunity / Collaboration"
                          className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-cyan-400/60 focus:bg-black/60 focus:ring-2 focus:ring-cyan-400/15"
                        />
                      </label>

                      <label className="block space-y-2 sm:col-span-2">
                        <span className="block text-[11px] font-semibold uppercase tracking-widest text-white/70">
                          Message
                        </span>
                        <textarea
                          name="message"
                          rows="5"
                          required
                          placeholder="Hi Zohaib, I'd like to discuss a software project or opportunity..."
                          className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm leading-relaxed text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-cyan-400/60 focus:bg-black/60 focus:ring-2 focus:ring-cyan-400/15"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    {error && (
                      <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-300">
                        <AlertCircle size={16} className="shrink-0" />
                        <span>
                          Something went wrong while sending. Please try again or email directly!
                        </span>
                      </div>
                    )}

                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <p className="inline-flex items-center gap-1.5 text-xs text-white/50">
                        <ShieldCheck size={14} className="text-emerald-400/80 shrink-0" />
                        Protected &amp; delivered via encrypted form relay.
                      </p>

                      <button
                        type="submit"
                        disabled={loading}
                        className="group/btn relative overflow-hidden neon-button inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-7 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60"
                      >
                        {/* Diagonal Sheen Sweep */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"
                        />
                        <Send
                          size={17}
                          className={`relative ${loading ? "animate-pulse" : ""}`}
                        />
                        <span className="relative">
                          {loading ? "Sending Message..." : "Send Message"}
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}