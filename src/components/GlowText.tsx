import { CSSProperties, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface GlowTextProps {
  text: string;
  className?: string;
  // Milliseconds before the first letter starts, and between letters.
  delay?: number;
  stagger?: number;
}

// Reveals text letter by letter once it scrolls into view: each letter's
// outline is traced as a thin stroke, then the solid letter fades in beneath
// it. Words stay whole so lines wrap normally, and screen readers get the
// plain text. The outlines are removed once drawn, so copying the text or
// reading the page gets each letter only once.
const DRAW_MS = 1500; // matches the draw-stroke animation in index.css

const GlowText = ({ text, className, delay = 0, stagger = 45 }: GlowTextProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [drawn, setDrawn] = useState(false);
  // Distance from the top of a letter's box to its baseline, so each SVG
  // outline sits exactly on its letter.
  const [baseline, setBaseline] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      if (probeRef.current) setBaseline(probeRef.current.offsetTop);
    };
    measure();
    document.fonts?.ready.then(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const letters = text.replace(/ /g, "").length;
  const started = revealed && baseline !== null;
  useEffect(() => {
    if (!started) return;
    const id = window.setTimeout(() => setDrawn(true), delay + letters * stagger + DRAW_MS);
    return () => window.clearTimeout(id);
  }, [started, delay, letters, stagger]);

  let index = 0;
  return (
    <span
      ref={ref}
      className={cn("draw-text", className)}
      data-revealed={started || undefined}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="select-none">
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((char, c) => {
                const first = index === 0;
                return (
                  <span
                    key={c}
                    className="draw-letter"
                    style={{ "--draw-delay": `${delay + index++ * stagger}ms` } as CSSProperties}
                  >
                    {first && <span ref={probeRef} className="draw-probe" />}
                    <span className="draw-fill">{char}</span>
                    {baseline !== null && !drawn && (
                      <svg className="draw-stroke">
                        <text x="0" y={baseline}>
                          {char}
                        </text>
                      </svg>
                    )}
                  </span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
};

export default GlowText;
