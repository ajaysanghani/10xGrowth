import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { Kolam } from "@/components/brand/Kolam";
import { HeroFilm } from "@/components/home/HeroFilm";
import { ButtonLink, Page } from "@/components/site/ui";
import { heroDots, homeHero } from "@/content/home";
import { additions, discoveryMeet, joinEcosystem } from "@/content/shared";

const inSentence: Record<(typeof additions)[number]["strand"], string> = {
  experts: "experts",
  systems: "systems",
  agents: "AI agents",
  studio: "Studio on Demand",
};

/** Each addition is underlined as its line is drawn, so the sentence is also the key to the drawing. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="hero-kolam on-indigo overflow-hidden bg-neel pb-14 pt-28 text-white md:pb-20 md:pt-32">
      <Page className="grid items-center gap-x-10 gap-y-12 lg:grid-cols-[1.12fr_1fr]">
        <div>
          <h1 id="hero-heading" className="text-[clamp(1.95rem,9.9vw,3.5rem)] leading-[1.04] lg:text-[clamp(3.1rem,5.35vw,4.5rem)]">
            {homeHero.h1.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-[34em] text-xl leading-[1.65] text-neel-pale">
            {homeHero.before}{" "}
            {additions.map((a, i) => (
              <Fragment key={a.strand}>
                <Link
                  href={a.href}
                  data-strand={a.strand}
                  className="strand-word"
                  style={{ "--word": `hsl(var(--strand-${a.strand}))`, "--i": i } as CSSProperties}
                >
                  {inSentence[a.strand]}
                </Link>
                {i < additions.length - 2 ? ", " : i === additions.length - 2 ? " and " : " "}
              </Fragment>
            ))}
            {homeHero.after}
          </p>
          <div data-cta-zone="" className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink link={{ ...discoveryMeet, href: "#contact" }} />
            <ButtonLink link={joinEcosystem} kind="outline" />
          </div>
        </div>

        <figure className="draws mx-auto w-full max-w-[33rem] [--draw-after:0.5s]">
          <HeroFilm>
            <Kolam pattern="weave" labels={heroDots} title={homeHero.drawing} />
          </HeroFilm>
          <figcaption className="mt-6 text-balance text-center text-base text-neel-pale">
            {homeHero.caption} <span className="hero-play-hint">{homeHero.playHint}</span>
          </figcaption>
        </figure>
      </Page>
    </section>
  );
}
