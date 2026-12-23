import { useState, useEffect, useRef } from "react";
import { Sparkles, ArrowRight, Zap } from "lucide-react";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isWarping, setIsWarping] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isWarpingRef = useRef(false);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });

  const statusText =
    progress < 25
      ? "INITIALIZING 3D REALM..."
      : progress < 55
      ? "SYNTHESIZING CREATIVE VISION..."
      : progress < 85
      ? "SOCH SE SCREEN TAK..."
      : "KALAKRITI READY";

  // Loading Counter Animation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          return 100;
        }
        const jump = Math.floor(Math.random() * 4) + 1;
        return Math.min(prev + jump, 100);
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // Clean and direct Enter Transition
  const handleEnter = () => {
    if (isWarpingRef.current) return;
    isWarpingRef.current = true;
    setIsWarping(true);
    setTimeout(() => {
      onComplete();
    }, 220);
  };

  // Smooth zero-re-render 3D pointer tilt (Desktop mouse & Mobile finger spin)
  const updateTargetTilt = (clientX: number, clientY: number, maxDeg: number) => {
    if (isWarpingRef.current) return;
    const width = window.innerWidth || 1;
    const height = window.innerHeight || 1;
    const rotY = (clientX / width - 0.5) * maxDeg;
    const rotX = (clientY / height - 0.5) * -maxDeg;
    targetTiltRef.current.x = rotX;
    targetTiltRef.current.y = rotY;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const maxDeg = e.pointerType === "mouse" ? 32 : 38;
    updateTargetTilt(e.clientX, e.clientY, maxDeg);
  };

  const handlePointerLeave = () => {
    targetTiltRef.current.x = 0;
    targetTiltRef.current.y = 0;
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isWarpingRef.current) return;
    const newRipple = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    };
    setRipples((prev) => [...prev.slice(-3), newRipple]);
  };

  // Combined 60fps Particle Canvas + GPU-composited 3D Stage Inertia Loop (Zero React re-renders on spin)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize, { passive: true });

    const isNarrowMobile = width < 768;
    const particleCount = isNarrowMobile ? 28 : Math.min(Math.floor((width * height) / 18000), 55);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 2.5 + 1,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      radius: Math.random() * 1.8 + 1,
      isLime: Math.random() > 0.4,
    }));

    const render = () => {
      // 1. Interpolate 3D Logo Stage directly on DOM (zero React re-renders, zero lag)
      const cur = currentTiltRef.current;
      const tgt = targetTiltRef.current;
      cur.x += (tgt.x - cur.x) * 0.16;
      cur.y += (tgt.y - cur.y) * 0.16;
      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(1000px) rotateX(${cur.x.toFixed(2)}deg) rotateY(${cur.y.toFixed(2)}deg)`;
      }

      // 2. Fast GPU-friendly canvas draw (no expensive shadowBlur passes)
      ctx.clearRect(0, 0, width, height);
      const isSpeedWarp = isWarpingRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (isSpeedWarp) {
          const centerX = width / 2;
          const centerY = height / 2;
          const angle = Math.atan2(p.y - centerY, p.x - centerX);
          p.x += Math.cos(angle) * 26;
          p.y += Math.sin(angle) * 26;
          p.radius *= 1.04;
        } else {
          p.x += p.vx * p.z * 0.45;
          p.y += p.vy * p.z * 0.45;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const alpha = isSpeedWarp ? 0.85 : 0.38 * (p.z / 3.5);
        ctx.fillStyle = p.isLime
          ? `rgba(195, 228, 29, ${alpha.toFixed(2)})`
          : `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isSpeedWarp ? p.radius * 1.8 : p.radius * (p.z / 2), 0, Math.PI * 2);
        ctx.fill();

        if (!isSpeedWarp) {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < 11000) {
              const dist = Math.sqrt(distSq);
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(195, 228, 29, ${(0.14 * (1 - dist / 105)).toFixed(2)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      onMouseLeave={handlePointerLeave}
      onClick={handleClick}
      className={`fixed inset-0 w-full h-[100dvh] z-[9999] bg-[#050608] text-white flex flex-col items-center justify-between p-5 sm:p-10 overflow-hidden overscroll-none touch-none select-none cursor-crosshair transition-opacity duration-200 ${
        isWarping ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ perspective: "1200px" }}
    >
      {/* Background Interactive 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Atmospheric Radial Glow (GPU friendly, avoids heavy blur radius lag on mobile) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(195, 228, 29, 0.14) 0%, rgba(16, 185, 129, 0.04) 35%, transparent 65%)",
        }}
      />

      {/* Ripple Shockwaves on user click */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="absolute rounded-full pointer-events-none border border-[#C3E41D]/60 animate-ping z-10"
          style={{
            left: ripple.x - 30,
            top: ripple.y - 30,
            width: 60,
            height: 60,
            animationDuration: "0.9s",
          }}
        />
      ))}

      {/* Top Bar: Brand Coordinates */}
      <div
        className={`w-full max-w-6xl flex items-center justify-between z-20 text-[11px] font-mono tracking-widest uppercase text-neutral-400 transition-opacity duration-300 ${
          isWarping ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C3E41D] animate-pulse" />
          <span className="text-white font-bold">KalaKriti</span>
          <span className="hidden sm:inline text-neutral-600">• Studio Experience</span>
        </div>
        <div className="flex items-center gap-4 text-right">
          <span className="text-[#C3E41D]">3D INTERACTIVE</span>
          <span className="hidden sm:inline text-neutral-600">SURAT [21.1702° N, 72.8311° E]</span>
        </div>
      </div>

      {/* Central 3D Floating Stage (Driven directly via RAF on stageRef for zero-lag spinning) */}
      <div
        ref={stageRef}
        className="relative my-auto z-20 flex flex-col items-center justify-center will-change-transform"
        style={{
          transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Emblem Center Wrapper — Locks Concentric Rings strictly to the 3D Emblem Center */}
        <div className="relative flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
          {/* Holographic Concentric Rings */}
          <div
            aria-hidden="true"
            className="absolute w-[210px] h-[210px] sm:w-[320px] sm:h-[320px] rounded-full border border-[#C3E41D]/20 animate-spin pointer-events-none"
            style={{ animationDuration: "25s" }}
          />
          <div
            aria-hidden="true"
            className="absolute w-[246px] h-[246px] sm:w-[376px] sm:h-[376px] rounded-full border border-dashed border-white/12 animate-spin pointer-events-none"
            style={{ animationDuration: "40s", animationDirection: "reverse" }}
          />

          {/* 3D Emblem Card (Crisp GPU opacity instead of heavy backdrop-blur during 3D rotation) */}
          <div
            className="relative w-36 h-36 sm:w-52 sm:h-52 rounded-3xl bg-zinc-950/95 border border-[#C3E41D]/40 p-5 sm:p-7 flex flex-col items-center justify-center shadow-2xl group"
            style={{
              transform: "translateZ(50px)",
              boxShadow: `0 25px 50px -12px rgba(0,0,0,0.85), 0 0 32px rgba(195, 228, 29, ${(0.14 + progress / 450).toFixed(2)})`,
            }}
          >
            {/* Subtle Corner Markers */}
            <div className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t-2 border-l-2 border-[#C3E41D]" />
            <div className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t-2 border-r-2 border-[#C3E41D]" />
            <div className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b-2 border-l-2 border-[#C3E41D]" />
            <div className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b-2 border-r-2 border-[#C3E41D]" />

            {/* Glowing Monogram */}
            <div className="relative w-20 h-20 sm:w-28 sm:h-28 flex items-center justify-center">
              <img
                src="/monogram.png"
                alt="KalaKriti 3D Monogram"
                className="w-full h-full object-contain filter drop-shadow-[0_0_16px_rgba(195,228,29,0.45)] transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <span className="text-[10px] font-mono tracking-widest text-[#C3E41D] mt-1.5 sm:mt-2 font-bold uppercase">
              कलाकृति
            </span>
          </div>
        </div>

        {/* 3D Brand Typography */}
        <div
          className="mt-8 sm:mt-11 text-center"
          style={{ transform: "translateZ(35px)" }}
        >
          <div className="text-lg sm:text-2xl font-mono font-black tracking-widest uppercase">
            KALA<span className="text-[#C3E41D]">KRITI</span>
          </div>
          <div className="text-[10px] sm:text-[11px] font-mono tracking-widest text-neutral-400 mt-1 uppercase">
            Film Making • Advertising • Designing
          </div>
        </div>

        {/* Interactive Hint */}
        <div
          className="mt-2 text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-1.5 text-center"
          style={{ transform: "translateZ(20px)" }}
        >
          <Sparkles className="w-3 h-3 text-[#C3E41D] flex-shrink-0" aria-hidden="true" />
          <span>Swipe or drag to spin 3D emblem</span>
        </div>
      </div>

      {/* Bottom Loading Dashboard */}
      <div
        className={`w-full max-w-xl z-20 flex flex-col items-center gap-3 sm:gap-4 transition-all duration-300 ${
          isWarping ? "opacity-0 translate-y-6" : "opacity-100 translate-y-0"
        }`}
      >
        {/* Progress Display */}
        <div className="w-full flex items-end justify-between font-mono text-xs text-neutral-400">
          <span className="flex items-center gap-2 text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C3E41D]" />
            {statusText}
          </span>
          <span className="text-2xl sm:text-3xl font-black text-[#C3E41D] tabular-nums">
            {progress}%
          </span>
        </div>

        {/* Glowing Progress Track */}
        <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden p-0.5 border border-zinc-800 relative">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-[#C3E41D] to-[#d8f830] rounded-full transition-all duration-100 ease-out shadow-[0_0_15px_#C3E41D]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Ready: Interactive ENTER CTA */}
        {isReady ? (
          <button
            type="button"
            onClick={handleEnter}
            className="group relative mt-1 sm:mt-2 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#C3E41D] text-black font-mono font-black text-xs sm:text-sm tracking-widest uppercase flex items-center gap-3 shadow-[0_0_30px_rgba(195,228,29,0.5)] hover:scale-105 active:scale-95 transition-all cursor-pointer overflow-hidden animate-in fade-in zoom-in-95"
          >
            <Zap className="w-4 h-4 fill-black text-black" aria-hidden="true" />
            <span>ENTER EXPERIENCE</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        ) : (
          <div className="text-[11px] font-mono text-neutral-500 tracking-wider">
            PREPARING IMMERSIVE VIEWPORT...
          </div>
        )}

        {/* Hindi Motto */}
        <div className="text-[10px] sm:text-[11px] font-hindi text-[#C3E41D]/80 font-medium tracking-wide text-center">
          &quot; हर BRAND की एक पहचान होती है, उसे सही तरह दिखाना ज़रूरी है। &quot;
        </div>
      </div>
    </div>
  );
};
