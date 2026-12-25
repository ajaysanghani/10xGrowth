import type { CSSProperties } from "react";
import { cn } from "@platform/ui";
import type { Strand } from "@/content/types";
import { drawKolam, kolamPattern, type PatternName } from "@/lib/kolam";

const STRANDS: Strand[] = ["experts", "systems", "agents", "studio"];
const turn = (i: number) => ({ "--i": i }) as CSSProperties;

export interface DotLabel {
  text: string;
  /** Round dots are people, square ones are tools. */
  kind: "people" | "tool";
}

/**
 * A kolam with one line per strand. It draws itself when it, or a parent, has
 * the `draws` class (on load) or sits inside DrawOnView (on scroll).
 */
export function Kolam({
  pattern,
  only,
  labels,
  title,
  className,
}: {
  pattern: PatternName;
  /** Keeps this strand in colour and turns the others pale. */
  only?: Strand;
  labels?: DotLabel[];
  /** Describes the drawing to screen readers. Without it the drawing is hidden from them. */
  title?: string;
  className?: string;
}) {
  const { lines, dots, size } = kolamPattern(pattern);
  const strands = lines.map((d, i) => ({ d, strand: STRANDS[i % STRANDS.length] }));
  // The line in colour goes on top of the pale ones.
  if (only) strands.sort((a, b) => Number(a.strand === only) - Number(b.strand === only));

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("block h-auto w-full overflow-visible", className)}
    >
      {strands.map(({ d, strand }, i) => (
        <path
          key={strand}
          d={d}
          pathLength={1}
          className="kolam-line"
          data-strand={only && strand !== only ? "quiet" : strand}
          style={turn(i)}
        />
      ))}
      {dots.map(([x, y], i) => {
        const label = labels?.[i];
        return label?.kind === "tool" ? (
          <rect key={i} x={x - 6.5} y={y - 6.5} width={13} height={13} rx={2} className="kolam-dot fill-current" style={turn(i)} />
        ) : (
          <circle key={i} cx={x} cy={y} r={7.5} className="kolam-dot fill-current" style={turn(i)} />
        );
      })}
      {labels && (
        <g className="hidden fill-current text-[10.5px] font-medium md:block" textAnchor="middle" aria-hidden="true">
          {dots.map(([x, y], i) => (
            <text key={i} x={x} y={y + 19.5}>
              {labels[i]?.text}
            </text>
          ))}
        </g>
      )}
    </svg>
  );
}

const pairAcross = drawKolam([[0, 0], [1, 0]], 2);
const pairDown = drawKolam([[0, 0], [0, 1]], 2);

/** The smallest kolam: two dots, one line. Used between "You bring" and "We add". */
export function PairKolam({ down, strand, className }: { down?: boolean; strand?: Strand; className?: string }) {
  const { lines, dots } = down ? pairDown : pairAcross;
  return (
    <svg
      viewBox={down ? "0 0 112 212" : "0 0 212 112"}
      aria-hidden="true"
      className={cn("block h-auto overflow-visible", className)}
      style={{ "--draw-for": "1.1s" } as CSSProperties}
    >
      <path d={lines[0]} pathLength={1} className={cn("kolam-line", !strand && "stroke-genda")} data-strand={strand} />
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={8} className="fill-current" />
      ))}
    </svg>
  );
}

/** The same line drawn around two things other than dots, such as a word and a logo. */
export function PairAround({ left, right, strand, className }: { left: React.ReactNode; right: React.ReactNode; strand?: Strand; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <svg viewBox="0 0 212 112" aria-hidden="true" className="block h-auto w-full overflow-visible" style={{ "--draw-for": "1.6s" } as CSSProperties}>
        <path d={pairAcross.lines[0]} pathLength={1} className={cn("kolam-line", !strand && "stroke-genda")} data-strand={strand} style={{ strokeWidth: 5 }} />
      </svg>
      <div className="absolute inset-0 grid grid-cols-2">
        <div className="flex items-center justify-center pl-[8%] text-center">{left}</div>
        <div className="flex items-center justify-center pr-[8%] text-center">{right}</div>
      </div>
    </div>
  );
}

/** One dot with a line around it: the mark of a strand in menus and lists. */
export function StrandMark({ strand, className }: { strand: Strand; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("h-8 w-8 flex-shrink-0", className)}>
      <circle cx={16} cy={16} r={12.5} strokeWidth={4.5} className="kolam-line" data-strand={strand} style={{ strokeWidth: 4.5 }} />
      <circle cx={16} cy={16} r={3.4} className="fill-current" />
    </svg>
  );
}
