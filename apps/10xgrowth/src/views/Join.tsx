import { Together } from "@/components/brand/Together";
import { JoinForm } from "@/components/join/JoinForm";
import { Faqs } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { People } from "@/components/site/People";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import { joinFaqs, joinForm, joinHero, joinRoles, joinSteps } from "@/content/join";

const applyLink = { label: joinHero.button, href: "#apply" };

const roleLink = ({ name, slug }: { name: string; slug: string }) => ({
  label: `Join as a ${name === "Lead Accelerator" ? name : name.toLowerCase()}`,
  href: `/join?role=${slug}#apply`,
});

export default function Join() {
  return (
    <Shell phoneCta={applyLink}>
      <PageHero
        title={joinHero.h1}
        sub={joinHero.sub}
        actions={[applyLink]}
        moreLink={{ label: "See the five ways to join", href: "#roles" }}
        pattern="festival"
      />

      <Band id="roles" labelledBy="roles-heading">
        <Heading id="roles-heading">Five ways to join</Heading>
        <ul className="mt-10 border-b border-rule">
          {joinRoles.map((role) => (
            <li key={role.slug} className="grid gap-x-10 gap-y-5 border-t border-rule py-9 lg:grid-cols-[1.25fr_1fr_1fr]">
              <div>
                <h3 className="text-[1.75rem] leading-tight">{role.name}</h3>
                <p className="mt-2 max-w-[44ch] text-lg leading-relaxed text-soft">{role.thisIsYou}</p>
                <TextLink link={roleLink(role)} className="mt-3 hidden lg:inline-block" />
              </div>
              <div>
                <h4 className="text-lg">What you do</h4>
                <p className="mt-1 max-w-[52ch] text-lg leading-relaxed text-soft">{role.youDo}</p>
              </div>
              <div>
                <h4 className="text-lg">What we bring</h4>
                <p className="mt-1 max-w-[52ch] text-lg leading-relaxed text-soft">{role.weBring}</p>
                <TextLink link={roleLink(role)} className="mt-3 lg:hidden" />
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="mist" labelledBy="steps-heading">
        <Heading id="steps-heading">{joinSteps.heading}</Heading>
        <StepTrack steps={joinSteps.items} className="mt-12" />
      </Band>

      <Band tone="genda" id="apply" labelledBy="apply-heading" data-cta-zone="">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Heading id="apply-heading">{joinForm.heading}</Heading>
            <p className="mt-5 max-w-[40ch] text-xl leading-relaxed">{joinForm.intro}</p>
            <Together className="mt-10 hidden max-w-[28rem] lg:flex" />
          </div>
          <div className="rounded-3xl bg-white p-6 sm:p-9">
            <JoinForm />
          </div>
        </div>
      </Band>

      <Band labelledBy="faq-heading">
        <Heading id="faq-heading">Before you write to us</Heading>
        <Faqs items={joinFaqs} />
      </Band>

      <Band tone="mist" labelledBy="people-heading">
        <Heading id="people-heading">Who you&apos;d be joining</Heading>
        <Intro>Some of the people already working beside our clients.</Intro>
        <People openSeats={false} />
      </Band>
    </Shell>
  );
}
