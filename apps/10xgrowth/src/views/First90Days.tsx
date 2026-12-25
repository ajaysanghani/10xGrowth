import { Planner } from "@/components/plan/Planner";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { WhatsAppQr } from "@/components/site/WhatsAppQr";
import { Band, TextLink } from "@/components/site/ui";
import { planForm, planHero, planTool } from "@/content/first-90-days";
import { DISCOVERY_MEET_LABEL, joinEcosystem } from "@/content/shared";

export default function First90Days() {
  return (
    <Shell phoneCta={{ label: DISCOVERY_MEET_LABEL, href: "#contact" }}>
      <PageHero
        title={planHero.h1}
        sub={planHero.sub}
        actions={[{ label: planHero.button, href: "#plan" }]}
        moreLink={{ label: "How a Quarterly Project works", href: "/studio#journey" }}
        pattern="lattice"
      />
      <Band tone="mist" id="plan" aria-label={planTool.gapsHeading} className="pt-4 md:pt-4">
        <Planner />
      </Band>
      <EnquiryBand heading={planForm.heading} body={planForm.body} subject={planForm.subject} question={planForm.question}>
        <p className="mt-6 text-lg text-neel-pale">
          Would you rather be one of the people who do this work? <TextLink link={joinEcosystem} className="ml-1 text-white" />
        </p>
        <WhatsAppQr className="mt-8" />
      </EnquiryBand>
    </Shell>
  );
}
