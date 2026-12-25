import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Additions } from "@/components/home/Additions";
import { GapFinder } from "@/components/home/GapFinder";
import { Hero } from "@/components/home/Hero";
import { JoinBand } from "@/components/home/JoinBand";
import { WhatsAppQr } from "@/components/site/WhatsAppQr";
import { ContactSection } from "@/components/sections/ContactSection";
import { FitPairs } from "@/components/site/FitPairs";
import { MobileCtaBar } from "@/components/site/MobileCtaBar";
import { LogoWall, Stories } from "@/components/site/Proof";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import { homeAudiences, homeMeta, homeSteps } from "@/content/home";
import { CLIENT_COUNT, CONTACT_EMAIL, EXPERT_COUNT, SITE_URL, discoveryMeet, publishedStories } from "@/content/shared";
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeSchema) }} />
      <Navigation onDark />
      <main id="main">
        <Hero />
        <GapFinder />
        <Additions />

        <Band tone="mist" labelledBy="audiences-heading">
          <Heading id="audiences-heading">{homeAudiences.heading}</Heading>
          <Intro>{homeAudiences.intro}</Intro>
          <FitPairs pairs={homeAudiences.pairs} />
        </Band>

        <Band id="how-it-works" labelledBy="steps-heading">
          <Heading id="steps-heading">{homeSteps.heading}</Heading>
          <StepTrack steps={homeSteps.items} className="mt-12" />
          <p className="mt-12 max-w-[60ch] text-xl leading-relaxed">{homeSteps.priceLine}</p>
          <TextLink link={homeSteps.planLink} className="mt-3" />
        </Band>

        <Band tone="mist" id="stories" labelledBy="proof-heading">
          <Heading id="proof-heading">
            Trusted by {CLIENT_COUNT} clients, with {EXPERT_COUNT} experts to call on
          </Heading>
          <LogoWall className="mt-12" />
          {publishedStories.length > 0 && (
            <div className="mt-16 border-t border-rule pt-14">
              <Stories />
            </div>
          )}
        </Band>

        <JoinBand />
        <ContactSection qr={<WhatsAppQr />} />
      </main>
      <Footer />
      <MobileCtaBar link={{ ...discoveryMeet, href: "#contact" }} />
    </>
  );
}
