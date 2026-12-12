import React, { useEffect, useRef } from "react";

interface ScrollZoomBackgroundProps {
  isDark: boolean;
}

export const ScrollZoomBackground: React.FC<ScrollZoomBackgroundProps> = ({ isDark }) => {
  const apertureRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const glowSecRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const badgeTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let ticking = false;
    let mouseX = 0;
    let mouseY = 0;

    const updateTransforms = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Scale starts at 1.0 and smoothly expands up to 2.2x on scroll down.
      // On scroll up, it smoothly scales back down!
      const currentScale = 1 + progress * 1.25;
      const currentRotation = scrollY * 0.035;

      // Direct style updates — 0 React re-renders, runs at 60/120fps hardware rate
      if (apertureRef.current) {
        apertureRef.current.style.transform = `translate3d(calc(-50% + ${mouseX}px), calc(-50% + ${mouseY}px), 0) scale(${currentScale.toFixed(3)}) rotate(${currentRotation.toFixed(2)}deg)`;
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(calc(-50% + ${mouseX * 0.5}px), calc(-50% + ${mouseY * 0.5}px), 0) scale(${(currentScale * 0.95).toFixed(3)})`;
      }

      if (glowSecRef.current) {
        glowSecRef.current.style.transform = `translate3d(calc(-50% - ${mouseX * 0.6}px), calc(-50% - ${mouseY * 0.6}px), 0) scale(${(1 + (currentScale - 1) * 1.4).toFixed(3)})`;
      }

      if (gridRef.current) {
        gridRef.current.style.transform = `scale(${(1 + (currentScale - 1) * 0.35).toFixed(3)})`;
      }

      if (badgeTextRef.current) {
        badgeTextRef.current.textContent = `ZOOM: ${currentScale.toFixed(2)}x`;
      }

      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateTransforms);
      }
    };

    const handleScroll = () => {
      requestTick();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX = ((e.clientX - cx) / cx) * 12;
      mouseY = ((e.clientY - cy) / cy) * 12;
      requestTick();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Initial positioning
    updateTransforms();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {/* Dynamic Ambient Mesh Glow: Soft radial gradient without expensive blur filters */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 w-[85vw] max-w-[850px] h-[85vw] max-h-[850px] rounded-full will-change-transform"
        style={{
          transform: "translate3d(-50%, -50%, 0) scale(1)",
          background: isDark
            ? "radial-gradient(circle, rgba(195, 228, 29, 0.12) 0%, rgba(16, 185, 129, 0.05) 45%, transparent 70%)"
            : "radial-gradient(circle, rgba(77, 114, 0, 0.07) 0%, rgba(16, 185, 129, 0.02) 45%, transparent 70%)",
        }}
      />

      {/* Secondary Ambient Accent Glow */}
      <div
        ref={glowSecRef}
        className="absolute top-1/2 left-1/2 w-[60vw] max-w-[600px] h-[60vw] max-h-[600px] rounded-full will-change-transform"
        style={{
          transform: "translate3d(-50%, -50%, 0) scale(1)",
          background: isDark
            ? "radial-gradient(circle, rgba(195, 228, 29, 0.08) 0%, rgba(6, 182, 212, 0.04) 50%, transparent 70%)"
            : "radial-gradient(circle, rgba(77, 114, 0, 0.05) 0%, rgba(6, 182, 212, 0.02) 50%, transparent 70%)",
        }}
      />

      {/* Main Zooming Geometric Aperture Layer */}
      <div
        ref={apertureRef}
        className="absolute top-1/2 left-1/2 w-[800px] h-[800px] max-w-none flex items-center justify-center will-change-transform"
        style={{
          transform: "translate3d(-50%, -50%, 0) scale(1)",
        }}
      >
        <svg
          viewBox="0 0 800 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${
            isDark ? "text-[#C3E41D]/25" : "text-[#4d7200]/30"
          }`}
        >
          {/* Outermost Thin Reference Orbit */}
          <circle
            cx="400"
            cy="400"
            r="380"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.3"
          />

          {/* Degree Ring */}
          <circle
            cx="400"
            cy="400"
            r="340"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <circle
            cx="400"
            cy="400"
            r="330"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="2 12"
            opacity="0.6"
          />

          {/* Cinema Focal Ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="400"
              y1="60"
              x2="400"
              y2="74"
              stroke="currentColor"
              strokeWidth="2"
              transform={`rotate(${deg} 400 400)`}
              opacity="0.6"
            />
          ))}

          {/* Shutter Angle Aperture Blades / Iris Ring */}
          <circle
            cx="400"
            cy="400"
            r="260"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="16 8"
            opacity="0.5"
          />

          {/* Camera Viewfinder Crosshairs */}
          <line
            x1="400"
            y1="240"
            x2="400"
            y2="370"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.4"
          />
          <line
            x1="400"
            y1="430"
            x2="400"
            y2="560"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.4"
          />
          <line
            x1="240"
            y1="400"
            x2="370"
            y2="400"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.4"
          />
          <line
            x1="430"
            y1="400"
            x2="560"
            y2="400"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.4"
          />

          {/* Inner Focus Circle */}
          <circle
            cx="400"
            cy="400"
            r="160"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.7"
          />

          {/* Film Viewfinder Brackets */}
          <path
            d="M 280 320 L 260 320 L 260 340"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M 520 320 L 540 320 L 540 340"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M 280 480 L 260 480 L 260 460"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M 520 480 L 540 480 L 540 460"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            opacity="0.8"
          />

          {/* Cinema Lens Typography Markers */}
          <text
            x="400"
            y="285"
            textAnchor="middle"
            fill="currentColor"
            fontSize="10"
            fontFamily="'Fira Code', monospace"
            letterSpacing="4"
            opacity="0.6"
          >
            F/1.4 • 85MM CINEMA PRIMES
          </text>
          <text
            x="400"
            y="525"
            textAnchor="middle"
            fill="currentColor"
            fontSize="9"
            fontFamily="'Fira Code', monospace"
            letterSpacing="3"
            opacity="0.5"
          >
            KALAKRITI • SOCH SE SCREEN TAK
          </text>
        </svg>

        {/* Central KalaKriti Monogram / Core Emblem */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-36 sm:h-36 rounded-full flex items-center justify-center pointer-events-none">
          <img
            src="/monogram.png"
            alt="KalaKriti Emblem"
            className={`w-16 h-16 sm:w-20 sm:h-20 object-contain transition-opacity duration-300 ${
              isDark ? "opacity-35" : "opacity-25"
            }`}
          />
        </div>
      </div>

      {/* Perspective Dots Grid */}
      <div
        ref={gridRef}
        className="absolute inset-0 will-change-transform"
        style={{
          transform: "scale(1)",
          opacity: isDark ? 0.18 : 0.12,
          backgroundImage: `radial-gradient(${
            isDark ? "#C3E41D" : "#4a5568"
          } 0.75px, transparent 0.75px)`,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Dynamic Scroll Zoom indicator badge in bottom corner */}
      <div className="fixed bottom-4 left-4 z-30 hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono text-zinc-300 shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C3E41D]" />
        <span ref={badgeTextRef}>ZOOM: 1.00x</span>
      </div>
    </div>
  );
};
