"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "@platform/ui";
import { StrandMark } from "@/components/brand/Kolam";
import { SiteLink } from "@/components/site/SiteLink";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import { planTool } from "@/content/first-90-days";
import { gapFinder, gaps } from "@/content/home";
import { suggestEnquiry } from "@/lib/enquiry";
import { drawKolam, type Dot } from "@/lib/kolam";

const PER_ROW = 3;
const cellOf = (index: number): Dot => [index % PER_ROW, Math.floor(index / PER_ROW)];

/**
 * Nine words, each a dot. Marking a word as a gap draws a line around it, and
 * neighbouring gaps join into one line. Beside it: who or what would fill them.
 */
export function GapFinder() {
  const [marked, setMarked] = useState<number[]>(gapFinder.example);
  const [touched, setTouched] = useState(false);

  const { lines, size } = useMemo(() => drawKolam(marked.map(cellOf), PER_ROW), [marked]);
  const chosen = gaps.filter((_, i) => marked.includes(i));

  const toggle = (index: number) => {
    setTouched(true);
    // Sorted, so the same words always give the same drawing.
    setMarked((now) => (now.includes(index) ? now.filter((i) => i !== index) : [...now, index].sort((a, b) => a - b)));
  };

  const suggest = () => suggestEnquiry({ message: `Our team is short of: ${chosen.map((g) => g.say).join(", ")}.\n\n` });
  const planHref = `/first-90-days?gaps=${chosen
    .slice(0, planTool.most)
    .map((g) => g.id)
    .join(",")}`;

  return (
    <Band id="gaps" labelledBy="gaps-heading">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1.08fr_1fr]">
        <div>
          <Heading id="gaps-heading">{gapFinder.heading}</Heading>
          <Intro className="mt-4">{gapFinder.intro}</Intro>

          <div className="relative mx-auto mt-4 aspect-square w-full max-w-[34rem] lg:-mt-1 lg:mb-[-3rem]">
            <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className="draws absolute inset-0 h-full w-full overflow-visible [--draw-for:0.9s] [--draw-gap:0s]">
              {lines.map((d) => (
                <path key={d} d={d} pathLength={1} className="kolam-line stroke-neel" style={{ strokeWidth: 6.5 }} />
              ))}
            </svg>
            <ul className="absolute inset-[1.9%] grid grid-cols-3 grid-rows-3" aria-label="Where your team may be short">
              {gaps.map((gap, i) => {
                const on = marked.includes(i);
                return (
                  <li key={gap.word}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(i)}
                      className="group flex h-full w-full flex-col items-center justify-center rounded-full px-[14%] pb-[8%] text-center"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mb-1.5 h-3 w-3 rounded-full border-[3px] transition-colors duration-200",
                          on ? "border-neel bg-white" : "border-ink bg-ink group-hover:border-genda group-hover:bg-genda",
                        )}
                      />
                      <span className={cn("max-w-[5em] text-balance text-[15px] leading-[1.15] sm:text-lg sm:leading-[1.15]", on ? "font-semibold text-ink" : "text-soft group-hover:text-ink")}>
                        {gap.word}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="self-center rounded-3xl bg-mist p-6 sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-2xl">{gapFinder.resultHeading}</h3>
            {marked.length > 0 && (
              <button
                type="button"
                className="link py-1 text-base"
                onClick={() => {
                  setTouched(true);
                  setMarked([]);
                }}
              >
                Clear
              </button>
            )}
          </div>
          <p className="mt-1 text-base text-soft" role="status">
            {!touched ? gapFinder.exampleNote : marked.length > 0 ? `${marked.length} of ${gaps.length} marked` : gapFinder.empty}
          </p>

          <ul className="mt-4">
            {chosen.map((gap) => (
              <li key={gap.name} className="flex gap-4 border-t border-rule py-4 motion-safe:animate-[rise-in_0.35s_var(--ease-out)]">
                <StrandMark strand={gap.strand} className="mt-0.5" />
                <div>
                  <h4 className="text-xl leading-snug">
                    <Link href={gap.href} className="underline decoration-rule decoration-2 underline-offset-4 hover:decoration-genda">
                      {gap.name}
                    </Link>
                  </h4>
                  <p className="mt-0.5 text-lg leading-snug text-soft">{gap.line}</p>
                </div>
              </li>
            ))}
          </ul>

          {chosen.length > 0 && (
            <SiteLink href="#contact" onClick={touched ? suggest : undefined} className="btn btn-genda mt-4 w-full px-4 text-[17px] sm:text-lg">
              {gapFinder.button}
            </SiteLink>
          )}
          {chosen.length > 0 && <TextLink link={{ label: gapFinder.planLink, href: planHref }} className="mt-4" />}
        </div>
      </div>
    </Band>
  );
}
