import React, { useRef } from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
  as?: "button" | "a" | "div";
  href?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = "",
  onClick,
  strength = 0.35,
  as = "div",
  href,
}) => {
  const btnRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    btnRef.current.style.transform = `translate3d(${deltaX.toFixed(2)}px, ${deltaY.toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    btnRef.current.style.transform = "translate3d(0px, 0px, 0px)";
  };

  const commonProps = {
    ref: (el: any) => (btnRef.current = el),
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    className: `inline-flex items-center justify-center transition-transform duration-200 ease-out will-change-transform ${className}`,
  };

  if (as === "a" && href) {
    return (
      <a href={href} {...commonProps}>
        {children}
      </a>
    );
  }

  if (as === "button") {
    return (
      <button type="button" {...commonProps}>
        {children}
      </button>
    );
  }

  return (
    <div {...commonProps}>
      {children}
    </div>
  );
};
