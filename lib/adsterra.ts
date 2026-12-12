// Adsterra ad config — Scheme A layout for Build an AI Wiki.
// Live placements supplied by the owner on 2026-12-12.
//
// Placement map (final — sidebar dropped to keep the setup simple):
//   1. Top leaderboard  — desktop 728x90 (atOptions) · body top after PageHero
//   2. Mobile banner    — 320x50 (atOptions) · below header, exclusive with #1 via media query
//   3. In-article native — container-div · after the top banner, before article body
//   4. Social Bar       — one per page, body end
//   5. Smartlink        — URL accents on related links (not a visible ad unit)
//   NO sidebar, NO popunder, NO interstitial.

// Master switch: NEXT_PUBLIC_ADSTERRA_ENABLED, default ON; set to "false" before build to disable every unit.
// Inlined at build time: matches APL/SFA so unattended daily automation deploys keep ads enabled.
export const ADSTERRA_ENABLED = process.env.NEXT_PUBLIC_ADSTERRA_ENABLED !== "false";

// Slot 1a — desktop top leaderboard 728x90 (atOptions form)
export const ADSTERRA_BANNER_CONTENT = {
  key: "896ba5124f2a0de49b44757f49234dfd",
  invokeUrl: "https://bauval.org/22/896ba5124f2a0de49b44757f49234dfd",
  format: "iframe",
  width: 728,
  height: 90,
};

// Slot 1b — mobile top banner 320x50 (atOptions form, exclusive with 1a)
export const ADSTERRA_BANNER_MOBILE = {
  key: "4333aefb46fc7760d0ee81bb9b09e128",
  invokeUrl: "https://bauval.org/22/4333aefb46fc7760d0ee81bb9b09e128",
  format: "iframe",
  width: 320,
  height: 50,
};

// Slot 2 — in-article native (container-div form)
export const ADSTERRA_NATIVE_INARTICLE = {
  key: "6f73d876c639aba1ba3d6fa2f6c1ea4d",
  scriptUrl: "https://bauval.org/21/6f73d876c639aba1ba3d6fa2f6c1ea4d",
};

// Slot 4 — Social Bar, one per page at body end
export const ADSTERRA_SOCIAL_BAR = {
  scriptUrl: "https://bauval.org/14/e158b5f398c5d2540fa57be733198362",
};

// Slot 5 — Smartlink URL (accents on related/tool links)
export const ADSTERRA_SMARTLINK = {
  url: "https://araplhn.org/4/f1713e428ad197c40109bd9d4ff9b0dd?psid=bai",
};

// Not used in Scheme A — kept as empty placeholders.
// (Sidebar 300x250 unit 295662292fb75524a71c7c48450e1647 intentionally unused —
// second atOptions unit would need a serialising queue; dropped for simplicity.)
export const ADSTERRA_NATIVE_BANNER = { key: "", scriptUrl: "" };
export const ADSTERRA_POPUNDER = { scriptUrl: "" };
