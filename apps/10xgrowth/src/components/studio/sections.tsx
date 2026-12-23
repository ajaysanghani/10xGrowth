import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Linkedin, NotebookPen } from "lucide-react";
import { cn } from "@platform/ui";
import { clientLogos, engine, partners, stats, stories, studios, team } from "@/content/shared";
import type { Audience, CtaContent, HeroContent, LadderStep, LinkItem, Step, Studio, TeamMember } from "@/content/types";
import { StudioDiagram } from "./StudioDiagram";
import { Band, PrimaryButton, SectionHeading, TextLink, accentStyles } from "./primitives";

const audienceAccents = ["blue", "green", "orange", "yellow"] as const;

export function PageHero({ hero, large, highlight }: { hero: HeroContent; large?: boolean; highlight?: Studio["slug"] }) {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-white pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[hsl(var(--blue-tech))/10] blur-3xl" />
        <div className="absolute -bottom-32 right-1/4 h-[360px] w-[360px] rounded-full bg-[hsl(var(--green-growth))/10] blur-3xl" />
        <div className="absolute -left-32 top-1/3 h-[300px] w-[300px] rounded-full bg-[hsl(var(--orange-action))/5] blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#1976d2]">{hero.eyebrow}</p>
          <h1
            id="hero-heading"
            className="font-display text-[36px] font-bold leading-[1.1] text-foreground md:text-[56px]"
          >
            {hero.h1}
          </h1>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-slate-600">{hero.sub}</p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <PrimaryButton link={hero.cta} />
            <TextLink link={hero.link} />
          </div>
        </div>
        <div className="rounded-[2rem] border border-slate-100 bg-white/70 p-6 shadow-xl shadow-slate-200/60 backdrop-blur-sm lg:col-span-5 lg:p-8">
          <StudioDiagram highlight={highlight} className={cn("mx-auto w-4/5 lg:w-full", large ? "max-w-[460px]" : "max-w-[400px]")} />
        </div>
      </div>
    </section>
  );
}

export function AudienceCards({
  heading,
  items,
  footerLink,
  compact,
  tone = "tint",
}: {
  heading?: string;
  items: Audience[];
  footerLink?: { prefix: string; label: string; href: string };
  compact?: boolean;
  tone?: "white" | "tint";
}) {
  return (
    <Band tone={tone} labelledBy={heading ? "audience-heading" : undefined}>
      {heading ? (
        <SectionHeading id="audience-heading">{heading}</SectionHeading>
      ) : (
        <h2 className="sr-only">Who it&apos;s for</h2>
      )}
      <ul className={cn("grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4", heading && "mt-10")}>
        {items.map(({ title, line, icon: Icon }, i) => (
          <li
            key={title}
            className={cn(
              "rounded-2xl border border-border bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg",
              compact ? "p-5" : "p-6",
            )}
          >
            <span
              className={cn(
                "mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl text-foreground",
                accentStyles[audienceAccents[i % audienceAccents.length]].soft,
              )}
            >
              <Icon size={22} aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-2 text-base leading-relaxed text-slate-600">{line}</p>
          </li>
        ))}
      </ul>
      {footerLink && (
        <p className="mt-6 text-base text-slate-600 lg:text-right">
          {footerLink.prefix}{" "}
          <a href={footerLink.href} className="inline-flex min-h-[44px] items-center font-semibold text-[#1976d2] hover:underline">
            {footerLink.label}
          </a>
        </p>
      )}
    </Band>
  );
}

