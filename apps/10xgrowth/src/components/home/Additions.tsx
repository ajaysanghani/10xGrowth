import Link from "next/link";
import { cn } from "@platform/ui";
import { StrandMark } from "@/components/brand/Kolam";
import { Portrait } from "@/components/site/People";
import { PartnerLogos } from "@/components/site/Proof";
import { Band, Heading } from "@/components/site/ui";
import { agentExample } from "@/content/agents";
import { homeAdditions } from "@/content/home";
import { additions, studios, team } from "@/content/shared";
import type { Strand } from "@/content/types";

const panel: Record<Strand, string> = {
  experts: "bg-mist lg:col-span-7",
  systems: "border border-rule bg-white lg:col-span-5",
  agents: "on-indigo bg-neel text-white lg:col-span-5",
  studio: "bg-genda-pale lg:col-span-7",
};

const inside: Record<Strand, React.ReactNode> = {
  experts: (
    <ul className="grid grid-cols-4 gap-x-3 gap-y-5 sm:gap-x-6">
      {team.map((m) => (
        <li key={m.name} className="group relative text-center">
          <Portrait member={m} className="mx-auto w-14 sm:w-20" sizes="80px" />
          <Link
            href={m.profile ?? "/experts"}
            className="mt-2.5 block text-[15px] font-semibold leading-tight decoration-genda decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline sm:text-base"
          >
            {m.name}
          </Link>
        </li>
      ))}
    </ul>
  ),
  systems: <PartnerLogos withYours />,
  agents: (
    <div className="rounded-2xl bg-white/10 px-5 pb-2 pt-4 text-base leading-snug">
      <p className="pb-2 text-neel-pale">Example: {agentExample.heading.toLowerCase()}</p>
      <ol>
        {agentExample.steps.map((s) => (
          <li key={s.what} className="grid grid-cols-[4.75rem_1fr] gap-3 border-t border-white/20 py-2.5">
            <span className="text-neel-pale">{s.when}</span>
            <span className={cn(s.who === "person" && "font-semibold text-genda")}>
              {s.who === "person" ? `${agentExample.person}: ${s.what[0].toLowerCase()}${s.what.slice(1)}` : s.what}
            </span>
          </li>
        ))}
      </ol>
    </div>
  ),
  studio: (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {studios.map((s) => (
        <li key={s.slug} className="border-t border-ink/20">
          <Link href={`/studio/${s.slug}`} className="group block py-4">
            <span className="block text-xl font-semibold leading-snug decoration-ink decoration-2 underline-offset-4 group-hover:underline">{s.question}</span>
            <span className="mt-1 block text-lg leading-snug text-soft">
              {s.name}. {s.line}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  ),
};

const more: Record<Strand, string> = {
  experts: "Meet the experts",
  systems: "See the systems",
  agents: "See what an agent can do",
  studio: "Explore Studio on Demand",
};

/** The four additions. Each panel shows the real thing: people, products, an agent's log, the studios. */
export function Additions() {
  return (
    <Band labelledBy="additions-heading" className="pt-4 md:pt-6">
      <Heading id="additions-heading">{homeAdditions.heading}</Heading>
      <div className="mt-10 grid gap-5 lg:grid-cols-12">
        {additions.map((a) => (
          <article
            key={a.strand}
            // Older links point to /#team.
            id={a.strand === "experts" ? "team" : undefined}
            className={cn("flex flex-col rounded-3xl p-6 sm:p-9", panel[a.strand])}
          >
            <div className="flex items-center gap-4">
              <StrandMark strand={a.strand} className="h-10 w-10" />
              <h3 className="text-[1.75rem] leading-tight">{a.name}</h3>
            </div>
            <p className={cn("mt-4 max-w-[46ch] text-lg leading-relaxed", a.strand === "agents" ? "text-neel-pale" : "text-soft")}>
              {homeAdditions[a.strand]}
            </p>
            <div className="mb-6 mt-7">{inside[a.strand]}</div>
            <Link href={a.href} className="link mt-auto self-start py-1.5">
              {more[a.strand]}
            </Link>
          </article>
        ))}
      </div>
    </Band>
  );
}
