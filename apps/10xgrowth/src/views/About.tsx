import Image from "next/image";
import ceoImage from "@/assets/ceo.jpeg";
import { DrawOnView } from "@/components/brand/DrawOnView";
import { Kolam } from "@/components/brand/Kolam";
import { Together } from "@/components/brand/Together";
import { JoinBand } from "@/components/home/JoinBand";
import { ClosingBand } from "@/components/site/ClosingBand";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import { aboutCta, aboutFacts, aboutFounder, aboutHero, aboutKolam, aboutWays, aboutWorld } from "@/content/about";
import { discoveryMeet } from "@/content/shared";

export default function About() {
  return (
    <Shell phoneCta={discoveryMeet}>
      <PageHero title={aboutHero.h1} sub={aboutHero.sub} actions={[discoveryMeet, { label: "Meet the experts", href: "/experts" }]} pattern="windmill" />

      <Band labelledBy="ways-heading">
        <Heading id="ways-heading">{aboutWays.heading}</Heading>
        <ul className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-3">
          {aboutWays.items.map((w) => (
            <li key={w.title}>
              <h3 className="text-2xl leading-snug">{w.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-soft">{w.line}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-rule pt-8 md:grid-cols-4">
          {aboutFacts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="text-lg text-soft">{f.label}</dt>
              <dd className="text-[2.5rem] font-semibold leading-none [font-stretch:115%]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Band>

      <Band tone="neel" labelledBy="kolam-heading">
        <div className="grid items-center gap-x-16 gap-y-10 md:grid-cols-[1fr_1.4fr]">
          <DrawOnView className="mx-auto w-full max-w-[20rem]">
            <Kolam pattern="weave" />
          </DrawOnView>
          <div>
            <Heading id="kolam-heading">{aboutKolam.heading}</Heading>
            {aboutKolam.paragraphs.map((p) => (
              <p key={p} className="mt-5 max-w-[58ch] text-xl leading-relaxed text-neel-pale">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Band>

      <Band labelledBy="founder-heading">
        <div className="grid items-center gap-x-16 gap-y-8 sm:grid-cols-[12rem_1fr]">
          <Image src={ceoImage} alt={aboutFounder.name} sizes="192px" className="aspect-square w-40 rounded-full object-cover object-top sm:w-48" />
          <div>
            <Heading id="founder-heading">{aboutFounder.heading}</Heading>
            <p className="mt-4 text-xl font-semibold">
              {aboutFounder.name}, {aboutFounder.role}
            </p>
            <p className="mt-2 max-w-[56ch] text-xl leading-relaxed text-soft">{aboutFounder.line}</p>
            <TextLink link={aboutFounder.link} className="mt-3" />
          </div>
        </div>
      </Band>

      <Band tone="mist" labelledBy="world-heading">
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="world-heading">{aboutWorld.heading}</Heading>
            <Intro>{aboutWorld.body}</Intro>
          </div>
          <Together />
        </div>
      </Band>

      <JoinBand />
      <ClosingBand cta={aboutCta} second={null} />
    </Shell>
  );
}
