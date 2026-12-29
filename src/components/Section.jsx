import { motion } from "framer-motion";

const defaultReveal = {
  hidden: { opacity: 0, y: 18 },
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
      className={`relative z-10 scroll-mt-24 overflow-x-hidden bg-[#F7F6F2] px-4 py-14 text-zinc-950 sm:px-8 sm:py-20 lg:px-12 ${className}`}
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

      {/* Subtle Top Section Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-[1320px] bg-zinc-950/10"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        {(eyebrow || title || description) && (
          <motion.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`mb-8 border-b border-zinc-950/10 pb-6 sm:mb-10 sm:pb-8 ${
              isCentered
                ? "mx-auto flex max-w-3xl flex-col items-center text-center"
                : "text-left"
            }`}
          >
            {/* Minimal Editorial Eyebrow */}
            {eyebrow && (
              <p className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E85D2A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E85D2A]" />
                <span>{eyebrow}</span>
              </p>
            )}

            {/* Compact Responsive Editorial Heading */}
            {title && (
              <h2 className="font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>
            )}

            {/* Optional Section Lead Description */}
            {description && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                {description}
              </p>
            )}
          </motion.div>
        )}

        {children}
      </div>
    </section>
  );
}