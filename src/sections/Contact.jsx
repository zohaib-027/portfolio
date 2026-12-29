import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  MessageSquare,
  Copy,
  Check,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { personalDetails, socialLinks } from "../data";

const INQUIRY_TOPICS = [
  "Job Opportunity",
  "Freelance Project",
  "Collaboration",
  "Technical Consultation",
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [subject, setSubject] = useState("");
  const [copiedField, setCopiedField] = useState(null);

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
    <section
      id="contact"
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
            06 / Get In Touch
          </p>
          <h2 className="font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
            LET&apos;S WORK <span className="text-[#E85D2A]">TOGETHER</span>
          </h2>
        </motion.div>

        {/* Main Responsive Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Side: Clean Contact Hub (5 Columns) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            custom={0.05}
            className="flex flex-col justify-between rounded-2xl border border-zinc-950/10 bg-white p-5 shadow-[0_8px_24px_rgba(24,24,27,0.04)] sm:p-7 lg:col-span-5"
          >
            <div>
              {/* Availability Pill */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E85D2A]/25 bg-[#E85D2A]/10 px-3 py-1 text-[11px] font-semibold text-[#C84A1B]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D2A] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E85D2A]" />
                </span>
                Available for Opportunities
              </div>

              <h3 className="font-display text-xl font-black leading-snug tracking-tight text-zinc-950 sm:text-2xl">
                Open to full-time roles, internships &amp;{" "}
                <span className="text-[#E85D2A]">scalable web projects.</span>
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                Reach out for MERN Stack applications, responsive React
                frontends, REST APIs, authentication systems, or custom software
                solutions.
              </p>

              {/* Direct Contact Cards with 1-Click Copy */}
              <div className="mt-6 space-y-3">
                {/* Email */}
                <a
                  href={`mailto:${personalDetails.email}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-950/10 bg-[#F7F6F2] p-3.5 transition-all duration-200 hover:border-[#E85D2A] hover:bg-white"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white transition-colors group-hover:bg-[#E85D2A]">
                      <Mail size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        Email
                      </div>
                      <div className="truncate text-xs font-bold text-zinc-950 sm:text-sm">
                        {personalDetails.email}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) =>
                        handleCopy(e, personalDetails.email, "email")
                      }
                      title="Copy email"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-950/10 bg-white text-zinc-500 transition hover:border-[#E85D2A] hover:text-[#E85D2A]"
                    >
                      {copiedField === "email" ? (
                        <Check size={13} className="text-emerald-600" />
                      ) : (
                        <Copy size={13} />
                      )}
                    </button>
                    <ArrowUpRight
                      size={15}
                      className="text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E85D2A]"
                    />
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${personalDetails.phone.replace(/\s+/g, "")}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-950/10 bg-[#F7F6F2] p-3.5 transition-all duration-200 hover:border-[#E85D2A] hover:bg-white"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white transition-colors group-hover:bg-[#E85D2A]">
                      <Phone size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        Phone
                      </div>
                      <div className="truncate text-xs font-bold text-zinc-950 sm:text-sm">
                        {personalDetails.phone}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) =>
                        handleCopy(e, personalDetails.phone, "phone")
                      }
                      title="Copy phone number"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-950/10 bg-white text-zinc-500 transition hover:border-[#E85D2A] hover:text-[#E85D2A]"
                    >
                      {copiedField === "phone" ? (
                        <Check size={13} className="text-emerald-600" />
                      ) : (
                        <Copy size={13} />
                      )}
                    </button>
                    <ArrowUpRight
                      size={15}
                      className="text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E85D2A]"
                    />
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-950/10 bg-[#F7F6F2] p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white">
                      <MapPin size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        Location
                      </div>
                      <div className="truncate text-xs font-bold text-zinc-950 sm:text-sm">
                        {personalDetails.location}
                      </div>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-zinc-950/10 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-zinc-600">
                    <Clock size={11} className="text-[#E85D2A]" />
                    PKT (GMT+5)
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-7 border-t border-zinc-950/10 pt-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                  Connect With Me
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#E85D2A]">
                  @zohaib-027
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-950/15 bg-[#F7F6F2] text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E85D2A] hover:bg-[#E85D2A] hover:text-white"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Clean Message Form (7 Columns) */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            custom={0.12}
            onSubmit={onSubmit}
            className="flex flex-col justify-between rounded-2xl border border-zinc-950/10 bg-white p-5 shadow-[0_8px_24px_rgba(24,24,27,0.04)] sm:p-7 lg:col-span-7 lg:p-8"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="flex min-h-[340px] flex-col items-center justify-center px-4 text-center"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E85D2A]/10 text-[#E85D2A]">
                    <CheckCircle2 size={30} />
                  </div>
                  <h4 className="font-display text-xl font-black text-zinc-950 sm:text-2xl">
                    Message Delivered!
                  </h4>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    Thank you for reaching out! Your message has been sent to{" "}
                    <span className="font-bold text-[#E85D2A]">
                      {personalDetails.email}
                    </span>
                    . I&apos;ll reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-zinc-950/15 bg-[#F7F6F2] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-900 transition hover:border-[#E85D2A] hover:text-[#E85D2A]"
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
                    <div className="mb-5 flex items-center gap-3 border-b border-zinc-950/10 pb-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white">
                        <MessageSquare size={17} />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-extrabold text-zinc-950 sm:text-lg">
                          Send a Direct Message
                        </h4>
                        <p className="text-xs text-zinc-500">
                          Typical response time: within 24 hours
                        </p>
                      </div>
                    </div>

                    {/* Quick Topic Chips */}
                    <div className="mb-5">
                      <span className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-zinc-500">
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
                              className={`rounded-full border px-3 py-1 text-[11px] font-bold transition-all duration-200 ${
                                activeTopic
                                  ? "border-[#E85D2A] bg-[#E85D2A] text-white"
                                  : "border-zinc-950/10 bg-[#F7F6F2] text-zinc-700 hover:border-[#E85D2A] hover:text-[#E85D2A]"
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Form Fields */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block space-y-1.5">
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-zinc-600">
                          Your Name
                        </span>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="M. Zohaib"
                          className="w-full rounded-xl border border-zinc-950/15 bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 outline-none transition focus:border-[#E85D2A] focus:bg-white"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-zinc-600">
                          Email Address
                        </span>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-zinc-950/15 bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 outline-none transition focus:border-[#E85D2A] focus:bg-white"
                        />
                      </label>

                      <label className="block space-y-1.5 sm:col-span-2">
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-zinc-600">
                          Subject (Optional)
                        </span>
                        <input
                          type="text"
                          name="subject"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Project Inquiry / Job Opportunity / Collaboration"
                          className="w-full rounded-xl border border-zinc-950/15 bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 outline-none transition focus:border-[#E85D2A] focus:bg-white"
                        />
                      </label>

                      <label className="block space-y-1.5 sm:col-span-2">
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-zinc-600">
                          Message
                        </span>
                        <textarea
                          name="message"
                          rows="4"
                          required
                          placeholder="Hi Zohaib, I'd like to discuss a software project or opportunity..."
                          className="w-full resize-none rounded-xl border border-zinc-950/15 bg-[#F7F6F2] px-3.5 py-2.5 text-sm leading-relaxed text-zinc-950 placeholder-zinc-400 outline-none transition focus:border-[#E85D2A] focus:bg-white"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    {error && (
                      <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                        <AlertCircle size={15} className="shrink-0" />
                        <span>
                          Something went wrong. Please try again or email
                          directly!
                        </span>
                      </div>
                    )}

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
                        <ShieldCheck
                          size={14}
                          className="shrink-0 text-[#E85D2A]"
                        />
                        Delivered securely via Web3Forms.
                      </p>

                      <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E85D2A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(232,93,42,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#cf4f20] disabled:opacity-60 sm:w-auto"
                      >
                        <Send
                          size={14}
                          className={loading ? "animate-pulse" : ""}
                        />
                        <span>{loading ? "Sending..." : "Send Message"}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}