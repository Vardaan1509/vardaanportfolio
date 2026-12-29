import { useEffect, useRef, useState } from "react";

// Becomes true the first time the element scrolls into view, and stays true.
export const useScrollAnimation = ({ threshold = 0.1 }: { threshold?: number } = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = ref.current;
    if (!current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold, rootMargin: "20px" }
    );
    observer.observe(current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible] as const;
};
