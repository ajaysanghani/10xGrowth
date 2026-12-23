import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@platform/ui";
import type { Accent, LinkItem } from "@/content/types";
import { Reveal } from "./Reveal";

export const accentStyles: Record<Accent, { bar: string; dot: string; soft: string; fill: string }> = {
  blue: {
    bar: "border-t-[hsl(var(--blue-tech))]",
    dot: "bg-[hsl(var(--blue-tech))]",
    soft: "bg-[hsl(var(--blue-tech))/10]",
    fill: "fill-[hsl(var(--blue-tech))]",
  },
  green: {
    bar: "border-t-[hsl(var(--green-growth))]",
    dot: "bg-[hsl(var(--green-growth))]",
    soft: "bg-[hsl(var(--green-growth))/10]",
    fill: "fill-[hsl(var(--green-growth))]",
  },
  orange: {
    bar: "border-t-[hsl(var(--orange-action))]",
    dot: "bg-[hsl(var(--orange-action))]",
    soft: "bg-[hsl(var(--orange-action))/10]",
    fill: "fill-[hsl(var(--orange-action))]",
  },
  yellow: {
    bar: "border-t-[hsl(var(--yellow-highlight))]",
    dot: "bg-[hsl(var(--yellow-highlight))]",
    soft: "bg-[hsl(var(--yellow-highlight))/15]",
    fill: "fill-[hsl(var(--yellow-highlight))]",
  },
};

export function Band({
  id,
  tone = "white",
  className,
  children,
  labelledBy,
  reveal = true,
}: {
  id?: string;
  tone?: "white" | "tint" | "dark";
  className?: string;
  children: React.ReactNode;
  labelledBy?: string;
  reveal?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative scroll-mt-24 py-16 md:py-24",
        tone === "white" && "bg-white",
        tone === "tint" && "bg-slate-50",
        tone === "dark" && "bg-[#0A1628] text-white",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{reveal ? <Reveal>{children}</Reveal> : children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  children,
  className,
  center,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <div className={cn(center && "text-center")}>
      <span
        aria-hidden="true"
        className={cn(
          "mb-4 block h-1 w-12 rounded-full bg-gradient-to-r from-[hsl(var(--blue-tech))] via-[hsl(var(--green-growth))] to-[hsl(var(--orange-action))]",
          center && "mx-auto",
        )}
      />
      <h2
        id={id}
        className={cn(
          "font-display text-3xl font-bold leading-tight md:text-[36px] max-w-3xl",
          center && "mx-auto",
          className,
        )}
      >
        {children}
      </h2>
    </div>
  );
}

export function PrimaryButton({ link, className, onDark }: { link: LinkItem; className?: string; onDark?: boolean }) {
  return (
    <Link
      href={link.href}
      className={cn(
        "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold shadow-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        onDark
          ? "bg-white text-[#0A1628] hover:bg-slate-100 focus-visible:ring-white focus-visible:ring-offset-[#0A1628]"
          : "bg-[#1976d2] text-white shadow-blue-500/20 hover:-translate-y-0.5 hover:bg-[#1976d2]/90 hover:shadow-xl focus-visible:ring-[#1976d2]",
        className,
      )}
    >
      {link.label}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

export function TextLink({ link, className }: { link: LinkItem; className?: string }) {
  return (
    <Link
      href={link.href}
      className={cn(
        "inline-flex min-h-[44px] items-center font-semibold text-[#1976d2] underline-offset-4 hover:underline",
        className,
      )}
    >
      {link.label}
    </Link>
  );
}
