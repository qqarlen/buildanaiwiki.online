"use client";

import { useEffect, useRef } from "react";
import { ADSTERRA_BANNER_CONTENT, ADSTERRA_ENABLED } from "@/lib/adsterra";

declare global {
  interface Window {
    atOptions?: Record<string, string | number | object>;
  }
}

/**
 * Adsterra content leaderboard banner (728x90, >= md / 768px viewport).
 *
 * IMPORTANT (learned 2026-12-12): the invoked Adsterra banner script inspects
 * `document.currentScript` and its surrounding DOM at execution time. Injecting
 * the tag via createElement() broke rendering (script returned 200 + 61KB of JS
 * but never painted an iframe). The reliable form is the OFFICIAL snippet
 * verbatim — an inline <script> that sets window.atOptions immediately followed
 * by the invoke <script src> — written into the DOM via dangerouslySetInnerHTML
 * so the browser parses and executes it exactly as Adsterra expects.
 *
 * Renders nothing when ads are disabled — no empty 90px gap.
 */
export function AdsterraBannerContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const enabled = ADSTERRA_ENABLED && Boolean(ADSTERRA_BANNER_CONTENT.key);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    if (!media.matches) delete window.atOptions;
    // No JS injection needed: the snippet below is parser-executed.
    // This effect only guards against stale globals on unmount.
    const container = containerRef.current;
    return () => {
      if (container && window.atOptions?.key === ADSTERRA_BANNER_CONTENT.key) {
        delete window.atOptions;
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const snippet = `<script>window.atOptions = {'key' : '${ADSTERRA_BANNER_CONTENT.key}','format' : '${ADSTERRA_BANNER_CONTENT.format}','height' : ${ADSTERRA_BANNER_CONTENT.height},'width' : ${ADSTERRA_BANNER_CONTENT.width},'params' : {}};</script><script data-cfasync="false" src="${ADSTERRA_BANNER_CONTENT.invokeUrl}"></script>`;

  return (
    <div className="my-6 hidden justify-center md:flex">
      <div
        ref={containerRef}
        className="flex w-full max-w-[728px] justify-center overflow-x-auto [&>script]:hidden"
        style={{ minHeight: "90px" }}
        dangerouslySetInnerHTML={{ __html: snippet }}
      />
    </div>
  );
}
