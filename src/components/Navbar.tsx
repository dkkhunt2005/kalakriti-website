import { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          const sy = window.scrollY || 0;
          const isPast = sy > 40;
          if (isPast !== scrolledRef.current) {
            scrolledRef.current = isPast;
            setScrolled(isPast);
          }

          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (progressBarRef.current && totalHeight > 0) {
            const progress = Math.min(100, Math.max(0, (sy / totalHeight) * 100));
            progressBarRef.current.style.width = `${progress}%`;
          }
          ticking = false;
        });
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const menuItems = [
    { label: "HOME", href: "#home" },
    { label: "VISION", href: "#vision" },
    { label: "SERVICES", href: "#services" },
    { label: "PORTFOLIO", href: "#portfolio" },
    { label: "PROCESS", href: "#process" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-8 py-4 sm:py-5 ${
        scrolled
          ? isDark
            ? "bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-lg"
            : "bg-white/95 backdrop-blur-xl border-b border-zinc-200/90 shadow-md"
          : "bg-transparent"
      }`}
    >
      {/* Dynamic Scroll Progress Beam */}
      <div
        ref={progressBarRef}
        className={`absolute bottom-0 left-0 h-[2px] transition-all duration-75 will-change-[width] ${
          isDark
            ? "bg-gradient-to-r from-emerald-400 via-[#C3E41D] to-[#d8f830] shadow-[0_0_12px_#C3E41D]"
            : "bg-gradient-to-r from-emerald-600 via-[#4d7200] to-[#608a00] shadow-[0_0_12px_rgba(77,114,0,0.4)]"
        }`}
        style={{ width: "0%" }}
      />

      <nav aria-label="Primary" className="relative flex items-center justify-between max-w-7xl mx-auto min-h-[48px]">
        {/* Menu Toggle */}
        <div className="relative z-10">
          <button
            ref={buttonRef}
            type="button"
            className={`p-2.5 rounded-full transition-all duration-300 ${
              isDark
                ? "text-neutral-400 hover:text-[#C3E41D] hover:bg-white/5"
                : "text-neutral-700 hover:text-[#4d7200] hover:bg-black/5"
            }`}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2} />
            ) : (
              <div className="flex items-center gap-2">
                <Menu className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2} />
                <span className="hidden sm:inline-block text-xs font-mono tracking-widest uppercase opacity-70">Menu</span>
              </div>
            )}
          </button>

          {/* Slide/Dropdown Menu */}
          {isMenuOpen && (
            <div
              ref={menuRef}
              className={`absolute top-full left-0 w-[240px] sm:w-[280px] mt-3 p-5 rounded-2xl shadow-2xl border transition-all duration-200 z-[100] animate-in fade-in zoom-in-95 ${
                isDark
                  ? "bg-zinc-950/95 border-zinc-800 text-white shadow-black/80"
                  : "bg-white/95 border-zinc-200 text-zinc-900 shadow-zinc-400/30"
              } backdrop-blur-xl`}
            >
              <div className={`text-[10px] font-mono uppercase tracking-widest mb-3 px-3 font-bold ${
                isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
              }`}>
                Navigation
              </div>
              <div className="space-y-1">
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`group flex items-center justify-between text-base sm:text-lg font-bold tracking-tight py-2.5 px-3 rounded-xl cursor-pointer transition-all duration-200 ${
                      isDark ? "hover:bg-white/5" : "hover:bg-zinc-100"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className={`transition-transform duration-200 group-hover:translate-x-1 ${
                      isDark ? "group-hover:text-[#C3E41D]" : "group-hover:text-[#4d7200]"
                    }`}>
                      {item.label}
                    </span>
                    <ArrowUpRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-all ${
                      isDark ? "group-hover:text-[#C3E41D]" : "group-hover:text-[#4d7200]"
                    }`} />
                  </a>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-800/50 text-xs text-neutral-400 px-3 flex flex-col gap-1">
                <span className={`font-mono text-[11px] font-bold ${
                  isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                }`}>SOCH SE SCREEN TAK</span>
                <span>Film Making • Advertising • Designing</span>
              </div>
            </div>
          )}
        </div>

        {/* Central Logo / Signature — Mathematically dead-center on all screen sizes */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-10">
          <a
            href="#home"
            className="relative flex items-center justify-center group px-3 py-1.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3E41D]"
            aria-label="KalaKriti Home"
          >
            {/* Viewfinder Corner Brackets on Hover */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-0.5 left-0.5 w-2.5 h-2.5 border-t-2 border-l-2 opacity-0 -translate-x-1 -translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 ${
                isDark ? "border-[#C3E41D]" : "border-[#4d7200]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0.5 right-0.5 w-2.5 h-2.5 border-b-2 border-r-2 opacity-0 translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 ${
                isDark ? "border-[#C3E41D]" : "border-[#4d7200]"
              }`}
            />

            {/* Optical Anamorphic Shutter-Slice Split Logo */}
            <div className="relative h-10 sm:h-12 flex items-center justify-center">
              {/* Hidden layout-preserving base spacer */}
              <img
                src="/logo.png"
                alt="KalaKriti Films, Advertising & Designing Logo"
                className="h-10 sm:h-12 w-auto object-contain opacity-0 pointer-events-none"
              />

              {/* Top Shutter Half */}
              <img
                src="/logo.png"
                alt=""
                aria-hidden="true"
                className="mobile-nav-shutter-top absolute inset-0 h-10 sm:h-12 w-auto object-contain transition-transform duration-300 ease-out group-hover:-translate-x-1 group-hover:-translate-y-0.5"
                style={{
                  clipPath: "inset(0 0 50% 0)",
                  filter: isDark
                    ? "drop-shadow(0 0 16px rgba(195, 228, 29, 0.35))"
                    : "brightness(0.52) contrast(1.6) saturate(2.4) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2))",
                }}
              />

              {/* Bottom Shutter Half */}
              <img
                src="/logo.png"
                alt=""
                aria-hidden="true"
                className="mobile-nav-shutter-bottom absolute inset-0 h-10 sm:h-12 w-auto object-contain transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:translate-y-0.5"
                style={{
                  clipPath: "inset(50% 0 0 0)",
                  filter: isDark
                    ? "drop-shadow(0 0 16px rgba(195, 228, 29, 0.35))"
                    : "brightness(0.52) contrast(1.6) saturate(2.4) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2))",
                }}
              />

              {/* Optical Anamorphic Laser Scanline across center slice */}
              <span
                aria-hidden="true"
                className={`mobile-nav-laser pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1.5px] scale-x-0 group-hover:scale-x-125 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out ${
                  isDark
                    ? "bg-gradient-to-r from-transparent via-[#C3E41D] to-transparent shadow-[0_0_12px_#C3E41D]"
                    : "bg-gradient-to-r from-transparent via-[#4d7200] to-transparent shadow-[0_0_8px_rgba(77,114,0,0.6)]"
                }`}
              />
            </div>

            {/* Subtle Floating Studio Tag Reveal */}
            <span
              aria-hidden="true"
              className={`pointer-events-none hidden sm:block absolute -bottom-3.5 left-1/2 -translate-x-1/2 text-[8px] font-mono tracking-[0.24em] uppercase whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ${
                isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
              }`}
            >
              SOCH SE SCREEN TAK
            </span>
          </a>
        </div>

        {/* Right Action: Theme Switch & Let's Talk button */}
        <div className="flex items-center gap-3 sm:gap-4 relative z-10">
          <MagneticButton strength={0.3} as="a" href="#contact">
            <span
              className={`hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 border cursor-pointer ${
                isDark
                  ? "border-[#C3E41D]/50 text-[#C3E41D] hover:bg-[#C3E41D] hover:text-black shadow-sm shadow-[#C3E41D]/10"
                  : "bg-black border-black text-[#C3E41D] hover:bg-zinc-800 hover:border-zinc-800 shadow-md"
              }`}
            >
              Get In Touch
            </span>
          </MagneticButton>

          {/* Theme Toggle Pill */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`relative w-14 sm:w-16 h-8 rounded-full p-1 transition-all duration-300 focus:outline-none flex items-center ${
              isDark ? "bg-zinc-800" : "bg-zinc-200"
            }`}
            aria-label="Toggle theme"
          >
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center shadow-md transform transition-transform duration-300 ${
                isDark
                  ? "translate-x-6 sm:translate-x-8 bg-[#C3E41D] text-black"
                  : "translate-x-0 bg-white text-zinc-800"
              }`}
            >
              {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
            </div>
          </button>
        </div>
      </nav>
    </header>
  );
};
