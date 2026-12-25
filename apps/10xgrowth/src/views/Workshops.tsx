import { ClosingBand } from "@/components/site/ClosingBand";
import { IntroVideo } from "@/components/site/IntroVideo";
import { DotList } from "@/components/site/Lists";
import { PageHero } from "@/components/site/PageHero";
import { Quote } from "@/components/site/Quote";
import { Shell } from "@/components/site/Shell";
import { Band, Heading, Intro, TextLink } from "@/components/site/ui";
import davidImage from "@/assets/david.jpeg";
import { discoveryMeet } from "@/content/shared";
import {
  workshopTracks,
  workshopsContext,
  workshopsCta,
  workshopsForYou,
  workshopsHero,
  workshopsLead,
  type WorkshopFormat,
} from "@/content/workshops";

/** A table on wide screens; on phones each format becomes its own short list. */
function Formats({ formats, caption }: { formats: WorkshopFormat[]; caption: string }) {
  return (
    <table className="mt-8 block w-full text-left text-lg md:table">
      <caption className="sr-only">{caption}</caption>
      <thead className="hidden text-base md:table-header-group">
        <tr className="border-b-2 border-ink">
          {["Format", "For whom", "Duration", "Price"].map((h) => (
            <th key={h} scope="col" className="py-3 pr-6 font-semibold">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block md:table-row-group">
        {formats.map((f) => (
          <tr key={f.name} className="block border-b border-rule py-5 align-top md:table-row md:py-0">
            <th scope="row" className="block pr-6 text-left font-normal md:table-cell md:w-[40%] md:py-5">
              <span className="block text-xl font-semibold leading-snug">{f.name}</span>
              <span className="mt-1 block leading-snug text-soft">{f.why}</span>
            </th>
            <td className="mt-3 block pr-6 leading-snug md:mt-0 md:table-cell md:py-5">{f.who}</td>
            <td className="block pr-6 leading-snug md:table-cell md:whitespace-nowrap md:py-5">{f.duration}</td>
            <td className="mt-1 block font-semibold leading-snug md:mt-0 md:table-cell md:py-5">{f.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Workshops() {
  return (
    <Shell phoneCta={discoveryMeet}>
      <PageHero
        crumbs={[
          { label: "Experts", href: "/experts" },
          { label: "Prof. David Wittenberg", href: "/David-Wittenberg" },
        ]}
        title={workshopsHero.h1}
        sub={workshopsHero.sub}
        actions={[discoveryMeet]}
        moreLink={{ label: "See formats and prices", href: "#innovation" }}
        pattern="crown"
        strand="experts"
      />

      <Band labelledBy="context-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="context-heading">{workshopsContext.heading}</Heading>
            <Intro>{workshopsContext.intro}</Intro>
            <DotList items={workshopsContext.items} strand="experts" className="mt-7" />
          </div>
          <Quote by="Prof. David Wittenberg" className="self-center">
            {workshopsContext.quote}
          </Quote>
        </div>
      </Band>

      {workshopTracks.map((track, i) => (
        <Band key={track.id} id={track.id} tone={i % 2 === 0 ? "mist" : "white"} labelledBy={`${track.id}-heading`}>
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
            <div>
              <Heading id={`${track.id}-heading`}>{track.name}</Heading>
              <Intro>{track.line}</Intro>
            </div>
            <DotList items={track.points} strand="experts" className="self-end" />
          </div>
          <p className="mt-12 text-lg text-soft">{track.intro}</p>
          <Formats formats={track.formats} caption={`${track.name}: formats, group size, duration and price`} />
        </Band>
      ))}

      <Band tone="mist" labelledBy="lead-heading">
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Heading id="lead-heading">{workshopsLead.heading}</Heading>
            <Intro>Prof. David Wittenberg, Chief Innovation Officer at 10xGrowth.</Intro>
            <DotList items={workshopsLead.items} strand="experts" className="mt-7" />
            <TextLink link={{ label: "About David", href: "/David-Wittenberg" }} className="mt-5" />
          </div>
          <div className="grid items-center gap-8 sm:grid-cols-[13rem_1fr]">
            <IntroVideo src="/David-Innovation.mp4" poster={davidImage.src} label="Prof. David Wittenberg on innovation" className="aspect-[4/5]" />
            <Quote by="David">{workshopsLead.quote}</Quote>
          </div>
        </div>
      </Band>

      <Band labelledBy="fit-heading">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Heading id="fit-heading">{workshopsForYou.heading}</Heading>
            <DotList items={workshopsForYou.items} strand="experts" className="mt-7" />
          </div>
          <div className="self-end">
            <h3 className="text-xl">Write to David directly</h3>
            <p className="mt-2 flex flex-wrap gap-x-8">
              <a href={`mailto:${workshopsForYou.email}`} className="link py-1.5">
                {workshopsForYou.email}
              </a>
              <a href={workshopsForYou.phone.href} className="link py-1.5">
                {workshopsForYou.phone.display}
              </a>
            </p>
            <TextLink link={{ label: "How David works on innovation, strategy and leadership", href: "/David-Innovation-Strategy-Leadership" }} className="mt-2" />
          </div>
        </div>
      </Band>

      <ClosingBand cta={{ ...workshopsCta, primary: discoveryMeet }} />
    </Shell>
  );
}
