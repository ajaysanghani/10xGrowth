import Link from "next/link";
import { cn } from "@platform/ui";
import { DrawOnView } from "@/components/brand/DrawOnView";
import { Kolam } from "@/components/brand/Kolam";
import { ClosingBand } from "@/components/site/ClosingBand";
import { FitPairs } from "@/components/site/FitPairs";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import { homeSteps } from "@/content/home";
import { SITE_URL, discoveryMeet, engine, studios } from "@/content/shared";
import {
  studioCta,
  studioEngine,
  studioFit,
  studioHero,
  studioJourney,
  studioLadder,
  studioList,
  studioMemory,
  studioMeta,
} from "@/content/studio";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Studio on Demand by 10xGrowth",
  url: `${SITE_URL}${studioMeta.path}`,
  description: studioMeta.description,
  provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "10xGrowth", url: SITE_URL },
  serviceType: "Growth studio on demand: vision, product, story and revenue",
};

export default function Studio() {
  return (
    <Shell schema={serviceSchema} phoneCta={discoveryMeet}>
      <PageHero
        title={studioHero.h1}
        sub={studioHero.sub}
        actions={[discoveryMeet]}
        moreLink={studioHero.moreLink}
        pattern="petals"
        strand="studio"
      />

      <Band id="studios" labelledBy="studios-heading">
        <Heading id="studios-heading">{studioList.heading}</Heading>
        <ul className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-2">
          {studios.map((s) => (
            <li key={s.slug} className="flex flex-col border-t-[3px] border-strand-studio pt-6">
              <p className="text-lg font-semibold text-soft">{s.name}</p>
              <h3 className="mt-1 text-[clamp(1.6rem,2.6vw,2.1rem)] leading-tight">{s.question}</h3>
              <dl className="mt-5 space-y-4 text-lg leading-relaxed">
                <div>
                  <dt className="font-semibold">What we do</dt>
                  <dd className="text-soft">{s.weDo}</dd>
                </div>
                <div>
                  <dt className="font-semibold">What you get</dt>
                  <dd className="text-soft">{s.youGet}</dd>
                </div>
              </dl>
              <p className="mt-5 flex flex-wrap gap-x-7">
                <TextLink link={{ label: `Explore ${s.name}`, href: `/studio/${s.slug}` }} />
                {s.related?.map((r) => (
                  <Link key={r.href} href={r.href} className="py-1.5 text-soft underline-offset-4 hover:text-ink hover:underline">
                    {r.label}
                  </Link>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="mist" id="how-it-works" labelledBy="fit-heading">
        <Heading id="fit-heading">{studioFit.heading}</Heading>
        <FitPairs pairs={studioFit.pairs} strand="studio" />
      </Band>

      <Band id="journey" labelledBy="journey-heading">
        <Heading id="journey-heading">{studioJourney.heading}</Heading>
        <StepTrack steps={studioJourney.items} className="mt-12" />
        <p className="mt-12 max-w-[60ch] text-xl leading-relaxed">{studioJourney.priceLine}</p>
        <TextLink link={homeSteps.planLink} className="mt-3" />
      </Band>

      <Band tone="mist" id="engine" labelledBy="engine-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Heading id="engine-heading">{studioEngine.heading}</Heading>
            <Intro>{studioEngine.line}</Intro>
          </div>
          <ul className="grid self-center sm:grid-cols-2 sm:gap-x-10">
            {engine.map((e) => (
              <li key={e.name} className="border-t border-rule py-3.5 text-xl font-semibold leading-snug">
                {e.href ? (
                  <Link href={e.href} className="underline decoration-genda decoration-2 underline-offset-[5px] hover:decoration-current">
                    {e.name}
                  </Link>
                ) : (
                  e.name
                )}
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band id="memory" labelledBy="memory-heading">
        <div className="grid items-center gap-x-16 gap-y-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <Heading id="memory-heading">{studioMemory.heading}</Heading>
            <Intro>{studioMemory.body}</Intro>
          </div>
          <DrawOnView className="hidden md:block [--draw-gap:0.25s]">
            <Kolam pattern="hooks" className="mx-auto max-w-[17rem]" />
          </DrawOnView>
        </div>
      </Band>

      <Band tone="mist" labelledBy="ladder-heading">
        <Heading id="ladder-heading">{studioLadder.heading}</Heading>
        <ol className="mt-10 grid gap-4 md:grid-cols-3 md:items-end">
          {studioLadder.items.map((step, i) => (
            <li
              key={step.name}
              className={cn(
                "flex flex-col justify-end rounded-3xl p-7",
                ["md:min-h-[11rem]", "md:min-h-[14rem]", "md:min-h-[17rem]"][i],
                step.current ? "bg-neel text-white" : "bg-white",
              )}
            >
              {step.current && <p className="mb-auto pb-4 text-base font-semibold text-genda">You are here</p>}
              <h3 className="text-2xl leading-snug">{step.name}</h3>
              <p className={cn("mt-1.5 text-lg leading-snug", step.current ? "text-neel-pale" : "text-soft")}>{step.line}</p>
            </li>
          ))}
        </ol>
      </Band>

      <ClosingBand cta={studioCta} />
    </Shell>
  );
}
