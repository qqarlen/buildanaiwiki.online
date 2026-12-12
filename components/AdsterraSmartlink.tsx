import { ADSTERRA_ENABLED, ADSTERRA_SMARTLINK } from "@/lib/adsterra";

/**
 * Scheme A slot 5 — Smartlink accents.
 * A Smartlink is just a URL placed on an in-content action word / button
 * (e.g. "download", "more tools", "other guides"). It is a normal link, so it
 * does not count against the visible placement budget and blocks zero layout.
 * Renders a plain span (no link) until the owner supplies the Smartlink URL.
 */
export function AdsterraSmartlink({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const url = ADSTERRA_ENABLED ? ADSTERRA_SMARTLINK.url : "";
  if (!url) return <span className={className}>{children}</span>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
