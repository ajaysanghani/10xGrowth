import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoveryMeetForm } from "@/components/sections/DiscoveryMeetForm";
import { MobileCtaBar } from "@/components/studio/MobileCtaBar";
import { StepTrack } from "@/components/studio/sections";
import { Band, PrimaryButton, SectionHeading, TextLink } from "@/components/studio/primitives";
import { homeSteps } from "@/content/home";
import type { PartnerPage } from "@/content/partner-pages";
import { CONTACT_PHONE_HREF, DISCOVERY_MEET_LABEL, SITE_URL, team } from "@/content/shared";
import { PARTNER_ORG_TYPES } from "@/lib/forms";
import { jsonLd } from "@/lib/json-ld";
import logo from "@/assets/logo.png";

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
          { "@type": "ListItem", position: 2, name: partner.name, item: url },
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

export default function PartnerLanding({ partner }: { partner: PartnerPage }) {
  const whatsappHref = `https://wa.me/${CONTACT_PHONE_HREF.replace("tel:+", "")}?text=${encodeURIComponent(
    `Hi 10xGrowth, I'd like to talk about ${partner.name}.`,
  )}`;
  const people = [
    { name: "Karan Grover", line: partner.people.karan },
    { name: "Arnab Som", line: partner.people.arnab },
  ].flatMap(({ name, line }) => {
    const member = team.find((m) => m.name === name);
    return member ? [{ ...member, line }] : [];
  });

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema(partner)) }} />
      <Navigation />
      <main>
        <section aria-labelledby="partner-heading" className="bg-white pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#1976d2]">{partner.eyebrow}</p>
              <h1 id="partner-heading" className="font-display text-[36px] font-bold leading-[1.1] text-foreground md:text-[52px]">
                {partner.h1}
              </h1>
              <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-slate-600">{partner.sub}</p>
              <div data-cta-zone="" className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                <PrimaryButton link={formLink} />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#1976d2] underline-offset-4 hover:underline"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Ask on WhatsApp
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center gap-6 rounded-3xl border border-border bg-white p-8 shadow-sm lg:col-span-5 lg:gap-8 lg:p-12">
              <Image src={logo} alt="10xGrowth logo" priority sizes="160px" className="h-auto max-h-20 w-[38%] max-w-[160px] object-contain" />
              <span aria-hidden="true" className="h-16 w-px flex-shrink-0 bg-slate-200" />
              <Image
                src={partner.logo}
                alt={`${partner.name} logo`}
                priority
                sizes="180px"
                className="h-auto max-h-20 w-[42%] max-w-[180px] object-contain"
              />
            </div>
          </div>
        </section>

        <Band tone="tint" labelledBy="problems-heading">
          <SectionHeading id="problems-heading">{partner.problems.heading}</SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
            {partner.problems.items.map((p) => (
              <li key={p} className="flex gap-4 border-t border-slate-200 pt-6 text-lg leading-relaxed text-slate-700">
                <Check size={22} aria-hidden="true" className="mt-1 flex-shrink-0 text-[#1976d2]" />
                {p}
              </li>
            ))}
          </ul>
        </Band>

        <Band tone="white" labelledBy="work-heading">
          <SectionHeading id="work-heading">{partner.work.heading}</SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {partner.work.items.map(({ title, icon: Icon, line }) => (
              <li key={title} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1976d2]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{line}</p>
              </li>
            ))}
          </ul>
          {partner.related && <TextLink link={partner.related} className="mt-8" />}
        </Band>

        <Band tone="tint" labelledBy="product-heading">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading id="product-heading">{partner.product.heading}</SectionHeading>
              <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-slate-600">{partner.product.intro}</p>
            </div>
            <dl className="lg:col-span-7">
              {partner.product.items.map((i) => (
                <div key={i.name} className="grid grid-cols-1 gap-1 border-t border-slate-200 py-5 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <dt className="text-lg font-bold">{i.name}</dt>
                  <dd className="text-lg leading-relaxed text-slate-600">{i.line}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Band>

        <Band tone="white" labelledBy="steps-heading">
          <SectionHeading id="steps-heading">{homeSteps.heading}</SectionHeading>
          <div className="mt-12">
            <StepTrack steps={homeSteps.items} />
          </div>
          <p className="mt-10 text-lg font-medium text-slate-700">{homeSteps.priceLine}</p>
        </Band>

        <Band tone="tint" labelledBy="people-heading">
          <SectionHeading id="people-heading">Who you&apos;ll talk to</SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {people.map((m) => (
              <li key={m.name} className="flex flex-col gap-5 rounded-2xl border border-border bg-white p-6 shadow-sm sm:flex-row">
                <Image src={m.photo} alt={m.name} sizes="96px" className="h-24 w-24 flex-shrink-0 rounded-2xl object-cover object-top" />
                <div>
                  <h3 className="text-xl font-bold">{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-600">{m.role}</p>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">{m.line}</p>
                  {m.profile && (
                    <Link href={m.profile} className="mt-1 inline-flex min-h-[44px] items-center font-semibold text-[#1976d2] hover:underline">
                      See {m.name.split(" ")[0]}&apos;s profile →
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {partner.proof && (
            <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-600">{partner.proof.label}</p>
              <h3 className="mt-3 text-2xl font-bold">{partner.proof.title}</h3>
              <p className="mt-2 max-w-[65ch] text-lg leading-relaxed text-slate-600">{partner.proof.line}</p>
              <TextLink link={partner.proof.link} className="mt-2" />
            </div>
          )}
        </Band>

        <Band tone="white" labelledBy="faq-heading">
          <SectionHeading id="faq-heading">Questions about {partner.name}</SectionHeading>
          <dl className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {partner.faqs.map((f) => (
              <div key={f.q}>
                <dt className="text-xl font-bold">{f.q}</dt>
                <dd className="mt-3 text-lg leading-relaxed text-slate-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Band>

        <section
          id="contact"
          data-cta-zone=""
          aria-labelledby="contact-heading"
          className="scroll-mt-20 bg-[#0A1628] py-16 text-white md:py-24"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div>
              <h2 id="contact-heading" className="font-display text-3xl font-bold md:text-[36px]">
                {partner.cta.heading}
              </h2>
              <p className="mt-4 max-w-[60ch] text-lg text-white/80">{partner.cta.body}</p>
              <p className="mt-6 max-w-[60ch] text-lg text-white/80">Karan Grover or Arnab Som will get back to you.</p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3 font-semibold text-white hover:bg-white/10 sm:w-auto"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chat on WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            <div className="rounded-3xl bg-white p-6 text-foreground shadow-2xl md:p-10">
              <h3 className="mb-6 font-display text-2xl font-bold">{DISCOVERY_MEET_LABEL}</h3>
              <DiscoveryMeetForm subject={partner.subject} question={partner.cta.question} orgTypes={PARTNER_ORG_TYPES} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCtaBar link={formLink} />
    </div>
  );
}
