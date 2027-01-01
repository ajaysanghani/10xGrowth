import Image from "next/image";
import { DotList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import { RegisterBand } from "@/components/webinar/RegisterBand";
import { SITE_URL } from "@/content/shared";
import { WEBINAR_TIME, isUpcoming, webinarAgenda, webinars, type Webinar } from "@/content/webinars";

/** One layout for every webinar; the copy lives in content/webinars.ts. */
export default function WebinarDetail({ webinar }: { webinar: Webinar }) {
  const { presenter } = webinar;
  const isOpen = isUpcoming(webinar);
  const register = { label: "Register", href: "#register" };
  const others = webinars.filter((w) => w !== webinar && isUpcoming(w));
  const url = `${SITE_URL}${webinar.meta.path}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: webinar.title,
    description: webinar.meta.description,
    startDate: webinar.start,
    endDate: webinar.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: { "@type": "VirtualLocation", url },
    image: `${SITE_URL}${presenter.photo.src}`,
    performer: { "@type": "Person", name: presenter.name, url: `${SITE_URL}${presenter.profile}` },
    organizer: { "@type": "Organization", name: "10xGrowth", url: SITE_URL },
  };

  return (
    <Shell schema={schema} phoneCta={isOpen ? register : undefined}>
      <PageHero
        crumbs={[{ label: "Webinars", href: "/webinar" }]}
        title={webinar.title}
        sub={
          <>
            <strong className="mb-4 block font-semibold text-ink">
              {webinar.dateLabel}
              <span className="block">{isOpen ? `${WEBINAR_TIME}, online` : "This webinar has ended."}</span>
            </strong>
            {webinar.sub}
          </>
        }
        actions={isOpen ? [register] : undefined}
        moreLink={{ label: "See the agenda", href: "#agenda" }}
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
            <h3 className="text-2xl leading-snug">What we&apos;ll cover</h3>
            <DotList items={webinar.learn} strand="experts" className="mt-5" />
          </div>
        </div>
      </Band>

      <Band id="agenda" tone="mist" labelledBy="agenda-heading">
        <Heading id="agenda-heading">How the hour runs</Heading>
        <StepTrack steps={webinarAgenda(presenter.name)} className="mt-12" />
      </Band>

      <Band labelledBy="presenter-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="presenter-heading">Meet {presenter.name}</Heading>
            <p className="mt-3 text-xl font-semibold leading-snug">{presenter.role}</p>
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-soft">{presenter.bio}</p>
            <TextLink link={{ label: `About ${presenter.firstName}`, href: presenter.profile }} className="mt-3" />
          </div>
          <div className="lg:pt-3">
            <h3 className="text-2xl leading-snug">Who it&apos;s for</h3>
            <DotList items={webinar.forWhom} strand="experts" className="mt-5" />
          </div>
        </div>
      </Band>

      {others.length > 0 && (
        <Band tone="mist" labelledBy="others-heading" className="py-12 md:py-14">
          <div className="grid gap-x-16 gap-y-4 md:grid-cols-[1fr_1.4fr]">
            <h2 id="others-heading" className="text-[1.75rem] leading-tight">
              Also coming up
            </h2>
            <ul className="space-y-4">
              {others.map((w) => (
                <li key={w.slug}>
                  <TextLink link={{ label: w.title, href: w.meta.path }} />
                  <p className="text-lg text-soft">
                    {w.dateLabel}, {WEBINAR_TIME}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Band>
      )}

      <RegisterBand chosen={isOpen ? webinar.name : undefined} />
    </Shell>
  );
}
