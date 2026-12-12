"use client";

import { useEffect, useRef } from "react";
import { ADSTERRA_ENABLED, ADSTERRA_NATIVE_INARTICLE } from "@/lib/adsterra";

/**
 * Scheme A slot 2 — in-article Native Banner (container-div format, no atOptions).
 * Placed after the top leaderboard and before the article body starts.
 * Mounted per-page so it can sit between sections without touching the layout.
 * Renders nothing when the placement key is missing — no empty gap.
 */
export function AdsterraNativeInArticle() {
  const hostRef = useRef<HTMLDivElement>(null);
  const enabled =
    ADSTERRA_ENABLED &&
    Boolean(ADSTERRA_NATIVE_INARTICLE.key && ADSTERRA_NATIVE_INARTICLE.scriptUrl);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !enabled) return;
    host.replaceChildren();
    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    script.src = ADSTERRA_NATIVE_INARTICLE.scriptUrl;
    const container = document.createElement("div");
    container.id = `container-${ADSTERRA_NATIVE_INARTICLE.key}`;
    host.append(script, container);
    return () => host.replaceChildren();
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="my-8">
      <div ref={hostRef} className="min-h-[100px] overflow-hidden" />
    </div>
  );
}
