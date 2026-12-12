import { Lightbulb, PenTool, Camera, Flame } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightCard } from "./SpotlightCard";
import { ScrambleText } from "./ScrambleText";
import { InteractiveCardCopy } from "./InteractiveCardCopy";

interface ProcessProps {
  isDark: boolean;
}

export const Process: React.FC<ProcessProps> = ({ isDark }) => {
  const steps = [
    {
      num: "01",
      title: "Brainstorm",
      hindi: "सोच (Concept)",
      desc: "Deep-dive into client vision, target demographics, and market gap analysis to formulate the campaign narrative.",
      icon: Lightbulb,
    },
    {
      num: "02",
      title: "Design & Script",
      hindi: "कला (Aesthetics)",
      desc: "Moodboards, lighting sketches, storyboard layouts, and typography palettes engineered for maximum brand resonance.",
      icon: PenTool,
    },
    {
      num: "03",
      title: "Shoot & Craft",
      hindi: "निर्माण (Production)",
      desc: "Studio production with cine-gear, macro lenses, 3D CGI rendering, and bespoke sound engineering.",
      icon: Camera,
    },
    {
      num: "04",
      title: "Screen & Boom!",
      hindi: "प्रसार (Launch)",
      desc: "Multi-platform deployment, curated Instagram launch grids, and high-converting ad collaterals delivered ready to captivate audiences.",
      icon: Flame,
    },
  ];

  return (
    <section
      id="process"
      className={`py-20 sm:py-28 px-4 sm:px-8 transition-colors duration-300 ${
        isDark ? "bg-black/85 text-white" : "bg-zinc-50/90 text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal direction="up" delay={50}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`text-xs font-mono tracking-widest uppercase ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
            }`}>
              Workflow
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-mono mt-2 mb-4">
              HOW WE CREATE <span className={isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}>MAGIC</span>
            </h2>
            <p className={`text-sm sm:text-base ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
              "Let's Create Some Branding Magic Together — One Brainstorm, Design & Boom At A Time!"
            </p>
          </div>
        </ScrollReveal>

        {/* Process Steps: Horizontal Swipe on Mobile, Grid on Desktop */}
        <ScrollReveal direction="up" delay={150}>
          <div>
            <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar pt-5 pb-6 -mx-4 px-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible sm:pt-0 sm:pb-0 sm:mx-0 sm:px-0 gap-4 sm:gap-6 relative">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <SpotlightCard
                    key={step.num}
                    isDark={isDark}
                    className={`group w-[82vw] sm:w-auto flex-shrink-0 snap-center p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                      isDark
                        ? "bg-zinc-950/60 border-zinc-800/80 hover:border-[#C3E41D]/50 data-[active=true]:border-[#C3E41D]/50"
                        : "bg-white border-zinc-200 hover:border-[#4d7200]/50 data-[active=true]:border-[#4d7200]/50 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className={`text-3xl font-black font-mono transition-transform duration-300 group-hover:scale-105 group-data-[active=true]:scale-105 ${
                        isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                      }`}>
                        {step.num}
                      </span>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-data-[active=true]:scale-110 ${
                        isDark
                          ? "bg-[#C3E41D]/10 text-[#C3E41D] group-hover:bg-[#C3E41D] group-hover:text-black group-data-[active=true]:bg-[#C3E41D] group-data-[active=true]:text-black"
                          : "bg-[#4d7200]/15 text-[#3f5c00] group-hover:bg-[#4d7200] group-hover:text-white group-data-[active=true]:bg-[#4d7200] group-data-[active=true]:text-white"
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className={`text-xl font-bold font-mono tracking-tight mb-1.5 transition-colors duration-300 ${
                      isDark ? "group-hover:text-[#C3E41D] group-data-[active=true]:text-[#C3E41D]" : "group-hover:text-[#4d7200] group-data-[active=true]:text-[#4d7200]"
                    }`}>
                      <ScrambleText text={step.title} />
                    </h3>
                    <InteractiveCardCopy
                      isDark={isDark}
                      sublabel={step.hindi}
                      description={step.desc}
                    />
                  </SpotlightCard>
                );
              })}
            </div>

            {/* Mobile Swipe Hint */}
            <div className={`sm:hidden flex items-center justify-center gap-1.5 text-xs font-mono mt-3 ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
            }`}>
              <span>← Swipe 4 workflow steps →</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
