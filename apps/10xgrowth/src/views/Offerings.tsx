import Image from "next/image";
import { ClosingBand } from "@/components/site/ClosingBand";
import { DotList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { Band, Heading, TextLink } from "@/components/site/ui";
import type { Offerings as OfferingsContent } from "@/content/offerings";
import { discoveryMeet } from "@/content/shared";

/** One expert's areas and ways of working on a single page. The copy lives in content/offerings.ts. */
export default function Offerings({ offerings }: { offerings: OfferingsContent }) {
  const { person, contact } = offerings;
  const talk = { ...discoveryMeet, label: `Talk to ${person.firstName}` };

  return (
    <Shell phoneCta={talk}>
      <PageHero
        crumbs={[
          { label: "Experts", href: "/experts" },
          { label: person.name, href: person.href },
        ]}
        title={offerings.h1}
        sub={offerings.sub}
        actions={[talk]}
        moreLink={offerings.link}
        pattern="pinwheel"
        strand="experts"
      />

      <Band labelledBy="focus-heading">
        <Heading id="focus-heading">Three areas</Heading>
        <ul className="mt-10 border-b border-rule">
          {offerings.focus.map((f) => (
            <li key={f.title} className="grid gap-x-16 gap-y-5 border-t border-rule py-9 md:grid-cols-2">
              <div>
                <h3 className="text-2xl leading-snug">{f.title}</h3>
                <p className="mt-2 max-w-[48ch] text-lg leading-relaxed text-soft">{f.line}</p>
              </div>
              <DotList items={f.points} strand="experts" className="space-y-2" />
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="mist" labelledBy="modes-heading">
        <Heading id="modes-heading">Three ways to work together</Heading>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {offerings.modes.map((m) => (
            <li key={m.title} className="rounded-3xl bg-white p-7">
              <h3 className="text-2xl leading-snug">{m.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-soft">{m.line}</p>
              <DotList items={m.points} strand="experts" className="mt-5 space-y-2" />
            </li>
          ))}
        </ul>
      </Band>

      <Band labelledBy="contact-heading" className="py-12 md:py-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Image src={person.photo} alt="" sizes="96px" className="aspect-square w-24 rounded-full object-cover object-top" />
          <div>
            <h2 id="contact-heading" className="text-[1.75rem] leading-tight">
              Write to {person.firstName} directly
            </h2>
            <p className="mt-1 flex flex-wrap gap-x-8 text-lg">
              <a href={`mailto:${contact.email}`} className="link py-1.5">
                {contact.email}
              </a>
              {contact.phone && (
                <a href={contact.phone.href} className="link py-1.5">
                  {contact.phone.display}
                </a>
              )}
              <TextLink link={{ label: `About ${person.firstName}`, href: person.href }} />
            </p>
          </div>
        </div>
      </Band>

      <ClosingBand cta={{ ...offerings.cta, primary: discoveryMeet }} />
    </Shell>
  );
}
