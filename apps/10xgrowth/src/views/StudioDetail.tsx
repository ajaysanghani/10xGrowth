import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { cn } from "@platform/ui";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CtaBand, MobileCtaBar, PageHero, StepTrack, TeamGrid } from "@/components/studio/sections";
import { Band, SectionHeading, accentStyles } from "@/components/studio/primitives";
import { SITE_URL, discoveryMeet, engine, studios } from "@/content/shared";
import { studioPageSteps, studioPages } from "@/content/studio-pages";
import { studioCta } from "@/content/studio";
import type { Studio } from "@/content/types";
import { jsonLd } from "@/lib/json-ld";

export default function StudioDetail({ studio }: { studio: Studio }) {
  const page = studioPages[studio.slug];
  const others = studios.filter((s) => s.slug !== studio.slug);
  const engineItems = engine.filter((e) => page.engine.includes(e.name));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${studio.name}, 10xGrowth Studio`,
      url: `${SITE_URL}${page.meta.path}`,
      description: page.meta.description,
      provider: { "@type": "Organization", name: "10xGrowth", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "10xGrowth Studio", item: `${SITE_URL}/studio` },
        { "@type": "ListItem", position: 3, name: studio.name, item: `${SITE_URL}${page.meta.path}` },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Navigation />
      <main>
        <nav aria-label="Breadcrumb" className="absolute inset-x-0 top-20 z-10">
          <ol className="mx-auto flex max-w-7xl gap-2 px-4 pt-4 text-sm text-slate-600 sm:px-6 lg:px-8">
            <li>
              <Link href="/studio" className="hover:text-[#1976d2] hover:underline">
                10xGrowth Studio
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-foreground">
              {studio.name}
            </li>
          </ol>
        </nav>

        <PageHero
          highlight={studio.slug}
          hero={{
            eyebrow: studio.altName ? `${studio.name} · ${studio.altName}` : studio.name,
            h1: studio.question,
            sub: studio.weDo,
            cta: discoveryMeet,
            link: { label: "See all four studios →", href: "/studio#studios" },
          }}
        />

        <Band tone="tint" labelledBy="get-heading">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading id="get-heading">What you get</SectionHeading>
              <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-slate-600">{page.intro}</p>
              <p
                className={cn(
                  "mt-8 rounded-2xl border-l-4 bg-white p-6 font-display text-xl font-bold shadow-sm",
                  studio.accent === "blue" && "border-l-[hsl(var(--blue-tech))]",
                  studio.accent === "green" && "border-l-[hsl(var(--green-growth))]",
                  studio.accent === "orange" && "border-l-[hsl(var(--orange-action))]",
                  studio.accent === "yellow" && "border-l-[hsl(var(--yellow-highlight))]",
                )}
              >
                {studio.youGet}
              </p>
            </div>
            <ul className="space-y-4 self-center">
              {page.deliverables.map((d) => (
                <li key={d} className="flex gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm">
                  <span
                    className={cn(
                      "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-foreground",
                      accentStyles[studio.accent].soft,
                    )}
                  >
                    <CheckCircle2 size={20} aria-hidden="true" />
                  </span>
                  <span className="self-center text-base font-medium leading-relaxed text-foreground">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </Band>

        <Band tone="white" id="how-it-works" labelledBy="start-heading">
          <SectionHeading id="start-heading">How {studio.name} starts</SectionHeading>
          <div className="mt-12">
            <StepTrack steps={studioPageSteps(page)} />
          </div>
          <p className="mt-10 text-lg font-medium text-slate-700">
            Priced by the value we agree to deliver and the time it takes. No rate card.
          </p>
        </Band>

        <Band tone="tint" id="engine" labelledBy="engine-heading">
          <SectionHeading id="engine-heading">Powered by the shared engine</SectionHeading>
          <p className="mt-6 max-w-[60ch] text-lg text-slate-600">
            Specialists join when the work needs them and step back when it doesn&apos;t.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {engineItems.map((e) => (
              <li key={e.name}>
                {e.href ? (
                  <Link
                    href={e.href}
                    className="flex h-full min-h-[64px] items-center justify-between gap-2 rounded-xl border border-border bg-white p-4 font-semibold transition hover:border-[hsl(var(--blue-tech))/40] hover:text-[#1976d2]"
                  >
                    {e.name}
                    <ArrowUpRight size={16} aria-hidden="true" className="flex-shrink-0" />
                  </Link>
                ) : (
                  <span className="flex h-full min-h-[64px] items-center rounded-xl border border-border bg-white p-4 font-semibold">
                    {e.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
          {studio.related && (
            <div className="mt-10">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-600">Related services</h3>
              <ul className="mt-3 flex flex-wrap gap-3">
                {studio.related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-border bg-white px-4 font-semibold text-[#1976d2] hover:border-[hsl(var(--blue-tech))/40]"
                    >
                      {r.label} <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Band>

        <TeamGrid heading="Led by one Lead Accelerator" leadsOnly tone="white" />

        <Band tone="tint" labelledBy="others-heading">
          <SectionHeading id="others-heading">The other three studios</SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {others.map((s) => (
              <li
                key={s.slug}
                className={cn(
                  "relative rounded-2xl border border-border border-t-4 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg",
                  accentStyles[s.accent].bar,
                )}
              >
                <h3 className="text-lg font-bold">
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
        </Band>

        <CtaBand cta={studioCta} />
      </main>
      <Footer />
      <MobileCtaBar link={discoveryMeet} />
    </div>
  );
}
