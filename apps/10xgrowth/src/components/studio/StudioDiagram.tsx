import { cn } from "@platform/ui";
import { studios } from "@/content/shared";
import type { Studio } from "@/content/types";
import { accentStyles } from "./primitives";

const positions = [
  { x: 200, y: 62 },
  { x: 62, y: 200 },
  { x: 338, y: 200 },
  { x: 200, y: 338 },
];

export function StudioDiagram({ className, highlight }: { className?: string; highlight?: Studio["slug"] }) {
  return (
    <svg
      viewBox="0 0 400 440"
      role="img"
      aria-label="One Lead Accelerator at the centre, with the Vision, Product, Story and Revenue studios around them, all running on one shared engine."
      className={cn("h-auto w-full", className)}
    >
      {positions.map((p, i) => (
        <line
          key={`line-${i}`}
          x1={200}
          y1={200}
          x2={p.x}
          y2={p.y}
          className="stroke-[hsl(var(--border))]"
          strokeWidth={3}
          strokeDasharray="6 6"
        />
      ))}

      <circle cx={200} cy={200} r={66} className="fill-[#0A1628]" />
      <text x={200} y={195} textAnchor="middle" className="fill-white text-[16px] font-semibold">
        Lead
      </text>
      <text x={200} y={216} textAnchor="middle" className="fill-white text-[16px] font-semibold">
        Accelerator
      </text>

      {studios.map((studio, i) => {
        const p = positions[i];
        return (
          <g key={studio.name} className={cn(highlight && highlight !== studio.slug && "opacity-35")}>
            <circle cx={p.x} cy={p.y} r={50} className="fill-white" />
            <circle
              cx={p.x}
              cy={p.y}
              r={50}
              className={cn(accentStyles[studio.accent].fill, "opacity-20")}
            />
            <circle
              cx={p.x}
              cy={p.y}
              r={50}
              fill="none"
              strokeWidth={3}
              className={cn(
                studio.accent === "blue" && "stroke-[hsl(var(--blue-tech))]",
                studio.accent === "green" && "stroke-[hsl(var(--green-growth))]",
                studio.accent === "orange" && "stroke-[hsl(var(--orange-action))]",
                studio.accent === "yellow" && "stroke-[hsl(var(--yellow-highlight))]",
              )}
            />
            <text
              x={p.x}
              y={p.y + 6}
              textAnchor="middle"
              className="fill-[hsl(var(--foreground))] text-[16px] font-semibold"
            >
              {studio.name.replace(" Studio", "")}
            </text>
          </g>
        );
      })}

      <rect x={20} y={402} width={360} height={34} rx={17} className="fill-slate-100" />
      <text
        x={200}
        y={424}
        textAnchor="middle"
        className="fill-slate-600 text-[13px] font-semibold uppercase tracking-[0.2em]"
      >
        One shared engine
      </text>
    </svg>
  );
}
