import type { CSSProperties } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import karanImage from "@/assets/karan.jpeg";
import { DrawOnView } from "@/components/brand/DrawOnView";
import { E31Form } from "@/components/e31/E31Form";
import { SavingsEstimator } from "@/components/e31/SavingsEstimator";
import { FitPairs } from "@/components/site/FitPairs";
import { Faqs, IconList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { Quote } from "@/components/site/Quote";
import { Shell } from "@/components/site/Shell";
import { StepTrack } from "@/components/site/StepTrack";
import { Band, Heading, Intro, Page } from "@/components/site/ui";
import {
  E31_APPLIANCE_IMAGE,
  E31_LOGO,
  KARAN_WHATSAPP_DISPLAY,
  KARAN_WHATSAPP_HREF,
  e31Elsewhere,
  e31Estimate,
  e31Faqs,
  e31Fit,
  e31Hero,
  e31Inside,
  e31Risk,
  e31Steps,
  e31Story,
  e31Talk,
  e31Uses,
  e31Worries,
} from "@/content/e31";

const talk = { label: "Talk to Karan", href: "#talk" };

export default function E31Czar({ schema }: { schema: unknown }) {
  return (
    <Shell schema={schema} phoneCta={talk}>
      <PageHero
        crumbs={[{ label: "Systems", href: "/systems" }]}
        title={e31Hero.h1}
        sub={
          <>
            {e31Hero.sub} <strong className="font-semibold text-ink">{e31Hero.role}</strong>
          </>
        }
        actions={[talk]}
        moreLink={{ label: "Read the case study", href: "#story" }}
        aside={
          <figure>
            <Image
              src={E31_APPLIANCE_IMAGE}
              alt={e31Hero.imageAlt}
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 767px) 176px, 420px"
              className="w-44 rounded-3xl md:w-full"
            />
            <figcaption className="mt-4 flex items-center gap-3 text-base text-soft">
              <Image src={E31_LOGO} alt="Element 31" width={36} height={36} unoptimized className="rounded-lg" />
              {e31Hero.caption}
            </figcaption>
          </figure>
        }
      />

      <Band labelledBy="worries-heading">
        <Heading id="worries-heading">{e31Worries.heading}</Heading>
        <ul className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
          {e31Worries.items.map((w) => (
            <li key={w.title}>
              <h3 className="text-2xl leading-snug">&ldquo;{w.title}&rdquo;</h3>
              <p className="mt-2.5 max-w-[56ch] text-lg leading-relaxed text-soft">{w.line}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[60ch] border-l-[6px] border-genda pl-6 text-xl font-semibold leading-relaxed">{e31Worries.answer}</p>
      </Band>

      <Band tone="mist" labelledBy="fit-heading">
        <Heading id="fit-heading">{e31Fit.heading}</Heading>
        <FitPairs pairs={e31Fit.pairs} strand="systems" />
      </Band>

      <Band id="story" tone="neel" labelledBy="story-heading">
        <Heading id="story-heading">{e31Story.heading}</Heading>
        <p className="mt-5 text-xl leading-relaxed text-neel-pale">{e31Story.intro}</p>

        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.3fr]">
          <dl className="grid content-start gap-y-7">
            {e31Story.stats.map((s) => (
              <div key={s.value} className="flex flex-col-reverse">
                <dt className="text-lg text-neel-pale">{s.label}</dt>
                <dd className="text-[clamp(2.4rem,4.6vw,3.4rem)] font-semibold leading-none [font-stretch:115%]">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h3 className="text-xl">{e31Story.barsHeading}</h3>
            <DrawOnView className="mt-6 space-y-7">
              {e31Story.bars.map((bar, i) => (
                <div key={bar.label}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 text-lg">
                    <span className="text-neel-pale">{bar.label}</span>
                    <span className="font-semibold tabular-nums">{bar.value}</span>
                  </div>
                  <div
                    className={`step-rule mt-2.5 h-4 rounded-full ${i === 0 ? "bg-white/40" : "bg-genda"}`}
                    style={{ width: `${bar.width}%`, "--i": i } as CSSProperties}
                  />
                </div>
              ))}
            </DrawOnView>
            <Quote by={e31Story.quoteBy} className="mt-14 [&_figcaption]:text-neel-pale">
              {e31Story.quote}
            </Quote>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {e31Story.parts.map((p) => (
            <li key={p.title} className="border-t border-white/25 pt-5">
              <h3 className="text-2xl leading-snug">{p.title}</h3>
              <p className="mt-2.5 text-lg leading-relaxed text-neel-pale">{p.line}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[80ch] text-base leading-relaxed text-neel-pale">{e31Story.note}</p>
      </Band>

      <Band tone="mist" labelledBy="estimate-heading">
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="estimate-heading">{e31Estimate.heading}</Heading>
            <Intro>{e31Estimate.body}</Intro>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-soft">{e31Estimate.privacy}</p>
          </div>
          <SavingsEstimator />
        </div>
      </Band>

      <Band labelledBy="uses-heading">
        <Heading id="uses-heading">{e31Uses.heading}</Heading>
        <Intro>{e31Uses.intro}</Intro>
        <IconList items={e31Uses.items} strand="systems" columns={3} />
        <div className="mt-12 border-t border-rule pt-7">
          <h3 className="text-xl">{e31Elsewhere.heading}</h3>
          <p className="mt-1.5 max-w-[70ch] text-lg leading-relaxed text-soft">{e31Elsewhere.line}</p>
        </div>
      </Band>

      <Band tone="mist" labelledBy="risk-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Heading id="risk-heading">{e31Risk.heading}</Heading>
            <p className="mt-5 text-lg leading-relaxed text-soft">{e31Risk.intro}</p>
          </div>
          <dl className="border-b border-rule">
            {e31Risk.items.map((r) => (
              <div key={r.q} className="border-t border-rule py-5">
                <dt className="text-xl font-semibold leading-snug">{r.q}</dt>
                <dd className="mt-1.5 text-lg leading-relaxed text-soft">{r.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Band>

      <Band labelledBy="inside-heading">
        <Heading id="inside-heading">{e31Inside.heading}</Heading>
        <Intro>{e31Inside.intro}</Intro>
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {e31Inside.parts.map((p) => (
            <li key={p.symbol}>
              <div aria-hidden="true" className="flex aspect-square max-w-[8.5rem] flex-col justify-between rounded-lg border-2 border-ink p-3">
                <span className="text-base leading-none">{p.n}</span>
                <span className="text-[2.75rem] font-semibold leading-none [font-stretch:112%]">{p.symbol}</span>
              </div>
              <h3 className="mt-4 text-lg leading-snug">{p.name}</h3>
              <p className="mt-1 text-base leading-snug text-soft">{p.line}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 border-t border-rule pt-8 text-2xl">{e31Inside.waysHeading}</h3>
        <ul className="mt-6 grid gap-x-12 gap-y-7 md:grid-cols-3">
          {e31Inside.ways.map((w) => (
            <li key={w.title}>
              <h4 className="text-xl leading-snug">{w.title}</h4>
              <p className="mt-1.5 text-lg leading-relaxed text-soft">{w.line}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="mist" labelledBy="steps-heading">
        <Heading id="steps-heading">{e31Steps.heading}</Heading>
        <Intro>{e31Steps.intro}</Intro>
        <StepTrack steps={e31Steps.items} className="mt-12" />
      </Band>

      <Band labelledBy="faq-heading">
        <Heading id="faq-heading">Things people usually ask</Heading>
        <Faqs items={e31Faqs} />
      </Band>

      <section id="talk" data-cta-zone="" aria-labelledby="talk-heading" className="on-indigo bg-neel py-14 text-white md:py-20">
        <Page className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Image src={karanImage} alt="Karan Grover" sizes="112px" className="aspect-square w-28 rounded-full object-cover object-top" />
            <Heading id="talk-heading" className="mt-7">
              {e31Talk.heading}
            </Heading>
            <p className="mt-5 max-w-[46ch] text-xl leading-relaxed text-neel-pale">{e31Talk.body}</p>
            <p className="mt-5 max-w-[46ch] text-xl leading-relaxed text-neel-pale">{e31Talk.aside}</p>
            <a href={KARAN_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-8">
              <MessageCircle size={20} aria-hidden="true" />
              {KARAN_WHATSAPP_DISPLAY}
              <span className="sr-only">on WhatsApp (opens in a new tab)</span>
            </a>
          </div>
          <div className="self-start rounded-3xl bg-white p-6 text-ink sm:p-9">
            <h3 className="mb-6 text-[1.75rem] leading-tight">Tell us a little about you</h3>
            <E31Form />
          </div>
        </Page>
      </section>
    </Shell>
  );
}
