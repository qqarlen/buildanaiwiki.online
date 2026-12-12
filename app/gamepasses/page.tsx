import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI Game Passes — What Each One Does",
  description:
    "Every Build an AI game pass explained: Starter Pack, 2x Compute, Express Delivery, VIP and OP Pack, with what is confirmed by multiple sources and what is not.",
  alternates: { canonical: "/gamepasses" },
};

const FAQS = [
  { q: "Do I need any game pass to play Build an AI?", a: <>No. The entire tutorial and the garage-to-data-hall loop are playable for free. Everything needed to build the first tower is already in the garage.</> },
  { q: "Which game pass is worth it first?", a: <>The 2x Compute pass (299 Robux) permanently halves model test time, which is the closest thing to a universal speed-up. The Starter Pack (99 Robux) bundles a gaming card, supporting parts and $3,000 for a faster opening. Neither is required.</> },
  { q: "What is in the OP Pack?", a: <>Two sources report that the OP Pack (499 R$) includes two Varro Apex 40 graphics cards. Details beyond that are not consistently published, so we do not list more.</> },
  { q: "Do game passes work in the [HACK] game?", a: <>No. Game passes are per-experience. The [HACK] game by Lucky Loop has its own VIP, Smuggler and Golden Clover passes. See <Link href="/which-game">Which Build an AI?</Link>.</> },
  { q: "Does VIP give offline earnings?", a: <>Offline earnings are explicitly advertised in the [HACK] game, not in the garage-builder game&apos;s official description. We do not claim a passive-income benefit for this game&apos;s VIP pass without a source.</> },
  { q: "Are these prices current?", a: <>They were transcribed from public sources checked in December 2026. Robux prices and bundle contents can change — the in-game Shop page is the final authority.</> },
];

