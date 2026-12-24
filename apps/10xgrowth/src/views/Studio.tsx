import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import {
  AudienceCards,
  CtaBand,
  EngineGrid,
  GrowthLadder,
  MemoryBand,
  PageHero,
  PartnerStrip,
  StatBar,
  StepTrack,
  StoryCards,
  StudioSubnav,
} from "@/components/studio/sections";
import { MobileCtaBar } from "@/components/studio/MobileCtaBar";
import { StudioCardsFull } from "@/components/studio/StudioCardsFull";
import { Band, SectionHeading } from "@/components/studio/primitives";
import {
  studioAudiences,
  studioCta,
  studioEngine,
  studioHero,
  studioHowItWorks,
  studioJourney,
  studioLadder,
  studioMemory,
  studioMeta,
  studioSubnav,
} from "@/content/studio";
import { SITE_URL, discoveryMeet, publishedStories } from "@/content/shared";
import { jsonLd } from "@/lib/json-ld";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "10xGrowth Studio",
  url: `${SITE_URL}${studioMeta.path}`,
  description: studioMeta.description,
  provider: { "@type": "Organization", name: "10xGrowth", url: SITE_URL },
  serviceType: "Growth studio: vision, product, story and revenue",
};

export default function Studio() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      <Navigation />
      <main>
        <PageHero hero={studioHero} large />
        <StudioSubnav items={studioSubnav} />
        <AudienceCards items={studioAudiences} compact />
        <Band tone="white" id="studios" labelledBy="studios-heading">
          <SectionHeading id="studios-heading">Four studios</SectionHeading>
          <StudioCardsFull />
        </Band>
        <EngineGrid heading={studioEngine.heading} line={studioEngine.line} />
        <Band tone="white" id="how-it-works" labelledBy="how-heading">
          <SectionHeading id="how-heading">{studioHowItWorks.heading}</SectionHeading>
          <div className="mt-12">
            <StepTrack steps={studioHowItWorks.items} />
          </div>
        </Band>
        <Band tone="tint" id="journey" labelledBy="journey-heading">
          <SectionHeading id="journey-heading">{studioJourney.heading}</SectionHeading>
          <div className="mt-12">
            <StepTrack steps={studioJourney.items} />
          </div>
          <p className="mt-10 text-lg font-medium text-slate-700">{studioJourney.priceLine}</p>
        </Band>
        <MemoryBand heading={studioMemory.heading} body={studioMemory.body} />
        <GrowthLadder heading={studioLadder.heading} items={studioLadder.items} />
        <Band tone="white" id="proof" labelledBy="proof-heading">
          <SectionHeading id="proof-heading">Proof</SectionHeading>
          <StatBar className="mt-8" />
          {publishedStories.length > 0 && (
            <div className="mt-12">
              <StoryCards />
            </div>
          )}
          <h3 className="mb-6 mt-12 text-sm font-semibold uppercase tracking-widest text-slate-600">Our Partners</h3>
          <PartnerStrip small />
        </Band>
        <CtaBand cta={studioCta} />
      </main>
      <Footer />
      <MobileCtaBar link={discoveryMeet} />
    </div>
  );
}
