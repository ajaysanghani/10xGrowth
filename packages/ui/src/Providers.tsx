'use client';

import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "./components/toaster";
import { queryClient } from "./queryClient";
import { usePathname } from "next/navigation";

function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    // Links such as /#contact scroll to their own section.
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <ScrollToTop />
      {children}
    </QueryClientProvider>
  );
}
