import { cn } from "@platform/ui";
import type { LinkItem } from "@/content/types";
import { SiteLink } from "./SiteLink";

const tones = {
  white: "bg-white text-ink",
  mist: "bg-mist text-ink",
  neel: "on-indigo bg-neel text-white",
  genda: "bg-genda text-ink",
} as const;

export type Tone = keyof typeof tones;

/** Full-width section with the page's side margins. */
export function Band({
  id,
  tone = "white",
  labelledBy,
  className,
  children,
  ...rest
}: {
  id?: string;
  tone?: Tone;
  labelledBy?: string;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<"section">, "id" | "className" | "children">) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-14 md:py-20", tones[tone], className)} {...rest}>
      <Page>{children}</Page>
    </section>
  );
}

/** Centres content and gives it the site's side margins. */
export function Page({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-page px-5 sm:px-8", className)}>{children}</div>;
}

export function Heading({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className={cn("max-w-[22ch] text-[clamp(1.9rem,3.7vw,2.9rem)] leading-[1.08]", className)}>
      {children}
    </h2>
  );
}

/** The paragraph under a heading. */
export function Intro({ className, children }: { className?: string; children: React.ReactNode }) {
  return <p className={cn("mt-5 max-w-[58ch] text-xl leading-relaxed text-soft", className)}>{children}</p>;
}

const buttons = { genda: "btn btn-genda", neel: "btn btn-neel", outline: "btn btn-outline" } as const;

export function ButtonLink({
  link,
  kind = "genda",
  className,
}: {
  link: LinkItem;
  kind?: keyof typeof buttons;
  className?: string;
}) {
  return (
    <SiteLink href={link.href} className={cn(buttons[kind], className)}>
      {link.label}
    </SiteLink>
  );
}

export function TextLink({ link, className }: { link: LinkItem; className?: string }) {
  return (
    <SiteLink href={link.href} className={cn("link inline-block py-1.5", className)}>
      {link.label}
    </SiteLink>
  );
}

/** A link that leaves the site, opened in a new tab. */
export function OutsideLink({ link, className, children }: { link: LinkItem; className?: string; children?: React.ReactNode }) {
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={cn("link inline-flex items-center gap-2 py-1.5", className)}>
      {children}
      {link.label}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
