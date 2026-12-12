import React, { useRef, useState, useEffect } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  isDark: boolean;
  spotlightColor?: string;
  enableTilt?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = "",
  isDark = true,
  spotlightColor,
  enableTilt = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [mobileActive, setMobileActive] = useState(false);

  const activeColor = spotlightColor || (isDark ? "rgba(195, 228, 29, 0.14)" : "rgba(77, 114, 0, 0.08)");

  useEffect(() => {
    const isTouchDevice =
      typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
    if (!isTouchDevice || !cardRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setMobileActive(entry.isIntersecting);
      },
      { threshold: 0.65 }
    );

    const node = cardRef.current;
    observer.observe(node);

    return () => {
      observer.unobserve(node);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glowRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Position spotlight flashlight
    glowRef.current.style.opacity = "1";
    glowRef.current.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`;

    // Micro 3D tilt (capped at 4 degrees for subtle luxury feel)
    if (enableTilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3.5;
      const rotateY = ((x - centerX) / centerX) * 3.5;

      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`;
    }
  };

  const handleMouseLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
    if (cardRef.current && enableTilt) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  return (
    <div
      ref={cardRef}
      data-active={mobileActive ? "true" : "false"}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden transition-all duration-300 ease-out will-change-transform ${
        mobileActive
          ? isDark
            ? "shadow-[0_12px_30px_-10px_rgba(195,228,29,0.2)]"
            : "shadow-md"
          : ""
      } ${className}`}
    >
      {/* Spotlight Flashlight overlay (Desktop hover + Mobile centered ambient spotlight) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 w-[400px] h-[400px] rounded-full transition-opacity duration-500 -z-0 ${
          mobileActive ? "opacity-80" : "opacity-0"
        }`}
        style={{
          background: `radial-gradient(circle, ${activeColor} 0%, transparent 70%)`,
          transform: mobileActive ? "translate3d(-40px, -90px, 0)" : undefined,
        }}
      />
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};
