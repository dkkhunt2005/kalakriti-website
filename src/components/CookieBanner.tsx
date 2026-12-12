import React, { useState, useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";

interface CookieBannerProps {
  isDark: boolean;
  onOpenPolicy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ isDark, onOpenPolicy }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const acknowledged = localStorage.getItem("kalakriti_cookie_acknowledged");
      if (!acknowledged) {
        // Slight delay so it doesn't collide with initial preloader
        const timer = setTimeout(() => setIsVisible(true), 2500);
        return () => clearTimeout(timer);
      }
    } catch {
      // Fallback if localStorage is disabled in private mode
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem("kalakriti_cookie_acknowledged", "true");
    } catch {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Privacy and Cookie Notice"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-40 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div
        className={`p-4 sm:p-5 rounded-2xl border shadow-2xl backdrop-blur-xl flex flex-col gap-3 ${
          isDark
            ? "bg-zinc-950/95 border-zinc-800 text-white shadow-black/80"
            : "bg-white/95 border-zinc-200 text-zinc-900 shadow-zinc-400/40"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
              isDark ? "bg-[#C3E41D]/20 text-[#C3E41D]" : "bg-[#4d7200]/15 text-[#3f5c00]"
            }`}>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className={`text-xs font-mono font-bold uppercase tracking-wider ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
            }`}>
              Privacy & Cookie Notice
            </h3>
          </div>
          <button
            type="button"
            onClick={handleAccept}
            aria-label="Dismiss privacy notice"
            className={`p-1 rounded-md cursor-pointer transition-colors ${
              isDark ? "text-neutral-400 hover:text-white" : "text-neutral-500 hover:text-black"
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className={`text-xs leading-relaxed ${isDark ? "text-neutral-300" : "text-neutral-700"}`}>
          KalaKriti is committed to ethical privacy under India's <strong>DPDP Act, 2023</strong>. We do <strong>not</strong> track you with third-party advertising cookies or surveillance pixels. Only strictly necessary storage is used for your visual theme preferences.
        </p>

        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleAccept}
            className={`flex-1 py-2 px-3.5 rounded-xl font-mono font-bold text-xs transition-opacity cursor-pointer text-center shadow-md ${
              isDark
                ? "bg-[#C3E41D] text-black hover:opacity-90 shadow-[#C3E41D]/20"
                : "bg-[#4d7200] text-white hover:bg-[#3f5c00] shadow-[#4d7200]/20"
            }`}
          >
            Got It, Thanks
          </button>
          <button
            type="button"
            onClick={() => {
              handleAccept();
              onOpenPolicy();
            }}
            className={`py-2 px-3.5 rounded-xl font-mono text-xs border transition-colors cursor-pointer text-center ${
              isDark
                ? "border-zinc-800 text-neutral-300 hover:text-white hover:bg-zinc-900"
                : "border-zinc-300 text-neutral-700 hover:text-black hover:bg-zinc-100"
            }`}
          >
            View Policy
          </button>
        </div>
      </div>
    </aside>
  );
};
