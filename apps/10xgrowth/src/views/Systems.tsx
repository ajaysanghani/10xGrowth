import Image from "next/image";
import Link from "next/link";
import { ClosingBand } from "@/components/site/ClosingBand";
import { FitPairs } from "@/components/site/FitPairs";
import { LinkRows } from "@/components/site/LinkRows";
import { PageHero } from "@/components/site/PageHero";
import { Stories } from "@/components/site/Proof";
import { Shell } from "@/components/site/Shell";
import { Band, Heading, TextLink } from "@/components/site/ui";
import { discoveryMeet, partners, publishedStories } from "@/content/shared";
import { systemsCta, systemsFit, systemsHero, systemsList, systemsProvider, systemsServices } from "@/content/systems";

export default function Systems() {
  const listed = systemsList.order.flatMap((name) => partners.find((p) => p.name === name) ?? []);

  return (
    <Shell phoneCta={discoveryMeet}>
      <PageHero title={systemsHero.h1} sub={systemsHero.sub} actions={[discoveryMeet]} pattern="weave" strand="systems" />
      <Band labelledBy="systems-heading">
        <Heading id="systems-heading">{systemsList.heading}</Heading>
        <ul className="mt-10 border-b border-rule">
          {listed.map((p) => (
            <li key={p.name} className="group relative grid items-center gap-x-12 gap-y-4 border-t border-rule py-7 md:grid-cols-[12rem_1fr_11rem]">
              <Image src={p.logo} alt="" sizes="180px" className="h-9 w-auto max-w-[11rem] object-contain object-left" />
              <p className="max-w-[56ch] text-lg leading-relaxed text-soft">
                <strong className="font-semibold text-ink">{p.name}.</strong> {systemsList.lines[p.name]}
              </p>
              <Link href={p.href} className="link justify-self-start after:absolute md:justify-self-end after:inset-0 group-hover:decoration-current">
                About {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </Band>
      <Band tone="mist" labelledBy="fit-heading">
        <Heading id="fit-heading">{systemsFit.heading}</Heading>
        <FitPairs pairs={systemsFit.pairs} strand="systems" />
      </Band>
      <Band labelledBy="services-heading">
        <Heading id="services-heading">{systemsServices.heading}</Heading>
        <LinkRows items={systemsServices.items} />
      </Band>
      {publishedStories.length > 0 && (
        <Band tone="mist" labelledBy="story-heading">
          <Heading id="story-heading" className="sr-only">
            A client story
          </Heading>
          <Stories />
        </Band>
      )}
      <Band tone="genda" labelledBy="provider-heading" className="py-12 md:py-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-12">
          <div>
            <h2 id="provider-heading" className="text-[1.75rem] leading-tight">
              {systemsProvider.heading}
            </h2>
            <p className="mt-2 text-lg">{systemsProvider.line}</p>
          </div>
          <TextLink link={systemsProvider.link} className="flex-shrink-0 self-start decoration-ink md:self-center" />
        </div>
      </Band>
      <ClosingBand cta={systemsCta} />
    </Shell>
  );
}
