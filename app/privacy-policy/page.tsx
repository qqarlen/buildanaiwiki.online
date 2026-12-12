import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy — Build an AI Wiki",
  description: "How this independent Build an AI fan wiki handles analytics, advertising and the data you enter into its browser tools.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <div>
      <PageHero title="Privacy Policy" subtitle="What this site collects, what it does not, and how the browser tools handle your inputs." breadcrumb={[{ href: "/", label: "Home" }, { label: "Privacy Policy" }]} />
      <article className="prose-bai mt-8">
        <h2>The short version</h2>
        <p>This is a free fan wiki with no accounts, no sign-up and no database of your game progress. You can read every guide and use both tools without telling us who you are. The only automated data collection is privacy-friendly analytics and third-party advertising, described below.</p>
        <h2>Analytics</h2>
        <p>We use Google Analytics to understand which pages help players and which do not. It records aggregate information such as page views, approximate country and referring site. It does not give us your name, email address or Roblox account. You can opt out with any standard browser extension or privacy setting.</p>
        <h2>Advertising</h2>
        <p>Advertising keeps the domain and hosting paid for. Ad partners may use cookies or similar technologies to select and measure ads, and they may collect information such as your IP address and browser type under their own privacy policies. When advertising is disabled on this site, no ad scripts load at all. We do not sell personal information ourselves.</p>
        <h2>Browser tools</h2>
        <p>The <Link href="/build-calculator">Build Calculator</Link> and <Link href="/power-planner">Power Planner</Link> run entirely in your browser. The parts and circuits you choose stay in your browser memory for as long as the tab is open and are never transmitted to a server. Clearing the page removes them. Live player counts are fetched directly from Roblox&apos;s public API when the page loads; that request goes from your browser to Roblox, not through us.</p>
        <h2>Links to other sites</h2>
        <p>This wiki links to Roblox, the game&apos;s official pages, trackers and media outlets. Those sites have their own privacy practices. We are not responsible for what they collect. In particular, launching the game from a link here takes you to Roblox, whose policies govern that experience.</p>
        <h2>Children</h2>
        <p>This site is not directed at children under thirteen and does not knowingly collect personal information from them. Roblox has its own age and safety systems, which apply when you play the game.</p>
        <h2>Changes</h2>
        <p>We may update this policy as the site grows or as advertising and analytics providers change. The current version is always on this page with the effective date below. Questions can be sent through the <Link href="/contact">contact page</Link>. This policy is effective December 12, 2026.</p>
      </article>
    </div>
  );
}
