import { useState, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export function TiltCard({
  children,
  className = "",
  glow = "rgba(232, 93, 42, 0.06)",
  maxTilt = 4,
}) {
  const [canTilt, setCanTilt] = useState(false);

  // Enable subtle tilt only on devices with fine pointer (mouse/trackpad) & reduced-motion off
  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCapability = () => {
      setCanTilt(hoverQuery.matches && !motionQuery.matches);
    };

    updateCapability();
    hoverQuery.addEventListener("change", updateCapability);
    motionQuery.addEventListener("change", updateCapability);

    return () => {
      hoverQuery.removeEventListener("change", updateCapability);
      motionQuery.removeEventListener("change", updateCapability);
    };
  }, []);

  const rotateX = useSpring(useMotionValue(0), {
    stiffness: 240,
    damping: 26,
    mass: 0.4,
  });
  const rotateY = useSpring(useMotionValue(0), {
    stiffness: 240,
    damping: 26,
    mass: 0.4,
  });
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  // Very subtle warm editorial tint on hover
  const spotlightBackground = useMotionTemplate`radial-gradient(320px circle at ${mouseX}% ${mouseY}%, ${glow}, transparent 70%)`;

  const handleMove = (event) => {
    if (!canTilt) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = Math.max(0, Math.min(1, x / rect.width));
    const py = Math.max(0, Math.min(1, y / rect.height));

    rotateX.set((py - 0.5) * -maxTilt * 2);
    rotateY.set((px - 0.5) * maxTilt * 2);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    mouseX.set(50);
    mouseY.set(50);
  };

  return (
    <div className="h-full [perspective:1100px]">
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={
          canTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        whileHover={canTilt ? { y: -3 } : undefined}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        className={`group relative h-full overflow-hidden rounded-2xl border border-zinc-950/10 bg-white shadow-[0_8px_24px_rgba(24,24,27,0.04)] transition-all duration-300 hover:border-[#E85D2A] hover:shadow-[0_14px_34px_rgba(232,93,42,0.1)] ${className}`}
      >
        {/* Subtle Warm Editorial Spotlight on Desktop Hover */}
        {canTilt && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBackground }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Content Layer */}
        <div
          className="relative z-10 h-full"
          style={canTilt ? { transform: "translateZ(10px)" } : undefined}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}