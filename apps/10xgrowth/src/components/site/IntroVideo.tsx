import { cn } from "@platform/ui";

/** A short talking-head video. Nothing downloads until the visitor presses play. */
export function IntroVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  return (
    <video controls playsInline preload="none" poster={poster} aria-label={label} className={cn("w-full rounded-2xl bg-neel-night object-cover object-top", className)}>
      <source src={src} type="video/mp4" />
    </video>
  );
}
