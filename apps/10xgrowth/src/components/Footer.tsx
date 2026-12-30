import Image from "next/image";
import Link from "next/link";
import logoOnDark from "@/assets/logo-on-dark.svg";
import { footerColumns } from "@/content/nav";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  WHATSAPP_HREF,
  additions,
} from "@/content/shared";
import { SiteLink } from "./site/SiteLink";
import { Page } from "./site/ui";

const linkClass = "inline-block py-1.5 text-neel-pale underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="on-indigo bg-neel-night pb-10 pt-14 text-white">
      <Page>
        <div className="flex flex-col gap-5 border-b border-white/20 pb-10 md:flex-row md:items-center md:justify-between">
          <Link href="/" aria-label="10xGrowth home" className="inline-block">
            <Image src={logoOnDark} alt="10xGrowth" height={60} className="h-[60px] w-auto" />
          </Link>
          <p className="text-xl font-semibold leading-tight [font-stretch:112%]">Grow with the team you have. We bring the rest.</p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 text-base md:grid-cols-3 lg:grid-cols-5">
          <div>
            <h2 className="mb-2 text-lg font-semibold">What we add</h2>
            <ul>
              {additions.map((a) => (
                <li key={a.href}>
                  <Link href={a.href} className={linkClass}>
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {footerColumns.map((column) => (
            <div key={column.heading}>
              <h2 className="mb-2 text-lg font-semibold">{column.heading}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <SiteLink href={link.href} className={linkClass}>
                      {link.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <h2 className="mb-2 text-lg font-semibold">Talk to us</h2>
            <ul>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={CONTACT_PHONE_HREF} className={linkClass}>
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Chat on WhatsApp
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-14 text-base text-neel-pale">© {new Date().getFullYear()} 10xGrowth. Made in India, for teams anywhere.</p>
      </Page>
    </footer>
  );
}
