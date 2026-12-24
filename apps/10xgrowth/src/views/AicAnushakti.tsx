import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/studio/sections";
import { Band, SectionHeading, TextLink } from "@/components/studio/primitives";
import { aicBuilt, aicChallenge, aicChange, aicCta, aicFacts, aicWebsite } from "@/content/aic-anushakti";
import aicLogo from "@/assets/trusted-logos/aic-anushakti.png";

export default function AicAnushakti() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Navigation />
      <main>
        <section aria-labelledby="case-heading" className="bg-white pb-16 pt-28 md:pb-20 md:pt-36">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-8">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#1976d2]">Case study: AIC Anushakti</p>
              <h1 id="case-heading" className="font-display text-[36px] font-bold leading-[1.1] text-foreground md:text-[52px]">
                Find a technology, apply and pay, all online.
              </h1>
              <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-slate-600">
                We built the website for the Atal Incubation Centre at BARC, and set up the Zoho system that runs behind it.
              </p>
              <a
                href={aicWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] items-center gap-1 font-semibold text-[#1976d2] hover:underline"
              >
                Visit aicanushakti.org
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            <div className="rounded-3xl border border-border bg-white p-8 shadow-sm lg:col-span-4">
              <Image src={aicLogo} alt="AIC Anushakti logo" priority sizes="280px" className="mx-auto h-auto w-full max-w-[260px]" />
            </div>
          </div>
          <dl className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            {aicFacts.map((f) => (
              <div key={f.label} className="border-t border-border pt-4">
                <dt className="text-sm font-semibold uppercase tracking-widest text-slate-600">{f.label}</dt>
                <dd className="mt-2 text-lg font-medium text-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Band tone="tint" labelledBy="challenge-heading">
          <SectionHeading id="challenge-heading">The challenge</SectionHeading>
          <div className="mt-6 max-w-[65ch] space-y-5 text-lg leading-relaxed text-slate-600">
            {aicChallenge.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Band>

        <Band tone="white" labelledBy="built-heading">
          <SectionHeading id="built-heading">What we built</SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aicBuilt.map(({ title, icon: Icon, line }) => (
              <li key={title} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1976d2]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{line}</p>
              </li>
            ))}
          </ul>
        </Band>

        <Band tone="tint" labelledBy="change-heading">
          <SectionHeading id="change-heading">What changed</SectionHeading>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {aicChange.map((c) => (
              <div key={c.title}>
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-slate-600">{c.line}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 border-t border-border pt-6">
            <p className="text-base text-slate-600">Delivered by the 10xGrowth Zoho team.</p>
            <div className="flex flex-wrap gap-x-8">
              <TextLink link={{ label: "Meet Santosh Pawaskar →", href: "/Santosh-Pawaskar" }} />
              <TextLink link={{ label: "Meet Karan Grover →", href: "/Karan-Grover" }} />
            </div>
          </div>
        </Band>

        <CtaBand cta={aicCta} />
      </main>
      <Footer />
    </div>
  );
}
