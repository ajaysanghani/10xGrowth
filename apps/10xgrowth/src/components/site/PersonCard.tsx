import Image from "next/image";
import type { TeamMember } from "@/content/types";
import { TextLink } from "./ui";

/** Who leads this work: portrait, name and a link to their page. */
export function PersonCard({ member, line }: { member: TeamMember; line?: string }) {
  return (
    <div className="flex items-start gap-6">
      <Image src={member.photo} alt="" sizes="112px" className="aspect-square w-20 flex-shrink-0 rounded-full object-cover object-top sm:w-28" />
      <div>
        <h3 className="text-2xl leading-snug">{member.name}</h3>
        <p className="text-lg font-semibold leading-snug">{member.role}</p>
        <p className="mt-2 max-w-[48ch] text-lg leading-relaxed text-soft">{line ?? member.line}</p>
        {member.profile && <TextLink link={{ label: `About ${member.called ?? member.name.split(" ")[0]}`, href: member.profile }} className="mt-1" />}
      </div>
    </div>
  );
}
