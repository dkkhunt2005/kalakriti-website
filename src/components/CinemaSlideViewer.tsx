import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { gsap } from "gsap";

export interface SlideItem {
  image: string;
  caption?: string;
}

interface CinemaSlideViewerProps {
  items: SlideItem[];
  activeIndex: number;
  onIndexChange: (nextIndex: number) => void;
}

/**
 * High-clarity GSAP Cinema Depth + Cross-Zoom Dissolve slider.
 * Renders native full-DPI <img> elements with zero WebGL softening or cropping.
 */
export const CinemaSlideViewer: React.FC<CinemaSlideViewerProps> = ({
  items,
  activeIndex,
  onIndexChange,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const currentImgRef = useRef<HTMLDivElement>(null);
  const outgoingImgRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);

  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const prevIndexRef = useRef<number>(activeIndex);
  const dirRef = useRef<1 | -1>(1);
  const dragRef = useRef({
    tracking: false,
    dragging: false,
    startX: 0,
    startY: 0,
    dx: 0,
  });

  const safeIndex =
    items.length > 0 ? Math.max(0, Math.min(activeIndex, items.length - 1)) : 0;

  const goStep = (dir: 1 | -1) => {
    if (items.length <= 1) return;
    dirRef.current = dir;
    const next = (safeIndex + dir + items.length) % items.length;
    onIndexChange(next);
  };

  // Preload adjacent neighbor slides for instant zero-lag transitions
  useEffect(() => {
    if (items.length <= 1) return;
    const prevIdx = (safeIndex - 1 + items.length) % items.length;
    const nextIdx = (safeIndex + 1) % items.length;
    [prevIdx, nextIdx].forEach((idx) => {
      const preload = new Image();
      preload.src = items[idx].image;
    });
  }, [items, safeIndex]);

  // Trigger GSAP Cinema Cross-Zoom & Depth Glide whenever activeIndex changes
  useEffect(() => {
    const prev = prevIndexRef.current;
    if (prev === safeIndex) return;

    // Infer shortest swipe direction if changed via thumbnail click
    let dir: 1 | -1 = safeIndex > prev ? 1 : -1;
    if (prev === items.length - 1 && safeIndex === 0) dir = 1;
    if (prev === 0 && safeIndex === items.length - 1) dir = -1;
    if (Math.abs(safeIndex - prev) === 1 && dirRef.current) {
      dir = dirRef.current;
    }

    prevIndexRef.current = safeIndex;
    setOutgoingIndex(prev);

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const currentEl = currentImgRef.current;
    const outgoingEl = outgoingImgRef.current;
    const sweepEl = sweepRef.current;

    if (currentEl) {
      gsap.killTweensOf(currentEl);
      if (reducedMotion) {
        gsap.fromTo(currentEl, { opacity: 0 }, { opacity: 1, duration: 0.2 });
      } else {
        gsap.fromTo(
          currentEl,
          {
            opacity: 0,
            xPercent: dir * 16,
            scale: 1.045,
            clipPath:
              dir > 0
                ? "inset(0% 0% 0% 18% round 12px)"
                : "inset(0% 18% 0% 0% round 12px)",
          },
          {
            opacity: 1,
            xPercent: 0,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            duration: 0.56,
            ease: "power3.out",
            clearProps: "clipPath,transform",
          }
        );
      }
    }

    if (outgoingEl && !reducedMotion) {
      gsap.killTweensOf(outgoingEl);
      gsap.fromTo(
        outgoingEl,
        { opacity: 1, xPercent: 0, scale: 1 },
        {
          opacity: 0,
          xPercent: -dir * 12,
          scale: 0.93,
          duration: 0.46,
          ease: "power2.out",
          onComplete: () => setOutgoingIndex(null),
        }
      );
    } else {
      setOutgoingIndex(null);
    }

    if (sweepEl && !reducedMotion) {
      gsap.killTweensOf(sweepEl);
      gsap.fromTo(
        sweepEl,
        { opacity: 0, xPercent: dir > 0 ? -65 : 65 },
        {
          opacity: 0.35,
          xPercent: dir > 0 ? 65 : -65,
          duration: 0.52,
          ease: "power2.out",
          onComplete: () => {
            gsap.set(sweepEl, { opacity: 0 });
          },
        }
      );
    }
  }, [safeIndex, items.length]);

  // Tactile horizontal swipe / drag support
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (items.length <= 1) return;
    if ((e.target as HTMLElement).closest("button")) return;
    dragRef.current = {
      tracking: true,
      dragging: false,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.tracking) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;

    if (!dragRef.current.dragging) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        dragRef.current.tracking = false;
        return;
      }
      dragRef.current.dragging = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on unsupported touch devices
      }
    }

    dragRef.current.dx = dx;
    if (currentImgRef.current) {
      const clampedX = Math.max(-140, Math.min(140, dx * 0.45));
      gsap.set(currentImgRef.current, {
        x: clampedX,
        scale: 1 - Math.min(0.03, Math.abs(clampedX) * 0.0002),
      });
    }
  };

  const finishDrag = () => {
    if (!dragRef.current.tracking && !dragRef.current.dragging) return;
    const wasDragging = dragRef.current.dragging;
    const dx = dragRef.current.dx;
    dragRef.current.tracking = false;
    dragRef.current.dragging = false;
    dragRef.current.dx = 0;

    if (!wasDragging) return;
    if (Math.abs(dx) > 42) {
      if (currentImgRef.current) {
        gsap.set(currentImgRef.current, { x: 0, scale: 1 });
      }
      goStep(dx < 0 ? 1 : -1);
    } else if (currentImgRef.current) {
      gsap.to(currentImgRef.current, {
        x: 0,
        scale: 1,
        duration: 0.32,
        ease: "power3.out",
      });
    }
  };

  const currentSlide = items[safeIndex];
  const outgoingSlide = outgoingIndex !== null ? items[outgoingIndex] : null;

  return (
    <div
      ref={stageRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Project slides"
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goStep(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          goStep(-1);
        }
      }}
      className="relative w-full h-full bg-zinc-950 select-none overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-[#C3E41D]"
    >
      {/* Outgoing Slide (Recedes softly into depth) */}
      {outgoingSlide && (
        <div
          ref={outgoingImgRef}
          aria-hidden="true"
          className="absolute inset-2 sm:inset-4 flex items-center justify-center pointer-events-none will-change-transform"
        >
          <img
            src={outgoingSlide.image}
            alt=""
            draggable={false}
            className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}

      {/* Incoming Active Slide (Full-DPI crystal clarity + subtle depth glide) */}
      {currentSlide && (
        <div
          ref={currentImgRef}
          className="absolute inset-2 sm:inset-4 flex items-center justify-center will-change-transform"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.caption ?? `Slide ${safeIndex + 1}`}
            draggable={false}
            className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl shadow-[0_18px_50px_rgba(0,0,0,0.85)]"
          />
        </div>
      )}

      {/* Subtle Neon-Lime Optical Light Sweep on Transition */}
      <div
        ref={sweepRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-1/2 opacity-0"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(195,228,29,0.22) 50%, transparent 100%)",
          filter: "blur(28px)",
        }}
      />

      {/* Single Clean Prev / Next Slide Arrows */}
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goStep(-1);
            }}
            aria-label="Previous slide"
            className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/75 border border-white/20 text-white hover:border-[#C3E41D] hover:text-[#C3E41D] hover:scale-105 active:scale-95 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goStep(1);
            }}
            aria-label="Next slide"
            className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/75 border border-white/20 text-white hover:border-[#C3E41D] hover:text-[#C3E41D] hover:scale-105 active:scale-95 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}
    </div>
  );
};
