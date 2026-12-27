import React from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { BlurText } from "./BlurText";
import { HeroShader } from "./HeroShader";
import { ScrambleText } from "./ScrambleText";
import { MagneticButton } from "./MagneticButton";

interface HeroProps {
  isDark: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isDark }) => {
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
