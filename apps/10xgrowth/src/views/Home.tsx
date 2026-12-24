import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import {
  AudienceCards,
  PageHero,
  PartnersBand,
  ProofStrip,
  StepTrack,
  StoryCards,
  StudioCardsCompact,
  TeamGrid,
} from "@/components/studio/sections";
import { MobileCtaBar } from "@/components/studio/MobileCtaBar";
import { Band, SectionHeading } from "@/components/studio/primitives";
import {
  homeAudiences,
  homeHero,
  homeMeta,
  homeSteps,
  homeStoriesHeading,
  homeStudios,
  homeTeamHeading,
} from "@/content/home";
import { CONTACT_EMAIL, SITE_URL, publishedStories } from "@/content/shared";
import { jsonLd } from "@/lib/json-ld";

const organizationSchema = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "10xGrowth",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: homeMeta.description,
  contactPoint: { "@type": "ContactPoint", email: CONTACT_EMAIL },
  sameAs: ["https://www.linkedin.com/company/10xgrowth"],
};

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema,
    { "@type": "WebSite", name: "10xGrowth", url: SITE_URL, publisher: { "@id": organizationSchema["@id"] } },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeSchema) }} />
      <Navigation />
      <main>
        <PageHero hero={homeHero} />
        <AudienceCards
          heading={homeAudiences.heading}
          items={homeAudiences.items}
          footerLink={homeAudiences.footerLink}
        />
        <ProofStrip />
        <PartnersBand />
        <StudioCardsCompact {...homeStudios} />
        <Band tone="tint" id="how-it-works" labelledBy="steps-heading">
          <SectionHeading id="steps-heading">{homeSteps.heading}</SectionHeading>
          <div className="mt-12">
            <StepTrack steps={homeSteps.items} />
          </div>
          <p className="mt-10 text-lg font-medium text-slate-700">{homeSteps.priceLine}</p>
        </Band>
        {publishedStories.length > 0 && (
          <Band tone="white" id="stories" labelledBy="stories-heading">
            <SectionHeading id="stories-heading">{homeStoriesHeading}</SectionHeading>
            <div className="mt-10">
              <StoryCards />
            </div>
          </Band>
        )}
        <TeamGrid heading={homeTeamHeading} tone={publishedStories.length > 0 ? "tint" : "white"} />
        <ContactSection />
      </main>
      <Footer />
      <MobileCtaBar link={{ label: homeHero.cta.label, href: "#contact" }} />
    </div>
  );
}
