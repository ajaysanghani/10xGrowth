import Image from "next/image";
import Link from "next/link";
import { cn } from "@platform/ui";
import { team } from "@/content/shared";
import type { TeamMember } from "@/content/types";

/** A round portrait: on this site, people are the dots. A line draws around it on hover. */
export function Portrait({ member, className, sizes = "160px" }: { member: Pick<TeamMember, "name" | "photo">; className?: string; sizes?: string }) {
  return (
    <span className={cn("relative block aspect-square rounded-full", className)}>
      <Image src={member.photo} alt="" fill sizes={sizes} className="rounded-full object-cover object-top" />
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute -inset-[7%] h-[114%] w-[114%] -rotate-90">
        <circle
          cx={50}
          cy={50}
          r={48}
          pathLength={1}
          strokeWidth={2.6}
          fill="none"
          className="stroke-strand-experts transition-[stroke-dashoffset] duration-500 [stroke-dasharray:1] [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0] group-focus-within:[stroke-dashoffset:0]"
        />
      </svg>
    </span>
  );
}

function Person({ member }: { member: TeamMember }) {
  return (
    <li className="group relative">
      <Portrait member={member} className="w-24 sm:w-32" sizes="128px" />
      <h4 className="mt-5 text-xl leading-tight">
        {member.profile ? (
          <Link href={member.profile} className="decoration-genda decoration-[3px] underline-offset-4 after:absolute after:inset-0 group-hover:underline">
            {member.name}
          </Link>
        ) : (
          member.name
        )}
      </h4>
      <p className="mt-1 text-base font-semibold leading-snug">{member.role}</p>
      <p className="mt-1.5 text-base leading-snug text-soft">{member.line}</p>
    </li>
  );
}

const groups = [
  {
    key: "lead",
    role: "lead-accelerator",
    heading: "Lead Accelerators",
    note: "They own the outcome, from the first meet to the last report.",
    openSeat: "Led teams or clients before? You could lead here too.",
  },
  {
    key: "specialist",
    role: "specialist",
    heading: "Specialists",
    note: "They join when the work needs them and step back when it's done.",
    openSeat: "Good at something our clients need? Show us your work.",
  },
] as const;

/** Lead Accelerators and specialists. The last place in each group is kept open for someone new. */
export function People({ only, openSeats = true }: { only?: TeamMember["group"]; openSeats?: boolean }) {
  return groups
    .filter((group) => !only || group.key === only)
    .map((group) => (
      <div key={group.key} className="mt-14 first:mt-12">
        <h3 className="text-2xl">{group.heading}</h3>
        <p className="mt-1 text-lg text-soft">{group.note}</p>
        <ul className={cn("mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3", openSeats ? "lg:grid-cols-5" : "lg:grid-cols-4")}>
          {team
            .filter((m) => m.group === group.key)
            .map((m) => (
              <Person key={m.name} member={m} />
            ))}
          {openSeats && (
            <li className="group relative">
              <span
                aria-hidden="true"
                className="flex aspect-square w-24 items-center justify-center rounded-full border-[3px] border-dashed border-ink/40 text-4xl font-medium leading-none transition-colors group-hover:border-genda sm:w-32"
              >
                +
              </span>
              <h4 className="mt-5 text-xl leading-tight">
                <Link
                  href={`/join?role=${group.role}#apply`}
                  className="decoration-genda decoration-[3px] underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                >
                  This place is open
                </Link>
              </h4>
              <p className="mt-1.5 text-base leading-snug text-soft">{group.openSeat}</p>
            </li>
          )}
        </ul>
      </div>
    ));
}
