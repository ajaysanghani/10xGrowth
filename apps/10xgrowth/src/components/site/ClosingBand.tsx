import type { CtaContent, LinkItem } from "@/content/types";
import { joinEcosystem } from "@/content/shared";
import { Band, ButtonLink, Heading } from "./ui";

/** Last section before the footer: the client's door first, the contributor's second. */
export function ClosingBand({ cta, second = joinEcosystem }: { cta: CtaContent; second?: LinkItem | null }) {
  return (
    <Band tone="neel" labelledBy="closing-heading">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Heading id="closing-heading">{cta.heading}</Heading>
          <p className="mt-5 max-w-[54ch] text-xl leading-relaxed text-neel-pale">{cta.body}</p>
        </div>
        <div data-cta-zone="" className="flex flex-col gap-3 sm:flex-row lg:flex-shrink-0">
          <ButtonLink link={cta.primary} />
          {second && <ButtonLink link={cta.secondary ?? second} kind="outline" />}
        </div>
      </div>
    </Band>
  );
}
