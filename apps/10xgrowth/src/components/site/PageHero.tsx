import Link from "next/link";
import { Kolam } from "@/components/brand/Kolam";
import type { LinkItem, Strand } from "@/content/types";
import type { PatternName } from "@/lib/kolam";
import { ButtonLink, Page, TextLink } from "./ui";

/** Opening of every page except the home page. The kolam shows which strand the page belongs to. */
export function PageHero({
  title,
  sub,
  crumbs,
  actions,
  moreLink,
  pattern,
  strand,
  aside,
}: {
  /** Give two sentences as a list and each starts on its own line. */
  title: string | string[];
  sub: React.ReactNode;
  crumbs?: LinkItem[];
  /** The first is the main button, the second an outline button. */
  actions?: LinkItem[];
  moreLink?: LinkItem;
  pattern?: PatternName;
  strand?: Strand;
  /** Replaces the kolam, for example with a portrait. */
  aside?: React.ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="bg-mist pb-16 pt-28 md:pb-24 md:pt-36">
      <Page className="grid items-center gap-x-16 gap-y-10 md:grid-cols-12">
        <div className="md:col-span-7 lg:col-span-8">
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap gap-x-2 text-base text-soft">
                {crumbs.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="underline-offset-4 hover:text-ink hover:underline">
                      {c.label}
                    </Link>
                    <span aria-hidden="true"> /</span>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 id="page-title" className="max-w-[18ch] text-[clamp(2.4rem,5.2vw,4.1rem)] leading-[1.04]">
            {[title].flat().map((sentence) => (
              <span key={sentence} className="block">
                {sentence}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-soft">{sub}</p>
          {(actions || moreLink) && (
            <div data-cta-zone="" className="mt-9 flex flex-col items-start gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
              {actions?.map((a, i) => <ButtonLink key={a.href} link={a} kind={i === 0 ? "genda" : "outline"} />)}
              {moreLink && <TextLink link={moreLink} />}
            </div>
          )}
        </div>
        {aside ? (
          <div className="order-first md:order-last md:col-span-5 lg:col-span-4">{aside}</div>
        ) : (
          pattern && (
            <div className="draws order-first w-28 text-ink [--draw-gap:0.3s] md:order-last md:col-span-5 md:w-full lg:col-span-4">
              <Kolam pattern={pattern} only={strand} />
            </div>
          )
        )}
      </Page>
    </section>
  );
}
