"use client";

import { useEffect } from "react";

export const LAST_CTA_KEY = "ste_last_cta";

function inferCtaSlot(anchor: HTMLAnchorElement): string {
  const explicit = anchor.getAttribute("data-cta");
  if (explicit) return explicit;
  if (anchor.closest("nav, header")) return "navbar";
  if (anchor.closest("footer")) return "footer";
  const rect = anchor.getBoundingClientRect();
  const scrollY = window.scrollY + rect.top;
  if (scrollY < 750) return "hero";
  if (scrollY > document.documentElement.scrollHeight - 900) return "bottom";
  return "mid";
}

function getTargetPath(anchor: HTMLAnchorElement): string | null {
  const raw = anchor.getAttribute("href") || "";
  if (
    raw === "/app" ||
    raw.startsWith("/app?") ||
    raw === "/convert" ||
    raw.startsWith("/convert?") ||
    raw === "/pricing" ||
    raw.startsWith("/pricing?")
  ) {
    return raw;
  }
  return null;
}

/**
 * Global CTA tracker.
 * - On hover/focus of any link to /app, /convert, or /pricing, appends
 *   `?from=<sourcePage>&cta=<slot>` so hovering shows the tracked link.
 * - On click, records `cta_click` to `/api/analytics/cta` (awaited in DB)
 *   and saves `ste_last_cta` in sessionStorage.
 */
export function CtaTracker() {
  useEffect(() => {
    const enrichHref = (anchor: HTMLAnchorElement) => {
      const raw = getTargetPath(anchor);
      if (!raw) return null;
      const sourcePage = window.location.pathname || "/";
      if (sourcePage.startsWith("/app") && raw.startsWith("/app")) return null;

      const ctaSlot = inferCtaSlot(anchor);
      try {
        const url = new URL(raw, window.location.origin);
        if (!url.searchParams.has("from")) {
          url.searchParams.set("from", sourcePage);
          url.searchParams.set("cta", ctaSlot);
          anchor.setAttribute("href", `${url.pathname}${url.search}`);
        }
      } catch {
        /* ignore */
      }
      return { sourcePage, ctaSlot, targetHref: anchor.getAttribute("href") || raw };
    };

    const handleHover = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      if (anchor) enrichHref(anchor);
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!anchor) return;

      const info = enrichHref(anchor);
      if (!info) return;

      const label = (anchor.textContent || "").trim().slice(0, 80);

      try {
        sessionStorage.setItem(
          LAST_CTA_KEY,
          JSON.stringify({ ...info, ts: Date.now() })
        );
      } catch {
        /* ignore */
      }

      void fetch("/api/analytics/cta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...info, label }),
        keepalive: true,
      });
    };

    document.addEventListener("mouseover", handleHover, { capture: true, passive: true });
    document.addEventListener("focusin", handleHover, { capture: true, passive: true });
    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("mouseover", handleHover, { capture: true });
      document.removeEventListener("focusin", handleHover, { capture: true });
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  return null;
}
