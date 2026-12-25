"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, MouseEvent } from "react";

/**
 * Next's Link, for links that may lead to a section of the page you are already on.
 * There it also takes the keyboard focus to that section, so Tab carries on inside it.
 * (A plain <a href="#..."> does that too, but then the back button shows the wrong page.)
 */
export function SiteLink({ onClick, ...props }: ComponentPropsWithoutRef<typeof Link>) {
  const follow = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const { hash, href, pathname } = event.currentTarget;
    const target = pathname === window.location.pathname && hash ? document.getElementById(hash.slice(1)) : null;
    if (!target || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (href !== window.location.href) window.history.pushState(null, "", href);
    // By the next frame an open menu or dialog has closed, and the page can scroll again.
    requestAnimationFrame(() => {
      target.scrollIntoView();
      target.tabIndex = -1;
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
      target.focus({ preventScroll: true });
    });
  };

  return <Link {...props} onClick={follow} />;
}
