import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/site";
import { ACTIVE_CODES } from "@/lib/codes";
import { PARTS } from "@/lib/parts";

export const metadata: Metadata = {
  title: "About Build an AI Wiki",
  description:
    "Who we are, which Roblox game we cover, where our data comes from, and why this wiki says 'unconfirmed' when a source disagrees.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        title="About Build an AI Wiki"
        subtitle={`An independent fan wiki for the garage-builder game by dog go brrrrr · ${PARTS.length} parts documented · ${ACTIVE_CODES.length} codes tracked`}
        breadcrumb={[{ href: "/", label: "Home" }, { label: "About" }]}
      />

      <article className="prose-bai mt-8">
        <h2>Which game we cover</h2>
        <p>
          This site is about one Roblox experience: <strong>Build an AI</strong> by dog go brrrrr, place ID{" "}
          <strong>{SITE.game.placeId}</strong>, released November 14, 2026. You build a computer by hand in a
          garage, train an AI model, chase an S grade and expand into a 60-rack liquid-cooled data hall. The
          December 2026 desert update adds land, an architect and a crew that construct an even bigger site.
        </p>
        <p>
          A different game called <strong>Build an AI [💻 HACK]</strong> by Lucky Loop shares the name. It has
          hacking, skill points, a smuggler&apos;s cave and rebirth into AI v2, v3 and v4. We do not cover it,
          and we mention it only to prevent cross-game confusion. If a page here mentions USB theft or a
          wrench defence, you have followed the wrong link — start with{" "}
          <Link href="/which-game">Which Build an AI?</Link>.
        </p>

        <h2>Why this wiki exists</h2>
        <p>
          When Build an AI started climbing the Roblox charts in late November 2026, the search results were
          dominated by two kinds of pages: media outlets maintaining a codes list and compact wikis with a
          static parts table. Neither answered the questions players actually hit while building — how many
          watts a circuit can take, what a GPU is worth relative to its cooling cost, whether a code from a
          TikTok clip belongs to this game at all. This wiki was built around those questions.
        </p>
        <p>
          The result is a small but deliberately structured knowledge base: a filterable{" "}
          <Link href="/parts">parts database</Link>, a step-by-step{" "}
          <Link href="/beginner-guide">beginner guide</Link>, a{" "}
          <Link href="/guide">systems guide</Link> for power, heat, tests and the leaderboard, a{" "}
          <Link href="/properties">property ladder</Link>, a dated{" "}
          <Link href="/updates">update log</Link>, and two browser tools — the{" "}
          <Link href="/build-calculator">Build Calculator</Link> and{" "}
          <Link href="/power-planner">Power Planner</Link>.
        </p>

        <h2>Where the data comes from</h2>
        <p>
          Live player counts and visits come from the public Roblox Games API and refresh in your browser, so
          they cannot freeze at a build-time snapshot. Static facts — part prices, compute values, watt
          ratings, circuit limits, redeem steps — are transcribed from public guides and independent wikis.
          Each data point in our source notes is tagged as multi-source confirmed, conflicting, or
          single-source community-reported. When sources disagree, the page says so: the December 2026 codes
          are listed by five trackers and flagged unconfirmed by a sixth, and both positions appear on the{" "}
          <Link href="/codes">codes page</Link>.
        </p>
        <p>
          We do not reverse-engineer the game client, publish invented numbers, or fill a blank table cell with
          a guess. A blank means no public source has published the value. When a future patch changes a price
          or a limit, the tool pages and the data table update together because they read the same data file.
        </p>

        <h2>How we stay independent</h2>
        <p>
          Build an AI Wiki is not affiliated with, endorsed by, sponsored by, or in any way associated with
          Roblox Corporation or the developer dog go brrrrr. The game, its artwork and its trademarks belong
          to their respective owners. We run advertising to cover hosting and domain costs, and we keep
          editorial decisions separate from advertisers: no placement buys a mention on a guide page.
        </p>
        <p>
          Corrections are welcome. If a number on this site differs from what your game shows, tell us which
          building, part and update you were looking at. We will verify against the in-game source and at least
          one independent reference before changing it. The fastest route is the{" "}
          <Link href="/contact">contact page</Link>.
        </p>

        <h2>A note on freshness</h2>
        <p>
          The game is young and updates quickly. The last verified data check is shown in the footer of every
          page. Codes are checked daily, the update log is updated when the official description changes, and
          live counts refresh whenever you load a page. A guide that is a week old may still be accurate about
          circuits and buildings, but prices and rewards can move — trust the in-game Browser over any wiki,
          including this one.
        </p>
      </article>
    </div>
  );
}
