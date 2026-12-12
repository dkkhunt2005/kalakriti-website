import React, { useRef, useState, useEffect } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { BlurText } from "./BlurText";
import { HeroShader } from "./HeroShader";
import { ScrambleText } from "./ScrambleText";
import { MagneticButton } from "./MagneticButton";

interface HeroProps {
  isDark: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isDark }) => {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const coordsRef = useRef({ x: 0, y: 0, px: 0, py: 0 });
  const [irisActive, setIrisActive] = useState(false);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const updateOpticalCoordinates = (clientX: number, clientY: number) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const px = rect.width > 0 ? ((x / rect.width) - 0.5) * 2 : 0;
    const py = rect.height > 0 ? ((y / rect.height) - 0.5) * 2 : 0;

    coordsRef.current = { x, y, px, py };

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (!wordmarkRef.current) return;
        const { x: lx, y: ly, px: nx, py: ny } = coordsRef.current;
        wordmarkRef.current.style.setProperty("--lx", `${lx.toFixed(1)}px`);
        wordmarkRef.current.style.setProperty("--ly", `${ly.toFixed(1)}px`);
        wordmarkRef.current.style.setProperty("--px", nx.toFixed(3));
        wordmarkRef.current.style.setProperty("--py", ny.toFixed(3));
      });
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    updateOpticalCoordinates(e.clientX, e.clientY);
    setIrisActive(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      updateOpticalCoordinates(e.clientX, e.clientY);
      if (!irisActive) setIrisActive(true);
    } else if (irisActive) {
      updateOpticalCoordinates(e.clientX, e.clientY);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    setIrisActive(false);
    if (wordmarkRef.current) {
      wordmarkRef.current.style.setProperty("--px", "0");
      wordmarkRef.current.style.setProperty("--py", "0");
    }
  };

  const handleTouchTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(hover: none)").matches) {
      updateOpticalCoordinates(e.clientX, e.clientY);
      setIrisActive((prev) => !prev);
    }
  };

  const displaySizeClasses =
    "font-bold text-[68px] min-[400px]:text-[84px] sm:text-[145px] md:text-[190px] lg:text-[230px] xl:text-[265px] leading-[0.82] tracking-tighter uppercase justify-center whitespace-nowrap";

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 sm:pb-12 overflow-hidden"
    >
      {/* Semantic Primary Landmark Heading */}
      <h1 className="sr-only">
        KalaKriti — Film Making, Advertising &amp; Designing Studio
      </h1>

      {/* Interactive WebGL Liquid Shader (auto-pauses on scroll for 0% GPU load) */}
      <HeroShader isDark={isDark} />

      {/* Cinema Viewfinder HUD - Corner Overlays */}
      <div
        className={`absolute top-24 left-6 hidden md:flex items-center gap-2 text-[10px] font-mono tracking-widest z-10 select-none ${
          isDark ? "text-[#C3E41D]/70" : "text-zinc-600 font-semibold"
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
        <span className="text-red-500 font-bold">REC ●</span>
        <span>4K RAW • 24 FPS</span>
      </div>

      <div className="absolute top-24 right-6 hidden md:flex items-center gap-3 text-[10px] font-mono tracking-widest text-zinc-400 z-10 select-none">
        <span className={isDark ? "text-zinc-400" : "text-zinc-600"}>SHUTTER 1/48</span>
        <span>•</span>
        <span className={isDark ? "text-zinc-400" : "text-zinc-600"}>ISO 800</span>
        <span>•</span>
        <span className={`font-bold ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
          F/1.4
        </span>
      </div>

      {/* Top Banner Accent */}
      <div className="w-full flex justify-center pt-2 sm:pt-4 px-4 z-10">
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all duration-300 hover:scale-105 ${
            isDark
              ? "bg-zinc-900/80 border-zinc-800 text-zinc-300 shadow-lg shadow-black/40"
              : "bg-white/95 border-zinc-300/90 text-zinc-800 shadow-sm"
          }`}
        >
          <Sparkles
            className={`w-3.5 h-3.5 animate-spin ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}
            style={{ animationDuration: "8s" }}
            aria-hidden="true"
          />
          <span>Film Making • Advertising • Designing</span>
          <span
            aria-hidden="true"
            className={`w-1.5 h-1.5 rounded-full ${isDark ? "bg-[#C3E41D]" : "bg-[#4d7200]"}`}
          />
          <span
            className={`font-mono text-xs font-bold ${
              isDark ? "text-[#C3E41D]" : "text-[#436200]"
            }`}
          >
            <ScrambleText text="SOCH SE SCREEN TAK" />
          </span>
        </div>
      </div>

      {/* Centered KALA KRITI Display Wordmark with Optical Anamorphic Iris Hover */}
      <div className="my-auto w-full px-4 relative z-10 flex flex-col items-center">
        <div
          ref={wordmarkRef}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleTouchTap}
          className="relative max-w-7xl mx-auto flex flex-col items-center justify-center select-none cursor-crosshair py-4 px-6 sm:px-10 rounded-3xl overflow-hidden touch-pan-y"
          style={
            {
              "--lx": "50%",
              "--ly": "50%",
              "--px": "0",
              "--py": "0",
            } as React.CSSProperties
          }
        >
          {/* Ambient Mobile Optical Scan Beam (visible on touch devices when iris is closed) */}
          {!irisActive && (
            <div
              aria-hidden="true"
              className={`mobile-hero-sweep pointer-events-none hidden [@media(hover:none)]:block absolute inset-x-0 top-0 h-20 opacity-0 z-10 ${
                isDark
                  ? "bg-gradient-to-b from-transparent via-[#C3E41D]/20 to-transparent"
                  : "bg-gradient-to-b from-transparent via-[#4d7200]/15 to-transparent"
              }`}
            />
          )}
          {/* Layer 1: Solid Brand Typography with subtle 3D optical tilt */}
          <div
            className="optical-tilt-target relative z-0 flex flex-col items-center justify-center transition-transform duration-200 ease-out"
            style={{
              transform: irisActive
                ? "perspective(1000px) rotateX(calc(var(--py) * -4deg)) rotateY(calc(var(--px) * 5deg))"
                : "perspective(1000px) rotateX(0deg) rotateY(0deg)",
            }}
          >
            <BlurText
              text="KALA"
              delay={80}
              animateBy="letters"
              direction="top"
              className={displaySizeClasses}
              style={{
                color: isDark ? "#C3E41D" : "#4d7200",
                fontFamily: "'Fira Code', monospace",
                textShadow: isDark
                  ? "0 0 50px rgba(195, 228, 29, 0.25)"
                  : "0 4px 24px rgba(77, 114, 0, 0.16)",
              }}
            />
            <BlurText
              text="KRITI"
              delay={80}
              animateBy="letters"
              direction="top"
              className={displaySizeClasses}
              style={{
                color: isDark ? "#C3E41D" : "#4d7200",
                fontFamily: "'Fira Code', monospace",
                textShadow: isDark
                  ? "0 0 50px rgba(195, 228, 29, 0.25)"
                  : "0 4px 24px rgba(77, 114, 0, 0.16)",
              }}
            />
          </div>

          {/* Layer 2: Optical Director's Iris X-Ray Reveal (Clipped to cursor circle) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center rounded-3xl overflow-hidden transition-[clip-path,opacity] duration-300 ease-out"
            style={{
              backgroundColor: isDark ? "#050608" : "#fbfbfb",
              clipPath: irisActive
                ? "circle(clamp(105px, 16vw, 175px) at var(--lx) var(--ly))"
                : "circle(0px at var(--lx) var(--ly))",
              opacity: irisActive ? 1 : 0,
            }}
          >
            {/* Precision Studio Blueprint Grid inside Lens */}
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage: isDark
                  ? "linear-gradient(to right, rgba(195,228,29,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(195,228,29,0.12) 1px, transparent 1px)"
                  : "linear-gradient(to right, rgba(77,114,0,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(77,114,0,0.12) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Hidden Devanagari Calligraphy Layer revealed ONLY inside Lens */}
            <div
              className={`absolute inset-0 flex items-center justify-center font-hindi text-4xl sm:text-6xl md:text-7xl font-bold tracking-widest pointer-events-none ${
                isDark ? "text-[#C3E41D]/20" : "text-[#4d7200]/20"
              }`}
              style={{
                transform:
                  "translate3d(calc(var(--px) * -10px), calc(var(--py) * -10px), 0)",
              }}
            >
              कलाकृति
            </div>

            {/* Chromatic Aberration Offset Layer (Cyan) */}
            <div
              className="optical-tilt-target absolute inset-0 flex flex-col items-center justify-center"
              style={{
                fontFamily: "'Fira Code', monospace",
                transform:
                  "translate3d(calc(var(--px) * -6px), calc(var(--py) * -4px), 0) perspective(1000px) rotateX(calc(var(--py) * -4deg)) rotateY(calc(var(--px) * 5deg))",
              }}
            >
              <span className={`inline-flex flex-wrap ${displaySizeClasses} hero-chromatic-cyan`}>KALA</span>
              <span className={`inline-flex flex-wrap ${displaySizeClasses} hero-chromatic-cyan`}>KRITI</span>
            </div>

            {/* Chromatic Aberration Offset Layer (Amber) */}
            <div
              className="optical-tilt-target absolute inset-0 flex flex-col items-center justify-center"
              style={{
                fontFamily: "'Fira Code', monospace",
                transform:
                  "translate3d(calc(var(--px) * 6px), calc(var(--py) * 4px), 0) perspective(1000px) rotateX(calc(var(--py) * -4deg)) rotateY(calc(var(--px) * 5deg))",
              }}
            >
              <span className={`inline-flex flex-wrap ${displaySizeClasses} hero-chromatic-amber`}>KALA</span>
              <span className={`inline-flex flex-wrap ${displaySizeClasses} hero-chromatic-amber`}>KRITI</span>
            </div>

            {/* Crisp Hollow Optical Wireframe Stroke */}
            <div
              className="optical-tilt-target relative flex flex-col items-center justify-center"
              style={{
                fontFamily: "'Fira Code', monospace",
                transform:
                  "perspective(1000px) rotateX(calc(var(--py) * -4deg)) rotateY(calc(var(--px) * 5deg))",
              }}
            >
              <span
                className={`inline-flex flex-wrap ${displaySizeClasses} ${
                  isDark ? "hero-wireframe-dark" : "hero-wireframe-light"
                }`}
              >
                KALA
              </span>
              <span
                className={`inline-flex flex-wrap ${displaySizeClasses} ${
                  isDark ? "hero-wireframe-dark" : "hero-wireframe-light"
                }`}
              >
                KRITI
              </span>
            </div>
          </div>

          {/* Layer 3: Rotating Cinema Prime Lens Bezel Tracking Cursor */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute z-20 rounded-full transition-opacity duration-200 ${
              irisActive ? "opacity-100" : "opacity-0"
            }`}
            style={{
              width: "clamp(210px, 32vw, 350px)",
              height: "clamp(210px, 32vw, 350px)",
              left: "var(--lx)",
              top: "var(--ly)",
              transform: "translate3d(-50%, -50%, 0)",
            }}
          >
            {/* Outer rotating dashed optical ring */}
            <div
              className={`w-full h-full rounded-full border border-dashed animate-spin ${
                isDark
                  ? "border-[#C3E41D]/70 shadow-[0_0_30px_rgba(195,228,29,0.25)]"
                  : "border-[#4d7200]/70 shadow-[0_0_25px_rgba(77,114,0,0.2)]"
              }`}
              style={{ animationDuration: "16s" }}
            />
            {/* Optical Crosshair Ticks */}
            <div
              className={`absolute inset-3 rounded-full border ${
                isDark ? "border-white/15" : "border-black/15"
              }`}
            />
            <div
              className={`absolute -bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-widest uppercase whitespace-nowrap shadow-lg border ${
                isDark
                  ? "bg-black/95 text-[#C3E41D] border-[#C3E41D]/50"
                  : "bg-white/95 text-[#4d7200] border-[#4d7200]/50"
              }`}
            >
              50MM IRIS • कलाकृति
            </div>
          </div>
        </div>

        {/* Interactive Discovery Micro-Cue */}
        <div
          className={`mt-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] transition-opacity duration-300 ${
            irisActive
              ? isDark
                ? "text-[#C3E41D]"
                : "text-[#4d7200] font-bold"
              : isDark
              ? "text-neutral-500"
              : "text-neutral-500"
          }`}
        >
          <span className="hidden md:inline">
            {irisActive ? "Anamorphic X-Ray Active • कलाकृति" : "Hover letters to engage optical lens"}
          </span>
          <span className="md:hidden">
            {irisActive ? "Anamorphic X-Ray Active • कलाकृति" : "Tap letters to engage optical lens"}
          </span>
        </div>
      </div>

      {/* Tagline & Hindi Motto */}
      <div className="w-full px-6 flex flex-col items-center gap-3 relative z-10">
        <div className="max-w-2xl text-center">
          <BlurText
            text="Crafting Visual Identities & Cinematic Storytelling."
            delay={120}
            animateBy="words"
            direction="top"
            className={`text-base sm:text-xl md:text-2xl font-light text-center transition-colors duration-300 ${
              isDark ? "text-neutral-300" : "text-neutral-700"
            }`}
            style={{ fontFamily: "'Antic', sans-serif" }}
          />
        </div>

        <p
          className={`text-xs sm:text-sm font-hindi font-medium tracking-wide transition-colors duration-300 ${
            isDark ? "text-[#C3E41D]" : "text-[#3f5c00] font-semibold"
          }`}
        >
          &quot; हर BRAND की एक पहचान होती है, उसे सही तरह दिखाना ज़रूरी है। &quot;
        </p>

        {/* Magnetic Scroll Indicator */}
        <MagneticButton strength={0.4}>
          <a
            href="#vision"
            className="mt-4 p-2 rounded-full hover:bg-neutral-500/10 transition-colors animate-bounce"
            aria-label="Scroll to Vision section"
          >
            <ChevronDown
              className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-300 ${
                isDark
                  ? "text-neutral-400 hover:text-[#C3E41D]"
                  : "text-neutral-600 hover:text-[#4d7200]"
              }`}
            />
          </a>
        </MagneticButton>
      </div>
    </section>
  );
};
