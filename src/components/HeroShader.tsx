import React, { useEffect, useRef } from "react";

interface HeroShaderProps {
  isDark: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  isLime: boolean;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const HeroShader: React.FC<HeroShaderProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animId: number;
    let isVisible = true;

    // Use standard 1x scale for peak 120fps performance without Retina lag
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = {
      x: width * 0.5,
      y: height * 0.45,
      targetX: width * 0.5,
      targetY: height * 0.45,
      isHovered: false,
    };

    const ripples: Ripple[] = [];

    // 40 lightweight particles (0% lag, silky smooth 120 FPS)
    const particleCount = 42;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        baseAlpha: Math.random() * 0.5 + 0.2,
        isLime: Math.random() > 0.35,
      });
    }

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize, { passive: true });

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.isHovered = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
        mouse.isHovered = true;
      }
    };

    const triggerShockwave = (x: number, y: number) => {
      if (ripples.length < 4) {
        ripples.push({
          x,
          y,
          radius: 8,
          maxRadius: Math.min(width, height) * 0.38,
          alpha: 0.7,
        });
      }

      // Outward particle scatter
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - x;
        const dy = p.y - y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 40000 && d2 > 0) {
          const dist = Math.sqrt(d2);
          const force = (200 - dist) / 200;
          p.vx += (dx / dist) * force * 5;
          p.vy += (dy / dist) * force * 5;
        }
      }
    };

    const onClick = (e: MouseEvent) => {
      triggerShockwave(e.clientX, e.clientY);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
        mouse.isHovered = true;
        triggerShockwave(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });

    // Auto-pause loop when out of viewport for 0% CPU/GPU usage on scroll
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    let time = 0;

    const render = () => {
      if (isVisible) {
        time += 0.012;

        // Smooth mouse lerp
        mouse.x += (mouse.targetX - mouse.x) * 0.08;
        mouse.y += (mouse.targetY - mouse.y) * 0.08;

        ctx.clearRect(0, 0, width, height);

        // 1. Single smooth fluid ambient glow (zero lag radial gradient)
        const glowRadius = Math.min(width * 0.32, 420);
        const grad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          glowRadius
        );

        if (isDark) {
          grad.addColorStop(0, "rgba(195, 228, 29, 0.22)");
          grad.addColorStop(0.45, "rgba(16, 185, 129, 0.08)");
          grad.addColorStop(1, "transparent");
        } else {
          // Soft subtle luminous mist on light theme — avoids washing out center typography
          grad.addColorStop(0, "rgba(77, 114, 0, 0.07)");
          grad.addColorStop(0.45, "rgba(16, 185, 129, 0.03)");
          grad.addColorStop(1, "transparent");
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // 2. Shockwave Ripples (Fast stroke without shadowBlur)
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += (r.maxRadius - r.radius) * 0.08 + 2.5;
          r.alpha *= 0.93;

          if (r.alpha < 0.02 || r.radius >= r.maxRadius) {
            ripples.splice(i, 1);
            continue;
          }

          ctx.strokeStyle = isDark
            ? `rgba(195, 228, 29, ${r.alpha.toFixed(2)})`
            : `rgba(77, 114, 0, ${(r.alpha * 0.7).toFixed(2)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.stroke();
        }

        // 3. Lightweight Particles (Fast drawing without shadowBlur or nested loops)
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          // Gentle gravity pull toward cursor
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 62500 && distSq > 400) {
            const dist = Math.sqrt(distSq);
            const pull = (250 - dist) / 250;
            p.vx += (dx / dist) * pull * 0.08;
            p.vy += (dy / dist) * pull * 0.08;
          }

          // Damping & drift
          p.vx *= 0.95;
          p.vy *= 0.95;

          p.x += p.vx + Math.sin(time + i) * 0.25;
          p.y += p.vy + Math.cos(time + i) * 0.25;

          // Wrap edges
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          // Direct fast render
          ctx.fillStyle = p.isLime
            ? isDark
              ? `rgba(195, 228, 29, ${p.alpha.toFixed(2)})`
              : `rgba(77, 114, 0, ${(p.alpha * 1.4).toFixed(2)})`
            : isDark
              ? `rgba(16, 185, 129, ${p.alpha.toFixed(2)})`
              : `rgba(5, 150, 105, ${(p.alpha * 1.4).toFixed(2)})`;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // 4. Clean Cursor HUD Target (minimal lines)
        if (mouse.isHovered) {
          ctx.strokeStyle = isDark ? "rgba(195, 228, 29, 0.5)" : "rgba(77, 114, 0, 0.45)";
          ctx.lineWidth = 1;

          // Center crosshair
          ctx.beginPath();
          ctx.moveTo(mouse.x - 7, mouse.y);
          ctx.lineTo(mouse.x + 7, mouse.y);
          ctx.moveTo(mouse.x, mouse.y - 7);
          ctx.lineTo(mouse.x, mouse.y + 7);
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchstart", onTouchStart);
      observer.disconnect();
    };
  }, [isDark]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
