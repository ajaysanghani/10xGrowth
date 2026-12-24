"use client";

import { useEffect, useState } from "react";
import { cn } from "@platform/ui";
import type { LinkItem } from "@/content/types";
import { PrimaryButton } from "./primitives";

/**
 * Sticky call to action on small screens. It stays hidden while any
 * [data-cta-zone] (hero button, closing CTA band, contact form) is on screen,
 * so the same button never shows twice.
 */
export function MobileCtaBar({ link }: { link: LinkItem }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setVisible(onScreen.size === 0);
    });
    document.querySelectorAll("[data-cta-zone]").forEach((zone) => observer.observe(zone));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "mobile-cta-bar fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 backdrop-blur transition-[transform,visibility] duration-200 motion-reduce:transition-none md:hidden",
        visible ? "visible translate-y-0" : "invisible translate-y-full",
      )}
    >
      <PrimaryButton link={link} className="w-full" />
    </div>
  );
}
