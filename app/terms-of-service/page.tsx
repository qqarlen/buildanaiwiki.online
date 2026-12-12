import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms of Use — Build an AI Wiki",
  description: "The terms for using this independent Build an AI fan wiki, its guides, tools and code lists.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsPage() {
  return (
    <div>
      <PageHero title="Terms of Use" subtitle="Plain-language rules for using this independent fan wiki and its tools." breadcrumb={[{ href: "/", label: "Home" }, { label: "Terms of Use" }]} />
      <article className="prose-bai mt-8">
        <h2>Independent fan site</h2>
        <p>Build an AI Wiki is an unofficial fan project. We are not affiliated with, endorsed by, sponsored by or connected to Roblox Corporation or the developer dog go brrrrr. All game names, artwork and trademarks belong to their respective owners. If you own a mark shown here and want it removed, contact us through the <Link href="/contact">contact page</Link>.</p>
        <h2>Information, not instruction</h2>
        <p>Everything on this site is informational. Guides, parts data, code lists and tool outputs are gathered from public sources and can be wrong or out of date. Game updates change prices, rewards and mechanics without notice. Trust the in-game Browser and the official Roblox page over any wiki, including this one. Use the <Link href="/which-game">which-game page</Link> to confirm which experience a guide describes.</p>
        <h2>Tools are estimates</h2>
        <p>The <Link href="/build-calculator">Build Calculator</Link> sums published compute and price values, and its income figure is a labelled what-if range based on one observed playthrough — not an official formula. The <Link href="/power-planner">Power Planner</Link> models a documented circuit ceiling but cannot see your actual game state. Neither tool is a substitute for checking the in-game panel. Do not treat their output as a guarantee of earnings or safety.</p>
        <h2>Codes and third-party services</h2>
        <p>We list redeem codes reported by public trackers and state when those sources disagree. We do not issue codes, and we cannot guarantee any string will work. Never share your Roblox password, and avoid third-party executables or &quot;script hubs&quot; that claim to generate codes — they are a common route to account theft. Use only the in-game redemption menu described on the <Link href="/codes">codes page</Link>.</p>
        <h2>Acceptable use</h2>
        <p>Do not scrape this site aggressively, republish its data as your own, or use automated tools to interfere with its operation. Linking to a page is welcome. Quoting a short passage with attribution is fine. Bulk copying the parts database or tools into a competing commercial site is not.</p>
        <h2>Changes and contact</h2>
        <p>We may revise these terms as the site changes. The current version is always on this page. By using the site you accept these terms. Questions go to the <Link href="/contact">contact page</Link>. Effective December 12, 2026.</p>
      </article>
    </div>
  );
}
