import Link from "next/link";
import { cn } from "@platform/ui";
import type { LinkItem } from "@/content/types";

/** Titles with a line and a link, one per row, separated by rules. */
export function LinkRows({ items, className }: { items: { title: string; line: string; link: LinkItem }[]; className?: string }) {
  return (
    <ul className={cn("mt-10 border-b border-rule", className)}>
      {items.map((item) => (
        <li key={item.title} className="group relative grid gap-x-12 gap-y-1 border-t border-rule py-6 md:grid-cols-[1.1fr_1.2fr_11rem] md:items-baseline">
          <h3 className="text-xl leading-snug">{item.title}</h3>
          <p className="text-lg leading-snug text-soft">{item.line}</p>
          <Link href={item.link.href} className="link mt-1 justify-self-start after:absolute after:inset-0 group-hover:decoration-current md:mt-0 md:justify-self-end">
            {item.link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
