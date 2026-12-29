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
        return { count: 24, linkDistance: 85, pointerRadius: 95 };
      }
      if (screenWidth < 1024) {
        return { count: 40, linkDistance: 105, pointerRadius: 120 };
      }
      return { count: 58, linkDistance: 125, pointerRadius: 150 };
    };

    // Minimalist Editorial Palette: Brand Orange (#E85D2A) & Soft Charcoal
    const palette = [
      { r: 232, g: 93, b: 42 }, // Editorial Orange (#E85D2A)
      { r: 24, g: 24, b: 27 }, // Crisp Charcoal (#18181B)
      { r: 161, g: 161, b: 170 }, // Muted Zinc (#A1A1AA)
    ];

    const createParticles = (screenWidth, screenHeight) => {
      const { count } = getResponsiveConfig(screenWidth);
      return Array.from({ length: count }, () => {
        // Favor neutral dots with subtle orange accents
        const roll = Math.random();
        const tone = roll < 0.25 ? palette[0] : roll < 0.65 ? palette[1] : palette[2];
        const depth = Math.random() * 0.6 + 0.4;
        return {
          x: Math.random() * screenWidth,
          y: Math.random() * screenHeight,
          vx: (Math.random() - 0.5) * 0.28 * depth,
          vy: (Math.random() - 0.5) * 0.28 * depth,
          r: (Math.random() * 1.4 + 0.8) * depth,
          alpha: 0.14 + depth * 0.22,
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

    const handlePointerMove = (event) => {
      pointer = { x: event.clientX, y: event.clientY, active: true };
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const { linkDistance, pointerRadius } = getResponsiveConfig(width);

      // Very subtle warm editorial tint around cursor on desktop
      if (pointer.active && width >= 768) {
        const halo = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          pointerRadius * 1.15
        );
        halo.addColorStop(0, "rgba(232, 93, 42, 0.045)");
        halo.addColorStop(1, "rgba(247, 246, 242, 0)");
        context.fillStyle = halo;
        context.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Gentle pointer repulsion
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);

            if (dist < pointerRadius && dist > 0) {
              const force =
                ((pointerRadius - dist) / pointerRadius) * 0.015 * p.depth;
              p.x -= dx * force;
              p.y -= dy * force;
            }
          }

          // Soft wrap-around edges
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Crisp flat dot (zero heavy glow)
        context.fillStyle = `rgba(${p.tone.r}, ${p.tone.g}, ${p.tone.b}, ${p.alpha})`;
        context.beginPath();
        context.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        context.fill();

        // Fine editorial connecting hairlines
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDistance) {
            const opacity = (1 - dist / linkDistance) * 0.085;
            context.strokeStyle = `rgba(24, 24, 27, ${opacity})`;
            context.lineWidth = 0.55;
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
      <canvas ref={canvasRef} className="block h-full w-full opacity-90" />
    </div>
  );
}