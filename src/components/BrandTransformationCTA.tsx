import React from "react";
import { Sparkles, ArrowUpRight, MessageCircle } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { MagneticButton } from "./MagneticButton";

interface BrandTransformationCTAProps {
  isDark: boolean;
}

export const BrandTransformationCTA: React.FC<BrandTransformationCTAProps> = ({ isDark }) => {
  return (
    <section
      aria-labelledby="cta-transformation-heading"
      className={`py-14 sm:py-20 px-4 sm:px-8 transition-colors duration-300 relative overflow-hidden ${
        isDark ? "bg-zinc-950/85 text-white" : "bg-white/90 text-zinc-900"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="zoom" delay={100}>
          <div
            className={`relative rounded-[28px] sm:rounded-[36px] border px-6 py-12 sm:px-14 sm:py-20 text-center overflow-hidden transition-all duration-300 ${
              isDark
                ? "bg-[#090b10] border-[#C3E41D]/30 shadow-[0_0_80px_-20px_rgba(195,228,29,0.2)]"
                : "bg-zinc-50 border-[#4d7200]/30 shadow-[0_24px_60px_-20px_rgba(77,114,0,0.16)]"
            }`}
          >
            {/* Architectural Subtle Grid Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                backgroundImage: isDark
                  ? "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)"
                  : "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            {/* Soft Radial Ambient Glow */}
            <div
              aria-hidden="true"
              className={`absolute -inset-x-10 top-1/2 -translate-y-1/2 h-56 blur-3xl pointer-events-none ${
                isDark ? "bg-[#C3E41D]/10" : "bg-[#4d7200]/10"
              }`}
            />

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
              {/* Top Pill Badge */}
              <div
                className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-mono uppercase tracking-[0.1em] sm:tracking-[0.18em] border mb-6 sm:mb-7 ${
                  isDark
                    ? "bg-[#C3E41D]/10 border-[#C3E41D]/35 text-[#C3E41D]"
                    : "bg-[#4d7200]/10 border-[#4d7200]/35 text-[#3f5c00] font-bold"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                <span>Start Your Brand Transformation</span>
              </div>

              {/* Main 2-Line Display Headline */}
              <h2
                id="cta-transformation-heading"
                className="text-2xl min-[400px]:text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-black font-mono uppercase tracking-tight leading-[1.08]"
              >
                <span className="block">LET&apos;S BUILD YOUR BRAND,</span>
                <span
                  className={`inline-block mt-1 pb-2 border-b-[3px] ${
                    isDark
                      ? "text-[#C3E41D] border-[#C3E41D]/70"
                      : "text-[#4d7200] border-[#4d7200]/70"
                  }`}
                >
                  ONLINE &amp; OFFLINE.
                </span>
              </h2>

              {/* Supporting Copy */}
              <p
                className={`mt-6 text-sm sm:text-lg max-w-2xl leading-relaxed text-justify-clean sm:text-center ${
                  isDark ? "text-neutral-300" : "text-neutral-600"
                }`}
              >
                Have a project in mind? Let&apos;s turn your idea into something people
                remember. Speak directly with our creative team today.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                <MagneticButton strength={0.25} as="a" href="#contact" className="w-full sm:w-auto">
                  <span
                    className={`w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-full font-mono text-xs sm:text-sm font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xl focus-visible:outline-none focus-visible:ring-2 ${
                      isDark
                        ? "bg-[#C3E41D] text-black hover:bg-[#d5f438] shadow-[#C3E41D]/25 focus-visible:ring-white"
                        : "bg-[#4d7200] text-white hover:bg-[#3f5c00] shadow-[#4d7200]/25 focus-visible:ring-black"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full ${isDark ? "bg-black" : "bg-white"}`}
                    />
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </MagneticButton>

                <MagneticButton strength={0.25} className="w-full sm:w-auto">
                  <a
                    href="https://wa.me/919687478839?text=Hello%20KalaKriti%2C%20I%20would%20like%20to%20start%20a%20brand%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs sm:text-sm font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xl shadow-emerald-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                </MagneticButton>
              </div>

              {/* Signature Micro Footer */}
              <p
                className={`mt-7 sm:mt-8 text-[10px] sm:text-[11px] font-mono tracking-[0.12em] sm:tracking-[0.22em] leading-relaxed uppercase ${
                  isDark ? "text-neutral-400" : "text-neutral-500 font-semibold"
                }`}
              >
                YOUR BRAND, OUR CREATIVE TOUCH! • SOCH SE SCREEN TAK
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
