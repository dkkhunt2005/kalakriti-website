import { Sparkles, Film, Compass, Target } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightCard } from "./SpotlightCard";
import { ScrambleText } from "./ScrambleText";
import { InteractiveCardCopy } from "./InteractiveCardCopy";

interface VisionProps {
  isDark: boolean;
}

export const Vision: React.FC<VisionProps> = ({ isDark }) => {
  return (
    <section
      id="vision"
      className={`py-20 sm:py-28 px-4 sm:px-8 transition-colors duration-300 ${
        isDark ? "bg-zinc-950/85 text-white" : "bg-white/90 text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={50}>
          <div className="flex flex-col items-center text-center mb-16">
            <span className={`text-xs sm:text-sm font-mono tracking-widest uppercase mb-2 ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
            }`}>
              The Philosophy
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-mono">
              SOCH SE <span className={isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}>SCREEN TAK</span>
            </h2>
            <div className={`w-20 h-1 mt-4 rounded-full ${isDark ? "bg-[#C3E41D]" : "bg-[#4d7200]"}`} />
          </div>
        </ScrollReveal>

        {/* Big Quote Card */}
        <ScrollReveal direction="zoom" delay={150}>
          <div
            className={`relative rounded-3xl p-6 sm:p-14 mb-12 sm:mb-16 border overflow-hidden backdrop-blur-xl ${
              isDark
                ? "bg-gradient-to-br from-zinc-900/90 via-zinc-900/50 to-black border-zinc-800"
                : "bg-gradient-to-br from-white via-zinc-100/70 to-zinc-200/50 border-zinc-200"
            }`}
          >
            <div className={`absolute -right-10 -bottom-10 w-64 h-64 rounded-full blur-3xl pointer-events-none ${
              isDark ? "bg-[#C3E41D]/10" : "bg-[#4d7200]/10"
            }`} />
            
            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
              <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-mono font-semibold border ${
                isDark
                  ? "bg-[#C3E41D]/20 text-[#C3E41D] border-[#C3E41D]/30"
                  : "bg-[#4d7200]/10 text-[#3f5c00] border-[#4d7200]/30 font-bold"
              }`}>
                KalaKriti.Branding
              </div>

              <p className="text-lg sm:text-3xl md:text-4xl font-light leading-relaxed sm:leading-snug text-justify-clean sm:text-center">
                "We Are Not Just A Brand, We Are A Vision, A Commitment To Excellence, And A Hub Of Creativity. Our Goal Is To Transform Ideas Into Reality With Precision, Innovation, And Cutting-Edge Technology."
              </p>

              <div className={`pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-xs sm:text-base font-mono ${
                isDark ? "text-[#C3E41D]" : "text-[#436200] font-semibold"
              }`}>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> One Brainstorm
                </span>
                <span className="hidden sm:inline">•</span>
                <span>Design & Craft</span>
                <span className="hidden sm:inline">•</span>
                <span>Boom At A Time!</span>
              </div>

              <div className="pt-4 sm:pt-6">
                <blockquote className={`text-base sm:text-xl italic font-serif leading-relaxed ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                  " हर BRAND की एक पहचान होती है, उसे सही तरह दिखाना ज़रूरी है। तैयार हैं ! "
                </blockquote>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 3 Pillars: Horizontal Swipe on Mobile, Grid on Desktop */}
        <ScrollReveal direction="up" delay={250}>
          <div>
            <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar pt-5 pb-6 -mx-4 px-4 md:grid md:grid-cols-3 md:overflow-visible md:pt-0 md:pb-0 md:mx-0 md:px-0 gap-4 sm:gap-8">
              <SpotlightCard
                isDark={isDark}
                className={`group w-[85vw] sm:w-[70vw] md:w-auto flex-shrink-0 snap-center p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                  isDark ? "bg-zinc-900/40 border-zinc-800 hover:border-[#C3E41D]/40 data-[active=true]:border-[#C3E41D]/50" : "bg-white border-zinc-200 hover:border-[#4d7200]/40 data-[active=true]:border-[#4d7200]/50 shadow-sm"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 font-bold transition-transform duration-300 group-hover:scale-110 group-data-[active=true]:scale-110 ${
                  isDark ? "bg-[#C3E41D]/15 text-[#C3E41D]" : "bg-[#4d7200]/15 text-[#3f5c00]"
                }`}>
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className={`text-xl font-bold mb-3 font-mono transition-colors ${
                  isDark ? "group-hover:text-[#C3E41D] group-data-[active=true]:text-[#C3E41D]" : "group-hover:text-[#4d7200] group-data-[active=true]:text-[#4d7200]"
                }`}>
                  <ScrambleText text="01. Creative Strategy" />
                </h3>
                <InteractiveCardCopy
                  isDark={isDark}
                  description="Every successful campaign begins with an in-depth brainstorm. We decode your brand DNA to create a positioning that cuts through market noise."
                  descriptionClassName="text-sm leading-relaxed"
                />
              </SpotlightCard>

              <SpotlightCard
                isDark={isDark}
                className={`group w-[85vw] sm:w-[70vw] md:w-auto flex-shrink-0 snap-center p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                  isDark ? "bg-zinc-900/40 border-zinc-800 hover:border-[#C3E41D]/40 data-[active=true]:border-[#C3E41D]/50" : "bg-white border-zinc-200 hover:border-[#4d7200]/40 data-[active=true]:border-[#4d7200]/50 shadow-sm"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 font-bold transition-transform duration-300 group-hover:scale-110 group-data-[active=true]:scale-110 ${
                  isDark ? "bg-[#C3E41D]/15 text-[#C3E41D]" : "bg-[#4d7200]/15 text-[#3f5c00]"
                }`}>
                  <Film className="w-6 h-6" />
                </div>
                <h3 className={`text-xl font-bold mb-3 font-mono transition-colors ${
                  isDark ? "group-hover:text-[#C3E41D] group-data-[active=true]:text-[#C3E41D]" : "group-hover:text-[#4d7200] group-data-[active=true]:text-[#4d7200]"
                }`}>
                  <ScrambleText text="02. Cinematic Execution" />
                </h3>
                <InteractiveCardCopy
                  isDark={isDark}
                  description="From hyper-detailed macro jewelry product shoots to high-fashion model sets and 3D CGI advertisements, we produce visuals with uncompromising elegance."
                  descriptionClassName="text-sm leading-relaxed"
                />
              </SpotlightCard>

              <SpotlightCard
                isDark={isDark}
                className={`group w-[85vw] sm:w-[70vw] md:w-auto flex-shrink-0 snap-center p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                  isDark ? "bg-zinc-900/40 border-zinc-800 hover:border-[#C3E41D]/40 data-[active=true]:border-[#C3E41D]/50" : "bg-white border-zinc-200 hover:border-[#4d7200]/40 data-[active=true]:border-[#4d7200]/50 shadow-sm"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 font-bold transition-transform duration-300 group-hover:scale-110 group-data-[active=true]:scale-110 ${
                  isDark ? "bg-[#C3E41D]/15 text-[#C3E41D]" : "bg-[#4d7200]/15 text-[#3f5c00]"
                }`}>
                  <Target className="w-6 h-6" />
                </div>
                <h3 className={`text-xl font-bold mb-3 font-mono transition-colors ${
                  isDark ? "group-hover:text-[#C3E41D] group-data-[active=true]:text-[#C3E41D]" : "group-hover:text-[#4d7200] group-data-[active=true]:text-[#4d7200]"
                }`}>
                  <ScrambleText text="03. 360 Impact" />
                </h3>
                <InteractiveCardCopy
                  isDark={isDark}
                  description="We turn single posts into complete digital movements. Cohesive Instagram grids, compelling narratives, and brand identities that convert audiences into loyal patrons."
                  descriptionClassName="text-sm leading-relaxed"
                />
              </SpotlightCard>
            </div>

            {/* Mobile Swipe Hint */}
            <div className={`md:hidden flex items-center justify-center gap-1.5 text-xs font-mono mt-2 ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
            }`}>
              <span>← Swipe to explore pillars →</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