export function StatBar({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <dl className={cn("flex gap-10", className)}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse">
          <dt className={cn("text-sm font-semibold uppercase tracking-widest", onDark ? "text-white/70" : "text-slate-600")}>
            {s.label}
          </dt>
          <dd className="font-display text-5xl font-bold leading-none">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LogoStrip({ className }: { className?: string }) {
  return (
    <ul
      aria-label="Client logos"
      className={cn(
        "flex snap-x items-center gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0",
        className,
      )}
    >
      {clientLogos.map((c) => (
        <li
          key={c.name}
          className="group flex h-16 w-28 flex-shrink-0 snap-start items-center justify-center rounded-xl border border-slate-100 bg-white px-3 transition hover:border-slate-200 hover:shadow-sm lg:w-auto"
        >
          <Image
            src={c.logo}
            alt={c.name}
            sizes="112px"
            className="max-h-11 w-auto object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
          />
        </li>
      ))}
    </ul>
  );
}

export function ProofStrip() {
  return (
    <Band tone="white" labelledBy="proof-label" className="border-y border-slate-100 py-12 md:py-16">
      <h2 id="proof-label" className="mb-8 text-sm font-semibold uppercase tracking-widest text-slate-600">
        Trusted by
      </h2>
      <div className="flex flex-col gap-8 lg:flex-row-reverse lg:items-center lg:gap-12">
        <StatBar className="flex-shrink-0" />
        <LogoStrip className="min-w-0 flex-1" />
      </div>
    </Band>
  );
}

export function PartnerStrip({ small }: { small?: boolean }) {
  return (
    <ul className={cn("grid gap-4", small ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "grid-cols-2 lg:grid-cols-5")}>
      {partners.map((p) => (
        <li key={p.name}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group flex h-full flex-col rounded-2xl border border-border bg-white transition duration-200 hover:-translate-y-1 hover:border-[hsl(var(--blue-tech))/40] hover:shadow-lg",
              small ? "items-center justify-center p-4" : "p-5",
            )}
          >
            <span className={cn("flex h-12 w-full items-center", small && "justify-center")}>
              <Image src={p.logo} alt={`${p.name} logo`} sizes="160px" className="h-9 w-auto max-w-[150px] object-contain" />
            </span>
            {!small && (
              <>
                <span className="mt-4 text-sm leading-snug text-slate-600">{p.line}</span>
                <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-[#1976d2]">
                  Visit {p.name}
                  <ArrowUpRight size={16} aria-hidden="true" className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </>
            )}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function PartnersBand() {
  return (
    <Band tone="tint" id="partners" labelledBy="partners-heading">
      <SectionHeading id="partners-heading">Our Partners</SectionHeading>
      <div className="mt-10">
        <PartnerStrip />
      </div>
    </Band>
  );
}

export function StudioCardsCompact({ heading, engineLine, engineItems, link }: {
  heading: string;
  engineLine: string;
  engineItems: string[];
  link: LinkItem;
}) {
  return (
    <Band tone="white" id="studios" labelledBy="studios-heading">
      <SectionHeading id="studios-heading">{heading}</SectionHeading>
      <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {studios.map((s, i) => (
          <li
            key={s.name}
            className={cn(
              "relative rounded-2xl border border-border border-t-4 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg",
              accentStyles[s.accent].bar,
            )}
          >
            <span className="font-display text-sm font-bold text-slate-500">0{i + 1}</span>
            <h3 className="mt-1 text-lg font-bold">
              <Link href={`/studio/${s.slug}`} className="after:absolute after:inset-0 hover:text-[#1976d2]">
                {s.name}
              </Link>
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              <strong className="font-semibold text-foreground">{s.question}</strong> {s.line}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <p className="flex flex-wrap items-center gap-2 text-base text-slate-600">
          <span className="mr-1">{engineLine}</span>
          {engineItems.map((item) => (
            <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              {item}
            </span>
          ))}
        </p>
        <TextLink link={link} className="flex-shrink-0" />
      </div>
    </Band>
  );
}

export function EngineGrid({ heading, line }: { heading: string; line: string }) {
  return (
    <Band tone="tint" id="engine" labelledBy="engine-heading">
      <SectionHeading id="engine-heading">{heading}</SectionHeading>
      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {engine.map((e) => (
          <li key={e.name}>
            {e.href ? (
              <Link
                href={e.href}
                className="flex h-full min-h-[64px] items-center justify-between gap-2 rounded-xl border border-border bg-white p-4 text-base font-semibold text-foreground transition hover:border-[hsl(var(--blue-tech))/40] hover:text-[#1976d2]"
              >
                {e.name}
                <ArrowUpRight size={16} aria-hidden="true" className="flex-shrink-0" />
              </Link>
            ) : (
              <span className="flex h-full min-h-[64px] items-center rounded-xl border border-border bg-white p-4 text-base font-semibold text-foreground">
                {e.name}
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-lg text-slate-600">{line}</p>
    </Band>
  );
}

export function StepTrack({ steps, numbered = true }: { steps: Step[]; numbered?: boolean }) {
  const cols = steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <ol className={cn("relative grid grid-cols-1 gap-8 lg:gap-6", cols)}>
      {steps.map((step, i) => (
        <li key={step.title} className="relative pl-16 lg:pl-0 lg:pt-16">
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-[22px] top-12 h-[calc(100%-1rem)] w-0.5 bg-slate-200 lg:left-12 lg:top-[22px] lg:h-0.5 lg:w-[calc(100%-1.5rem)]"
            />
          )}
          <span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-[#0A1628] font-display text-lg font-bold text-white">
            {numbered ? i + 1 : ""}
          </span>
          {step.tag && (
            <span className="mb-2 inline-block rounded-full bg-[hsl(var(--green-growth))/15] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
              {step.tag}
            </span>
          )}
          <h3 className={cn("font-bold", step.line ? "text-xl" : "text-lg font-semibold leading-snug")}>{step.title}</h3>
          {step.line && <p className="mt-2 text-base leading-relaxed text-slate-600">{step.line}</p>}
        </li>
      ))}
    </ol>
  );
}

export function StoryCards() {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {stories.map((s) => (
        <li
          key={s.client}
          className={cn(
            "flex flex-col rounded-3xl border bg-white p-8",
            s.isPlaceholder ? "border-dashed border-2 border-slate-300" : "border-border shadow-sm",
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-bold">{s.client}</h3>
            {s.isPlaceholder && (
              <span className="rounded-full bg-[hsl(var(--yellow-highlight))/20] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                Placeholder
              </span>
            )}
          </div>
          <p className="mt-6 font-display text-3xl font-bold leading-tight text-slate-400">{s.result}</p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{s.story}</p>
          {s.href && !s.isPlaceholder && <TextLink link={{ label: "Read more →", href: s.href }} className="mt-4" />}
        </li>
      ))}
    </ul>
  );
}

function MemberCard({ member, lead }: { member: TeamMember; lead?: boolean }) {
  const size = lead ? "h-48 w-48 md:h-56 md:w-56" : "h-32 w-32";
  return (
    <div
      className={cn(
        "flex flex-col items-center text-center",
        lead
          ? "w-full rounded-3xl border border-border bg-white p-6 shadow-sm transition duration-200 hover:shadow-lg"
          : "w-40 flex-shrink-0 snap-start md:w-auto",
      )}
    >
      <div className={cn("relative overflow-hidden rounded-3xl", size)}>
        <Image src={member.photo} alt={member.name} fill sizes={lead ? "224px" : "128px"} className="object-cover object-top" />
      </div>
      <h3 className={cn("mt-4 font-bold", lead ? "text-xl" : "text-base")}>
        {member.profile ? (
          <Link href={member.profile} className="hover:text-[#1976d2] hover:underline">
            {member.name}
          </Link>
        ) : (
          member.name
        )}
      </h3>
      <p className="mt-1 text-sm font-medium text-slate-600">{member.role}</p>
      {member.linkedin && (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
          className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-600 hover:text-[#1976d2]"
        >
          <Linkedin size={18} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export function TeamGrid({ heading, leadsOnly, tone = "tint" }: { heading: string; leadsOnly?: boolean; tone?: "white" | "tint" }) {
  const leads = team.filter((m) => m.group === "lead");
  const specialists = team.filter((m) => m.group === "specialist");
  return (
    <Band tone={tone} id="team" labelledBy="team-heading">
      <SectionHeading id="team-heading">{heading}</SectionHeading>
      <h3 className="mt-10 text-sm font-semibold uppercase tracking-widest text-slate-600">Lead Accelerators</h3>
      <ul className="mt-6 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:max-w-2xl">
        {leads.map((m) => (
          <li key={m.name}>
            <MemberCard member={m} lead />
          </li>
        ))}
      </ul>
      {!leadsOnly && (
        <>
      <h3 className="mt-14 text-sm font-semibold uppercase tracking-widest text-slate-600">Specialists</h3>
      <ul className="mt-6 flex snap-x gap-6 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible">
        {specialists.map((m) => (
          <li key={m.name} className="flex-shrink-0">
            <MemberCard member={m} />
          </li>
        ))}
      </ul>
        </>
      )}
    </Band>
  );
}

export function MemoryBand({ heading, body }: { heading: string; body: string }) {
  return (
    <Band tone="white" labelledBy="memory-heading">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div>
          <SectionHeading id="memory-heading">{heading}</SectionHeading>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-slate-600">{body}</p>
        </div>
        <div aria-hidden="true" className="hidden md:block">
          <div className="mx-auto max-w-sm rotate-2 rounded-3xl border border-border bg-slate-50 p-8 shadow-xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A1628] text-white">
                <NotebookPen size={22} />
              </span>
              <span className="font-display text-lg font-bold">Central Memory</span>
            </div>
            {["Plans", "Decisions", "Assets", "Lessons"].map((row, i) => (
              <div key={row} className="flex items-center gap-3 border-t border-border py-3">
                <span className={cn("h-2.5 w-2.5 rounded-full", accentStyles[studios[i].accent].dot)} />
                <span className="text-sm font-semibold text-slate-700">{row}</span>
                <span className="ml-auto h-2 w-24 rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Band>
  );
}

export function GrowthLadder({ heading, items }: { heading: string; items: LadderStep[] }) {
  const heights = ["md:min-h-[180px]", "md:min-h-[230px]", "md:min-h-[280px]"];
  return (
    <Band tone="tint" labelledBy="ladder-heading">
      <SectionHeading id="ladder-heading">{heading}</SectionHeading>
      <ol className="mt-10 flex flex-col-reverse gap-4 md:flex-row md:items-end md:gap-6">
        {items.map((step, i) => (
          <li
            key={step.name}
            className={cn(
              "flex flex-1 flex-col justify-end rounded-2xl border p-6",
              heights[i],
              step.current ? "border-[#0A1628] bg-[#0A1628] text-white shadow-xl" : "border-border bg-white",
            )}
          >
            {step.current && (
              <span className="mb-3 inline-block w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0A1628]">
                You are here
              </span>
            )}
            <h3 className="font-display text-xl font-bold">{step.name}</h3>
            <p className={cn("mt-2 text-base", step.current ? "text-white/80" : "text-slate-600")}>{step.line}</p>
          </li>
        ))}
      </ol>
    </Band>
  );
}

export function CtaBand({ cta }: { cta: CtaContent }) {
  return (
    <Band tone="dark" labelledBy="cta-heading" className="text-center">
      <h2 id="cta-heading" className="font-display text-3xl font-bold md:text-[36px]">
        {cta.heading}
      </h2>
      <p className="mx-auto mt-4 max-w-[60ch] text-lg text-white/80">{cta.body}</p>
      <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
        <PrimaryButton link={cta.primary} onDark className="w-full sm:w-auto" />
        {cta.secondary && (
          <a
            href={cta.secondary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/40 px-7 py-3 font-semibold text-white hover:bg-white/10 sm:w-auto"
          >
            {cta.secondary.label}
          </a>
        )}
      </div>
    </Band>
  );
}

export function MobileCtaBar({ link }: { link: LinkItem }) {
  return (
    <div className="mobile-cta-bar fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 backdrop-blur md:hidden">
      <PrimaryButton link={link} className="w-full" />
    </div>
  );
}

export function StudioSubnav({ items }: { items: LinkItem[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-20 z-40 hidden border-y border-border bg-white/95 backdrop-blur lg:block">
      <ul className="mx-auto flex max-w-7xl gap-8 px-8">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="inline-flex min-h-[48px] items-center text-sm font-semibold text-slate-600 hover:text-[#1976d2]">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
