import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import PowerPlanner from "@/components/PowerPlanner";
import { STARTING_CIRCUIT_WATTS } from "@/lib/parts";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI Power Planner: Circuit Check",
  description:
    "Plan Build an AI circuits against the breaker limit. Add machine watt draws, check the 1,800 W circuit cap and see whether you need the Electrician.",
  alternates: { canonical: "/power-planner" },
};

const FAQS = [
  { q: "How many watts can one circuit carry?", a: <>Frame-by-frame gameplay documentation reports a {STARTING_CIRCUIT_WATTS} W ceiling per circuit on the starting panel, with two circuits for 3,600 W total. The panel is the authority if your game shows something different.</> },
  { q: "What happens when I exceed the circuit limit?", a: <>The breaker trips and computing is interrupted. That stops both training and the cash your machines were generating, which is why a trip during an unattended overnight session is so costly.</> },
  { q: "Does a Power Strip increase available power?", a: <>No. A Power Strip adds six sockets, but it does not increase your total electricity supply. Only an Electrician job raises capacity.</> },
  { q: "How much does the Electrician cost?", a: <>One documented job adds a third circuit (+{STARTING_CIRCUIT_WATTS} W) for about $2,500; a heavy circuit (+2,400 W) was about $6,000. Prices can change between updates — check the in-game Browser before paying.</> },
  { q: "Can I move machines between circuits?", a: <>Yes. The tool uses a first-fit allocation so you can see which machines land on which circuit and rebalance by changing the order you add them.</> },
  { q: "Is this tool affiliated with Roblox?", a: <>No. Independent fan tool for the garage-builder game by dog go brrrrr.</> },
];

