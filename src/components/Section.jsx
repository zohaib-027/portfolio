import { motion } from "framer-motion";

const defaultReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  align = "left", // "left" | "center"
  variants = defaultReveal,
}) {
  const isCentered = align === "center";

  return (
    <section
      id={id}
      className={`relative z-10 scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24 lg:px-10 lg:py-28 ${className}`}
    >
      {/* Subtle Top Section Hairline Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="mx-auto max-w-7xl">
        {(eyebrow || title || description) && (
          <motion.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={`mb-10 sm:mb-14 ${
              isCentered
                ? "mx-auto max-w-3xl text-center flex flex-col items-center"
                : "max-w-3xl text-left"
            }`}
          >
            {/* Glassmorphic Eyebrow Pill with Glowing Indicator */}
            {eyebrow && (
              <div className="mb-3.5 sm:mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/[0.08] px-3.5 py-1.5 backdrop-blur-md shadow-[0_0_20px_rgba(34,211,238,0.12)]">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                  {eyebrow}
                </span>
              </div>
            )}

            {/* Fluid Responsive Executive Heading */}
            {title && (
              <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.15] tracking-tight text-white">
                {title}
              </h2>
            )}

            {/* Optional Section Lead Description */}
            {description && (
              <p className="mt-3.5 sm:mt-4 text-sm sm:text-base lg:text-lg leading-relaxed text-white/[0.68]">
                {description}
              </p>
            )}

            {/* Signature Gradient Accent Bar */}
            <div
              aria-hidden="true"
              className={`mt-5 sm:mt-6 flex items-center gap-1.5 ${
                isCentered ? "justify-center" : "justify-start"
              }`}
            >
              <span className="h-1 w-12 sm:w-16 rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-500 shadow-[0_0_12px_rgba(34,211,238,0.5)]" />
              <span className="h-1 w-2.5 rounded-full bg-cyan-300/50" />
              <span className="h-1 w-1 rounded-full bg-indigo-400/40" />
            </div>
          </motion.div>
        )}

        {children}
      </div>
    </section>
  );
}