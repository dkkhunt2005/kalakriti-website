import React from "react";
import { ArrowUp, MapPin, Phone, MessageCircle, Mail } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { InstagramIcon } from "./InstagramIcon";
import { CREATIVE_DISCIPLINES } from "../data/disciplines";

interface FooterProps {
  isDark: boolean;
  onOpenLegal?: (tab: "privacy" | "terms" | "cookie" | "refund") => void;
  onSelectDiscipline?: (disciplineLabel: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  isDark,
  onOpenLegal,
  onSelectDiscipline,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={`border-t py-14 sm:py-16 px-4 sm:px-8 transition-colors duration-300 relative overflow-hidden ${
        isDark
          ? "bg-[#050608]/95 backdrop-blur-md border-zinc-900 text-white"
          : "bg-zinc-100/95 backdrop-blur-md border-zinc-200 text-zinc-900"
      }`}
    >
      {/* Subtle Grid Accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Architectural 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Column 1: Brand Identity & Studio Headquarters */}
          <div className="lg:col-span-4 min-w-0 space-y-5">
            <div className="space-y-2.5">
              <img
                src="/logo.png"
                alt="KalaKriti Creative Studio Logo"
                className="h-12 sm:h-14 w-auto object-contain transition-all duration-300"
                style={{
                  filter: isDark
                    ? "drop-shadow(0 0 18px rgba(195, 228, 29, 0.35))"
                    : "brightness(0.52) contrast(1.6) saturate(2.4) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2))",
                }}
              />
              <p
                className={`text-[11px] font-mono uppercase tracking-[0.1em] sm:tracking-[0.16em] leading-relaxed ${
                  isDark ? "text-neutral-400" : "text-neutral-600 font-semibold"
                }`}
              >
                SOCH SE SCREEN TAK • YOUR BRAND, OUR CREATIVE TOUCH!
              </p>
            </div>

            <p
              className={`text-sm leading-relaxed w-full sm:max-w-sm text-justify-clean ${
                isDark ? "text-neutral-300" : "text-neutral-700"
              }`}
            >
              An independent creative film, branding, and advertising studio crafting visual identities, CGI commercials, luxury product shoots, and 360° brand experiences.
            </p>

            {/* Studio Headquarters Card */}
            <div
              className={`p-5 rounded-2xl border space-y-2 ${
                isDark
                  ? "bg-[#0a0c12] border-zinc-800/90"
                  : "bg-white border-zinc-200 shadow-sm"
              }`}
            >
              <div
                className={`flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider ${
                  isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                }`}
              >
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                <span>Studio Headquarters</span>
              </div>
              <p className={`text-xs leading-relaxed text-justify-clean ${isDark ? "text-neutral-300" : "text-neutral-700"}`}>
                Surat, Gujarat 395006, India • Available for national &amp; global client commissions.
              </p>
            </div>
          </div>

          {/* Column 2: Creative Disciplines Directory (01–12) */}
          <div className="lg:col-span-5 min-w-0">
            <div className="flex items-center gap-2 mb-5">
              <h3
                className={`text-xs font-mono font-bold uppercase tracking-[0.18em] ${
                  isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                }`}
              >
                Creative Disciplines
              </h3>
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full ${isDark ? "bg-[#C3E41D]" : "bg-[#4d7200]"}`}
              />
            </div>

            <ol className="grid grid-cols-2 gap-x-3 sm:gap-x-8 gap-y-2.5">
              {CREATIVE_DISCIPLINES.map((discipline) => (
                <li key={discipline.id} className="min-w-0">
                  <a
                    href="#contact"
                    onClick={() => onSelectDiscipline?.(discipline.label)}
                    className={`group flex items-start sm:items-center gap-2 sm:gap-3 py-1 text-[11px] min-[400px]:text-xs sm:text-sm leading-snug transition-colors rounded focus-visible:outline-none focus-visible:ring-2 ${
                      isDark
                        ? "text-neutral-300 hover:text-[#C3E41D] focus-visible:ring-[#C3E41D]"
                        : "text-neutral-700 hover:text-[#4d7200] focus-visible:ring-[#4d7200]"
                    }`}
                  >
                    <span
                      className={`text-xs font-mono font-semibold tabular-nums ${
                        isDark
                          ? "text-neutral-500 group-hover:text-[#C3E41D]"
                          : "text-neutral-500 group-hover:text-[#4d7200]"
                      }`}
                    >
                      {discipline.id}
                    </span>
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {discipline.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>

          {/* Column 3: Direct Reach & Studio Channels */}
          <div className="lg:col-span-3 min-w-0 space-y-5">
            <div className="flex items-center gap-2">
              <h3
                className={`text-xs font-mono font-bold uppercase tracking-[0.18em] ${
                  isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                }`}
              >
                Direct Reach
              </h3>
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full ${isDark ? "bg-[#C3E41D]" : "bg-[#4d7200]"}`}
              />
            </div>

