"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@platform/ui";

const AUTO_ADVANCE_MS = 3500;
const buttonClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-slate-700 shadow-sm active:scale-95";

/**
 * Phones: a swipeable row where the centred card grows into focus. It moves on
 * by itself while on screen, and stops as soon as the visitor touches it (or if
 * they prefer reduced motion). From tablet up: a plain grid.
 */
export function SpecialistCarousel({ items }: { items: { name: string; card: React.ReactNode }[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);

  // Scrolls only the row, so the page itself never jumps.
  const goTo = (index: number) => {
    const list = listRef.current;
    const card = list?.children[(index + items.length) % items.length] as HTMLElement | undefined;
    if (!list || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: card.offsetLeft - (list.clientWidth - card.offsetWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const onScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const centre = list.scrollLeft + list.clientWidth / 2;
    const distances = Array.from(list.children as HTMLCollectionOf<HTMLElement>, (card) =>
      Math.abs(card.offsetLeft + card.offsetWidth / 2 - centre),
    );
    setActive(distances.indexOf(Math.min(...distances)));
  };

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.6 });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView || !window.matchMedia("(max-width: 767px)").matches) return;
    const timer = setTimeout(() => goTo(active + 1), AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  });

  const step = (by: number) => {
    setPlaying(false);
    goTo(active + by);
  };

  return (
    <div role="group" aria-label="Specialists">
      <ul
        ref={listRef}
        onScroll={onScroll}
        onPointerDown={() => setPlaying(false)}
        onFocus={() => setPlaying(false)}
        className="relative -mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[14%] py-4 [scrollbar-width:none] sm:-mx-6 md:mx-0 md:mt-6 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:p-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <li
            key={item.name}
            className={cn(
              "w-full flex-shrink-0 snap-center transition duration-500 motion-reduce:transition-none md:scale-100 md:opacity-100",
              i === active ? "scale-100 opacity-100" : "scale-90 opacity-60",
            )}
          >
            {item.card}
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-center justify-center gap-4 md:hidden">
        <button type="button" onClick={() => step(-1)} aria-label="Previous specialist" className={buttonClass}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <div aria-hidden="true" className="flex items-center gap-2">
          {items.map((item, i) => (
            <span
              key={item.name}
              className={cn("h-2 rounded-full transition-all duration-500", i === active ? "w-6 bg-[#1976d2]" : "w-2 bg-slate-300")}
            />
          ))}
        </div>
        <button type="button" onClick={() => step(1)} aria-label="Next specialist" className={buttonClass}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause automatic scrolling" : "Play automatic scrolling"}
          className={buttonClass}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
