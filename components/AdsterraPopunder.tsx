import Script from "next/script";
import { ADSTERRA_POPUNDER } from "@/lib/adsterra";

/**
 * Site-wide Adsterra Popunder (opens on first user click).
 * Mounted from layout; guarded by ADSTERRA_ENABLED in layout.
 * Renders nothing while no placement is configured (empty src would otherwise request the page itself).
 */
export function AdsterraPopunder() {
  if (!ADSTERRA_POPUNDER.scriptUrl) return null;
  return <Script src={ADSTERRA_POPUNDER.scriptUrl} strategy="lazyOnload" data-cfasync="false" />;
}
