'use client';

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { recordPageView } from "@/lib/lead-source";

/** Records each page view so form submissions can report where the lead came from. */
export function LeadSourceTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname) recordPageView(pathname);
  }, [pathname]);

  return null;
}
