import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI Guide — Power, Heat & Tests",
  description:
    "Build an AI guide to core systems: circuits, temperature and cooling, Terminal tests, grades and the Top models leaderboard.",
  alternates: { canonical: "/guide" },
};

const FAQS = [
  { q: "How do I use a Network Switch in Build an AI?", a: <>Open the Browser with B and buy a Network Switch from the Power section. Each switch adds four PC connections, but it does not increase your available wattage or stop a trip. If a circuit is already near its 1,800 W limit, hire the Electrician before adding more machines. The <Link href="/power-planner">Power Planner</Link> models both connections and circuit capacity.</> },
  { q: "Where do I buy or get a CPU in Build an AI?", a: <>Starter Quill Q3 CPUs are already in your garage, on the workbench. Later CPUs are purchased through the in-game Browser (press B): desktop CPUs under Rigstock and server CPUs under the Servers tab. Check the <Link href="/parts">parts list</Link> for the published price, compute, and obtain fields for each CPU.</> },
  { q: "How do I reduce model test time?", a: <>Add more and stronger connected PCs — compute is the main lever documented by multiple guides. The GPU is the most influential part. The 299 Robux 2x Compute gamepass halves test time permanently. Heat and breaker trips undo the gain, so keep both under control.</> },
  { q: "How do I get an S grade?", a: <>Each generation sits a five-question test after its countdown. The official description says acing tests earns an S grade. Faster compute shortens training, but the test result depends on your model&apos;s progress — see the result screen for Smarts, Talk and Homework gains.</> },
  { q: "How does the Top models leaderboard work?", a: <>The Terminal shows your rank and the gap to the player above you (for example &quot;#19 … 140 Smarts ahead&quot;). Ranking up follows Smarts gained from tests and training. We do not publish a formula because none has been released.</> },
  { q: "Should I pause computing to make money?", a: <>Pausing in the Terminal redirects power to cash at roughly 2–3x the normal rate but stops the test timer. Use it when you are saving for a specific part; press Resume before a long training run, and time a GARAGE boost to the pause window.</> },
  { q: "How many circuits does the electrician add?", a: <>One documented job adds a third circuit (+1,800 W) for about $2,500, and a heavy circuit (+2,400 W) for about $6,000. Check the Browser in your game — prices can change.</> },
  { q: "What is the best cooling setup?", a: <>Early on, open doors and spread Box Fans near doorways. In larger rooms, install the Gale Glacier 30 room AC ($45,000). After the December 2026 patch, high-tier chips run hotter, so plan cooling before you upgrade the GPU.</> },
  { q: "What is rebirth?", a: <>In the garage-builder game, progression is physical buildings and stronger hardware. The separate [HACK] game has a rebirth system that releases AI v2, v3 and v4. See <Link href="/which-game">Which Build an AI?</Link> — the two are often confused.</> },
  { q: "Is there a published formula for income?", a: <>No. One observed sample reported +$220/min at 8 TF and +$440/min at 16 TF. Our <Link href="/build-calculator">Build Calculator</Link> labels its income estimate as a what-if range rather than presenting it as official.</> },
];

export default function GuidePage() {
  return (
    <div>
      <PageHero
        title="Build an AI Guide"
        subtitle="Power, heat, training, tests and the leaderboard — the four systems that decide how fast you actually progress."
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Systems Guide" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />

      <article className="prose-bai mt-8">
        <div className="mb-8 rounded-xl border border-arcane-100 bg-arcane-50 p-5">
          <h2 className="text-lg font-extrabold text-slate-900 border-b border-arcane-200 pb-2 mb-3">Quick answers</h2>
          <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
            <div>
              <strong>How do I use a Network Switch?</strong> It adds four PC connections but no extra power. Open the Browser with B, buy it from the Power section, then run the <Link href="/power-planner">Power Planner</Link> before you add machines.
            </div>
            <div>
              <strong>Where do I buy a CPU?</strong> The starter Quill Q3 is already on the workbench. Later CPUs come from the Browser: desktop CPUs in Rigstock and server CPUs under Servers. Exact prices and compute values are on the <Link href="/parts">parts page</Link>.
            </div>
          </div>
        </div>
        <p>
          The game looks like a building simulator, but the real decisions happen in four systems that keep
          interacting with each other. Compute shortens training. Power and cooling limit how much compute you
          can run at once. Tests turn training into rank. This guide explains each system and, more
          importantly, where they collide.
        </p>

        <h2 id="compute">Compute and training</h2>
        <p>
          The Terminal displays total TF from fitted parts and runs a countdown while the machine is powered.
          More connected PCs and better graphics cards shorten that countdown. One frame-by-frame playthrough
          reported +$220 per minute at 8 TF and +$440 at 16 TF, but no official formula exists — treat that as
          one sample, not a law. A shop gamepass called 2x Compute permanently halves test time for 299 Robux.
          The <Link href="/build-calculator">Build Calculator</Link> sums documented compute values so you can
          compare builds before you buy.
        </p>

        <h2 id="power">Power and circuits</h2>
        <p>
          Every part draws watts from one of two circuits on the starting panel — Bench Wall and Shelf Wall.
          Each circuit has a documented 1,800 W ceiling, for 3,600 W total. Exceeding it trips the breaker and
          interrupts computing. The Electrician in the Browser can add a third circuit for around $2,500 or a
          heavy circuit for about $6,000. A Network Switch adds four PC connections and a Power Strip adds six
          sockets, but neither increases available wattage. Use the{" "}
          <Link href="/power-planner">Power Planner</Link> to test a build before you power it up.
        </p>
        <p>
          The practical rule is to spread machines across circuits rather than maxing one wall. A second tower
          on an already-loaded Bench Wall is the most common cause of the first trip. Leave headroom for the
          next GPU — a faster card often draws more than the one it replaces.
        </p>

        <h2 id="heat">Temperature and cooling</h2>
        <p>
          Room temperature climbs while machines run, and a hot room slows every PC in it. In the garage and
          the city loft, keep the door open and place Box Fans near doorways; several guides report that
          spreading fans around the room works better than assigning one to each computer. Air conditioning
          becomes available when you unlock the Small Warehouse: the Gale Glacier 30 costs $45,000 and sits
          on page 3 of the Browser&apos;s Power section. Turning off two or three PCs for a few minutes is a
          fast emergency fix while you install more cooling.
        </p>
        <p>
          The December 2026 balance patch increased heat output on high-tier chips and strengthened cooling
          parts, which means a build that was stable before the patch can now overheat during a long farm.
          The failure is quiet — it shows up hours into an overnight session, not the moment you log in.
        </p>

        <h2 id="tests">Tests and grades</h2>
        <p>
          Each generation trains against a countdown displayed on the monitor and in the Terminal. When it
          ends, a five-question test runs. The result screen reports Smarts gained, Talk and Homework gains,
          and your position on the Top models board. The official description says acing the tests earns an S
          grade. If a test result disappoints you, the answer is usually more compute and better thermal
          management rather than a different sequence of clicks.
        </p>

        <h2 id="leaderboard">Top models leaderboard</h2>
        <p>
          The Terminal shows your current rank and the gap to the player immediately above you, along the
          lines of &quot;#19 … Captain Guess is 140 Smarts ahead&quot;. Climbing it is the long-term score
          chase once the buildings are unlocked. We do not publish a ranking formula because the developer has
          not released one; the in-game board is the only authority.
        </p>

        <h2 id="money">Cash versus progress</h2>
        <p>
          Pausing computing in the Terminal redirects all power to cash generation at roughly two to three
          times the normal rate, but the test timer stops. Resuming returns power to training. That single
          decision drives the pacing: pause when you are saving for a specific upgrade, resume before a long
          training block, and keep an eye on the temperature while either mode runs. Selling unused parts and
          recycling flattened cardboard boxes provide small supplementary income.
        </p>

        <h2 id="generations">Generations and buildings</h2>
        <p>
          Progression in this game is physical: a starter garage becomes a city loft, a small warehouse full of
          server racks, a bigger warehouse with liquid-cooled R4L racks, and a 60-rack data hall. Hand-build
          one Corbel N4 node to unlock preassembled nodes in the shop. A newer desert update adds land, an
          architect and a crew that construct your largest data center yet. The{" "}
          <Link href="/properties">properties guide</Link> covers each stage in detail.
        </p>
        <p>
          One last clarification: the rebirth system that releases AI v2, v3 and v4 belongs to the different
          game called Build an AI [HACK]. If a guide mentions skill points, USB theft or a smuggler&apos;s
          cave, it is not describing this game.
        </p>
      </article>
      <article className="prose-bai mt-10">
        <h2>Frequently misunderstood interactions</h2>
        <p>
          The four systems do not operate independently, and most "why is my game slow?" questions come from
          an interaction rather than a single wrong setting. A bigger GPU adds compute and wattage at the same
          time: it shortens the test countdown but pushes a circuit closer to its cap. More machines in one
          room raise both income and temperature: the extra PCs earn cash while the heat quietly reduces each
          machine's effective speed. Pausing computing redirects power to cash and stops the test, which is
          useful for a purchase but counterproductive if you were chasing an S grade. The skill is knowing
          which constraint is active right now.
        </p>
        <p>
          A reliable way to diagnose a slowdown is to work through the chain in order. First, look at the panel:
          has the breaker tripped, or is a circuit above 85 percent of its limit? Second, look at temperature:
          an open door and two well-placed box fans fix more early-game slowdowns than any component upgrade.
          Third, check whether computing is paused in the Terminal — players sometimes forget they left it that
          way after a cash run. Only then consider that the build simply needs more compute. The{" "}
          <Link href="/build-calculator">Build Calculator</Link> and{" "}
          <Link href="/power-planner">Power Planner</Link> cover the first and second checks before you open
          the game.
        </p>
        <h2>How the systems change as you expand</h2>
        <p>
          In the garage, every system is small enough to watch directly: one tower, two circuits, a door you
          can open. The city loft adds a second machine and makes circuit placement matter. The warehouses
          introduce rack nodes with fixed component counts — two CPUs, three cooling units, three ECC sticks
          and two hot-swap power supplies per node — and liquid cooling becomes a requirement rather than an
          option. By the 60-rack data hall, no player manages each machine by hand; the planning has to happen
          before the build, using tools and tables rather than reaction. That progression is why this guide
          and the <Link href="/properties">properties page</Link> are best read together.
        </p>
</article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
