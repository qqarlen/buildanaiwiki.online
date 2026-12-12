import Link from "next/link";
import { NAV_GROUPS, POPULAR_PAGES, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-arcane-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/official/icon-512.png" alt={SITE.game.name} className="w-9 h-9 pixel-badge" />
            <span className="font-extrabold">{SITE.shortName}</span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            An independent fan wiki for {SITE.game.name} on Roblox — working codes, a
            filterable database of every GPU, CPU and part, the garage-to-data-hall
            progression, power and heat systems, and free build calculators.
            Cross-checked against the official Roblox API and named sources.
          </p>
        </div>
        <div>
          <h3 className="font-extrabold text-sm mb-3 text-arcane-700">Popular</h3>
          <ul className="space-y-2 text-sm">
            {POPULAR_PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="text-slate-600 hover:text-arcane-700 font-semibold">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-extrabold text-sm mb-3 text-arcane-700">Sections</h3>
          <ul className="space-y-2 text-sm">
            {NAV_GROUPS.flatMap((g) => g.items).slice(0, 9).map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="text-slate-600 hover:text-arcane-700 font-semibold">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-extrabold text-sm mb-3 text-arcane-700">Official Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={SITE.game.robloxUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-arcane-700 font-semibold">
                Play on Roblox →
              </a>
            </li>
            <li>
              <Link href="/about" className="text-slate-600 hover:text-arcane-700 font-semibold">About</Link>
            </li>
            <li>
              <Link href="/contact" className="text-slate-600 hover:text-arcane-700 font-semibold">Contact</Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="text-slate-600 hover:text-arcane-700 font-semibold">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="text-slate-600 hover:text-arcane-700 font-semibold">Terms of Service</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-500 flex flex-wrap gap-2 justify-between">
          <span>© {new Date().getFullYear()} {SITE.domain} · Not affiliated with Roblox Corporation or dog go brrrrr</span>
          <span>Last data check: {SITE.lastDataCheck}</span>
        </div>
      </div>
    </footer>
  );
}