            <div className="space-y-3">
              {/* Khushal Varu Direct Phone */}
              <a
                href="tel:+917359602533"
                className={`flex items-center gap-3.5 p-3.5 rounded-2xl border transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isDark
                    ? "bg-[#0a0c12] border-zinc-800/90 hover:border-[#C3E41D]/50 focus-visible:ring-[#C3E41D]"
                    : "bg-white border-zinc-200 hover:border-[#4d7200]/50 shadow-sm focus-visible:ring-[#4d7200]"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                    isDark
                      ? "bg-[#C3E41D]/10 border-[#C3E41D]/30 text-[#C3E41D]"
                      : "bg-[#4d7200]/10 border-[#4d7200]/30 text-[#4d7200]"
                  }`}
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-mono font-bold">+91 73 59 60 25 33</div>
                  <div className="text-[11px] text-neutral-500">Khushal Varu • Visual Lead</div>
                </div>
              </a>

              {/* Prince Khunt Dedicated WhatsApp */}
              <a
                href="https://wa.me/919687478839?text=Hello%20KalaKriti%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3.5 p-3.5 rounded-2xl border transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isDark
                    ? "bg-[#0a0c12] border-zinc-800/90 hover:border-emerald-500/50 focus-visible:ring-[#C3E41D]"
                    : "bg-white border-zinc-200 hover:border-emerald-600/50 shadow-sm focus-visible:ring-[#4d7200]"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                    isDark
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      : "bg-emerald-600/10 border-emerald-600/30 text-emerald-700"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-mono font-bold">+91 96 87 47 88 39</div>
                  <div className="text-[11px] text-neutral-500">WhatsApp Dedicated • Prince Khunt</div>
                </div>
              </a>

              {/* Official Studio Email */}
              <a
                href="mailto:kalakritibranding@gmail.com"
                className={`flex items-center gap-3.5 p-3.5 rounded-2xl border transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isDark
                    ? "bg-[#0a0c12] border-zinc-800/90 hover:border-zinc-600 focus-visible:ring-[#C3E41D]"
                    : "bg-white border-zinc-200 hover:border-zinc-400 shadow-sm focus-visible:ring-[#4d7200]"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                    isDark
                      ? "bg-zinc-900 border-zinc-700 text-neutral-200"
                      : "bg-zinc-50 border-zinc-300 text-zinc-800"
                  }`}
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono font-semibold break-all">
                    kalakritibranding@gmail.com
                  </div>
                </div>
              </a>
            </div>

