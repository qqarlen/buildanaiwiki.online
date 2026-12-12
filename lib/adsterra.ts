// Adsterra ad config — placeholders only. The owner supplies five placement codes at handoff.
// Until real keys are filled in, ADSTERRA_ENABLED stays false (no stray ads from another site).
export const ADSTERRA_ENABLED = process.env.NEXT_PUBLIC_ADSTERRA_ENABLED === "true";

export const ADSTERRA_SOCIAL_BAR = { scriptUrl: "" };
export const ADSTERRA_POPUNDER = { scriptUrl: "" };
export const ADSTERRA_NATIVE_BANNER = { key: "", scriptUrl: "" };
export const ADSTERRA_BANNER_MOBILE = {
  key: "", invokeUrl: "", format: "iframe", width: 320, height: 50,
};
export const ADSTERRA_BANNER_CONTENT = {
  key: "", invokeUrl: "", format: "iframe", width: 728, height: 90,
};
