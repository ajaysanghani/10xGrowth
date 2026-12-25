import Link from "next/link";
import { ClosingBand } from "@/components/site/ClosingBand";
import { FitPairs } from "@/components/site/FitPairs";
import { LinkRows } from "@/components/site/LinkRows";
import { DotList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { People } from "@/components/site/People";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, Heading, Intro } from "@/components/site/ui";
import { PRICE_LINE, SITE_URL, discoveryMeet, engine, studios } from "@/content/shared";
import { studioCta } from "@/content/studio";
import { studioPageSteps, studioPages } from "@/content/studio-pages";
import type { Studio } from "@/content/types";
import type { PatternName } from "@/lib/kolam";

const patterns: Record<Studio["slug"], PatternName> = { vision: "crown", product: "lattice", story: "windmill", revenue: "courtyard" };

export default function StudioDetail({ studio }: { studio: Studio }) {
  const page = studioPages[studio.slug];
  const others = studios.filter((s) => s.slug !== studio.slug);
  const helpers = [...engine.filter((e) => page.engine.includes(e.name)).map((e) => ({ label: e.name, href: e.href })), ...(studio.related ?? [])];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${studio.name}, 10xGrowth Studio on Demand`,
      url: `${SITE_URL}${page.meta.path}`,
      description: page.meta.description,
      provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "10xGrowth", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Studio on Demand", item: `${SITE_URL}/studio` },
        { "@type": "ListItem", position: 3, name: studio.name, item: `${SITE_URL}${page.meta.path}` },
      ],
    },
  ];

  return (
    <Shell schema={schema} phoneCta={discoveryMeet}>
      <PageHero
        crumbs={[{ label: "Studio on Demand", href: "/studio" }]}
        title={studio.question}
        sub={
          <>
            <strong className="font-semibold text-ink">{studio.name}.</strong> {studio.weDo}
          </>
        }
        actions={[discoveryMeet]}
        moreLink={{ label: "See all four studios", href: "/studio#studios" }}
        pattern={patterns[studio.slug]}
        strand="studio"
      />

      <Band labelledBy="get-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="get-heading">What you get</Heading>
            <p className="mt-5 max-w-[24ch] text-[1.6rem] font-semibold leading-snug">{studio.youGet}</p>
            <Intro className="mt-4">{page.intro}</Intro>
          </div>
          <DotList items={page.deliverables} strand="studio" className="self-center text-xl" />
        </div>
      </Band>

      <Band tone="mist" labelledBy="fit-heading">
        <Heading id="fit-heading">Made with your people</Heading>
        <FitPairs pairs={page.fit} strand="studio" />
      </Band>

      <Band id="how-it-works" labelledBy="start-heading">
        <Heading id="start-heading">How {studio.name} starts</Heading>
        <StepTrack steps={studioPageSteps(page)} className="mt-12" />
        <p className="mt-12 max-w-[60ch] text-xl leading-relaxed">{PRICE_LINE}</p>
        <p className="mt-6 flex flex-wrap gap-x-7 gap-y-1 text-lg">
          <span className="py-1.5 text-soft">What it draws on:</span>
          {helpers.map((h) =>
            h.href ? (
              <Link key={h.label} href={h.href} className="link py-1.5">
                {h.label}
              </Link>
            ) : (
              <span key={h.label} className="py-1.5 font-semibold">
                {h.label}
              </span>
            ),
          )}
        </p>
      </Band>

      <Band tone="mist" labelledBy="people-heading">
        <Heading id="people-heading">One Lead Accelerator, from start to finish</Heading>
        <People only="lead" openSeats={false} />
      </Band>

      <Band labelledBy="others-heading">
        <Heading id="others-heading">The other three studios</Heading>
        <LinkRows items={others.map((s) => ({ title: s.question, line: s.line, link: { label: s.name, href: `/studio/${s.slug}` } }))} />
      </Band>

      <ClosingBand cta={studioCta} />
    </Shell>
  );
}
