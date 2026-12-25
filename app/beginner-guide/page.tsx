import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI Beginner Guide: First Tower",
  description:
    "Build an AI beginner guide: the six starter parts, four cable ends, first wake-up, first upgrade, and how to handle power and heat.",
  alternates: { canonical: "/beginner-guide" },
};

const FAQS = [
  { q: "How do I build the first PC in Build an AI?", a: <>Fit six starter parts into the Stanza Mini in this order: Quill Q3 processor, Gale Tower cooler, Burrow 250 SSD, Hearth 300 power supply, Tally 8 GB RAM and the Varro Spark graphics card. Then connect the power lead and network lead, switch the tower on, and press WAKE IT UP in the Terminal.</> },
  { q: "Where do the starter parts spawn?", a: <>They are already in the garage or on the driveway: the CPU on the workbench, the cooler on the desk, the SSD on top of the router, the PSU in the garage, the RAM in a box outside the garage door and the graphics card in a box on the driveway. Aim and click to pick each one up; orange outlines show where it goes.</> },
  { q: "Do I need to buy the Starter Pack gamepass?", a: <>No. Everything needed to finish the tutorial is in the garage. The Starter Pack (99 Robux) bundles a gaming card, supporting parts and $3,000; the 2x Compute boost (299 Robux) halves test time. Both are optional.</> },
  { q: "Why did my breaker trip?", a: <>Each circuit has a stated 1,800 W cap and the starting panel has two circuits. If a machine draws more than the circuit can supply, the breaker trips and computing stops. Spread new towers across circuits and hire the Electrician before you run out of capacity. The <Link href="/power-planner">Power Planner</Link> checks this for you.</> },
  { q: "What should I upgrade first?", a: <>The graphics card. Both general guides and the parts database identify the GPU as the component that most affects model test time and earnings. The first meaningful step is the $120 Varro Pulse 4, but make sure the power supply and cooling can handle it.</> },
  { q: "What are boxes for?", a: <>Empty cardboard boxes can be flattened with E and dropped into the blue recycling bin near the garage door. They are not otherwise needed after you take the parts out.</> },
  { q: "Can I sell fitted parts?", a: <>No. The shop&apos;s Sell page only lists parts that are not fitted or plugged in. Take a component out or unplug it before trying to sell it.</> },
  { q: "Does training continue while I am away?", a: <>Training runs while the tower is powered. The garage-builder game&apos;s official description focuses on earning cash from the trained model; the separate [HACK] game explicitly advertises offline earnings. See <Link href="/which-game">Which Build an AI?</Link> for the distinction.</> },
];

