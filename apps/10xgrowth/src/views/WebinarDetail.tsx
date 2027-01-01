import Image from "next/image";
import { DotList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, ButtonLink, Heading, Intro, TextLink } from "@/components/site/ui";
import { RegisterBand } from "@/components/webinar/RegisterBand";
import { SITE_URL } from "@/content/shared";
import { isUpcoming, sessionWhen, webinarAgenda, webinars, type Webinar } from "@/content/webinars";

/** One layout for every presenter; the copy lives in content/webinars.ts. */
export default function WebinarDetail({ webinar }: { webinar: Webinar }) {
  const { presenter } = webinar;
  const upcoming = webinar.sessions.filter(isUpcoming);
  const isOpen = upcoming.length > 0;
  const next = upcoming.find((s) => s.date);
  const register = { label: "Register", href: "#register" };
  const others = webinars.filter((w) => w !== webinar && w.sessions.some(isUpcoming));
  const url = `${SITE_URL}${webinar.meta.path}`;

  const schema = upcoming.flatMap(({ title, line, date }) =>
    date
      ? {
          "@context": "https://schema.org",
          "@type": "Event",
          name: title,
          description: line,
          startDate: date.start,
          endDate: date.end,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          location: { "@type": "VirtualLocation", url },
          image: `${SITE_URL}${presenter.photo.src}`,
          performer: { "@type": "Person", name: presenter.name, url: `${SITE_URL}${presenter.profile}` },
          organizer: { "@type": "Organization", name: "10xGrowth", url: SITE_URL },
        }
      : [],
  );

  return (
    <Shell schema={schema.length > 0 ? schema : undefined} phoneCta={isOpen ? register : undefined}>
      <PageHero
        crumbs={[{ label: "Webinars", href: "/webinar" }]}
        title={webinar.title}
        sub={
          <>
            {webinar.sub}
            {next && (
              <strong className="mt-5 block font-semibold text-ink">
                Next: {next.title}
                <span className="block">{sessionWhen(next)}, online</span>
              </strong>
            )}
          </>
        }
        actions={isOpen ? [register] : undefined}
        moreLink={{ label: "See the sessions", href: "#sessions" }}
        aside={
          <div className="draws relative w-44 md:w-full">
            <Image
              src={presenter.photo}
              alt={presenter.name}
              priority
              sizes="(max-width: 767px) 176px, 384px"
              className="aspect-square w-full rounded-full object-cover object-top"
            />
            <svg viewBox="0 0 412 412" aria-hidden="true" className="absolute -inset-[6%] h-[112%] w-[112%] -rotate-90">
              <circle cx={206} cy={206} r={200} pathLength={1} className="kolam-line" data-strand="experts" />
            </svg>
          </div>
        }
      />

      <Band labelledBy="why-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="why-heading">{webinar.why.heading}</Heading>
            <Intro>{webinar.why.intro}</Intro>
          </div>
          <div className="lg:pt-3">
            <h3 className="text-2xl leading-snug">Who it&apos;s for</h3>
            <DotList items={webinar.forWhom} strand="experts" className="mt-5" />
          </div>
        </div>
      </Band>

      <Band id="sessions" tone="mist" labelledBy="sessions-heading">
        <Heading id="sessions-heading">Three sessions, from simple to advanced</Heading>
        <Intro>One a week, and each stands on its own. Join the one that fits, or follow all three.</Intro>
        <ol className="mt-10">
          {webinar.sessions.map((s) => (
            <li key={s.title} className="grid gap-x-16 gap-y-5 border-t border-rule py-8 lg:grid-cols-2">
              <div>
                <p className="text-base font-semibold text-soft">{s.level}</p>
                <h3 className="mt-1 text-2xl leading-snug">{s.title}</h3>
                <p className="mt-2 text-lg font-semibold leading-snug">{isUpcoming(s) ? sessionWhen(s) : "This session has ended"}</p>
                <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-soft">{s.line}</p>
              </div>
              <DotList items={s.learn} strand="experts" />
            </li>
          ))}
        </ol>
        {isOpen && <ButtonLink link={{ ...register, label: "Choose your sessions" }} kind="neel" />}
      </Band>

      <Band id="agenda" labelledBy="agenda-heading">
        <Heading id="agenda-heading">How each hour runs</Heading>
        <StepTrack steps={webinarAgenda(presenter.name)} className="mt-12" />
      </Band>

      <Band tone="mist" labelledBy="presenter-heading">
        <Heading id="presenter-heading">Meet {presenter.name}</Heading>
        <p className="mt-3 text-xl font-semibold leading-snug">{presenter.role}</p>
        <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-soft">{presenter.bio}</p>
        <TextLink link={{ label: `About ${presenter.firstName}`, href: presenter.profile }} className="mt-3" />
      </Band>

      {others.length > 0 && (
        <Band labelledBy="others-heading" className="py-12 md:py-14">
          <div className="grid gap-x-16 gap-y-4 md:grid-cols-[1fr_1.4fr]">
            <h2 id="others-heading" className="text-[1.75rem] leading-tight">
              Also coming up
            </h2>
            <ul className="space-y-4">
              {others.map((w) => (
                <li key={w.slug}>
                  <TextLink link={{ label: w.title, href: w.meta.path }} />
                  <p className="text-lg text-soft">{w.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </Band>
      )}

      <RegisterBand webinar={webinar} />
    </Shell>
  );
}
