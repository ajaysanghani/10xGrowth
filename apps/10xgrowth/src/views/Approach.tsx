import Image from "next/image";
import { ClosingBand } from "@/components/site/ClosingBand";
import { IntroVideo } from "@/components/site/IntroVideo";
import { DotList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { Quote } from "@/components/site/Quote";
import { Shell } from "@/components/site/Shell";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import type { Approach as ApproachContent } from "@/content/approaches";
import { discoveryMeet } from "@/content/shared";

/** How one expert works. One layout for all of them; the copy lives in content/approaches.ts. */
export default function Approach({ approach }: { approach: ApproachContent }) {
  const { person } = approach;
  const talk = { ...discoveryMeet, label: `Talk to ${person.firstName}` };

  return (
    <Shell phoneCta={talk}>
      <PageHero
        crumbs={[
          { label: "Experts", href: "/experts" },
          { label: person.name, href: person.href },
        ]}
        title={approach.h1}
        sub={approach.sub}
        actions={[talk]}
        aside={
          <div className="draws relative mx-0 w-36 md:mx-auto md:w-full md:max-w-[19rem]">
            <Image
              src={person.photo}
              alt={`${person.name}, ${person.title}`}
              priority
              sizes="(max-width: 767px) 144px, 304px"
              className="aspect-square w-full rounded-full object-cover object-top"
            />
            <svg viewBox="0 0 412 412" aria-hidden="true" className="absolute -inset-[6%] h-[112%] w-[112%] -rotate-90">
              <circle cx={206} cy={206} r={200} pathLength={1} className="kolam-line" data-strand="experts" />
            </svg>
          </div>
        }
      />

      <Band labelledBy="challenge-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="challenge-heading">{approach.challenge.heading}</Heading>
            <Intro>{approach.challenge.intro}</Intro>
            <DotList items={approach.challenge.items} strand="experts" className="mt-7" />
          </div>
          <Quote by={person.firstName} className="self-center">
            {approach.challenge.quote}
          </Quote>
        </div>
      </Band>

      <Band tone="mist" labelledBy="shift-heading">
        <Heading id="shift-heading">{approach.shift.heading}</Heading>
        <Intro>{approach.shift.intro}</Intro>
        <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {approach.shift.items.map((item) => (
            <li key={item.title} className="border-t-[3px] border-strand-experts pt-5">
              <h3 className="text-2xl leading-snug">{item.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-soft">{item.line}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band labelledBy="offerings-heading">
        <Heading id="offerings-heading">{approach.offerings.heading}</Heading>
        <ul className="mt-10 border-b border-rule">
          {approach.offerings.items.map((o) => (
            <li key={o.title} className="grid gap-x-12 gap-y-5 border-t border-rule py-9 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.1fr]">
              <div>
                <h3 className="text-2xl leading-snug">{o.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-soft">{o.promise}</p>
              </div>
              <DotList items={o.points} strand="experts" className="space-y-2" />
              <p className="text-lg font-semibold leading-relaxed md:col-span-2 lg:col-span-1">&ldquo;{o.quote}&rdquo;</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="mist" labelledBy="modes-heading">
        <Heading id="modes-heading">{approach.modes.heading}</Heading>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {approach.modes.items.map((m) => (
            <li key={m.title} className="rounded-3xl bg-white p-7">
              <h3 className="text-2xl leading-snug">{m.title}</h3>
              <p className="mt-2 text-lg font-semibold leading-snug">{m.line}</p>
              <DotList items={m.points} strand="experts" className="mt-5 space-y-2" />
            </li>
          ))}
        </ul>
      </Band>

      <Band labelledBy="why-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="why-heading">{approach.why.heading}</Heading>
            <DotList items={approach.why.items} strand="experts" className="mt-7" />
          </div>
          <div className="self-center">
            {approach.video ? (
              <div className="grid items-center gap-8 sm:grid-cols-[13rem_1fr]">
                <IntroVideo src={approach.video} poster={person.photo.src} label={`${person.name} introduces the work`} className="aspect-[4/5]" />
                <Quote by={person.firstName}>{approach.why.quote}</Quote>
              </div>
            ) : (
              <Quote by={person.firstName}>{approach.why.quote}</Quote>
            )}
          </div>
        </div>
      </Band>

      <Band tone="mist" labelledBy="fit-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="fit-heading">Is this for you?</Heading>
            <DotList items={approach.forYou.items} strand="experts" className="mt-7" />
          </div>
          <div className="self-end">
            <p className="max-w-[48ch] text-lg leading-relaxed text-soft">{approach.forYou.notFor}</p>
            <ul className="mt-6">
              {approach.links.map((link) => (
                <li key={link.href}>
                  <TextLink link={link} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <ClosingBand cta={{ ...approach.cta, primary: discoveryMeet }} />
    </Shell>
  );
}
