import { togetherIndian, togetherWorld } from "@/content/together";
import { cn } from "@platform/ui";

/** The word "together", in Indian languages first and then from further away. */
export function Together({ className }: { className?: string }) {
  return (
    <p role="img" aria-label="The word together, in twelve Indian languages and six from elsewhere" className={cn("flex flex-wrap items-center gap-x-6 gap-y-3", className)}>
      {togetherIndian.map((t) => (
        <svg key={t.code} viewBox={`0 0 ${t.width} 58`} className="h-[34px] w-auto fill-current" aria-hidden="true">
          <use href={`/together.svg#${t.code}`} width={t.width} height={58} />
        </svg>
      ))}
      {togetherWorld.map((word) => (
        <span key={word} aria-hidden="true" className="text-[22px] font-medium leading-none opacity-70">
          {word}
        </span>
      ))}
    </p>
  );
}
