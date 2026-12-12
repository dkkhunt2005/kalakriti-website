import React, { useState, useEffect, useRef } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  scrambleOnHover?: boolean;
  style?: React.CSSProperties;
}

const GLYPHS = "0123456789ABCDEF_/~*<>[#]";

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = "",
  scrambleOnHover = true,
  style,
}) => {
  const [displayText, setDisplayText] = useState(text);
  const isScramblingRef = useRef(false);
  const originalTextRef = useRef(text);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    originalTextRef.current = text;
    if (!isScramblingRef.current) {
      setDisplayText(text);
    }
  }, [text]);

  const scramble = () => {
    if (isScramblingRef.current) return;
    isScramblingRef.current = true;

    let iteration = 0;
    const maxIterations = originalTextRef.current.length * 2.5;

    const update = () => {
      setDisplayText(
        originalTextRef.current
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration / 2.5) {
              return originalTextRef.current[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      if (iteration < maxIterations) {
        iteration++;
        frameRef.current = requestAnimationFrame(update);
      } else {
        setDisplayText(originalTextRef.current);
        isScramblingRef.current = false;
      }
    };

    frameRef.current = requestAnimationFrame(update);
  };

  const handleMouseEnter = () => {
    if (scrambleOnHover) {
      scramble();
    }
  };

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <span
      onMouseEnter={handleMouseEnter}
      className={`inline-block transition-colors cursor-default ${className}`}
      style={style}
    >
      {displayText}
    </span>
  );
};
