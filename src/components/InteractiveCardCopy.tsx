import React from "react";

interface InteractiveCardCopyProps {
  isDark: boolean;
  sublabel?: string;
  description: string;
  sublabelClassName?: string;
  descriptionClassName?: string;
}

export const InteractiveCardCopy: React.FC<InteractiveCardCopyProps> = ({
  isDark,
  sublabel,
  description,
  sublabelClassName = "",
  descriptionClassName = "text-xs sm:text-sm leading-relaxed",
}) => {
  return (
    <div className="space-y-3">
      {sublabel && (
        <div
          className={`text-xs font-mono transition-all duration-300 group-hover:translate-x-1 group-data-[active=true]:translate-x-1 ${
            isDark
              ? "text-neutral-400 group-hover:text-[#C3E41D] group-data-[active=true]:text-[#C3E41D]"
              : "text-neutral-500 group-hover:text-[#4d7200] group-hover:font-semibold group-data-[active=true]:text-[#4d7200] group-data-[active=true]:font-semibold"
          } ${sublabelClassName}`}
        >
          {sublabel}
        </div>
      )}

      <div className="group/copy relative pl-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1 group-data-[active=true]:translate-x-1 hover:translate-x-1.5">
        {/* Static faint guide rail */}
        <span
          aria-hidden="true"
          className={`absolute left-0 top-1 bottom-1 w-[2px] rounded-full transition-colors duration-300 ${
            isDark ? "bg-zinc-800" : "bg-zinc-200"
          }`}
        />

        {/* Animated radiant accent beam expanding top-to-bottom on desktop hover OR mobile card focus */}
        <span
          aria-hidden="true"
          className={`absolute left-0 top-1 bottom-1 w-[2px] rounded-full origin-top scale-y-0 group-hover:scale-y-100 group-data-[active=true]:scale-y-100 group-hover/copy:scale-y-100 transition-transform duration-500 ease-out ${
            isDark
              ? "bg-[#C3E41D] shadow-[0_0_10px_#C3E41D]"
              : "bg-[#4d7200] shadow-[0_0_8px_rgba(77,114,0,0.45)]"
          }`}
        />

        <p
          className={`${descriptionClassName} text-justify-clean transition-colors duration-300 ${
            isDark
              ? "text-neutral-400 group-hover:text-neutral-200 group-data-[active=true]:text-neutral-200 group-hover/copy:text-white"
              : "text-neutral-600 group-hover:text-zinc-800 group-data-[active=true]:text-zinc-800 group-hover/copy:text-black"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
};
