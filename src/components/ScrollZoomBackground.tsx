import React, { useEffect, useRef } from "react";

interface ScrollZoomBackgroundProps {
  isDark: boolean;
}

type VideoPresetKey = "real" | "matteGreen";

// Active preset: "real" shows client video in true original colors.
// Previous matte-green preset is preserved cleanly in HERO_VIDEO_PRESETS.matteGreen ("side me").
const ACTIVE_VIDEO_PRESET: VideoPresetKey = "real";

const HERO_VIDEO_PRESETS = {
  real: {
    containerClass: "hero-video-mask relative w-[124%] sm:w-full h-[54vh] sm:h-full flex-shrink-0 overflow-hidden flex items-center justify-center",
    videoClass: "w-full h-full object-cover object-center transition-all duration-500",
    darkStyle: {
      opacity: 1,
      filter: "none",
    },
    lightStyle: {
      opacity: 0.92,
      filter: "grayscale(1) invert(1) contrast(1.75) brightness(1.1)",
      mixBlendMode: "multiply" as const,
    },
    darkVignette:
      "radial-gradient(ellipse at 50% 50%, transparent 65%, rgba(5, 6, 8, 0.42) 100%)",
    lightVignette:
      "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(251, 251, 251, 0.55) 84%, #fbfbfb 100%)",
  },
  matteGreen: {
    containerClass: "hero-video-mask relative w-[132%] sm:w-full h-[56vh] sm:h-full flex-shrink-0 overflow-hidden flex items-center justify-center",
    videoClass:
      "w-full h-full object-cover object-center scale-[1.12] translate-y-[9%] sm:scale-[1.22] sm:translate-y-[11%] transition-all duration-500",
    darkStyle: {
      // Matte cinema finish: visible dusty swirls & water ripples without harsh neon glare
      opacity: 0.62,
      filter:
        "grayscale(0.9) sepia(1) hue-rotate(38deg) saturate(1.75) contrast(1.14) brightness(0.56)",
    },
    lightStyle: {
      opacity: 0.2,
      filter:
        "invert(1) grayscale(0.86) sepia(0.85) hue-rotate(38deg) saturate(1.45) contrast(1.04)",
    },
    darkVignette:
      "radial-gradient(ellipse at 50% 50%, transparent 18%, rgba(5, 6, 8, 0.55) 72%, #050608 100%)",
    lightVignette:
      "radial-gradient(ellipse at 50% 50%, transparent 18%, rgba(251, 251, 251, 0.72) 72%, #fbfbfb 100%)",
  },
} as const;

export const ScrollZoomBackground: React.FC<ScrollZoomBackgroundProps> = ({ isDark }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const preset = HERO_VIDEO_PRESETS[ACTIVE_VIDEO_PRESET];

  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (videoRef.current) {
      if (prefersReduced) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {
          // Ignore autoplay restriction fallback; poster remains cleanly visible
        });
      }
    }

    let ticking = false;

    const updateTransforms = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const heroSpan = Math.max(window.innerHeight * 1.15, 1);
      const heroProgress = Math.min(1, Math.max(0, scrollY / heroSpan));

      // Gentle centered dolly-in & atmospheric fade as user scrolls down (stays strictly dead-center)
      const currentScale = 1 + heroProgress * 0.14;
      const stageOpacity = Math.max(0.18, 1 - heroProgress * 0.82);

      if (stageRef.current) {
        stageRef.current.style.transform = prefersReduced
          ? "translate3d(0, 0, 0) scale(1)"
          : `translate3d(0, 0, 0) scale(${currentScale.toFixed(3)})`;
        stageRef.current.style.opacity = stageOpacity.toFixed(3);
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

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateTransforms();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      style={{ backgroundColor: isDark ? "#050608" : "#fbfbfb" }}
    >
      {/* Atmospheric base aura so bottom/outer mobile viewport carries subtle depth (never dead flat black) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 90% 55% at 50% 55%, rgba(195, 228, 29, 0.08) 0%, rgba(16, 185, 129, 0.035) 45%, transparent 80%)"
            : "radial-gradient(ellipse 90% 55% at 50% 55%, rgba(77, 114, 0, 0.06) 0%, transparent 78%)",
        }}
      />

      {/* Strictly Centered Cinema Video Stage */}
      <div
        ref={stageRef}
        className="absolute inset-0 will-change-transform transition-opacity duration-300 flex items-center justify-center"
        style={{ transform: "translate3d(0, 0, 0) scale(1)" }}
      >
        <div
          className={preset.containerClass}
          style={isDark ? undefined : { backgroundColor: "#fbfbfb" }}
        >
          <video
            ref={videoRef}
            src="/videos/hero-bg.mp4"
            poster="/videos/posters/hero-bg.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className={preset.videoClass}
            style={isDark ? preset.darkStyle : preset.lightStyle}
          />
        </div>
      </div>

      {/* Soft Outer Edge Vignette */}
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-300"
        style={{
          background: isDark ? preset.darkVignette : preset.lightVignette,
        }}
      />

      {/* Ultra-Subtle Studio Reference Dot Matrix */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: isDark ? 0.06 : 0.05,
          backgroundImage: `radial-gradient(${
            isDark ? "#C3E41D" : "#4a5568"
          } 0.75px, transparent 0.75px)`,
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
};
