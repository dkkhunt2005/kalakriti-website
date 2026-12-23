import { useMemo } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { LogoLoop, type LogoItem } from "./LogoLoop";

interface OurClientsProps {
  isDark: boolean;
}

interface ClientLogoData {
  src: string;
  alt: string;
}

const CLIENT_LOGOS: ClientLogoData[] = [
  { src: "/logos/1.jpg", alt: "Adelaide" },
  { src: "/logos/2.jpg", alt: "Beast Bites" },
  { src: "/logos/3.jpg", alt: "ARPITA CHS Ltd" },
  { src: "/logos/4.jpg", alt: "Diamoraa Jewels" },
  { src: "/logos/5.jpg", alt: "FewMore" },
  { src: "/logos/6.jpg", alt: "Gopinathji Sales" },
  { src: "/logos/7.jpg", alt: "Ni Hao Textiles" },
  { src: "/logos/8.jpg", alt: "Ajar" },
  { src: "/logos/9.jpg", alt: "Rajrang Navratri 2.0" },
  { src: "/logos/10.jpg", alt: "Halar Ni Raasleela 2.0" },
  { src: "/logos/11.jpg", alt: "Safo Furniture" },
  { src: "/logos/12.jpg", alt: "The Soor-e-Navratri" },
  { src: "/logos/13.jpg", alt: "Shwet Ratri" },
  { src: "/logos/14.jpg", alt: "Varn" },
  { src: "/logos/15.jpg", alt: "Khodaldham Masala" },
];

export const OurClients: React.FC<OurClientsProps> = ({ isDark }) => {
  const logos: LogoItem[] = useMemo(
    () =>
      CLIENT_LOGOS.map((client) => ({
        title: client.alt,
        node: (
          <div
            className={`group/tile relative aspect-square w-[128px] h-[128px] sm:w-[160px] sm:h-[160px] rounded-2xl overflow-hidden bg-black border transition-all duration-300 ${
              isDark
                ? "border-zinc-800/90 hover:border-[#C3E41D]/70 hover:shadow-[0_0_24px_rgba(195,228,29,0.22)]"
                : "border-zinc-300 hover:border-[#4d7200]/70 shadow-md hover:shadow-xl"
            }`}
          >
            <img
              src={client.src}
              width={1081}
              height={1081}
              alt={`${client.alt} client logo`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="w-full h-full object-contain transition-transform duration-300 group-hover/tile:scale-105"
            />
          </div>
        ),
      })),
    [isDark]
  );

  return (
    <section
      id="clients"
      aria-label="Our Clients"
      className={`py-16 sm:py-24 transition-colors duration-300 border-y ${
        isDark
          ? "bg-zinc-950/60 border-zinc-900 text-white"
          : "bg-zinc-50/90 border-zinc-200 text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-8 sm:mb-10">
        <ScrollReveal direction="up" delay={50}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span
                className={`text-xs font-mono tracking-widest uppercase ${
                  isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
                }`}
              >
                Brand Partnerships
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-mono mt-1.5">
                OUR{" "}
                <span className={isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}>
                  CLIENTS
                </span>
              </h2>
            </div>

            <p
              className={`text-xs sm:text-sm font-mono max-w-md ${
                isDark ? "text-neutral-400" : "text-neutral-600"
              }`}
            >
              15+ brands &amp; creative campaigns we have partnered with across identity design, packaging, and digital storytelling.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Single Horizontal Infinite LogoLoop — Full Original Colors */}
      <div className="max-w-7xl mx-auto px-2 sm:px-8">
        <LogoLoop
          logos={logos}
          speed={85}
          direction="left"
          layout="line"
          logoHeight={160}
          gap={20}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutWidth={0.07}
          draggable
          ariaLabel="KalaKriti Clients"
        />
      </div>
    </section>
  );
};
