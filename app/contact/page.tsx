import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact Build an AI Wiki",
  description: "Report a correction, a broken code or a stale number on the independent Build an AI wiki for dog go brrrrr's Roblox game.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div>
      <PageHero title="Contact & Corrections" subtitle="Spotted a wrong number, a dead code or a link to the wrong game? Tell us what you saw." breadcrumb={[{ href: "/", label: "Home" }, { label: "Contact" }]} />
      <article className="prose-bai mt-8">
        <h2>How to report a correction</h2>
        <p>The fastest way to help is a specific report: the page, the number or claim that looks wrong, and what your game shows instead. A screenshot of the in-game Browser, component card, Terminal or code redemption message is worth more than a paragraph of description. We verify every correction against the in-game source and at least one independent reference before changing a page, so include where in the game you found the value.</p>
        <p>This is a one-person fan project, so replies are not instantaneous and there is no support hotline. What we can promise is that a well-documented correction will be read and acted on. Corrections to numbers are the highest priority because they propagate: the parts table, the Build Calculator and the Power Planner all read the same data file, so one verified fix updates the whole site.</p>
        <h2>What to report</h2>
        <ul>
          <li><strong>A code that stopped working.</strong> Tell us which code, when you tried it, and the exact error message. We do not auto-expire codes from a single report, but repeated reports move a string to the disputed list.</li>
          <li><strong>A new code we missed.</strong> Include the source where you found it. Two independent sources are needed before a code goes on the <Link href="/codes">codes page</Link>.</li>
          <li><strong>A wrong part value.</strong> Quote the component card in-game and compare it to the <Link href="/parts">parts table</Link>. Prices, watts and compute are the fields most likely to drift after a patch.</li>
          <li><strong>A broken link or tool result.</strong> If a page returns a 404 or a tool reports something impossible, say what you clicked and what happened.</li>
          <li><strong>A wrong-game mix-up.</strong> If you followed a guide here and it described hacking, skill points or rebirth, tell us which page — that belongs to the other game and should be fixed.</li>
        </ul>
        <h2>What we cannot help with</h2>
        <p>We cannot recover Roblox accounts, restore items, process payments or bypass game rules. Questions about your Roblox account belong to Roblox Support. Questions about how a game mechanic works are better asked in the game&apos;s official Discord or Roblox group, where the developers and other players can answer from live game state. We also cannot confirm whether a third-party script is safe; unofficial executables are a bad idea on a main account.</p>
        <h2>Before you write</h2>
        <p>Check the <Link href="/which-game">which-game page</Link> first if your question involves a code or a mechanic that sounds unfamiliar. Two Roblox experiences share the name Build an AI, and a large share of &quot;this guide is wrong&quot; reports turn out to be a player using a guide for the other game. The place ID in the site header tells you which one this wiki covers.</p>
        <p>Data on this wiki was last verified on December 12, 2026. The footer of every page shows the same date; if you are reading this weeks later, the in-game Browser is always more current than a static guide. Your report is what keeps that gap small.</p>
      </article>
    </div>
  );
}
