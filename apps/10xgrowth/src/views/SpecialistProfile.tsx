import Image from "next/image";
import { Linkedin } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/studio/sections";
import { Band, PrimaryButton, SectionHeading, TextLink } from "@/components/studio/primitives";
import { SITE_URL, discoveryMeet } from "@/content/shared";
import type { Specialist } from "@/content/specialists";
import { jsonLd } from "@/lib/json-ld";

/** One profile layout for every specialist; the copy lives in content/specialists.ts. */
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

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Navigation />
      <main>
        <section aria-labelledby="profile-name" className="bg-white pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 sm:px-6 md:flex-row md:items-start md:gap-14 lg:px-8">
            <div className="relative aspect-square w-64 flex-shrink-0 overflow-hidden rounded-3xl shadow-xl md:w-1/3">
              <Image
                src={person.photo}
                alt={person.name}
                fill
                priority
                sizes="(max-width: 767px) 256px, 400px"
                className="object-cover object-top"
              />
            </div>
            <div className="w-full md:flex-1">
              <h1 id="profile-name" className="font-display text-4xl font-bold leading-tight text-foreground md:text-6xl">
                {person.name}
              </h1>
              <p className="mt-3 text-lg font-bold uppercase tracking-wider text-[#1976d2] md:text-xl">{person.title}</p>
              {person.tagline && <p className="mt-4 text-lg font-medium text-foreground">{person.tagline}</p>}
              <div className="mt-8 max-w-[65ch] space-y-5 text-lg leading-relaxed text-slate-600">
                {person.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                <PrimaryButton link={{ ...discoveryMeet, label: `Talk to ${person.firstName}` }} />
                {person.linkedin && (
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#1976d2] hover:underline"
                  >
                    <Linkedin size={18} aria-hidden="true" />
                    LinkedIn
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <Band tone="tint" labelledBy="expertise-heading">
          <SectionHeading id="expertise-heading">Areas of expertise</SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {person.expertise.map(({ title, icon: Icon, description }) => (
              <li key={title} className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1976d2]">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
          <TextLink link={person.service} className="mt-8" />
        </Band>

        {person.work && (
          <Band tone="white" labelledBy="work-heading">
            <SectionHeading id="work-heading">Selected work</SectionHeading>
            <div className="mt-10 max-w-3xl rounded-3xl border border-border bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-600">{person.work.label}</p>
              <h3 className="mt-2 font-display text-2xl font-bold">{person.work.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{person.work.description}</p>
              <TextLink link={person.work.link} className="mt-4" />
            </div>
          </Band>
        )}

        {person.projects && (
          <Band tone="white" labelledBy="projects-heading">
            <SectionHeading id="projects-heading">Selected work</SectionHeading>
            <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {person.projects.map((p) => (
                <li key={p.title} className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
                  <p className="text-sm font-semibold uppercase tracking-widest text-slate-600">{p.label}</p>
                  <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">{p.description}</p>
                </li>
              ))}
            </ul>
          </Band>
        )}

        <CtaBand cta={{ ...person.cta, primary: discoveryMeet }} />
      </main>
      <Footer />
    </div>
  );
}
