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

  // 3D Tilt State
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isWarpingRef = useRef(false);

  // Status text derived directly from progress (no cascading re-render)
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

  // Clean and direct Enter Transition (no second loader delay)
  const handleEnter = () => {
    if (isWarping) return;
    setIsWarping(true);
    setTimeout(() => {
      onComplete();
    }, 200);
  };

  // 3D Interactive Mouse Movement
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isWarping) return;
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 36;
    const y = (e.clientY / innerHeight - 0.5) * -36;
    setTilt({ x: y, y: x });
  };

  // 3D Touch Movement for Mobile
  const handleTouchMove = (e: React.TouchEvent) => {
    if (isWarping) return;
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      const { innerWidth, innerHeight } = window;
      const x = (touch.clientX / innerWidth - 0.5) * 30;
      const y = (touch.clientY / innerHeight - 0.5) * -30;
      setTilt({ x: y, y: x });
    }
  };

  // Interactive Click Shockwave Ripples
  const handleClick = (e: React.MouseEvent) => {
    if (isWarping) return;
    const newRipple = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    };
    setRipples((prev) => [...prev.slice(-4), newRipple]);
  };

  // 3D Floating Particle Constellation Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particleCount = Math.min(Math.floor((width * height) / 14000), 75);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 3 + 1,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      radius: Math.random() * 2 + 1,
      baseColor: Math.random() > 0.4 ? "rgba(195, 228, 29, " : "rgba(255, 255, 255, ",
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isSpeedWarp = isWarpingRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        if (isSpeedWarp) {
          const centerX = width / 2;
          const centerY = height / 2;
          const angle = Math.atan2(p.y - centerY, p.x - centerX);
          p.x += Math.cos(angle) * 28;
          p.y += Math.sin(angle) * 28;
          p.radius *= 1.05;
        } else {
          p.x += p.vx * p.z * 0.5;
          p.y += p.vy * p.z * 0.5;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const alpha = 0.35 * (p.z / 3);
        ctx.beginPath();
        ctx.arc(p.x, p.y, isSpeedWarp ? p.radius * 2 : p.radius * (p.z / 2), 0, Math.PI * 2);
        ctx.fillStyle = `${p.baseColor}${isSpeedWarp ? 0.9 : alpha})`;
        ctx.shadowBlur = isSpeedWarp ? 25 : 10;
        ctx.shadowColor = "#C3E41D";
        ctx.fill();

        if (!isSpeedWarp) {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 110) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(195, 228, 29, ${0.15 * (1 - dist / 110)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onClick={handleClick}
      className={`fixed inset-0 z-[9999] bg-[#050608] text-white flex flex-col items-center justify-between p-6 sm:p-12 overflow-hidden select-none cursor-crosshair transition-opacity duration-200 ${
        isWarping ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ perspective: "1200px" }}
    >
      {/* Background Interactive 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Atmospheric Radial Gradients */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#C3E41D]/15 via-emerald-600/5 to-transparent rounded-full blur-[140px] pointer-events-none"
      />

      {/* Ripple Shockwaves on user click */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full pointer-events-none border border-[#C3E41D]/60 animate-ping z-10"
          style={{
            left: ripple.x - 30,
            top: ripple.y - 30,
            width: 60,
            height: 60,
            animationDuration: "1s",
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

      {/* Central 3D Floating Stage */}
      <div
        className="relative my-auto z-20 flex flex-col items-center justify-center transition-transform duration-150 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1, 1, 1)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Holographic Concentric Rings */}
        <div
          className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] rounded-full border border-[#C3E41D]/20 animate-spin pointer-events-none"
          style={{ animationDuration: "25s" }}
        />
        <div
          className="absolute w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full border border-dashed border-white/10 animate-spin pointer-events-none"
          style={{ animationDuration: "40s", animationDirection: "reverse" }}
        />

        {/* 3D Glass Emblem Card */}
        <div
          className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-3xl bg-zinc-950/85 border border-[#C3E41D]/40 backdrop-blur-2xl p-6 sm:p-8 flex flex-col items-center justify-center shadow-2xl shadow-[#C3E41D]/20 group transition-all duration-300"
          style={{
            transform: "translateZ(60px)",
            boxShadow: `0 25px 50px -12px rgba(0,0,0,0.8), 0 0 35px rgba(195, 228, 29, ${0.15 + progress / 400})`,
          }}
        >
          {/* Subtle Corner Markers */}
          <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 border-[#C3E41D]" />
          <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 border-[#C3E41D]" />
          <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b-2 border-l-2 border-[#C3E41D]" />
          <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2 border-[#C3E41D]" />

          {/* Glowing Monogram */}
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center">
            <img
              src="/monogram.png"
              alt="KalaKriti 3D Monogram"
              className="w-full h-full object-contain filter drop-shadow-[0_0_20px_rgba(195,228,29,0.5)] transition-transform duration-300 group-hover:scale-110"
            />
          </div>

          <span className="text-[10px] font-mono tracking-widest text-[#C3E41D] mt-2 font-bold uppercase">
            कलाकृति
          </span>
        </div>

        {/* 3D Brand Typography Shadow */}
        <div
          className="mt-6 text-center"
          style={{ transform: "translateZ(40px)" }}
        >
          <div className="text-xl sm:text-2xl font-mono font-black tracking-widest uppercase">
            KALA<span className="text-[#C3E41D]">KRITI</span>
          </div>
          <div className="text-[11px] font-mono tracking-widest text-neutral-400 mt-1 uppercase">
            Film Making • Advertising • Designing
          </div>
        </div>

        {/* Interactive Hint */}
        <div
          className="mt-3 text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-1.5"
          style={{ transform: "translateZ(20px)" }}
        >
          <Sparkles className="w-3 h-3 text-[#C3E41D]" />
          <span>Move cursor or tilt screen to interact</span>
        </div>
      </div>

      {/* Bottom Loading Dashboard */}
      <div
        className={`w-full max-w-xl z-20 flex flex-col items-center gap-4 transition-all duration-300 ${
          isWarping ? "opacity-0 translate-y-6" : "opacity-100 translate-y-0"
        }`}
      >
        {/* Progress Display */}
        <div className="w-full flex items-end justify-between font-mono text-xs text-neutral-400">
          <span className="flex items-center gap-2 text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C3E41D]" />
            {statusText}
          </span>
          <span className="text-2xl sm:text-3xl font-black text-[#C3E41D]">
            {progress}%
          </span>
        </div>

        {/* Glowing 3D Progress Track */}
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
            className="group relative mt-3 px-9 py-4 rounded-full bg-[#C3E41D] text-black font-mono font-black text-xs sm:text-sm tracking-widest uppercase flex items-center gap-3 shadow-[0_0_30px_rgba(195,228,29,0.5)] hover:scale-105 active:scale-95 transition-all cursor-pointer overflow-hidden animate-in fade-in zoom-in-95"
          >
            <Zap className="w-4 h-4 fill-black text-black" />
            <span>ENTER EXPERIENCE</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        ) : (
          <div className="text-[11px] font-mono text-neutral-500 tracking-wider">
            PREPARING IMMERSIVE VIEWPORT...
          </div>
        )}

        {/* Hindi Motto */}
        <div className="text-[11px] font-hindi text-[#C3E41D]/80 font-medium tracking-wide text-center">
          " हर BRAND की एक पहचान होती है, उसे सही तरह दिखाना ज़रूरी है। "
        </div>
      </div>
    </div>
  );
};
