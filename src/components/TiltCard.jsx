import { useState, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export function TiltCard({
  children,
  className = "",
  glow = "rgba(34, 211, 238, 0.24)",
  maxTilt = 8,
}) {
  const [canTilt, setCanTilt] = useState(false);

  // Enable 3D pointer tilt only on devices with fine pointer (mouse/trackpad) & reduced-motion off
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

  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 24, mass: 0.5 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 24, mass: 0.5 });
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  // Dual-layer cursor spotlight & border highlight gradients
  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${mouseX}% ${mouseY}%, ${glow}, transparent 65%)`;
  const borderHighlight = useMotionTemplate`radial-gradient(260px circle at ${mouseX}% ${mouseY}%, rgba(103, 232, 249, 0.45), transparent 70%)`;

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
        whileHover={canTilt ? { y: -5, scale: 1.01 } : undefined}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className={`glass-panel group relative h-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent shadow-[0_14px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-300/35 ${className}`}
      >
        {/* Top Edge Crisp Hairline Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Cursor-Tracking Border Rim Glow */}
        {canTilt && (
          <motion.div
            aria-hidden="true"
            style={{ background: borderHighlight }}
            className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 mix-blend-screen transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Cursor-Tracking Ambient Radial Spotlight */}
        {canTilt && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBackground }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        {/* Inner Glass Bevel Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.06]"
        />

        {/* 3D Elevated Content Layer (Crisp text rendering without sub-pixel blur) */}
        <div
          className="relative z-10 h-full"
          style={canTilt ? { transform: "translateZ(18px)" } : undefined}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}