            {/* Studio Channels & Back-to-Top */}
            <div className="pt-1 flex items-center justify-between gap-4">
              <div>
                <div
                  className={`text-[10px] font-mono uppercase tracking-[0.18em] mb-2 ${
                    isDark ? "text-neutral-400" : "text-neutral-600 font-semibold"
                  }`}
                >
                  Studio Channels
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.instagram.com/kalakriti_designstudio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="KalaKriti Design Studio on Instagram"
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                      isDark
                        ? "bg-[#0a0c12] border-zinc-800 text-neutral-300 hover:border-[#C3E41D] hover:text-[#C3E41D] focus-visible:ring-[#C3E41D]"
                        : "bg-white border-zinc-200 text-zinc-700 hover:border-[#4d7200] hover:text-[#4d7200] focus-visible:ring-[#4d7200]"
                    }`}
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://wa.me/919687478839"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="KalaKriti WhatsApp Channel"
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                      isDark
                        ? "bg-[#0a0c12] border-zinc-800 text-neutral-300 hover:border-[#C3E41D] hover:text-[#C3E41D] focus-visible:ring-[#C3E41D]"
                        : "bg-white border-zinc-200 text-zinc-700 hover:border-[#4d7200] hover:text-[#4d7200] focus-visible:ring-[#4d7200]"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="mailto:kalakritibranding@gmail.com"
                    aria-label="KalaKriti Email Channel"
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                      isDark
                        ? "bg-[#0a0c12] border-zinc-800 text-neutral-300 hover:border-[#C3E41D] hover:text-[#C3E41D] focus-visible:ring-[#C3E41D]"
                        : "bg-white border-zinc-200 text-zinc-700 hover:border-[#4d7200] hover:text-[#4d7200] focus-visible:ring-[#4d7200]"
                    }`}
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="tel:+919687478839"
                    aria-label="Call KalaKriti Studio"
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                      isDark
                        ? "bg-[#0a0c12] border-zinc-800 text-neutral-300 hover:border-[#C3E41D] hover:text-[#C3E41D] focus-visible:ring-[#C3E41D]"
                        : "bg-white border-zinc-200 text-zinc-700 hover:border-[#4d7200] hover:text-[#4d7200] focus-visible:ring-[#4d7200]"
                    }`}
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <MagneticButton strength={0.35}>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className={`p-3 rounded-full border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                    isDark
                      ? "border-zinc-800 bg-zinc-950 text-neutral-400 hover:border-[#C3E41D] hover:text-[#C3E41D] focus-visible:ring-[#C3E41D]"
                      : "border-zinc-300 bg-white text-zinc-600 shadow-sm hover:border-[#4d7200] hover:text-[#4d7200] focus-visible:ring-[#4d7200]"
                  }`}
                  aria-label="Back to top"
                >
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom Navigation, Legal Compliance Links & Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-zinc-800/30 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-6 text-xs font-mono uppercase tracking-wider">
              <a href="#home" className={`transition-colors ${isDark ? "hover:text-[#C3E41D]" : "hover:text-[#4d7200]"}`}>Home</a>
              <a href="#vision" className={`transition-colors ${isDark ? "hover:text-[#C3E41D]" : "hover:text-[#4d7200]"}`}>Vision</a>
              <a href="#services" className={`transition-colors ${isDark ? "hover:text-[#C3E41D]" : "hover:text-[#4d7200]"}`}>Services</a>
              <a href="#portfolio" className={`transition-colors ${isDark ? "hover:text-[#C3E41D]" : "hover:text-[#4d7200]"}`}>Portfolio</a>
              <a href="#contact" className={`transition-colors ${isDark ? "hover:text-[#C3E41D]" : "hover:text-[#4d7200]"}`}>Contact</a>
            </nav>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-2.5 text-[11px] font-mono text-neutral-500">
              <button
                type="button"
                onClick={() => onOpenLegal?.("privacy")}
                className={`transition-colors cursor-pointer underline underline-offset-4 decoration-zinc-700 ${
                  isDark ? "hover:text-[#C3E41D] hover:decoration-[#C3E41D]" : "hover:text-[#4d7200] hover:decoration-[#4d7200]"
                }`}
              >
                Privacy Policy (DPDP)
              </button>
              <span aria-hidden="true" className="hidden sm:inline">•</span>
              <button
                type="button"
                onClick={() => onOpenLegal?.("terms")}
                className={`transition-colors cursor-pointer underline underline-offset-4 decoration-zinc-700 ${
                  isDark ? "hover:text-[#C3E41D] hover:decoration-[#C3E41D]" : "hover:text-[#4d7200] hover:decoration-[#4d7200]"
                }`}
              >
                Terms &amp; Conditions
              </button>
              <span aria-hidden="true" className="hidden sm:inline">•</span>
              <button
                type="button"
                onClick={() => onOpenLegal?.("cookie")}
                className={`transition-colors cursor-pointer underline underline-offset-4 decoration-zinc-700 ${
                  isDark ? "hover:text-[#C3E41D] hover:decoration-[#C3E41D]" : "hover:text-[#4d7200] hover:decoration-[#4d7200]"
                }`}
              >
                Cookie Policy
              </button>
              <span aria-hidden="true" className="hidden sm:inline">•</span>
              <button
                type="button"
                onClick={() => onOpenLegal?.("refund")}
                className={`transition-colors cursor-pointer underline underline-offset-4 decoration-zinc-700 ${
                  isDark ? "hover:text-[#C3E41D] hover:decoration-[#C3E41D]" : "hover:text-[#4d7200] hover:decoration-[#4d7200]"
                }`}
              >
                Refund Policy
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-neutral-500 gap-3 text-center sm:text-left">
            <div>© {new Date().getFullYear()} KalaKriti Creative Studio. All Rights Reserved.</div>
            <div>Grievance &amp; Privacy Officer: Prince Khunt • Surat, Gujarat, India</div>
          </div>
        </div>
      </div>
    </footer>
  );
};
