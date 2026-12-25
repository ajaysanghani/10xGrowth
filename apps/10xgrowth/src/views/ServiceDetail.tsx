import Image from "next/image";
import { ClosingBand } from "@/components/site/ClosingBand";
import { FitPairs } from "@/components/site/FitPairs";
import { DotList, IconList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { PersonCard } from "@/components/site/PersonCard";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, Heading, Intro, TextLink, type Tone } from "@/components/site/ui";
import type { ServicePage } from "@/content/services";
import { SITE_URL, discoveryMeet, team } from "@/content/shared";

/** One layout for every service; the copy lives in content/services.ts. */
export default function ServiceDetail({ service }: { service: ServicePage }) {
  const lead = team.find((m) => m.name === service.person);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    url: `${SITE_URL}${service.meta.path}`,
    description: service.meta.description,
    provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "10xGrowth", url: SITE_URL },
  };

  // Sections alternate between white and tint, whichever ones a service has.
  let count = 0;
  const tone = (): Tone => (count++ % 2 === 0 ? "white" : "mist");

  return (
    <Shell schema={schema} phoneCta={discoveryMeet}>
      <PageHero
        crumbs={service.crumbs}
        title={service.h1}
        sub={
          <>
            <strong className="font-semibold text-ink">{service.name}.</strong> {service.sub}
          </>
        }
        actions={[discoveryMeet]}
        pattern={service.pattern}
        strand={service.strand}
      />

      <Band tone={tone()} labelledBy="fit-heading">
        <Heading id="fit-heading">{service.fit.heading}</Heading>
        <FitPairs pairs={service.fit.pairs} strand={service.strand} />
      </Band>

      {service.features && (
        <Band tone={tone()} labelledBy="features-heading">
          <Heading id="features-heading">{service.features.heading}</Heading>
          {service.features.intro && <Intro>{service.features.intro}</Intro>}
          <IconList items={service.features.items} strand={service.strand} columns={service.features.items.length > 4 ? 3 : 2} />
        </Band>
      )}

      {service.areas && (
        <Band tone={tone()} labelledBy="areas-heading">
          <Heading id="areas-heading">{service.areas.heading}</Heading>
          <ul className="mt-10 border-b border-rule">
            {service.areas.items.map((area) => (
              <li key={area.title} className="grid gap-x-12 gap-y-4 border-t border-rule py-8 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr]">
                <div>
                  <h3 className="text-2xl leading-snug">{area.title}</h3>
                  <p className="mt-2 max-w-[42ch] text-lg leading-relaxed text-soft">{area.when}</p>
                </div>
                <DotList items={area.points} strand={service.strand} className="space-y-2" />
                <p className="text-lg leading-relaxed">
                  <span className="block font-semibold">What comes of it</span>
                  <span className="text-soft">{area.outcome}</span>
                </p>
              </li>
            ))}
          </ul>
        </Band>
      )}

      {service.reasons && (
        <Band tone={tone()} labelledBy="reasons-heading">
          <Heading id="reasons-heading">{service.reasons.heading}</Heading>
          <ul className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-3">
            {service.reasons.items.map((r) => (
              <li key={r.title}>
                <h3 className="text-2xl leading-snug">{r.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-soft">{r.line}</p>
              </li>
            ))}
          </ul>
        </Band>
      )}

      {service.steps && (
        <Band tone={tone()} labelledBy="steps-heading">
          <Heading id="steps-heading">{service.steps.heading}</Heading>
          <StepTrack steps={service.steps.items} className="mt-12" />
        </Band>
      )}

      <Band tone={tone()} labelledBy="person-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="person-heading" className="mb-8">
              Who you&apos;ll work with
            </Heading>
            {lead && <PersonCard member={lead} />}
          </div>
          <div className="self-end">
            {service.badge && <Image src={service.badge.image} alt={service.badge.alt} sizes="240px" className="mb-6 h-auto w-52" />}
            <h3 className="text-xl">Read next</h3>
            <ul className="mt-2">
              {service.links.map((link) => (
                <li key={link.href}>
                  <TextLink link={link} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <ClosingBand cta={{ ...service.cta, primary: discoveryMeet }} />
    </Shell>
  );
}
