import Image from "next/image";
import { DotList, Faqs } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, ButtonLink, Heading, Intro } from "@/components/site/ui";
import { RegisterBand } from "@/components/webinar/RegisterBand";
import { isUpcoming, sessionWhen, webinarAgenda, webinarFaqs, webinars, webinarsHero, webinarsWhy } from "@/content/webinars";

export default function Webinars() {
  const upcoming = webinars.filter((w) => w.sessions.some(isUpcoming));
  const register = { label: "Register", href: "#register" };
  const isOpen = upcoming.length > 0;

  return (
    <Shell phoneCta={isOpen ? register : undefined}>
      <PageHero
        title={webinarsHero.h1}
        sub={webinarsHero.sub}
        actions={isOpen ? [register] : undefined}
        moreLink={{ label: "See upcoming webinars", href: "#upcoming" }}
        pattern="crown"
        strand="experts"
      />

      <Band id="upcoming" labelledBy="upcoming-heading">
        <Heading id="upcoming-heading">Upcoming webinars</Heading>
        {!isOpen && <Intro>We&apos;re planning the next ones. Please check back soon.</Intro>}
        <ul className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-2">
          {upcoming.map((w) => (
            <li key={w.slug} className="grid gap-x-8 gap-y-5 border-t-[3px] border-ink pt-7 sm:grid-cols-[10rem_1fr]">
              <Image src={w.presenter.photo} alt={w.presenter.name} sizes="160px" className="aspect-square w-32 rounded-full object-cover object-top sm:w-full" />
              <div>
                <h3 className="text-2xl leading-snug">{w.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-soft">{w.line}</p>
                <ul className="mt-5 space-y-4">
                  {w.sessions.filter(isUpcoming).map((s) => (
                    <li key={s.title}>
                      <p className="text-lg font-semibold leading-snug">{s.title}</p>
                      <p className="text-base text-soft">
                        {s.level}. {sessionWhen(s)}
                      </p>
                    </li>
                  ))}
                </ul>
                <ButtonLink link={{ label: `See ${w.presenter.firstName}'s sessions`, href: w.meta.path }} kind="neel" className="mt-6" />
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="mist" labelledBy="why-heading">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
          <div>
            <Heading id="why-heading">{webinarsWhy.heading}</Heading>
            <Intro>{webinarsWhy.intro}</Intro>
          </div>
          <DotList items={webinarsWhy.items} strand="experts" className="self-end" />
        </div>
      </Band>

      <Band labelledBy="agenda-heading">
        <Heading id="agenda-heading">How the hour runs</Heading>
        <StepTrack steps={webinarAgenda("the expert of the day")} className="mt-12" />
      </Band>

      <Band tone="mist" labelledBy="faq-heading">
        <Heading id="faq-heading">Good to know</Heading>
        <Faqs items={webinarFaqs} />
      </Band>

      <RegisterBand />
    </Shell>
  );
}
