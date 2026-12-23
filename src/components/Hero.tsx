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
  const targetRef = useRef({ x: 0, y: 0, px: 0, py: 0, active: false });
  const currentRef = useRef({ x: 0, y: 0, px: 0, py: 0, initialized: false });
  const touchSweepTimerRef = useRef<number | null>(null);
  const [irisActive, setIrisActive] = useState(false);
  const [mobileScanActive, setMobileScanActive] = useState(false);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      if (touchSweepTimerRef.current !== null) {
        window.clearTimeout(touchSweepTimerRef.current);
      }
    };
  }, []);

  const stepOpticalLoop = () => {
    const el = wordmarkRef.current;
    if (!el) {
      rafRef.current = null;
      return;
    }

    const t = targetRef.current;
    const c = currentRef.current;

    if (!c.initialized) {
      c.x = t.x;
      c.y = t.y;
      c.px = t.px;
      c.py = t.py;
      c.initialized = true;
    } else {
      const ease = 0.16;
      c.x += (t.x - c.x) * ease;
      c.y += (t.y - c.y) * ease;
      c.px += (t.px - c.px) * ease;
      c.py += (t.py - c.py) * ease;
    }

    el.style.setProperty("--lx", `${c.x.toFixed(1)}px`);
    el.style.setProperty("--ly", `${c.y.toFixed(1)}px`);
    el.style.setProperty("--px", c.px.toFixed(3));
    el.style.setProperty("--py", c.py.toFixed(3));

    const settled =
      !t.active &&
      Math.abs(t.x - c.x) < 0.3 &&
      Math.abs(t.y - c.y) < 0.3 &&
      Math.abs(t.px - c.px) < 0.004 &&
      Math.abs(t.py - c.py) < 0.004;

    if (settled) {
      rafRef.current = null;
      return;
    }

    rafRef.current = requestAnimationFrame(stepOpticalLoop);
  };

  const updateOpticalCoordinates = (clientX: number, clientY: number) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const px = rect.width > 0 ? (x / rect.width - 0.5) * 2 : 0;
    const py = rect.height > 0 ? (y / rect.height - 0.5) * 2 : 0;

    targetRef.current = { x, y, px, py, active: true };
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(stepOpticalLoop);
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    updateOpticalCoordinates(e.clientX, e.clientY);
    setIrisActive(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    updateOpticalCoordinates(e.clientX, e.clientY);
    if (!irisActive) setIrisActive(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    setIrisActive(false);
    targetRef.current.active = false;
    targetRef.current.px = 0;
    targetRef.current.py = 0;
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(stepOpticalLoop);
    }
  };

  // On touch screens (mobile/tablet), tapping triggers a clean horizontal X-Ray scan sweep across KALA KRITI
  const handleTouchTap = () => {
    if (!window.matchMedia("(hover: none)").matches) return;
    setMobileScanActive(true);
    if (touchSweepTimerRef.current !== null) {
      window.clearTimeout(touchSweepTimerRef.current);
    }
    touchSweepTimerRef.current = window.setTimeout(() => {
      setMobileScanActive(false);
    }, 1800);
  };

  // Fluid single-line sizing guaranteed to keep "KALAKRITI" cleanly on one line from 320px to 1600px+
  const displayWordClass =
    "font-bold text-[clamp(2.55rem,13.6vw,10.75rem)] leading-[0.82] tracking-tighter uppercase whitespace-nowrap block text-center";

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-24 pb-8 sm:pb-12 overflow-hidden"
    >
      {/* Semantic Primary Landmark Heading */}
      <h1 className="sr-only">
        KalaKriti — Film Making, Advertising &amp; Designing Studio
      </h1>

      {/* Interactive Particle Shader */}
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
          className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-sm font-medium border transition-all duration-300 hover:scale-105 ${
            isDark
              ? "bg-zinc-900/80 border-zinc-800 text-zinc-300 shadow-lg shadow-black/40"
              : "bg-white/95 border-zinc-300/90 text-zinc-800 shadow-sm"
          }`}
        >
          <Sparkles
            className={`w-3.5 h-3.5 flex-shrink-0 animate-spin ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
            }`}
            style={{ animationDuration: "8s" }}
            aria-hidden="true"
          />
          <span className="whitespace-nowrap">Film Making • Advertising • Designing</span>
          <span
            aria-hidden="true"
            className={`hidden sm:inline-block w-1.5 h-1.5 rounded-full ${
              isDark ? "bg-[#C3E41D]" : "bg-[#4d7200]"
            }`}
          />
          <span
            className={`hidden sm:inline font-mono text-xs font-bold ${
              isDark ? "text-[#C3E41D]" : "text-[#436200]"
            }`}
          >
            <ScrambleText text="SOCH SE SCREEN TAK" />
          </span>
        </div>
      </div>

      {/* Centered KALAKRITI Single-Line Display Wordmark — Locked to exact 50vh to align concentrically with ScrollZoomBackground */}
      <div className="pointer-events-none absolute inset-0 px-3 sm:px-6 z-10 flex items-center justify-center">
        <div
          ref={wordmarkRef}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleTouchTap}
          className="pointer-events-auto relative max-w-7xl mx-auto flex flex-col items-center justify-center select-none cursor-crosshair touch-pan-y"
          style={
            {
              "--lx": "50%",
              "--ly": "50%",
              "--px": "0",
              "--py": "0",
            } as React.CSSProperties
          }
        >
          {/* Ambient Soft Radial Glow Halo following cursor (Zero hard edges or boxes) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none hidden md:block absolute rounded-full blur-3xl transition-opacity duration-500 ${
              irisActive ? "opacity-100" : "opacity-0"
            }`}
            style={{
              width: "clamp(240px, 28vw, 380px)",
              height: "clamp(240px, 28vw, 380px)",
              left: "var(--lx)",
              top: "var(--ly)",
              transform: "translate3d(-50%, -50%, 0)",
              background: isDark
                ? "radial-gradient(circle, rgba(195,228,29,0.22) 0%, rgba(195,228,29,0.06) 45%, transparent 72%)"
                : "radial-gradient(circle, rgba(77,114,0,0.16) 0%, rgba(77,114,0,0.04) 45%, transparent 72%)",
            }}
          />

          {/* Shared 3D Tilt Wrapper ensures Base and X-Ray Strokes stay pixel-locked cleanly */}
          <div
            className="optical-tilt-target relative flex items-center justify-center py-8 sm:py-14 px-4 sm:px-10 transition-transform duration-200 ease-out"
            style={{
              fontFamily: "'Fira Code', monospace",
              transform: irisActive
                ? "perspective(1000px) rotateX(calc(var(--py) * -4deg)) rotateY(calc(var(--px) * 5deg))"
                : "perspective(1000px) rotateX(0deg) rotateY(0deg)",
            }}
          >
            {/* Layer 1: Primary Single-Line Display Wordmark (gently dissolves under cursor halo) */}
            <div
              className={`relative z-0 flex items-center justify-center transition-opacity duration-500 ${
                mobileScanActive ? "opacity-15 md:opacity-100" : "opacity-100"
              }`}
              style={{
                color: isDark ? "#C3E41D" : "#4d7200",
                textShadow: isDark
                  ? "0 0 50px rgba(195, 228, 29, 0.25)"
                  : "0 4px 24px rgba(77, 114, 0, 0.16)",
                WebkitMaskImage: irisActive
                  ? "radial-gradient(circle 185px at var(--lx) var(--ly), rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.45) 52%, #000 88%)"
                  : undefined,
                maskImage: irisActive
                  ? "radial-gradient(circle 185px at var(--lx) var(--ly), rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.45) 52%, #000 88%)"
                  : undefined,
              }}
            >
              <span className={displayWordClass}>KALAKRITI</span>
            </div>

            {/* Layer 2A: Seamless Transparent Wireframe + Chromatic Aura Reveal (NO rectangle background!) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:flex items-center justify-center absolute inset-0 z-10 transition-opacity duration-300 ease-out"
              style={{
                opacity: irisActive ? 1 : 0,
                WebkitMaskImage: irisActive
                  ? "radial-gradient(circle 195px at var(--lx) var(--ly), #000 0%, rgba(0,0,0,0.85) 45%, transparent 82%)"
                  : "radial-gradient(circle 0px at 50% 50%, #000 0%, transparent 100%)",
                maskImage: irisActive
                  ? "radial-gradient(circle 195px at var(--lx) var(--ly), #000 0%, rgba(0,0,0,0.85) 45%, transparent 82%)"
                  : "radial-gradient(circle 0px at 50% 50%, #000 0%, transparent 100%)",
              }}
            >
              {/* Soft Devanagari Calligraphy Whisper inside Light Halo */}
              <div
                className={`absolute inset-0 flex items-center justify-center font-hindi text-6xl md:text-8xl font-bold tracking-widest pointer-events-none ${
                  isDark ? "text-[#C3E41D]/20" : "text-[#4d7200]/20"
                }`}
                style={{
                  transform:
                    "translate3d(calc(var(--px) * -10px), calc(var(--py) * -10px), 0)",
                }}
              >
                कलाकृति
              </div>

              {/* Chromatic Cyan Prism Shift */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: "translate3d(calc(var(--px) * -5px), calc(var(--py) * -3px), 0)",
                }}
              >
                <span className={`${displayWordClass} hero-chromatic-cyan`}>KALAKRITI</span>
              </div>

              {/* Chromatic Amber Prism Shift */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transform: "translate3d(calc(var(--px) * 5px), calc(var(--py) * 3px), 0)",
                }}
              >
                <span className={`${displayWordClass} hero-chromatic-amber`}>KALAKRITI</span>
              </div>

              {/* Pixel-Exact Hollow Wireframe Strokes */}
              <div className="relative flex items-center justify-center">
                <span
                  className={`${displayWordClass} ${
                    isDark ? "hero-wireframe-dark" : "hero-wireframe-light"
                  }`}
                >
                  KALAKRITI
                </span>
              </div>
            </div>

            {/* Layer 2B: Mobile Clean Transparent Wireframe Reveal (no box!) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none md:hidden flex items-center justify-center absolute inset-0 z-10 transition-opacity duration-500 ${
                mobileScanActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className={`absolute inset-0 flex items-center justify-center font-hindi text-4xl font-bold tracking-widest ${
                  isDark ? "text-[#C3E41D]/20" : "text-[#4d7200]/20"
                }`}
              >
                कलाकृति
              </div>
              <span
                className={`${displayWordClass} ${
                  isDark ? "hero-wireframe-dark" : "hero-wireframe-light"
                }`}
              >
                KALAKRITI
              </span>
            </div>
          </div>

          {/* Layer 3: Minimal Hairline Spotlight Halo Ring (zero boxy badge or clipping) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none hidden md:block absolute z-20 rounded-full transition-opacity duration-300 ${
              irisActive ? "opacity-100" : "opacity-0"
            }`}
            style={{
              width: "clamp(200px, 22vw, 300px)",
              height: "clamp(200px, 22vw, 300px)",
              left: "var(--lx)",
              top: "var(--ly)",
              transform: "translate3d(-50%, -50%, 0)",
            }}
          >
            <div
              className={`w-full h-full rounded-full border animate-spin ${
                isDark
                  ? "border-[#C3E41D]/45 shadow-[0_0_40px_rgba(195,228,29,0.18)]"
                  : "border-[#4d7200]/45 shadow-[0_0_30px_rgba(77,114,0,0.15)]"
              }`}
              style={{ animationDuration: "20s", borderStyle: "dashed" }}
            />
          </div>
        </div>

        {/* Interactive Discovery Micro-Cue (pinned below 50vh wordmark without shifting center) */}
        <div
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 top-[calc(50%+clamp(2.3rem,6.5vw,5.1rem))] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] whitespace-nowrap transition-opacity duration-300 ${
            irisActive || mobileScanActive
              ? isDark
                ? "text-[#C3E41D]"
                : "text-[#4d7200] font-bold"
              : "text-neutral-500"
          }`}
        >
          <span className="hidden md:inline">
            {irisActive ? "Anamorphic X-Ray Active • कलाकृति" : "Hover letters to engage optical lens"}
          </span>
          <span className="md:hidden">
            {mobileScanActive ? "X-Ray Blueprint Active • कलाकृति" : "Tap letters for X-Ray reveal"}
          </span>
        </div>
      </div>

      {/* Tagline & Hindi Motto */}
      <div className="w-full px-6 flex flex-col items-center gap-3 relative z-10 mt-auto">
        <div className="max-w-2xl text-center">
          <BlurText
            text="Crafting Visual Identities & Cinematic Storytelling."
            delay={90}
            animateBy="words"
            direction="top"
            className={`text-base sm:text-xl md:text-2xl font-light text-center transition-colors duration-300 ${
              isDark ? "text-neutral-300" : "text-neutral-700"
            }`}
            style={{ fontFamily: "'Antic', sans-serif" }}
          />
        </div>

        <p
          className={`text-xs sm:text-sm font-hindi font-medium tracking-wide text-center transition-colors duration-300 ${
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
