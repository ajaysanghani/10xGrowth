'use client';

import { Providers } from "@platform/ui";
import { AppConfigProvider } from "@platform/config";
import { appConfig } from "@/config";
import { LeadSourceTracker } from "@/components/LeadSourceTracker";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AppConfigProvider config={appConfig}>
      <LeadSourceTracker />
      <Providers>{children}</Providers>
    </AppConfigProvider>
  );
}
