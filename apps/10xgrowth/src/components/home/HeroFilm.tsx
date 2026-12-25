"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Play, X } from "lucide-react";
import { SiteLink } from "@/components/site/SiteLink";
import { homeFilm } from "@/content/home";
import { DISCOVERY_MEET_LABEL, WHATSAPP_HREF } from "@/content/shared";

/**
 * Makes the hero drawing a play button. The film opens in a dialog and only
 * starts downloading then, in the cut that suits the screen.
 */
export function HeroFilm({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [cut, setCut] = useState<"wide" | "tall">();

  const open = () => {
    setCut(window.innerWidth < 640 && window.innerHeight > window.innerWidth ? "tall" : "wide");
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <div className="relative">
        {children}
        <button type="button" onClick={open} aria-label={homeFilm.button} aria-haspopup="dialog" className="hero-play group absolute inset-0 grid place-items-center rounded-3xl">
          <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-genda text-ink shadow-[0_0_0_7px_hsl(var(--neel))] transition-transform duration-200 group-hover:scale-110 md:h-[58px] md:w-[58px]">
            <Play size={24} aria-hidden="true" className="ml-1 fill-current" />
          </span>
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label={homeFilm.title}
        onClose={() => setCut(undefined)}
        // A press on the dark area around the film closes it too.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="film-dialog on-indigo m-auto max-h-dvh max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-3xl bg-neel-night p-0 text-white"
      >
        <div className="p-3 sm:p-4">
          <div className="flex items-center justify-between gap-2 pb-2 pl-2">
            <h2 className="text-xl leading-snug">{homeFilm.title}</h2>
            <button type="button" onClick={close} className="grid h-12 w-12 place-items-center rounded-full hover:bg-white/10">
              <X size={26} aria-hidden="true" />
              <span className="sr-only">Close</span>
            </button>
          </div>
          {cut && (
            <video
              key={cut}
              src={homeFilm[cut]}
              autoPlay
              muted
              playsInline
              controls
              aria-describedby="film-description"
              data-cut={cut}
              className="film block rounded-2xl bg-neel"
            />
          )}
          <p id="film-description" className="sr-only">
            {homeFilm.description}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 px-2 pb-1 pt-4">
            <SiteLink href="#contact" onClick={close} className="btn btn-genda min-h-[48px] py-2">
              {DISCOVERY_MEET_LABEL}
            </SiteLink>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="link py-2">
              Chat on WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <Link href={homeFilm.next.href} className="link hidden py-2 sm:inline-block">
              {homeFilm.next.label}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
