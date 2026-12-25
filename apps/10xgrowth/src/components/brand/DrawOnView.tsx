"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Draws the kolam lines inside it once, when they scroll into view. Without
 * JavaScript, with reduced motion, or if already on screen, the lines are
 * simply there from the start.
 */
export function DrawOnView({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"wait" | "run">();

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setState("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("run");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-draw={state} className={className}>
      {children}
    </div>
  );
}
