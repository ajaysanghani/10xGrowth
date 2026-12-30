"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@platform/ui";
import logo from "@/assets/logo.svg";
import logoOnDark from "@/assets/logo-on-dark.svg";
import { StrandMark } from "@/components/brand/Kolam";
import { SiteLink } from "@/components/site/SiteLink";
import { navLinks } from "@/content/nav";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, DISCOVERY_MEET_LABEL, WHATSAPP_HREF, additions } from "@/content/shared";

/** Pages with their own enquiry form keep the visitor there, so the enquiry says where it came from. */
function contactHref(pathname: string) {
  return pathname === "/" || pathname === "/first-90-days" || pathname.startsWith("/partner/") ? "#contact" : "/#contact";
}

/** `onDark` is for pages that open on an indigo ground. */
export function Navigation({ onDark = false }: { onDark?: boolean }) {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const sheetButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSheetOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !sheetOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (menuOpen) menuRef.current?.querySelector("button")?.focus();
      if (sheetOpen) sheetButtonRef.current?.focus();
      setMenuOpen(false);
      setSheetOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen, sheetOpen]);

  // The page behind the phone menu stays still.
  useEffect(() => {
    document.documentElement.style.overflow = sheetOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [sheetOpen]);

  const light = onDark && !scrolled && !sheetOpen;
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const inMenu = additions.some((a) => isCurrent(a.href));
  const linkClass = (current: boolean) =>
    cn(
      "inline-flex min-h-[44px] items-center gap-1 text-[17px] font-medium decoration-genda decoration-[3px] underline-offset-8 hover:underline",
      current && "underline",
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        light ? "on-indigo text-white" : "text-ink",
        scrolled || sheetOpen ? "bg-white shadow-[0_1px_0_hsl(var(--rule))]" : "bg-transparent",
      )}
    >
      <SiteLink
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-4 focus:z-10 focus:rounded-full focus:bg-white focus:px-5 focus:py-2 focus:text-ink"
      >
        Skip to content
      </SiteLink>
      <div className="mx-auto flex h-20 w-full max-w-page items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="10xGrowth home" className="flex-shrink-0">
          <Image src={light ? logoOnDark : logo} alt="10xGrowth" height={60} priority className="h-[52px] w-auto xl:h-[60px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-7">
          <div ref={menuRef} className="relative" onMouseLeave={() => setMenuOpen(false)}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="what-we-add"
              // Pointers already open it on hover, so only the keyboard toggles.
              onClick={(event) => setMenuOpen((open) => (event.detail === 0 ? !open : true))}
              onMouseEnter={() => setMenuOpen(true)}
              className={linkClass(inMenu)}
            >
              What we add
              <ChevronDown size={18} aria-hidden="true" className={cn("transition-transform duration-200", menuOpen && "rotate-180")} />
            </button>
            <div id="what-we-add" hidden={!menuOpen} className="absolute left-1/2 top-full w-[27rem] -translate-x-1/2 pt-3">
              <ul className="rounded-2xl bg-white p-3 text-ink shadow-[0_24px_60px_-20px_rgb(22_28_59/0.45)] ring-1 ring-rule">
                {additions.map((a) => (
                  <li key={a.href}>
                    <Link
                      href={a.href}
                      aria-current={isCurrent(a.href) ? "page" : undefined}
                      className="flex items-center gap-4 rounded-xl px-3 py-3 hover:bg-mist aria-[current=page]:bg-mist"
                    >
                      <StrandMark strand={a.strand} />
                      <span>
                        <span className="block text-lg font-semibold leading-snug">{a.name}</span>
                        <span className="block text-base leading-snug text-soft">{a.short}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {navLinks.map((link) => (
            <SiteLink key={link.href} href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined} className={linkClass(isCurrent(link.href))}>
              {link.label}
            </SiteLink>
          ))}
          <SiteLink href={contactHref(pathname)} className="btn btn-genda min-h-[46px] px-5 py-2 text-[17px] xl:px-6">
            {DISCOVERY_MEET_LABEL}
          </SiteLink>
        </nav>

        <button
          ref={sheetButtonRef}
          type="button"
          onClick={() => setSheetOpen((open) => !open)}
          aria-expanded={sheetOpen}
          aria-controls="phone-menu"
          className="-mr-2 inline-flex h-12 w-12 items-center justify-center lg:hidden"
        >
          {sheetOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          <span className="sr-only">{sheetOpen ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {sheetOpen && (
        <nav
          id="phone-menu"
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 top-20 z-50 overflow-y-auto bg-white px-5 pb-10 pt-2 text-ink sm:px-8 lg:hidden"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setSheetOpen(false);
          }}
        >
          <p className="pt-3 text-base text-soft">What we add to your team</p>
          <ul className="mt-1">
            {additions.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="flex items-center gap-4 border-b border-rule py-3.5">
                  <StrandMark strand={a.strand} />
                  <span>
                    <span className="block text-xl font-semibold leading-snug">{a.name}</span>
                    <span className="block text-base leading-snug text-soft">{a.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <SiteLink href={link.href} className="flex min-h-[52px] items-center text-xl font-semibold">
                  {link.label}
                </SiteLink>
              </li>
            ))}
          </ul>
          <SiteLink href={contactHref(pathname)} className="btn btn-genda mt-6 w-full">
            {DISCOVERY_MEET_LABEL}
          </SiteLink>
          <p className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="link py-2">
              Chat on WhatsApp
            </a>
            <a href={CONTACT_PHONE_HREF} className="link py-2">
              {CONTACT_PHONE_DISPLAY}
            </a>
          </p>
        </nav>
      )}
    </header>
  );
}
