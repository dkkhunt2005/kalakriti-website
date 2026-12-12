import { Layers, Video, Sparkles, Box, ShieldCheck, Share2, ArrowRight } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SpotlightCard } from "./SpotlightCard";
import { ScrambleText } from "./ScrambleText";
import { InteractiveCardCopy } from "./InteractiveCardCopy";

interface ServicesProps {
  isDark: boolean;
}

export const Services: React.FC<ServicesProps> = ({ isDark }) => {
  const services = [
    {
      id: "01",
      title: "Brand Identity",
      tagline: "Total visual language & soul",
      description:
        "Complete brand guidelines, color theory, luxury typography palettes, and consistent brand persona crafted to make your business unmistakable.",
      icon: ShieldCheck,
      highlight: true,
    },
    {
      id: "02",
      title: "Social Media Marketing",
      tagline: "Curated grids & high-retention feeds",
      description:
        "Full-funnel organic & paid social strategy, high-aesthetic Instagram grid layouts, viral reels editing, and community growth tailored for modern luxury brands.",
      icon: Share2,
      highlight: false,
    },
    {
      id: "03",
      title: "Logo Design",
      tagline: "Timeless, bespoke emblems",
      description:
        "Distinctive monograms and visual marks that encapsulate your legacy, engineered with mathematical precision for screens, print, and physical embossing.",
      icon: Layers,
      highlight: false,
    },
    {
      id: "04",
      title: "CGI Ads",
      tagline: "Photorealistic 3D wonders",
      description:
        "Surreal 3D computer graphics commercials, floating jewelry simulations, mind-bending visual effects, and hyper-modern product reveals.",
      icon: Box,
      highlight: true,
    },
    {
      id: "05",
      title: "Brand Films",
      tagline: "Cinematic commercial films",
      description:
        "Broadcast-grade commercial shoots with cinema cameras, master lighting, evocative scripts, and sound design that leave a lasting emotional imprint.",
      icon: Video,
      highlight: false,
    },
    {
      id: "06",
      title: "360 Branding",
      tagline: "From concept to market positioning & impact",
      description:
        "An end-to-end creative partnership: packaging design, campaign rollout, launch activations, website design, and offline collateral under one roof.",
      icon: Sparkles,
      highlight: false,
    },
  ];

  return (
    <section
      id="services"
      className={`py-20 sm:py-28 px-4 sm:px-8 transition-colors duration-300 ${
        isDark ? "bg-black/85 text-white" : "bg-zinc-50/90 text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollReveal direction="up" delay={50}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-4 sm:gap-6 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className={`text-xs font-mono tracking-widest uppercase ${
                  isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
                }`}>
                  Work Profile
                </span>
                <span className="text-xs font-hindi text-neutral-400">(कार्य श्रेणी)</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-mono">
                SERVICES & <span className={isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}>CAPABILITIES</span>
              </h2>
            </div>
            <p className={`max-w-md mx-auto md:mx-0 text-sm sm:text-base font-light leading-relaxed text-justify-clean md:text-left ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
              Specialized in elevating jewelry, fashion, and lifestyle startups through next-generation creative craftsmanship.
            </p>
          </div>
        </ScrollReveal>

        {/* Services: Horizontal Swipe on Mobile, Grid on Desktop */}
        <ScrollReveal direction="up" delay={150}>
          <div>
            <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar pt-5 pb-6 -mx-4 px-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible md:pt-0 md:pb-0 md:mx-0 md:px-0 gap-4 sm:gap-6">
              {services.map((service) => {
                const IconComponent = service.icon;
                return (
                  <SpotlightCard
                    key={service.id}
                    isDark={isDark}
                    className={`w-[85vw] sm:w-[70vw] md:w-auto flex-shrink-0 snap-center group p-6 sm:p-8 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                      isDark
                        ? service.highlight
                          ? "bg-zinc-900/80 border-[#C3E41D]/40 shadow-lg shadow-[#C3E41D]/5 data-[active=true]:border-[#C3E41D]/70"
                          : "bg-zinc-900/30 border-zinc-800/80 hover:border-zinc-700 data-[active=true]:border-[#C3E41D]/50"
                        : service.highlight
                        ? "bg-white border-[#4d7200] shadow-md ring-1 ring-[#4d7200]/20"
                        : "bg-white/70 border-zinc-200 hover:border-zinc-300 data-[active=true]:border-[#4d7200]/60 shadow-sm"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md ${
                          isDark ? "text-[#C3E41D] bg-[#C3E41D]/10" : "text-[#3f5c00] bg-[#4d7200]/15"
                        }`}>
                          {service.id}
                        </span>
                        <div className={`p-3 rounded-xl transition-all duration-300 group-hover:scale-110 group-data-[active=true]:scale-110 ${
                          isDark
                            ? "bg-zinc-800/80 group-hover:bg-[#C3E41D] group-hover:text-black group-data-[active=true]:bg-[#C3E41D] group-data-[active=true]:text-black text-[#C3E41D]"
                            : "bg-zinc-100 group-hover:bg-[#4d7200] group-hover:text-white group-data-[active=true]:bg-[#4d7200] group-data-[active=true]:text-white text-zinc-800"
                        }`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className={`text-xl sm:text-2xl font-bold font-mono tracking-tight mb-2 transition-colors ${
                        isDark ? "group-hover:text-[#C3E41D] group-data-[active=true]:text-[#C3E41D]" : "group-hover:text-[#4d7200] group-data-[active=true]:text-[#4d7200]"
                      }`}>
                        <ScrambleText text={service.title} />
                      </h3>
                      <InteractiveCardCopy
                        isDark={isDark}
                        sublabel={service.tagline}
                        description={service.description}
                        descriptionClassName="text-sm leading-relaxed"
                      />
                    </div>

                    <div className="mt-8 pt-4 border-t border-zinc-800/30 flex items-center justify-between text-xs font-mono">
                      <a
                        href="#contact"
                        className={`inline-flex items-center gap-1 group-hover:underline font-semibold ${
                          isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                        }`}
                      >
                        <span>Discuss Project</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1.5" />
                      </a>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            {/* Mobile Swipe Indicator */}
            <div className={`md:hidden flex items-center justify-center gap-1.5 text-xs font-mono mt-3 ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
            }`}>
              <span>← Swipe 6 services →</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
