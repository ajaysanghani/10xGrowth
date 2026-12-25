import { cn } from "@platform/ui";
import type { Faq, IconCard, Strand } from "@/content/types";

const iconTone: Record<Strand, string> = {
  experts: "border-strand-experts",
  systems: "border-strand-systems",
  agents: "border-strand-agents",
  studio: "border-strand-studio",
};

/** Services or features: icon, name and a line, separated by rules instead of boxes. */
export function IconList({ items, strand = "experts", columns = 2 }: { items: IconCard[]; strand?: Strand; columns?: 2 | 3 }) {
  return (
    <ul className={cn("mt-10 grid gap-x-14 gap-y-9", columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2")}>
      {items.map(({ title, icon: Icon, line }) => (
        <li key={title} className="flex gap-5">
          <span className={cn("flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-[3px] bg-white", iconTone[strand])}>
            <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xl leading-snug">{title}</h3>
            <p className="mt-1.5 max-w-[48ch] text-lg leading-relaxed text-soft">{line}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Short statements, each with the site's dot. */
export function DotList({ items, className, strand }: { items: string[]; className?: string; strand?: Strand }) {
  return (
    <ul className={cn("space-y-4", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-4 text-lg leading-relaxed">
          <span
            aria-hidden="true"
            className={cn("mt-[0.55em] h-2.5 w-2.5 flex-shrink-0 rounded-full", strand ? { experts: "bg-strand-experts", systems: "bg-strand-systems", agents: "bg-strand-agents", studio: "bg-strand-studio" }[strand] : "bg-genda")}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Faqs({ items }: { items: Faq[] }) {
  return (
    <dl className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
      {items.map((f) => (
        <div key={f.q}>
          <dt className="text-xl font-semibold leading-snug">{f.q}</dt>
          <dd className="mt-2.5 text-lg leading-relaxed text-soft">{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}
