import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { PairAround } from "@/components/brand/Kolam";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { FitPairs } from "@/components/site/FitPairs";
import { DotList, Faqs, IconList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { PersonCard } from "@/components/site/PersonCard";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import { homeSteps } from "@/content/home";
import type { PartnerPage } from "@/content/partner-pages";
import { WhatsAppQr } from "@/components/site/WhatsAppQr";
import { CONTACT_PHONE_HREF, DISCOVERY_MEET_LABEL, SITE_URL, team } from "@/content/shared";

const formLink = { label: DISCOVERY_MEET_LABEL, href: "#contact" };

function schema(partner: PartnerPage) {
  const url = `${SITE_URL}${partner.meta.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${partner.name} services by 10xGrowth`,
        serviceType: partner.serviceType,
        description: partner.meta.description,
        url,
        areaServed: { "@type": "Country", name: "India" },
        provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "10xGrowth", url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Systems", item: `${SITE_URL}/systems` },
          { "@type": "ListItem", position: 3, name: partner.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: partner.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/** One layout for every partner; the copy lives in content/partner-pages.ts. */
export default function PartnerLanding({ partner }: { partner: PartnerPage }) {
  const whatsappHref = `https://wa.me/${CONTACT_PHONE_HREF.replace("tel:+", "")}?text=${encodeURIComponent(
    `Hi 10xGrowth, I'd like to talk about ${partner.name}.`,
  )}`;
  const people = [
    { name: "Karan Grover", line: partner.people.karan },
    { name: "Arnab Som", line: partner.people.arnab },
  ].flatMap(({ name, line }) => {
    const member = team.find((m) => m.name === name);
    return member ? [{ member, line }] : [];
  });

  return (
    <Shell schema={schema(partner)} phoneCta={formLink}>
      <PageHero
        crumbs={[{ label: "Systems", href: "/systems" }]}
        title={partner.h1}
        sub={
          <>
            <strong className="font-semibold text-ink">{partner.standing}.</strong> {partner.sub}
          </>
        }
        actions={[formLink]}
        moreLink={partner.related}
        aside={
          <figure className="draws max-w-[17rem] md:max-w-none">
            <PairAround
              strand="systems"
              left={<span className="text-lg font-semibold leading-tight md:text-xl">Your team</span>}
              right={<Image src={partner.logo} alt={partner.name} priority sizes="130px" className="h-auto max-h-14 w-[66%] object-contain mix-blend-multiply" />}
            />
            <figcaption className="mt-3 text-center text-base text-soft">We&apos;re the line in between.</figcaption>
          </figure>
        }
      />

      <Band labelledBy="problems-heading">
        <Heading id="problems-heading">{partner.problems.heading}</Heading>
        <DotList items={partner.problems.items} strand="systems" className="mt-9 grid gap-x-14 gap-y-5 space-y-0 md:grid-cols-2" />
      </Band>

      <Band tone="mist" labelledBy="fit-heading">
        <Heading id="fit-heading">{partner.fit.heading}</Heading>
        <FitPairs pairs={partner.fit.pairs} strand="systems" />
      </Band>

      <Band labelledBy="work-heading">
        <Heading id="work-heading">{partner.work.heading}</Heading>
        <IconList items={partner.work.items} strand="systems" />
      </Band>

      <Band tone="mist" labelledBy="product-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Heading id="product-heading">{partner.product.heading}</Heading>
            <Intro>{partner.product.intro}</Intro>
          </div>
          <dl className="border-b border-rule">
            {partner.product.items.map((i) => (
              <div key={i.name} className="grid gap-x-8 gap-y-1 border-t border-rule py-5 sm:grid-cols-[13rem_1fr] sm:items-baseline">
                <dt className="text-xl font-semibold leading-snug">{i.name}</dt>
                <dd className="text-lg leading-snug text-soft">{i.line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Band>

      <Band labelledBy="steps-heading">
        <Heading id="steps-heading">{homeSteps.heading}</Heading>
        <StepTrack steps={homeSteps.items} className="mt-12" />
        <p className="mt-10 text-lg text-soft">{homeSteps.priceLine}</p>
      </Band>

      <Band tone="mist" labelledBy="people-heading">
        <Heading id="people-heading">Who you&apos;ll talk to</Heading>
        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {people.map(({ member, line }) => (
            <PersonCard key={member.name} member={member} line={line} />
          ))}
        </div>
        {partner.proof && (
          <div className="mt-14 border-t border-rule pt-9">
            <h3 className="text-2xl leading-snug">{partner.proof.title}</h3>
            <p className="mt-2 max-w-[62ch] text-lg leading-relaxed text-soft">{partner.proof.line}</p>
            <TextLink link={partner.proof.link} className="mt-2" />
          </div>
        )}
      </Band>

      <Band labelledBy="faq-heading">
        <Heading id="faq-heading">Questions about {partner.name}</Heading>
        <Faqs items={partner.faqs} />
      </Band>

      <EnquiryBand heading={partner.cta.heading} body={partner.cta.body} subject={partner.subject} question={partner.cta.question}>
        <p className="mt-5 max-w-[48ch] text-xl leading-relaxed text-neel-pale">Karan Grover or Arnab Som will get back to you.</p>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-8">
          <MessageCircle size={20} aria-hidden="true" />
          Chat on WhatsApp
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <WhatsAppQr href={whatsappHref} className="mt-8" />
      </EnquiryBand>
    </Shell>
  );
}
