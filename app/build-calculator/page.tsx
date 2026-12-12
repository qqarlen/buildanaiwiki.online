import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import BuildCalculator from "@/components/BuildCalculator";
import { COMPUTE_PARTS } from "@/lib/parts";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI Calculator — Compute & Cost",
  description:
    "Free Build an AI build calculator. Add GPUs and parts to see total compute, published watt draw, cost and a clearly-labelled income what-if range.",
  alternates: { canonical: "/build-calculator" },
};

const FAQS = [
  { q: "Is this Build an AI calculator accurate?", a: <>It is accurate to the published data. Every compute value and price comes from a tracked source, and the tool sums exactly what you enter. The income figure is explicitly a what-if range derived from one observed playthrough, not an official formula.</> },
  { q: "Why can't I add a part with no compute value?", a: <>Because the tool has no published value to use. Adding a made-up number would give you a confident-looking but false answer. Parts without a compute number are still documented on the <Link href="/parts">parts page</Link>.</> },
  { q: "Does more compute always mean faster training?", a: <>In the observed sample, doubling compute from 8 TF to 16 TF doubled the cash rate and shortened test time. But heat and breaker limits can undo the gain: a faster card that trips the panel or cooks the room slows everything down.</> },
  { q: "What does 'Unknown values' mean?", a: <>It counts parts in your build where a watt rating or price has not been published by any source we track. Those parts contribute zero to the totals so the number is never silently inflated.</> },
  { q: "Is this affiliated with the game?", a: <>No. This is an independent fan tool. Roblox and Build an AI belong to their respective owners.</> },
  { q: "Which game is this for?", a: <>Only the garage-builder by dog go brrrrr (place 125668991074299). The [HACK] game has a different hardware model. See <Link href="/which-game">Which Build an AI?</Link>.</> },
];