export default function PowerPlannerPage() {
  return (
    <div>
      <PageHero
        title="Build an AI Power Planner"
        subtitle={`Add watt draws, split them across circuits and see a breaker trip before it happens. ${STARTING_CIRCUIT_WATTS} W per circuit.`}
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Power Planner" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <div className="mt-8"><PowerPlanner /></div>

      <article className="prose-bai mt-10">
        <h2>How to use the Power Planner</h2>
        <h3>Step 1 — Add every powered machine</h3>
        <p>
          Pick from parts with published watt draws — power supplies, case fans and other documented
          components — or type a custom watt value from the in-game component card. Each addition becomes
          a chip in the list. The tool does not assume a part&apos;s draw when no source has published it, so
          check the label on anything unusual in your tower.
        </p>
        <h3>Step 2 — Set the number of circuits</h3>
        <p>
          The starting panel has two circuits at {STARTING_CIRCUIT_WATTS} W each. The Electrician in the
          Browser can add more, at a documented cost of roughly $2,500 for a third circuit. Change the
          circuit count to match what you have actually purchased. The planner fills circuits in order and
          shows you the load bar for each one.
        </p>
        <h3>Step 3 — Read the verdict</h3>
        <p>
          Green means every circuit is within its cap. Amber on a bar means you are above 85 percent of the
          limit, which is a reasonable moment to stop adding machines. Red means a trip: the tool tells you
          how many watts over you are and roughly how many extra circuits the Electrician would need to
          make the build safe.
        </p>
        <h3>Step 4 — Cross-check with heat</h3>
        <p>
          Power and temperature are separate constraints. A build can sit comfortably under the breaker limit
          and still slow down because the room is hot. Once you are happy with the circuit plan, read the{" "}
          <Link href="/guide#heat">temperature section</Link> and budget for Box Fans or the Gale Glacier 30
          room AC before you expand into a larger building.
        </p>

        <h2>Why circuits matter more than total watts</h2>
        <p>
          Players often look only at the total wattage of the panel and are surprised when a trip happens
          well below that number. The reason is that each circuit has its own ceiling. A second tower plugged
          into an already-loaded Bench Wall circuit can trip that circuit while the Shelf Wall still has
          headroom. The planner deliberately shows per-circuit bars rather than a single total, because the
          distribution is the thing that causes the failure.
        </p>
        <p>
          The classic early-game mistake is putting every new machine on the same wall because the cables are
          closer. Spread them instead. Opening a circuit&apos;s bar above 85 percent is a signal to plan the
          next Electrician job rather than to gamble on one more graphics card.
        </p>

        <h2>Three recurring use patterns</h2>
        <p>
          <strong>Before a second tower.</strong> Add the watt draw of your current rig, then the planned
          second rig. If the combined load on one circuit exceeds the cap, move the second machine to the
          other wall or budget the Electrician.
        </p>
        <p>
          <strong>Before a GPU swap.</strong> A Varro Apex 40 draws 450 W, while a Varro Surge 12 draws 250 W.
          Swapping one for the other adds 200 W to a circuit that may already be near its limit. Check here
          first, then check the <Link href="/build-calculator">Build Calculator</Link> for the compute gain.
        </p>
        <p>
          <strong>Before an overnight farm.</strong> An unattended session is exactly when a breaker trip costs
          the most, because nobody is there to reset it. Run the plan before you leave and leave headroom.
        </p>

        <h2>Data discipline</h2>
        <p>
          Circuit limits, Electrician prices and watt ratings are taken from frame-by-frame gameplay
          documentation and the parts database, both linked from <Link href="/about">the about page</Link>.
          They are not official published formulas. Use the planner as a pre-flight check, and trust the
          in-game panel if it disagrees. When a future update changes a limit, this page and the tool update
          from the same data file.
        </p>
      </article>
      <article className="prose-bai mt-10">
        <h2>Worked examples</h2>
        <h3>The classic second-tower trip</h3>
        <p>
          A starter Hearth 300 draws 300 W, a GPU and fans add a little more, and one tower can sit on a
          1,800 W circuit without trouble. Add a second tower with similar parts to the same circuit and the
          bar approaches its limit fast. The planner shows this immediately: the first-fit algorithm will place
          both machines on circuit one, flag it amber above 85 percent and red when it crosses the cap. Reorder
          your additions or set two circuits explicitly to see how spreading the load changes the verdict.
        </p>
        <h3>Upgrading a card before an overnight farm</h3>
        <p>
          Moving from a Varro Surge 12 (250 W) to a Varro Apex 40 (450 W) adds 200 W to one machine. If that
          machine is on a circuit already at 1,500 W, the swap crosses the 1,800 W ceiling and the breaker
          will trip — likely hours into an unattended session. Check the swap here first, then decide whether
          to hire the Electrician or move a machine to the other wall before you leave the game running.
        </p>
        <h3>Budgeting the Electrician</h3>
        <p>
          A documented Electrician job adds a third circuit for about $2,500; a heavy circuit was about $6,000.
          When the planner reports an overload, it multiplies the number of overloaded circuits by the standard
          job price to give a rough budget. That figure is a planning estimate, not a quote — check the Browser
          in your game, since prices can change between updates and different buildings may charge differently.
        </p>
        <h2>What the planner deliberately does not do</h2>
        <p>
          It does not model heat. A build that passes every circuit check can still overheat and slow down,
          especially after the December 2026 patch raised high-tier chip temperatures. It also does not model
          the cash cost of parts — that is the job of the Build Calculator. Keeping those concerns separate
          makes each tool easier to trust: the Power Planner answers one question — will the breaker hold? —
          and nothing else. For the wider picture, read the power and heat sections of the systems guide.
        </p>
</article>

      <article className="prose-bai mt-10">
        <h2>Common planning mistakes</h2>
        <p>
          The first mistake is counting sockets instead of watts. A Power Strip gives you six places to plug
          things in but does not raise the 1,800 W circuit ceiling; filling those sockets with machines is how
          players trip a panel they believed was fine. The second is treating the whole panel as one pool. Two
          circuits at 1,800 W each behave very differently from one pool of 3,600 W, because a single overloaded
          wall stops everything on that wall even while the other has capacity to spare. The third is planning
          for today's parts only — a stronger GPU is usually the next purchase, and it usually draws more.
        </p>
        <p>
          The planner is built to catch all three. It shows per-circuit bars rather than a single total, it
          flags the 85 percent warning zone before a trip, and it lets you add hypothetical parts to see their
          impact. Use it as a pre-flight check before a long session, then confirm against the in-game panel —
          the values here come from documented gameplay rather than an official published formula, and the game
          itself is always the final word.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
