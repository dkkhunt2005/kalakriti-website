import React from "react";
import { CREATIVE_DISCIPLINES } from "../data/disciplines";

interface DisciplineMarqueeProps {
  isDark: boolean;
}

export const DisciplineMarquee: React.FC<DisciplineMarqueeProps> = ({ isDark }) => {
  const renderTrack = (isDuplicate: boolean) => (
    <div
      aria-hidden={isDuplicate ? true : undefined}
      className="flex items-center shrink-0"
    >
      {CREATIVE_DISCIPLINES.map((discipline) => (
        <div
          key={`${isDuplicate ? "dup" : "main"}-${discipline.id}`}
          className="inline-flex items-center shrink-0"
        >
          <span
            className={`text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.16em] whitespace-nowrap px-5 sm:px-7 ${
              isDark ? "text-neutral-300" : "text-zinc-800"
            }`}
          >
            {discipline.label}
          </span>
          <span
            aria-hidden="true"
            className={`text-xs select-none ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
            }`}
          >
            ◆
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      aria-label="KalaKriti Creative Disciplines"
      className={`marquee-wrapper relative w-full overflow-hidden border-y py-4 sm:py-5 transition-colors duration-300 ${
        isDark
          ? "bg-[#07090e]/95 border-zinc-800/80"
          : "bg-zinc-100/95 border-zinc-200"
      }`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
      }}
    >
      <div className="flex w-max animate-marquee">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
};
