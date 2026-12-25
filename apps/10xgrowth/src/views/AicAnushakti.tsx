import Image from "next/image";
import aicLogo from "@/assets/trusted-logos/aic-anushakti.png";
import { ClosingBand } from "@/components/site/ClosingBand";
import { FitPairs } from "@/components/site/FitPairs";
import { IconList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { PersonCard } from "@/components/site/PersonCard";
import { Shell } from "@/components/site/Shell";
import { Band, Heading, OutsideLink, TextLink } from "@/components/site/ui";
import { aicBuilt, aicChallenge, aicChange, aicCta, aicFacts, aicHero, aicPairs, aicTeam, aicWebsite } from "@/content/aic-anushakti";
import { discoveryMeet, team } from "@/content/shared";

export default function AicAnushakti() {
  return (
    <Shell phoneCta={discoveryMeet}>
      <PageHero
        crumbs={[{ label: "Stories", href: "/#stories" }]}
        title={aicHero.h1}
        sub={
          <>
            {aicHero.sub}
            <OutsideLink link={{ label: "Visit aicanushakti.org", href: aicWebsite }} className="mt-5 flex w-fit text-ink" />
          </>
        }
        aside={
          <div className="w-44 rounded-3xl bg-white p-6 md:ml-auto md:w-full md:max-w-[22rem] md:p-10">
            <Image src={aicLogo} alt="AIC Anushakti" priority sizes="280px" className="h-auto w-full" />
          </div>
        }
      />

      <Band labelledBy="challenge-heading">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Heading id="challenge-heading">The challenge</Heading>
            {aicChallenge.map((p) => (
              <p key={p} className="mt-5 max-w-[62ch] text-xl leading-relaxed text-soft">
                {p}
              </p>
            ))}
          </div>
          <dl className="self-start border-b border-rule">
            {aicFacts.map((f) => (
              <div key={f.label} className="border-t border-rule py-5">
                <dt className="text-base text-soft">{f.label}</dt>
                <dd className="mt-1 text-lg font-semibold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Band>

      <Band tone="mist" labelledBy="pairs-heading">
        <Heading id="pairs-heading">{aicPairs.heading}</Heading>
        <FitPairs pairs={aicPairs.pairs} strand="systems" heads={["They brought", "We added"]} />
      </Band>

      <Band labelledBy="built-heading">
        <Heading id="built-heading">{aicBuilt.heading}</Heading>
        <IconList items={aicBuilt.items} strand="systems" columns={3} />
      </Band>

      <Band tone="mist" labelledBy="change-heading">
        <Heading id="change-heading">{aicChange.heading}</Heading>
        <div className="mt-10 grid gap-x-14 gap-y-8 md:grid-cols-2">
          {aicChange.items.map((c) => (
            <div key={c.title} className="border-t-[3px] border-strand-systems pt-5">
              <h3 className="text-2xl leading-snug">{c.title}</h3>
              <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-soft">{c.line}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band labelledBy="team-heading">
        <Heading id="team-heading">{aicTeam.heading}</Heading>
        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {aicTeam.people.map((name) => {
            const member = team.find((m) => m.name === name);
            return member && <PersonCard key={name} member={member} />;
          })}
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 border-t border-rule pt-6">
          {aicTeam.links.map((link) => (
            <li key={link.href}>
              <TextLink link={link} />
            </li>
          ))}
        </ul>
      </Band>

      <ClosingBand cta={aicCta} />
    </Shell>
  );
}
