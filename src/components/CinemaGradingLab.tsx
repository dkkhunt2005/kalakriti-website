import React, { useState, useRef } from "react";
import { Sparkles, Film } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

interface CinemaGradingLabProps {
  isDark: boolean;
}

export const CinemaGradingLab: React.FC<CinemaGradingLabProps> = ({ isDark }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [activePreset, setActivePreset] = useState<"signature" | "noir" | "radiant">("signature");
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const presets = {
    signature: {
      name: "Signature Commercial",
      desc: "Warm luxury gold tones, deep shadows, and vibrant emerald specular highlights.",
      filter: "contrast(135%) saturate(140%) brightness(105%)",
    },
    noir: {
      name: "Midnight Editorial",
      desc: "Moody cinema contrast, deep blacks, and silver-tone diamond facets.",
      filter: "contrast(150%) saturate(60%) brightness(95%)",
    },
    radiant: {
      name: "Radiant Prism",
      desc: "Ultra-crisp macro clarity with high dynamic range and vibrant color bounce.",
      filter: "contrast(125%) saturate(160%) brightness(110%) hue-rotate(10deg)",
    },
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const percentage = (x / rect.width) * 100;
    setSliderPos(percentage);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePosition(e.clientX);
  };

  return (
    <div className="mt-16 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono tracking-wider border mb-3 ${
          isDark
            ? "bg-[#C3E41D]/10 text-[#C3E41D] border-[#C3E41D]/30"
            : "bg-[#4d7200]/10 text-[#3f5c00] border-[#4d7200]/30 font-bold"
        }`}>
          <Film className="w-3.5 h-3.5" />
          <span>INTERACTIVE COLOR LAB (रंग और छाया)</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-extrabold font-mono tracking-tight">
          TEST OUR <span className={isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}>CINEMATIC GRADING</span>
        </h3>
        <p className={`text-xs sm:text-sm mt-2 max-w-xl mx-auto ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
          Slide to see how KalaKriti transforms flat camera footage into broadcast-ready luxury commercial frames.
        </p>
      </div>

      {/* Preset Selectors */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
        {(Object.keys(presets) as Array<keyof typeof presets>).map((key) => (
          <MagneticButton key={key} strength={0.2}>
            <button
              type="button"
              onClick={() => setActivePreset(key)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                activePreset === key
                  ? isDark
                    ? "bg-[#C3E41D] text-black font-bold shadow-md shadow-[#C3E41D]/30 scale-105"
                    : "bg-[#4d7200] text-white font-bold shadow-md shadow-[#4d7200]/25 scale-105"
                  : isDark
                  ? "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                  : "bg-zinc-100 text-zinc-600 hover:text-black border border-zinc-200"
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>{presets[key].name}</span>
            </button>
          </MagneticButton>
        ))}
      </div>

      {/* Interactive Drag Split Screen Viewport */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerMove={handlePointerMove}
        className={`relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-3xl overflow-hidden cursor-ew-resize select-none border-2 shadow-2xl touch-none ${
          isDark ? "border-zinc-800 shadow-black/80" : "border-zinc-300 shadow-zinc-400/40"
        }`}
      >
        {/* Right Base Image: RAW LOG FLAT FOOTAGE (unprocessed flat gray cinema log) */}
        <div className="absolute inset-0 w-full h-full bg-zinc-900">
          <img
            src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1600&auto=format&fit=crop"
            alt="Raw Flat Cinema Log"
            className="w-full h-full object-cover grayscale contrast-75 brightness-110"
            draggable={false}
          />
          {/* RAW Badge */}
          <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-md bg-black/80 text-zinc-300 font-mono text-[10px] tracking-wider border border-white/10 backdrop-blur-md">
            RAW CAMERA LOG (FLAT)
          </div>
        </div>

        {/* Left Clipped Image: KALAKRITI MASTER COLOR GRADE */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden transition-none"
          style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
        >
          <img
            src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1600&auto=format&fit=crop"
            alt="KalaKriti Master Grade"
            className="w-full h-full object-cover transition-all duration-300"
            style={{ filter: presets[activePreset].filter }}
            draggable={false}
          />
          {/* Graded Badge */}
          <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-md bg-black/85 text-[#C3E41D] font-mono text-[10px] font-bold tracking-wider border border-[#C3E41D]/40 backdrop-blur-md shadow-lg shadow-[#C3E41D]/20">
            KALAKRITI MASTER GRADE ({presets[activePreset].name.toUpperCase()})
          </div>
        </div>

        {/* Draggable Divider Handle Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-[#C3E41D] shadow-[0_0_15px_#C3E41D] z-30 pointer-events-none transition-none"
          style={{ left: `${sliderPos}%` }}
        >
          {/* Central Handle Button */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black border-2 border-[#C3E41D] flex items-center justify-center text-[#C3E41D] shadow-xl text-xs font-mono font-bold">
            ‹ ›
          </div>
        </div>

        {/* Bottom Film Telemetry Overlay */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C3E41D] animate-ping" />
            <span>4K PRORES 4444 XQ</span>
          </div>
          <span className="hidden sm:inline-block">COLOR SPACE: ACEScc • 16-BIT DEPTH</span>
          <span className="text-[#C3E41D]">DRAG TO INSPECT ({sliderPos.toFixed(0)}%)</span>
        </div>
      </div>

      {/* Preset Explanation */}
      <p className={`text-xs text-center font-mono mt-3 ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
        " {presets[activePreset].desc} "
      </p>
    </div>
  );
};
