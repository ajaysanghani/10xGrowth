"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@platform/ui";
import { agentExample } from "@/content/agents";

const { steps } = agentExample;
const STEP_MS = 850;

/**
 * Plays the example enquiry once when it scrolls into view, one step at a time.
 * Everything is visible from the start without JavaScript or with reduced motion.
 */
export function AgentDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const [shown, setShown] = useState(steps.length);

  const play = useCallback(() => {
    clearTimeout(timer.current);
    setShown(0);
    const next = (count: number) => {
      timer.current = setTimeout(() => {
        setShown(count);
        if (count < steps.length) next(count + 1);
      }, count === 1 ? 300 : STEP_MS);
    };
    next(1);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(timer.current);
    };
  }, [play]);

  return (
    <div ref={ref} className="on-indigo rounded-3xl bg-neel p-6 text-white sm:p-9">
      <ol>
        {steps.map((step, i) => {
          const person = step.who === "person";
          return (
            <li
              key={step.what}
              className={cn(
                "relative grid grid-cols-[2rem_1fr] gap-x-4 pb-7 transition-[opacity,transform] duration-500 last:pb-0 sm:grid-cols-[2rem_5.5rem_1fr]",
                i < shown ? "opacity-100" : "translate-y-2 opacity-0",
              )}
            >
              {i < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[14px] top-8 w-[3px] bg-white/25" />}
              <span
                aria-hidden="true"
                className={cn("mt-0.5 h-8 w-8 rounded-full border-[5px]", person ? "border-genda bg-genda" : "border-strand-agents")}
              />
              <span className="self-start pt-1 text-base text-neel-pale">{step.when}</span>
              <span className="col-start-2 leading-snug sm:col-start-3 sm:pt-0.5">
                <span className={cn("block text-base", person ? "font-semibold text-genda" : "text-neel-pale")}>
                  {person ? agentExample.person : "Agent"}
                </span>
                <span className="block text-lg">{step.what}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <button type="button" onClick={play} className="link mt-7 py-1 text-base motion-reduce:hidden">
        Play again
      </button>
    </div>
  );
}
