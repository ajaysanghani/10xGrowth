import Image from "next/image";
import { cn } from "@platform/ui";
import { clientLogos, partners, publishedStories } from "@/content/shared";
import Link from "next/link";
import { TextLink } from "./ui";

export function LogoWall({ className }: { className?: string }) {
  return (
    <ul aria-label="Client logos" className={cn("grid grid-cols-3 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-7 lg:gap-x-10", className)}>
      {clientLogos.map((c) => (
        <li key={c.name} className="flex h-14 items-center justify-center">
          <Image
            src={c.logo}
            alt={c.name}
            sizes="140px"
            className="max-h-12 w-auto max-w-full object-contain opacity-75 mix-blend-multiply grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
          />
        </li>
      ))}
    </ul>
  );
}

/** Partner logos, each linking to our own page about that partner. `withYours` adds a place for the client's own tools. */
export function PartnerLogos({ className, withYours }: { className?: string; withYours?: boolean }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3", className)}>
      {partners.map((p) => (
        <li key={p.name}>
          <Link
            href={p.href}
            className="flex h-20 items-center justify-center rounded-xl border border-rule bg-white px-4 transition-colors duration-200 hover:border-ink"
          >
            <Image src={p.logo} alt={p.name} sizes="140px" className="max-h-8 w-auto max-w-full object-contain" />
          </Link>
        </li>
      ))}
      {withYours && (
        <li className="flex h-20 items-center justify-center rounded-xl border-2 border-dashed border-ink/40 px-3 text-center text-base font-semibold leading-tight">
          The tools you keep
        </li>
      )}
    </ul>
  );
}

export function Stories() {
  return (
    <ul className="grid gap-8">
      {publishedStories.map((s) => (
        <li key={s.client} className="grid items-center gap-8 md:grid-cols-[14rem_1fr] md:gap-14">
          {s.logo && <Image src={s.logo} alt="" sizes="224px" className="h-auto w-36 mix-blend-multiply md:w-full" />}
          <div>
            <p className="text-lg font-semibold text-soft">{s.client}</p>
            <h3 className="mt-2 max-w-[26ch] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight">{s.result}</h3>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-soft">{s.story}</p>
            {s.href && <TextLink link={{ label: `Read the ${s.client} story`, href: s.href }} className="mt-3" />}
          </div>
        </li>
      ))}
    </ul>
  );
}
