import { useEffect, useRef } from "react";

export function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    // Respect user reduced-motion accessibility preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrame;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pointer = { x: width / 2, y: height / 2, active: false };
    let particles = [];

    // Dynamically scale particle density & link radius based on screen width
    const getResponsiveConfig = (screenWidth) => {
      if (screenWidth < 640) {
        return { count: 38, linkDistance: 95, pointerRadius: 110 };
      }
      if (screenWidth < 1024) {
        return { count: 64, linkDistance: 115, pointerRadius: 140 };
      }
      return { count: 96, linkDistance: 135, pointerRadius: 175 };
    };

    // Executive palette matching Cyan, Sky Blue & Indigo portfolio theme
    const palette = [
      { h: 190, s: 95, l: 65 }, // Electric Cyan
      { h: 205, s: 90, l: 68 }, // Sky Blue
      { h: 235, s: 85, l: 72 }, // Soft Indigo
    ];

    const createParticles = (screenWidth, screenHeight) => {
      const { count } = getResponsiveConfig(screenWidth);
      return Array.from({ length: count }, () => {
        const tone = palette[Math.floor(Math.random() * palette.length)];
        const depth = Math.random() * 0.7 + 0.3; // Parallax depth factor (0.3 - 1.0)
        return {
          x: Math.random() * screenWidth,
          y: Math.random() * screenHeight,
          vx: (Math.random() - 0.5) * 0.38 * depth,
          vy: (Math.random() - 0.5) * 0.38 * depth,
          r: (Math.random() * 1.6 + 0.6) * depth,
          alpha: 0.35 + depth * 0.45,
          pulsePhase: Math.random() * Math.PI * 2,
          tone,
          depth,
        };
      });
    };

    // High-DPI (Retina) Responsive Canvas Resize
    const resize = () => {
      const prevWidth = width;
      const prevHeight = height;
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Re-initialize on major breakpoint shift, otherwise scale positions smoothly
      const prevTier = getResponsiveConfig(prevWidth).count;
      const nextTier = getResponsiveConfig(width).count;
      if (particles.length === 0 || prevTier !== nextTier) {
        particles = createParticles(width, height);
      } else {
        particles.forEach((p) => {
          p.x = (p.x / prevWidth) * width;
          p.y = (p.y / prevHeight) * height;
        });
      }
    };

    // Track Cursor / Touch position
    const handlePointerMove = (event) => {
      pointer = { x: event.clientX, y: event.clientY, active: true };
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    let tick = 0;

    // Render Frame Loop
    const draw = () => {
      tick += 0.015;
      context.clearRect(0, 0, width, height);

      const { linkDistance, pointerRadius } = getResponsiveConfig(width);

      // Subtle interactive cursor ambient halo on desktop
      if (pointer.active && width >= 768) {
        const halo = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          pointerRadius * 1.35
        );
        halo.addColorStop(0, "rgba(34, 211, 238, 0.055)");
        halo.addColorStop(0.6, "rgba(99, 102, 241, 0.02)");
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
        context.fillStyle = halo;
        context.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Smooth organic repulsion around pointer
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);

            if (dist < pointerRadius && dist > 0) {
              const force = ((pointerRadius - dist) / pointerRadius) * 0.018 * p.depth;
              p.x -= dx * force;
              p.y -= dy * force;
            }
          }

          // Soft wrap-around edges so particles never clump on corners
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Gentle breathing shimmer
        const shimmer = Math.sin(tick + p.pulsePhase) * 0.14;
        const currentAlpha = Math.max(0.15, Math.min(0.95, p.alpha + shimmer));

        // Draw crisp glowing node (using radial gradient instead of costly shadowBlur)
        const glowRadius = p.r * 3.2;
        const gradient = context.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          glowRadius
        );
        gradient.addColorStop(
          0,
          `hsla(${p.tone.h}, ${p.tone.s}%, ${p.tone.l + 12}%, ${currentAlpha})`
        );
        gradient.addColorStop(
          0.4,
          `hsla(${p.tone.h}, ${p.tone.s}%, ${p.tone.l}%, ${currentAlpha * 0.45})`
        );
        gradient.addColorStop(1, `hsla(${p.tone.h}, ${p.tone.s}%, ${p.tone.l}%, 0)`);

        context.fillStyle = gradient;
        context.beginPath();
        context.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        context.fill();

        // Draw Constellation Links Between Nearby Particles
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDistance) {
            const opacity = (1 - dist / linkDistance) * 0.16;
            context.strokeStyle = `rgba(56, 189, 248, ${opacity})`;
            context.lineWidth = 0.65;
            context.beginPath();
            context.moveTo(p.x, p.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();

    // Pause animation when browser tab is hidden to save battery/CPU
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrame);
      } else if (!prefersReducedMotion) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle Top & Bottom Vignette for Clean Contrast Behind Text */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.06),transparent_60%)]" />
      <canvas ref={canvasRef} className="block h-full w-full opacity-80" />
    </div>
  );
}