export default function BeginnerGuidePage() {
  return (
    <div>
      <PageHero
        title="Build an AI Beginner Guide"
        subtitle="From a bare Stanza Mini case to a shipped Gen 2 model — the first fifteen minutes, in order."
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Beginner Guide" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />

      <article className="prose-bai mt-8">
        <div className="mb-8 rounded-xl border border-arcane-100 bg-arcane-50 p-5">
          <h2 className="text-lg font-extrabold text-slate-900 border-b border-arcane-200 pb-2 mb-3">Before you start</h2>
          <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
            <div>
              <strong>Do I need to buy a CPU?</strong> No. The first CPU, Quill Q3, is already on the workbench. Later CPUs are bought through the Browser in the in-game shop, not from another player.
            </div>
            <div>
              <strong>What does a Network Switch do?</strong> It adds four PC connections, but it does not add electricity. If you are adding more PCs, check the circuit limits first.
            </div>
            <div>
              <strong>How do I make my machine cooler?</strong> Open the garage door and place Box Fans near the doorway. In bigger rooms, the Gale Glacier 30 air conditioner is the documented scalable option.
            </div>
          </div>
        </div>
        <p className="lead">
          You start in a garage with a bare tower case, a pile of parts and a goal note on the wall. This
          guide walks the exact opening sequence documented by frame-by-frame gameplay analysis, then covers
          the first upgrade and the two systems that catch new players out: circuits and heat.
        </p>

        <h2>Build the first tower</h2>
        <p>
          You do not buy anything for the first PC. Every component is in the garage or on the driveway, and
          the on-screen note reads &quot;BUILD THE TOWER&quot; with a step count out of eight. Orange outline
          boxes point at the part you need next, and a dashed silhouette inside the case shows where it goes.
          Aim at a part and click to pick it up; aim at the outline and click to fit it.
        </p>
        <ol>
          <li><strong>Quill Q3 processor</strong> — on the workbench. Fit it into the processor socket on the motherboard.</li>
          <li><strong>Gale Tower cooler</strong> — on the desk. Fit it on top of the processor where the outline shows.</li>
          <li><strong>Burrow 250 SSD</strong> — on top of the router. Slide it into the drive bay.</li>
          <li><strong>Hearth 300 power supply</strong> — in the garage. Mount it in the lower compartment of the case.</li>
          <li><strong>Tally 8 GB RAM</strong> — open the garage door with E, open the box outside, and seat the stick in a memory slot.</li>
          <li><strong>Varro Spark graphics card</strong> — open the box on the driveway with E and seat the card in the graphics slot.</li>
        </ol>
        <p>
          Watch what you are aiming at during the later steps: pointing at a part that is already fitted gives
          you a prompt to take it back out. Empty boxes do not vanish on their own — press E to flatten one,
          then drop it in the blue recycling bin next to the garage door.
        </p>

        <h2>Plug it in and wake the model</h2>
        <p>
          The &quot;PLUG IT IN&quot; goal has four ends across two cables. Pick up one plug of the power lead
          and attach it to the back of the power supply, then the other end to the wall socket. Do the same
          for the blue network lead: one end into the PC&apos;s network port, the other into the router on the
          desk. If you have picked up the whole tower at some point, put it back down before reaching for the
          power button. Press E on the button at the top front of the Stanza Mini to switch it on, then open
          the Terminal with T and click <strong>WAKE IT UP</strong>.
        </p>
        <p>
          Training runs on a countdown shown on the monitor and in the Terminal (&quot;TEST IN 3:57&quot;,
          &quot;FINAL STRETCH 0:42&quot;). When it finishes, your model sits a five-question test and the results
          screen shows Smarts gained, Talk and Homework gains, and your position on the Top models board. The
          official goal is an S grade. Leave the computer running while you fetch deliveries or fit the next
          tower — training continues while the tower is powered.
        </p>

        <h2>The controls you will use constantly</h2>
        <div className="overflow-x-auto rounded-2xl border border-arcane-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-arcane-50 text-xs uppercase text-slate-600"><tr><th className="px-4 py-3 text-left">Key</th><th className="px-4 py-3 text-left">Action</th></tr></thead>
            <tbody>
              <tr className="border-t border-slate-100"><td className="px-4 py-3 font-bold">E</td><td className="px-4 py-3">Open a box, power a tower on or off, use a computer, back out of a menu</td></tr>
              <tr className="border-t border-slate-100"><td className="px-4 py-3 font-bold">Left click</td><td className="px-4 py-3">Pick up a part, or take a fitted part back out</td></tr>
              <tr className="border-t border-slate-100"><td className="px-4 py-3 font-bold">Hold click</td><td className="px-4 py-3">Pick up the whole tower case</td></tr>
              <tr className="border-t border-slate-100"><td className="px-4 py-3 font-bold">F / R</td><td className="px-4 py-3">Lean in to fit a part / rotate the part in your hand</td></tr>
              <tr className="border-t border-slate-100"><td className="px-4 py-3 font-bold">T</td><td className="px-4 py-3">Open the Terminal — wake the model, watch training, read the leaderboard</td></tr>
              <tr className="border-t border-slate-100"><td className="px-4 py-3 font-bold">B</td><td className="px-4 py-3">Open the Browser — Rigstock parts shop, deliveries, buildings, electrician</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Your first upgrade</h2>
        <p>
          Once the tutorial stops telling you what to do, the best next purchase is the{" "}
          <strong>Varro Pulse 4</strong> at $120 — four times the compute of the free Varro Spark. Order it
          from the Browser before you finish the current build so you are not standing idle while the
          delivery takes 20 to 60 seconds. After the card arrives, check that the power supply has enough
          headroom (the Pulse 4 is documented at 150 W) and that the room is not already hot. A stronger card
          in an overheating room is a slower card in practice.
        </p>
        <p>
          If you want to prioritize cash instead, open the Terminal and press <strong>Pause</strong>. That stops
          the test timer and redirects computing power to cash generation at roughly two to three times the
          normal rate. Press <strong>Resume</strong> when you want model progress again. The choice between cash
          and training is the core rhythm of the game — use timed boosts from the{" "}
          <Link href="/codes">codes page</Link> at the right moment rather than immediately.
        </p>

        <h2>Two systems that catch new players</h2>
        <h3>Circuits</h3>
        <p>
          The starting electrical panel has two circuits with a stated 1,800 W ceiling each. The Bench Wall
          and Shelf Wall are separate; a second tower belongs on the shelf circuit if the bench is already
          loaded. Exceed a circuit and the breaker trips, interrupting computing. A Power Strip adds sockets
          but no capacity — only the Electrician raises the limit. See the{" "}
          <Link href="/guide#power">power section</Link> of the systems guide and the{" "}
          <Link href="/power-planner">Power Planner</Link>.
        </p>
        <h3>Heat</h3>
        <p>
          A hot room slows every machine in it. In the garage and the city loft, keep the door open and spread
          Box Fans near the doorway rather than assigning one fan per PC. When the Small Warehouse unlocks,
          the Gale Glacier 30 room AC at $45,000 is the stable long-term answer. After the December 2026
          balance patch, high-tier chips run hotter, so cooling is no longer optional on bigger builds.
        </p>

        <h2>What comes next</h2>
        <p>
          The property ladder runs from the garage to a city loft, a small warehouse full of rack bays, a big
          warehouse with liquid-cooled R4L racks, and finally the 60-rack data hall. A newer desert plot adds
          an architect and a crew that build your largest data center yet. The{" "}
          <Link href="/properties">properties guide</Link> maps each stage, the{" "}
          <Link href="/parts">parts database</Link> lists everything you can buy along the way, and the{" "}
          <Link href="/build-calculator">Build Calculator</Link> lets you compare upgrades before you spend.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
