import { cn } from "@platform/ui";

/** A person's own words, set large. */
export function Quote({ children, by, className }: { children: React.ReactNode; by: string; className?: string }) {
  return (
    <figure className={cn("border-l-[6px] border-genda pl-7", className)}>
      <blockquote className="max-w-[24ch] text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight [font-stretch:112%]">&ldquo;{children}&rdquo;</blockquote>
      <figcaption className="mt-4 text-lg text-soft">{by}</figcaption>
    </figure>
  );
}