export default function BuildCalculatorPage() {
  return (
    <div>
      <PageHero
        title="Build an AI Calculator"
        subtitle={`Sum compute, watts and cost across ${COMPUTE_PARTS.length} parts with published values. No sign-up, no invented numbers.`}
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Build Calculator" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <div className="mt-8"><BuildCalculator /></div>

      <article className="prose-bai mt-10">
        <h2>How to use this calculator</h2>
        <h3>Step 1 — Pick the parts you actually have</h3>
        <p>
          Start with the cards you plan to fit. The dropdown lists every part with a published compute value,
          from the free Varro Spark at 1 TF up to the Varro Tidal 1600 at 1,600 TF. Choose a part, set a
          quantity, and press Add. The rows below the picker are editable, so you can correct a quantity
          without starting over. If you are still in the garage with the starter tower, try Varro Spark plus
          the free Quill Q3 — that is the honest starting point, not a theoretical maximum.
        </p>
        <h3>Step 2 — Read the four totals</h3>
        <p>
          Total compute is the sum of each card&apos;s TF value times its quantity. Published watts adds the
          watt draws that a source actually stated. Known cash cost totals only prices shown in a public
          source, so a crate-only card contributes nothing to cost. Unknown values tells you how many parts
          in your build have a blank somewhere in the data; those parts are not guessed. Together, the four
          numbers tell you what you are building, what it draws, what it would cost to buy outright and how
          much of the picture is still undocumented.
        </p>
        <h3>Step 3 — Sanity-check with the other systems</h3>
        <p>
          A big compute number does not guarantee a fast model. Each circuit on the starting panel caps at
          1,800 W, and the room overheats when machines run without cooling. Before you commit to a build,
          copy the watt total into the <Link href="/power-planner">Power Planner</Link> and check it fits.
          Then read the <Link href="/guide#heat">temperature section</Link> of the systems guide for the
          cooling options unlocked in each building.
        </p>
        <h3>Step 4 — Treat the income figure as a what-if</h3>
        <p>
          One frame-by-frame playthrough reported +$220 per minute at 8 TF and +$440 at 16 TF. That works
          out to roughly $27.50 per TF per minute in that specific run. The calculator multiplies your total
          compute by that rate and shows a ±20% band. It is a planning range only: the game has never
          published a formula, and your actual rate depends on building, temperature and whether computing is
          paused for cash.
        </p>

        <h2>Three recurring use patterns</h2>
        <p>
          <strong>Comparing upgrade paths.</strong> Put one Varro Apex 40 against two Varro Surge 12 cards and
          compare compute, watts and price. The Apex delivers 40 TF for $2,500 and 450 W; two Surges deliver
          24 TF for $1,200 and 500 W. The calculator makes the trade-off visible instead of leaving you to
          do the arithmetic in your head while a delivery timer runs.
        </p>
        <p>
          <strong>Planning the next tower.</strong> Add the cards you already have and the cards you want,
          then use the watt total to see whether the next machine belongs on the Bench Wall or the Shelf
          Wall circuit. The starting panel has two circuits, and a second tower on an already-loaded circuit
          is the classic way to trip the breaker.
        </p>
        <p>
          <strong>Checking a crate drop.</strong> If the 20KCCU code nets you a random card, look up its
          compute on the <Link href="/parts">parts page</Link>, add it to your existing build here, and see
          what it changes. A Halo 160 is meaningful early; a Spark is not. That comparison is exactly what
          the tool is for.
        </p>

        <h2>Data discipline</h2>
        <p>
          Every value in this tool is transcribed from public sources and dated in{" "}
          <Link href="/about">the about page</Link>. We do not import live game memory values, we do not
          reverse-engineer the game client, and we do not publish a number backed by a single unverified
          claim. If a future patch changes a price or watt rating, the parts table and this calculator update
          together — they read the same data file. When sources conflict, the table shows the disagreement
          rather than silently averaging it.
        </p>
      </article>
      <article className="prose-bai mt-10">
        <h2>Worked examples</h2>
        <h3>Two mid-tier cards against one top-tier card</h3>
        <p>
          Suppose you are choosing between a single Varro Apex 40 and two Varro Surge 12 cards. The Apex is
          documented at 40 TF, 450 W and $2,500. Two Surges give 24 TF, 500 W and $1,200 combined. The Apex
          wins on compute per watt, but the two Surges cost less than half as much and spread their draw across
          two machines. If your circuit is already near its limit, the extra 50 W and the flexibility of two
          boxes may be worth more than the raw TF advantage. Enter both options and compare the four totals
          side by side — the tool deliberately shows watts and price next to compute so you cannot optimize
          one variable in isolation.
        </p>
        <h3>Planning a free-to-play upgrade path</h3>
        <p>
          A player who never spends Robux starts with a Spark (1 TF), can buy a Pulse 4 at $120, then a Surge 12
          at $600 after shipping Gen 1, and an Apex 40 at $2,500 after Gen 2. Add each stage in order and watch
          how the watt column grows: a faster card is only useful if the power supply and the circuit can
          carry it. Pair the calculator with the Power Planner at each stage rather than only at the end, and
          budget for cooling before the high-tier cards arrive.
        </p>
        <h3>After a GPU Crate drop</h3>
        <p>
          The 20KCCU code offers a random graphics card. If it lands a Halo 160, the tool has a published
          compute value for it but no price, because the game's shop says the card cannot be bought
          elsewhere. That is exactly the case the "Known cash cost" and "Unknown values" columns
          are designed for: you still see the performance gain, while the price column stays honest instead of
          borrowing a number from a different card.
        </p>
        <h2>Limitations you should know</h2>
        <p>
          This is a planning tool, not a game client. It does not read your save, it does not know which parts
          you have fitted, and it cannot see the current room temperature. It also cannot predict test answers
          or leaderboard movement — those depend on your model's Smarts and on systems the developer has
          never published. Use it for relative comparisons: is this upgrade worth its watts, and can my panel
          carry it? For absolute answers, the in-game Terminal and Browser are the only authorities.
        </p>
</article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
