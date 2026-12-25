import type { CSSProperties } from "react";
import { cn } from "@platform/ui";
import { DrawOnView } from "@/components/brand/DrawOnView";
import type { Step } from "@/content/types";

/** Numbered steps, side by side on wide screens and stacked on phones. */
export function StepTrack({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <DrawOnView className={className}>
      <ol className={cn("grid gap-x-10 gap-y-9", steps.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3")}>
        {steps.map((step, i) => (
          <li key={step.title} className="relative pt-6">
            <span aria-hidden="true" className="step-rule absolute inset-x-0 top-0 h-[3px] bg-ink" style={{ "--i": i } as CSSProperties} />
            <div className="flex items-baseline justify-between gap-4">
              <span aria-hidden="true" className="text-[2rem] font-semibold leading-none [font-stretch:115%]">
                {i + 1}
              </span>
              {step.tag && <span className="text-base font-semibold text-soft">{step.tag}</span>}
            </div>
            <h3 className="mt-4 text-2xl leading-snug">{step.title}</h3>
            {step.line && <p className="mt-2 text-lg leading-relaxed text-soft">{step.line}</p>}
          </li>
        ))}
      </ol>
    </DrawOnView>
  );
}
