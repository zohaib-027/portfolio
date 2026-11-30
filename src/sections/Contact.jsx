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
} from "lucide-react";
import { motion } from "framer-motion";
import { Section } from "../components/Section";
import { personalDetails, socialLinks } from "../data";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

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
        event.target.reset();
      } else {
        setError(true);
      }
    } catch (err) {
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
      <div className="relative overflow-hidden rounded-[1.75rem] grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Ambient Background Glows (Contained for mobile safety) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-cyan-500/10 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-0 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-indigo-500/10 blur-[110px]"
        />

        {/* Left Side: Executive Contact Hub (5 Columns) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="glass-panel relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-5 sm:p-8 lg:col-span-5 flex flex-col justify-between shadow-2xl"
        >
          {/* Top Accent Line */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

          <div>
            {/* Availability Status Pill */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-[11px] sm:text-xs font-semibold tracking-wide text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Opportunities
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug text-white">
              Open to full-time roles, internships, and collaborations.
            </h3>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-white/[0.68]">
              Reach out for MERN Stack applications, responsive React frontends, REST APIs, authentication systems, or custom software solutions.
            </p>

            {/* Direct Contact Cards */}
            <div className="mt-7 space-y-3.5">
              <a
                href={`mailto:${personalDetails.email}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/25 p-3.5 sm:p-4 transition-all duration-300 hover:border-cyan-300/40 hover:bg-white/[0.05]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-white/45">
                      Email
                    </div>
                    <div className="truncate text-sm font-semibold text-white group-hover:text-cyan-200 transition-colors">
                      {personalDetails.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                />
              </a>

              <a
                href={`tel:${personalDetails.phone.replace(/\s+/g, "")}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/25 p-3.5 sm:p-4 transition-all duration-300 hover:border-cyan-300/40 hover:bg-white/[0.05]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                    <Phone size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-white/45">
                      Phone
                    </div>
                    <div className="truncate text-sm font-semibold text-white group-hover:text-cyan-200 transition-colors">
                      {personalDetails.phone}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                />
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-black/25 p-3.5 sm:p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300">
                  <MapPin size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-white/45">
                    Location
                  </div>
                  <div className="truncate text-sm font-semibold text-white">
                    {personalDetails.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="mb-3.5 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/45">
                Connect With Me
              </span>
              <span className="font-mono text-[11px] text-cyan-300/70">
                @Zohaib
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
                  className="icon-button flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Interactive Web3Forms Message Panel (7 Columns) */}
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="glass-panel relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-5 sm:p-8 lg:p-10 lg:col-span-7 flex flex-col justify-between shadow-2xl"
          onSubmit={onSubmit}
        >
          {/* Top Accent Line */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />

          {submitted ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center text-center px-4">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-300 shadow-neon">
                <CheckCircle2 size={36} className="animate-bounce" />
              </div>
              <h4 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Message Delivered!
              </h4>
              <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-white/70">
                Thank you for reaching out! Your message has been sent directly to{" "}
                <span className="font-semibold text-cyan-300">
                  {personalDetails.email}
                </span>
                . I will review it and get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="secondary-button mt-7 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <>
              <div>
                {/* Form Header */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300 border border-cyan-300/20">
                      <MessageSquare size={17} />
                    </div>
                    <div>
                      <h4 className="font-display text-base sm:text-lg font-bold text-white">
                        Send a Direct Message
                      </h4>
                      <p className="text-xs text-white/50">
                        Typical response time: within 24 hours
                      </p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/55">
                    <Sparkles size={11} className="text-cyan-300" />
                    Direct Inbox
                  </span>
                </div>

                {/* Form Inputs Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <label className="block space-y-2">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Your Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="M. Zohaib"
                      className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-cyan-400/60 focus:bg-black/50 focus:ring-2 focus:ring-cyan-400/15"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Email Address
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-cyan-400/60 focus:bg-black/50 focus:ring-2 focus:ring-cyan-400/15"
                    />
                  </label>

                  <label className="block space-y-2 sm:col-span-2">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Subject (Optional)
                    </span>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Project Inquiry / Job Opportunity / Collaboration"
                      className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-cyan-400/60 focus:bg-black/50 focus:ring-2 focus:ring-cyan-400/15"
                    />
                  </label>

                  <label className="block space-y-2 sm:col-span-2">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-white/70">
                      Message
                    </span>
                    <textarea
                      name="message"
                      rows="5"
                      required
                      placeholder="Hi Zohaib, I'd like to discuss a software project or opportunity..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-black/35 px-4 py-3.5 text-sm leading-relaxed text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-cyan-400/60 focus:bg-black/50 focus:ring-2 focus:ring-cyan-400/15"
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
                  <p className="text-xs text-white/45">
                    Protected & delivered directly via encrypted form relay.
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="neon-button inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-7 py-3.5 font-semibold transition-all duration-300 disabled:opacity-60"
                  >
                    <Send size={17} className={loading ? "animate-pulse" : ""} />
                    <span>{loading ? "Sending Message..." : "Send Message"}</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </motion.form>
      </div>
    </Section>
  );
}