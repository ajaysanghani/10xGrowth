import { FitPairs } from "@/components/site/FitPairs";
import { DotList, IconList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { Band, ButtonLink, Heading, Intro, OutsideLink } from "@/components/site/ui";
import { IntroVideo } from "@/components/site/IntroVideo";
import davidImage from "@/assets/david.jpeg";
import {
  higherEdContext,
  higherEdCta,
  higherEdFit,
  higherEdGoals,
  higherEdHero,
  higherEdLead,
  higherEdQuotes,
  higherEdServices,
  higherEdWhatsapp,
} from "@/content/higher-education";
import { discoveryMeet } from "@/content/shared";

export default function HigherEducation() {
  return (
    <Shell phoneCta={discoveryMeet}>
      <PageHero
        title={higherEdHero.h1}
        sub={higherEdHero.sub}
        actions={[discoveryMeet]}
        moreLink={{ label: "Meet Prof. David Wittenberg", href: "/David-Wittenberg" }}
        pattern="festival"
        strand="experts"
      />

      <Band labelledBy="context-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Heading id="context-heading">{higherEdContext.heading}</Heading>
            <DotList items={higherEdContext.items} strand="experts" className="mt-7" />
          </div>
          <p className="self-center border-l-[6px] border-genda pl-7 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight [font-stretch:112%]">
            {higherEdContext.vision}
          </p>
        </div>
      </Band>

      <Band tone="mist" labelledBy="goals-heading">
        <Heading id="goals-heading">{higherEdGoals.heading}</Heading>
        <IconList items={higherEdGoals.items} strand="experts" />
      </Band>

      <Band labelledBy="services-heading">
        <Heading id="services-heading">{higherEdServices.heading}</Heading>
        <Intro>{higherEdServices.intro}</Intro>
        <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {higherEdServices.items.map((s) => (
            <li key={s.title} className="border-t-[3px] border-strand-experts pt-5">
              <h3 className="text-2xl leading-snug">{s.title}</h3>
              <DotList items={s.points} strand="experts" className="mt-4 space-y-2" />
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="mist" labelledBy="fit-heading">
        <Heading id="fit-heading">{higherEdFit.heading}</Heading>
        <FitPairs pairs={higherEdFit.pairs} strand="experts" />
      </Band>

      <Band labelledBy="lead-heading">
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Heading id="lead-heading">{higherEdLead.heading}</Heading>
            <Intro>{higherEdLead.bio}</Intro>
            <DotList items={higherEdLead.items} strand="experts" className="mt-7" />
            <a href={`mailto:${higherEdLead.email}`} className="link mt-6 inline-block py-1.5">
              {higherEdLead.email}
            </a>
          </div>
          <IntroVideo src="/David-Higher-Education.mp4" poster={davidImage.src} label="Prof. David Wittenberg on higher education" className="mx-auto aspect-[4/5] max-w-[20rem]" />
        </div>
      </Band>

      <Band tone="mist" labelledBy="quotes-heading">
        <Heading id="quotes-heading">{higherEdQuotes.heading}</Heading>
        <ul className="mt-10 grid gap-x-14 md:grid-cols-2">
          {higherEdQuotes.items.map((q) => (
            <li key={q} className="border-t border-rule py-6">
              <blockquote className="text-xl font-semibold leading-snug">&ldquo;{q}&rdquo;</blockquote>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="neel" labelledBy="closing-heading">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Heading id="closing-heading">{higherEdCta.heading}</Heading>
            <p className="mt-5 max-w-[54ch] text-xl leading-relaxed text-neel-pale">{higherEdCta.body}</p>
          </div>
          <div data-cta-zone="" className="flex flex-col items-start gap-x-6 gap-y-3 sm:flex-row sm:items-center lg:flex-shrink-0">
            <ButtonLink link={discoveryMeet} />
            <OutsideLink link={{ label: "Message us on WhatsApp", href: higherEdWhatsapp }} />
          </div>
        </div>
      </Band>
    </Shell>
  );
}
