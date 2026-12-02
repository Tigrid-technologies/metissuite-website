import React, { useEffect, useRef } from "react";

const COLORS = [
  "#2ec4b6", // teal
  "#818cf8", // indigo
  "#e8b04b", // gold
  "#f43f5e", // rose
  "#c084fc", // purple
  "#10b981", // emerald
  "#f7f5f0", // ivory
];

const ParticleNetwork = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;

    const pointer = { x: -9999, y: -9999, active: false };

    const createParticles = () => {
      const area = width * height;
      const count = Math.min(95, Math.max(48, Math.floor(area / 16000)));
      return Array.from({ length: count }, (_, idx) => {
        const radius = 1.6 + Math.random() * 2.0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius,
          color: COLORS[idx % COLORS.length],
          alpha: 0.55 + Math.random() * 0.4,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let particles = createParticles();

    const handleResize = () => {
      resize();
      particles = createParticles();
    };

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    const linkDist = 165;
    const pointerDist = 210;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Update positions
      if (!prefersReducedMotion) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          // Gentle cursor response (subtle repulsion/swirl around pointer)
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < pointerDist * pointerDist && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = ((pointerDist - dist) / pointerDist) * 0.045;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Damping back to ambient drift speed
          p.vx *= 0.985;
          p.vy *= 0.985;

          const speed = Math.hypot(p.vx, p.vy);
          if (speed < 0.12) {
            p.vx += (Math.random() - 0.5) * 0.03;
            p.vy += (Math.random() - 0.5) * 0.03;
          } else if (speed > 1.4) {
            p.vx = (p.vx / speed) * 1.4;
            p.vy = (p.vy / speed) * 1.4;
          }

          p.x += p.vx;
          p.y += p.vy;

          // Wrap softly around viewport edges
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }
      }

      // Draw connecting dashed lines between nearby particles
      ctx.lineWidth = 1.05;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDist) {
            const opacity = (1 - dist / linkDist) * 0.38;
            ctx.save();
            ctx.strokeStyle = a.color;
            ctx.globalAlpha = opacity;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            ctx.restore();
          }
        }

        // Connect nearby particles to the cursor with subtle teal dashes
        if (pointer.active) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < pointerDist) {
            const opacity = (1 - pdist / pointerDist) * 0.6;
            ctx.save();
            ctx.strokeStyle = "#2ec4b6";
            ctx.globalAlpha = opacity;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Draw particle dots
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let boost = 0;
        if (pointer.active) {
          const pdist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (pdist < pointerDist) {
            boost = (1 - pdist / pointerDist) * 0.35;
          }
        }

        ctx.save();
        ctx.globalAlpha = Math.min(1, p.alpha + boost);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = boost > 0.1 ? 8 : 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + boost * 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] select-none"
    />
  );
};

export default ParticleNetwork;
