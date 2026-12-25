import Image from "next/image";
import { IntroVideo } from "@/components/site/IntroVideo";
import { ClosingBand } from "@/components/site/ClosingBand";
import { IconList } from "@/components/site/Lists";
import { Shell } from "@/components/site/Shell";
import { Band, ButtonLink, Heading, OutsideLink, Page, TextLink } from "@/components/site/ui";
import { SITE_URL, discoveryMeet } from "@/content/shared";
import type { Specialist } from "@/content/specialists";

/** One profile layout for everyone; the copy lives in content/specialists.ts. */
export default function SpecialistProfile({ person }: { person: Specialist }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.title,
    url: `${SITE_URL}${person.meta.path}`,
    worksFor: { "@type": "Organization", name: "10xGrowth", url: SITE_URL },
    ...(person.linkedin && { sameAs: [person.linkedin] }),
  };
  const talk = `Talk to ${person.firstName}`;
  const withVideo = person.expertise.some((e) => e.video);
  const projects = person.projects ?? (person.work ? [person.work] : []);

  return (
    <Shell schema={schema} phoneCta={{ ...discoveryMeet, label: talk }}>
      <section aria-labelledby="profile-name" className="bg-mist pb-14 pt-28 md:pb-20 md:pt-36">
        <Page className="grid items-start gap-x-16 gap-y-10 md:grid-cols-[minmax(0,22rem)_1fr]">
          {/* On this site people are the dots, so a line draws itself around the portrait. */}
          <div className="draws relative w-44 md:mt-2 md:w-full">
            <Image
              src={person.photo}
              alt={person.name}
              priority
              sizes="(max-width: 767px) 176px, 352px"
              className="aspect-square w-full rounded-full object-cover object-top"
            />
            <svg viewBox="0 0 412 412" aria-hidden="true" className="absolute -inset-[6%] h-[112%] w-[112%] -rotate-90">
              <circle cx={206} cy={206} r={200} pathLength={1} className="kolam-line" data-strand="experts" />
            </svg>
          </div>
          <div>
            <h1 id="profile-name" className="text-[clamp(2.4rem,5vw,3.9rem)] leading-[1.04]">
              {person.name}
            </h1>
            <p className="mt-3 text-xl font-semibold">{person.title}</p>
            {person.tagline && <p className="mt-4 max-w-[56ch] text-xl leading-relaxed">{person.tagline}</p>}
            <div className="mt-6 max-w-[64ch] space-y-4 text-lg leading-relaxed text-soft">
              {person.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div data-cta-zone="" className="mt-8 flex flex-col items-start gap-x-6 gap-y-3 sm:flex-row sm:items-center">
              {person.whatsappHref ? (
                <a href={person.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-genda">
                  {talk}
                  <span className="sr-only">on WhatsApp (opens in a new tab)</span>
                </a>
              ) : (
                <ButtonLink link={{ ...discoveryMeet, label: talk }} />
              )}
              {person.linkedin && <OutsideLink link={{ label: "LinkedIn profile", href: person.linkedin }} />}
            </div>
          </div>
        </Page>
      </section>

      <Band labelledBy="expertise-heading">
        <Heading id="expertise-heading">What {person.firstName} can add</Heading>
        {withVideo ? (
          <ul className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {person.expertise.map((e) => (
              <li key={e.title} className="grid gap-5 sm:grid-cols-[11rem_1fr]">
                {e.video && <IntroVideo src={e.video} poster={person.photo.src} label={`${person.firstName} on ${e.title.toLowerCase()}`} className="aspect-[4/5]" />}
                <div>
                  <h3 className="text-2xl leading-snug">{e.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-soft">{e.description}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <IconList items={person.expertise.map(({ title, icon, description }) => ({ title, icon, line: description }))} />
        )}
      </Band>

      {projects.length > 0 && (
        <Band tone="mist" labelledBy="work-heading">
          <Heading id="work-heading">Selected work</Heading>
          {person.projectsNote && <p className="mt-4 text-lg text-soft">{person.projectsNote}</p>}
          <ul className="mt-10 grid gap-x-14 md:grid-cols-2">
            {projects.map((p) => (
              <li key={p.title} className="border-t border-rule py-6">
                <p className="text-base font-semibold text-soft">{p.label}</p>
                <h3 className="mt-1 text-xl leading-snug">{p.title}</h3>
                <p className="mt-1.5 max-w-[56ch] text-lg leading-relaxed text-soft">{p.description}</p>
              </li>
            ))}
          </ul>
          {person.work && <TextLink link={person.work.link} className="mt-2" />}
        </Band>
      )}

      <Band labelledBy="more-heading" className="py-12 md:py-14">
        <div className="grid gap-x-16 gap-y-4 md:grid-cols-[1fr_1.4fr]">
          <h2 id="more-heading" className="text-[1.75rem] leading-tight">
            More about this work
          </h2>
          <ul className="space-y-1">
            {person.links.map((link) => (
              <li key={link.href}>
                <TextLink link={link} />
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <ClosingBand cta={{ ...person.cta, primary: discoveryMeet }} />
    </Shell>
  );
}
