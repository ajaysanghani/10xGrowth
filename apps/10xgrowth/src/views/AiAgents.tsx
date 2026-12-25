import { AgentDemo } from "@/components/agents/AgentDemo";
import { ClosingBand } from "@/components/site/ClosingBand";
import { FitPairs } from "@/components/site/FitPairs";
import { Faqs, IconList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import {
  agentBuilds,
  agentExample,
  agentFaqs,
  agentPlaces,
  agentSteps,
  agentTasks,
  agentsCta,
  agentsFit,
  agentsHero,
  agentsMeta,
} from "@/content/agents";
import { SITE_URL, discoveryMeet } from "@/content/shared";
import { arnab } from "@/content/specialists";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "AI agents by 10xGrowth",
      serviceType: "AI agent design and implementation",
      url: `${SITE_URL}${agentsMeta.path}`,
      description: agentsMeta.description,
      provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "10xGrowth", url: SITE_URL },
    },
    {
      "@type": "FAQPage",
      mainEntity: agentFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function AiAgents() {
  // The two builds closest to agents, from Arnab's own profile.
  const builds = (arnab.projects ?? []).filter((p) => p.title.startsWith("AI"));

  return (
    <Shell schema={schema} phoneCta={discoveryMeet}>
      <PageHero title={agentsHero.h1} sub={agentsHero.sub} actions={[discoveryMeet]} pattern="ribbon" strand="agents" />

      <Band labelledBy="example-heading">
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <Heading id="example-heading">{agentExample.heading}</Heading>
            <Intro>
              {agentExample.intro} The agent works through the evening. In the morning, one person reads the draft, fixes a detail and says yes.
            </Intro>
          </div>
          <AgentDemo />
        </div>
      </Band>

      <Band tone="mist" labelledBy="tasks-heading">
        <Heading id="tasks-heading">{agentTasks.heading}</Heading>
        <IconList items={agentTasks.items} strand="agents" columns={3} />
      </Band>

      <Band labelledBy="fit-heading">
        <Heading id="fit-heading">{agentsFit.heading}</Heading>
        <FitPairs pairs={agentsFit.pairs} strand="agents" />
      </Band>

      <Band tone="mist" labelledBy="steps-heading">
        <Heading id="steps-heading">{agentSteps.heading}</Heading>
        <StepTrack steps={agentSteps.items} className="mt-12" />
      </Band>

      <Band labelledBy="places-heading">
        <Heading id="places-heading">{agentPlaces.heading}</Heading>
        <ul className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-3">
          {agentPlaces.items.map((p) => (
            <li key={p.title}>
              <h3 className="text-2xl leading-snug">{p.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-soft">{p.line}</p>
              <TextLink link={p.link} className="mt-2" />
            </li>
          ))}
        </ul>
      </Band>

      {builds.length > 0 && (
        <Band tone="mist" labelledBy="builds-heading">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.25fr]">
            <div>
              <Heading id="builds-heading">{agentBuilds.heading}</Heading>
              <Intro>{agentBuilds.intro}</Intro>
              {arnab.projectsNote && <p className="mt-4 text-lg text-soft">{arnab.projectsNote}</p>}
              <TextLink link={agentBuilds.link} className="mt-4" />
            </div>
            <ul className="self-center border-b border-rule">
              {builds.map((b) => (
                <li key={b.title} className="border-t border-rule py-6">
                  <p className="text-base font-semibold text-soft">{b.label}</p>
                  <h3 className="mt-1 text-xl leading-snug">{b.title}</h3>
                  <p className="mt-1.5 text-lg leading-relaxed text-soft">{b.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </Band>
      )}

      <Band labelledBy="faq-heading">
        <Heading id="faq-heading">Fair questions</Heading>
        <Faqs items={agentFaqs} />
      </Band>
      <ClosingBand cta={agentsCta} />
    </Shell>
  );
}
