import Link from "next/link";
import { Band, ButtonLink, Heading } from "@/components/site/ui";
import { joinRoles } from "@/content/join";
import { joinEcosystem } from "@/content/shared";

/** The contributor's door on client pages: the five ways to join. */
export function JoinBand() {
  return (
    <Band tone="genda" id="join" labelledBy="join-heading">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <Heading id="join-heading">Good at something? Bring it here.</Heading>
          <p className="mt-5 max-w-[44ch] text-xl leading-relaxed">
            The ecosystem grows with every person and company that joins it. There are five ways in, and you can start with one project.
          </p>
          <ButtonLink link={joinEcosystem} kind="neel" className="mt-8" />
        </div>
        <ul className="border-b border-ink/30">
          {joinRoles.map((role) => (
            <li key={role.slug} className="border-t border-ink/30">
              <Link href={`/join?role=${role.slug}#apply`} className="group grid gap-x-8 py-4 sm:grid-cols-[13rem_1fr] sm:items-baseline">
                <span className="text-xl font-semibold leading-snug decoration-2 underline-offset-4 group-hover:underline">{role.name}</span>
                <span className="text-lg leading-snug">{role.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}