export default function GamepassesPage() {
  return (
    <div>
      <PageHero
        title="Build an AI Game Passes"
        subtitle="What each pass actually does — and which claims belong to the other game with the same name."
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Game Passes" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />

      <article className="prose-bai mt-8">
        <p>
          Build an AI is fully playable without spending Robux. The game passes on offer are convenience and
          speed options, and the value of each depends on whether you are still in the garage or already
          filling a data hall. This page lists what multiple public sources agree on and explicitly avoids
          repeating claims that only apply to the separate [HACK] game.
        </p>

        <h2>Starter Pack — 99 Robux</h2>
        <p>
          Frame-by-frame gameplay documentation shows a Starter Pack poster beside the shop that bundles a
          gaming graphics card, the supply and RAM needed to run it, and $3,000 in cash for 99 Robux. It is a
          way to skip the earliest scarcity without skipping the building tutorial itself. Since the free
          garage sequence already gives you a working PC, this pass is about pace, not access. If you are
          happy following the <Link href="/beginner-guide">beginner guide</Link>, you can safely ignore it.
        </p>

        <h2>2x Compute — 299 Robux</h2>
        <p>
          This pass permanently halves model test time. Of everything in the shop, it is the most direct
          speed-up of the core loop: every generation trains in half the wall-clock time, and every test
          result arrives sooner. It does not remove the need for power and cooling — a fast machine that
          trips the breaker still stops. If you buy only one pass, this is the one most guides point to,
          because its effect compounds across every generation and every building.
        </p>

        <h2>Express Delivery</h2>
        <p>
          Listed on the independent buildanai.wiki game-pass page. The practical benefit is shorter waits for
          orders placed through the Browser. Delivery timers in the early game run roughly 20 to 60 seconds,
          so the value grows as you order more parts and racks at once. Exact timing and price were not
          consistently published across sources, so check the in-game Shop before buying.
        </p>

        <h2>VIP</h2>
        <p>
          VIP appears in the game-pass list maintained by buildanai.wiki. Public sources do not agree on a
          complete list of VIP benefits, and several descriptions online blend this game with the [HACK]
          version, whose VIP is tied to a different set of perks. We therefore list the pass&apos;s existence
          but do not promise specific bonuses. If a benefit matters to your decision, read the Shop description
          in the game itself.
        </p>

        <h2>OP Pack — 499 R$</h2>
        <p>
          Two sources report that the OP Pack includes two Varro Apex 40 graphics cards — a $5,000-value
          hardware bundle at documented shop prices. The Apex 40 is rated at 40 TF and 450 W each, so two of
          them meaningfully increase compute but also add 900 W of draw. Run that through the{" "}
          <Link href="/power-planner">Power Planner</Link> before you install both on one circuit.
        </p>

        <h2>2x Cash</h2>
        <p>
          Listed alongside the other passes by the independent wiki. Timed 2x Cash rewards also exist as
          redeemable codes — the GARAGE code grants a ten-minute cash boost — so this pass is best understood
          as a permanent or repeatable version of an effect the game already gives away in short bursts. Check
          the <Link href="/codes">codes page</Link> before paying for something you can currently claim free.
        </p>

        <h2>What is not in this game</h2>
        <p>
          The [HACK] game&apos;s passes — Smuggler, Golden Clover and its own VIP — belong to Lucky Loop&apos;s
          experience, which has hacking, skill points and rebirth. If a page mentions those systems alongside
          a game pass, it is describing the wrong game. Our <Link href="/which-game">which-game page</Link>{" "}
          has a full comparison table.
        </p>

        <h2>Buying advice</h2>
        <p>
          Start free. Finish the tutorial, build a second tower, and see whether the bottleneck you actually
          feel is test time (2x Compute), delivery waits (Express Delivery) or starting cash (Starter Pack).
          Buying a speed pass before you understand the loop is the easiest way to spend Robux on a problem
          you did not have. Every pass can be bought later without losing progress.
        </p>
      </article>
      <article className="prose-bai mt-10">
        <h2>How to decide if a pass is worth it for you</h2>
        <p>
          The honest answer depends on where you are in the game. In the first hour, nothing you buy removes the
          need to learn the physical build loop — fitting six parts, running two cables and waking the model —
          so a Starter Pack mostly saves money you were going to earn anyway. Once you are shipping generations
          and waiting on test countdowns, the 2x Compute pass compounds across every model and becomes the most
          consistently useful purchase. Once you are filling racks, delivery time and electricity capacity matter
          more than raw compute, which changes the value of Express Delivery and of the cash you save by not
          buying a pass at all.
        </p>
        <p>
          A useful discipline is to buy a pass only in response to a bottleneck you have actually felt for more
          than one session. If you have never been annoyed by a delivery timer, Express Delivery is not solving
          your problem. If the breaker has never tripped, adding wattage is not urgent. The{" "}
          <Link href="/guide">systems guide</Link> explains how to identify which constraint is active, and the
          free tools on this site let you model an upgrade before you spend either Robux or in-game cash.
        </p>
        <h2>Pass claims we deliberately left out</h2>
        <p>
          Several game-pass lists online mix Build an AI with Build an AI [HACK]. Claims about offline earnings,
          golden clovers, smuggler access or skill-point respecs belong to Lucky Loop's game, not this one. We
          also left out precise benefit numbers for VIP because the public sources we checked disagreed about
          them. A missing detail here means "not verified for this game", not "the pass is bad" — the in-game
          Shop description is always the final word on what you are buying.
        </p>
</article>

      <article className="prose-bai mt-10">
        <h2>Final checklist before you spend Robux</h2>
        <p>
          Work through four questions in order. Have I finished the free tutorial and understood the build loop?
          Can I name the bottleneck that is actually slowing me down — test time, delivery waits, lack of cash or
          a circuit limit? Does a pass address that bottleneck directly, rather than something adjacent to it?
          And have I checked whether a redeemable code already provides the same benefit for free? If all four
          answers are comfortable, the purchase is probably worth it. If any answer is uncertain, wait a session
          and revisit: the game updates quickly, and a patch can change which constraint matters most.
        </p>
        <p>
          Prices and bundle contents were transcribed from public sources in December 2026 and may change. The
          in-game Shop page is the only authority on what a pass grants today. If you notice a mismatch between
          this page and your game, report it through the contact page with the Shop text quoted — we will verify
          it against a second source before updating, and the correction will apply to every page that mentions
          the same figure.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
