"use client";

import { AffitorProvider } from "@affitor/sdk/react";
import { CtaTracker } from "@/components/analytics/CtaTracker";

export default function AffiliateProvider({ children }: { children: React.ReactNode }) {
  return (
    <AffitorProvider programId="1155">
      <CtaTracker />
      {children}
    </AffitorProvider>
  );
}
