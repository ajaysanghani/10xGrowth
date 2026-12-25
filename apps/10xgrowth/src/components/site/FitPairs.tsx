import { DrawOnView } from "@/components/brand/DrawOnView";
import { PairKolam } from "@/components/brand/Kolam";
import type { FitPair, Strand } from "@/content/types";

/**
 * The positioning as a table: what the client brings, what we add, and one line
 * that goes around both. Used on every service, studio and partner page.
 */
export function FitPairs({
  pairs,
  strand,
  heads = ["You bring", "We add"],
}: {
  pairs: FitPair[];
  strand?: Strand;
  heads?: [string, string];
}) {
  return (
    <div className="mt-10">
      <div aria-hidden="true" className="hidden grid-cols-[1fr_12rem_1fr] pb-4 text-lg font-semibold md:grid">
        <span className="text-right">{heads[0]}</span>
        <span />
        <span>{heads[1]}</span>
      </div>
      <ul className="border-b border-rule">
        {pairs.map((pair) => (
          <li key={pair.add} className="border-t border-rule">
            <DrawOnView className="grid grid-cols-[3.25rem_1fr] gap-x-5 py-6 md:grid-cols-[1fr_12rem_1fr] md:items-center md:gap-x-0 md:py-5">
              {pair.label && <h3 className="col-span-2 mb-3 text-xl md:col-span-3 md:mb-0 md:text-center">{pair.label}</h3>}
              <PairKolam down strand={strand} className="row-span-2 w-[3.25rem] self-center md:hidden" />
              <p className="text-lg leading-snug md:text-right md:text-xl md:leading-snug">
                <span className="block text-base text-soft md:sr-only">{heads[0]}</span>
                {pair.bring}
              </p>
              <PairKolam strand={strand} className="mx-auto hidden w-36 md:block" />
              <p className="mt-5 text-lg font-semibold leading-snug md:mt-0 md:text-xl md:leading-snug">
                <span className="block text-base font-normal text-soft md:sr-only">{heads[1]}</span>
                {pair.add}
              </p>
            </DrawOnView>
          </li>
        ))}
      </ul>
    </div>
  );
}
