import { ClosingBand } from "@/components/site/ClosingBand";
import { FitPairs } from "@/components/site/FitPairs";
import { LinkRows } from "@/components/site/LinkRows";
import { PageHero } from "@/components/site/PageHero";
import { People } from "@/components/site/People";
import { Shell } from "@/components/site/Shell";
import { Band, Heading, Intro } from "@/components/site/ui";
import { expertsCta, expertsFit, expertsHero, expertsPeople, expertsWays } from "@/content/experts";
import { discoveryMeet } from "@/content/shared";

export default function Experts() {
  return (
    <Shell phoneCta={discoveryMeet}>
      <PageHero
        title={expertsHero.h1}
        sub={expertsHero.sub}
        actions={[discoveryMeet, { label: "Join as an expert", href: "/join?role=specialist#apply" }]}
        pattern="pinwheel"
        strand="experts"
      />
      <Band labelledBy="people-heading">
        <Heading id="people-heading">{expertsPeople.heading}</Heading>
        <Intro>{expertsPeople.intro}</Intro>
        <People />
      </Band>
      <Band tone="mist" labelledBy="fit-heading">
        <Heading id="fit-heading">{expertsFit.heading}</Heading>
        <FitPairs pairs={expertsFit.pairs} strand="experts" />
      </Band>
      <Band labelledBy="ways-heading">
        <Heading id="ways-heading">{expertsWays.heading}</Heading>
        <LinkRows items={expertsWays.items} />
      </Band>
      <ClosingBand cta={expertsCta} />
    </Shell>
  );
}
