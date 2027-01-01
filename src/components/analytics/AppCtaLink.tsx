"use client";

import React from "react";
import Link, { type LinkProps } from "next/link";

interface AppCtaLinkProps extends Omit<LinkProps, "href"> {
  cta: "hero" | "mid" | "bottom" | "navbar" | "pricing_card" | string;
  href?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Optional explicit CTA link wrapper with `data-cta` attribute
 * picked up automatically by CtaTracker (and safe for SEO — no utm_* params).
 */
export function AppCtaLink({
  cta,
  href = "/app",
  className,
  children,
  ...rest
}: AppCtaLinkProps) {
  return (
    <Link href={href} data-cta={cta} className={className} {...rest}>
      {children}
    </Link>
  );
}
