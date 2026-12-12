"use client";

import { useEffect, useRef } from "react";
import { ADSTERRA_BANNER_MOBILE, ADSTERRA_ENABLED } from "@/lib/adsterra";

declare global {
  interface Window {
    atOptions?: Record<string, string | number | object>;
  }
}

/**
 * Adsterra mobile iframe banner (320x50, < md / 768px viewport, below header).
 *
 * IMPORTANT (learned 2026-12-12): the invoked Adsterra banner script inspects
 * `document.currentScript` and the surrounding DOM at execution time — the
 * official inline snippet (atOptions script + invoke script, parser-executed
 * via dangerouslySetInnerHTML) is the only reliable form. createElement-based
 * injection returned 200 but never painted.
 * Media-query exclusive with the desktop 728x90. Renders nothing while disabled.
 */
export function AdsterraBannerMobile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const enabled = ADSTERRA_ENABLED && Boolean(ADSTERRA_BANNER_MOBILE.key);

  useEffect(() => {
    const container = containerRef.current;
    return () => {
      if (container && window.atOptions?.key === ADSTERRA_BANNER_MOBILE.key) {
        delete window.atOptions;
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const snippet = `<script>window.atOptions = {'key' : '${ADSTERRA_BANNER_MOBILE.key}','format' : '${ADSTERRA_BANNER_MOBILE.format}','height' : ${ADSTERRA_BANNER_MOBILE.height},'width' : ${ADSTERRA_BANNER_MOBILE.width},'params' : {}};</script><script data-cfasync="false" src="${ADSTERRA_BANNER_MOBILE.invokeUrl}"></script>`;

  return (
    <div className="border-b border-arcane-200 bg-white md:hidden">
      <div className="mx-auto max-w-6xl px-4 py-2">
        <div
          ref={containerRef}
          className="flex w-full justify-center overflow-x-auto"
          style={{ minHeight: "50px" }}
          dangerouslySetInnerHTML={{ __html: snippet }}
        />
      </div>
    </div>
  );
}
