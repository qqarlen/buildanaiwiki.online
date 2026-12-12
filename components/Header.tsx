"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NAV_GROUPS, SITE } from "@/lib/site";

/** Pixel sword icon for the Play button — echoes the flame sword on the official icon.
 *  Drawn on a 12x12 pixel grid (rects, not strokes) so it reads as pixel art at 16-20px. */
export function BladeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden shapeRendering="crispEdges">
      {/* blade: diagonal from top-right to centre */}
      <rect x="10" y="0" width="2" height="1" fill="currentColor" />
      <rect x="9" y="1" width="2" height="1" fill="currentColor" />
      <rect x="8" y="2" width="2" height="1" fill="currentColor" />
      <rect x="7" y="3" width="2" height="1" fill="currentColor" />
      <rect x="6" y="4" width="2" height="1" fill="currentColor" />
      <rect x="5" y="5" width="2" height="1" fill="currentColor" />
      {/* cross-guard */}
      <rect x="1" y="5" width="3" height="1" fill="currentColor" />
      <rect x="3" y="7" width="3" height="1" fill="currentColor" />
      <rect x="2" y="6" width="1" height="1" fill="currentColor" />
      {/* grip */}
      <rect x="3" y="8" width="1" height="1" fill="currentColor" />
      <rect x="2" y="9" width="1" height="1" fill="currentColor" />
      {/* pommel */}
      <rect x="0" y="10" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" className="w-5 h-5" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" className="w-5 h-5" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function Brand({ small }: { small?: boolean }) {
  return (
    <span className={`font-extrabold ${small ? "text-base" : "text-base sm:text-lg"} leading-tight tracking-tight`}>
      BAI<span className="text-arcane-600"> Wiki</span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close the drawer on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while open; Escape closes.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/codes" ? pathname === "/codes" : pathname === href || pathname.startsWith(href + "/"));
  const groupActive = (g: { items: { href: string }[] }) => g.items.some((it) => isActive(it.href));

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur slash">
      <div className="brand-bar h-1" />
      <div className="mx-auto max-w-6xl px-3 sm:px-4 py-3 flex items-center gap-2 sm:gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label={`${SITE.name} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/official/icon-512.png"
            alt={SITE.game.name}
            className="pixel-badge w-10 h-10"
          />
          <Brand />
        </Link>

        {/* Desktop: grouped dropdowns (>= lg) */}
        <nav className="flex-1 hidden lg:flex items-center gap-1 justify-center" aria-label="Main">
          {NAV_GROUPS.map((g) => (
            <div key={g.title} className="relative group">
              <button
                className={`px-3 py-2 rounded-lg font-bold text-sm transition flex items-center gap-1 group-hover:bg-arcane-50 group-hover:text-arcane-700 ${
                  groupActive(g) ? "text-arcane-700" : "text-slate-700"
                }`}
              >
                {g.title}
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 opacity-60"><path d="M5.5 7.5 10 12l4.5-4.5H5.5Z" /></svg>
              </button>
              {/* Close-delay grace window: keeps menu alive ~100ms when the cursor
                  briefly leaves the hover zone (diagonal moves), so it won't blink out.
                  z-20 keeps the flyout above the .slash::after glow line. */}
              <div className="absolute left-0 top-full pt-1 z-20 invisible opacity-0 translate-y-1 transition-all duration-150 delay-100 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:delay-0">
                <div className="rounded-xl border border-arcane-200 bg-white shadow-lg py-2 w-56">
                  {g.items.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
                      className={`block px-4 py-2 text-sm font-semibold hover:bg-arcane-50 hover:text-arcane-700 ${
                        isActive(it.href) ? "text-arcane-700 bg-arcane-50/60" : "text-slate-700"
                      }`}
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 ml-auto">
          <Link
            href="/codes"
            className={`lg:hidden text-sm font-bold px-2 ${pathname === "/codes" ? "text-arcane-700" : "text-slate-600 hover:text-arcane-700"}`}
          >
            Codes
          </Link>
          <a
            href={SITE.game.robloxUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-relic-500 hover:bg-relic-400 text-[#1e1b2e] font-extrabold text-sm px-4 py-2 shadow-relic transition"
          >
            <BladeIcon className="w-4 h-4" />
            Play {SITE.game.name}
          </a>
          <a
            href={SITE.game.robloxUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Play ${SITE.game.name} on Roblox`}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-relic-500 text-[#1e1b2e] shadow-relic"
          >
            <BladeIcon className="w-5 h-5" />
          </a>
          {/* Mobile / tablet: hamburger opens a full-screen grouped menu (< lg) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-800 shadow-sm active:bg-arcane-50"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile drawer — portaled to <body> so it escapes the header's backdrop-blur stacking context */}
      {mounted &&
        open &&
        createPortal(
          <>
            <div
              className="lg:hidden fixed inset-0 z-[59] bg-slate-900/60"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <div
              id="mobile-nav"
              className="lg:hidden fixed inset-x-0 top-0 bottom-0 z-[60] bg-white flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <div className="brand-bar h-1 shrink-0" />
              <div className="flex items-center gap-2 px-3 py-3 border-b border-arcane-100 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/official/icon-512.png" alt="" className="w-9 h-9 pixel-badge" />
                <Brand small />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="ml-auto inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-800"
                >
                  <CloseIcon />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-4 pb-10 space-y-5" aria-label="Mobile">
                <a
                  href={SITE.game.robloxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-relic-500 text-[#1e1b2e] font-extrabold px-4 py-3 shadow-relic"
                >
                  <BladeIcon className="w-5 h-5" />
                  Play {SITE.game.name}
                </a>
                {NAV_GROUPS.map((g) => (
                  <div key={g.title}>
                    <div className="text-xs font-extrabold uppercase tracking-wide text-arcane-700 px-2 mb-1">{g.title}</div>
                    <ul className="grid grid-cols-2 gap-x-2">
                      {g.items.map((it) => (
                        <li key={it.href}>
                          <Link
                            href={it.href}
                            className={`block rounded-lg px-3 py-2.5 text-sm font-bold hover:bg-arcane-50 active:bg-arcane-100 ${
                              isActive(it.href) ? "text-arcane-700 bg-arcane-50" : "text-slate-800"
                            }`}
                          >
                            {it.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-x-2 text-sm font-semibold text-slate-600">
                  <Link href="/about" className="px-3 py-2 hover:text-arcane-700">About</Link>
                  <Link href="/contact" className="px-3 py-2 hover:text-arcane-700">Contact</Link>
                  <Link href="/privacy-policy" className="px-3 py-2 hover:text-arcane-700">Privacy</Link>
                  <Link href="/terms-of-service" className="px-3 py-2 hover:text-arcane-700">Terms</Link>
                </div>
              </nav>
            </div>
          </>,
          document.body
        )}
    </header>
  );
}
