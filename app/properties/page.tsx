import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI Properties — Garage to 60-Rack Data Hall",
  description:
    "Every Build an AI property from the garage to the 60-rack liquid-cooled data hall, including the desert architect update, rack bays and cooling requirements.",
  alternates: { canonical: "/properties" },
};

const FAQS = [
  { q: "How many buildings are in Build an AI?", a: <>Five spaces are documented: Garage, City Loft, Small Warehouse, Big Warehouse and the 60-rack Data Hall. A newer Desert Hall appears in the listing imagery and the December update but its place in progression is not established.</> },
  { q: "How much does each building cost?", a: <>No public source has published unlock prices. We leave them as &quot;not published&quot; rather than guessing; check the in-game Browser for the current figures.</> },
  { q: "What is the 60-rack Data Hall?", a: <>The endgame room named in the official description: a giant data hall with liquid-cooled servers where you hook up the coolant and fill 60 racks. It uses Corbel R4L racks and Coolant Hoses.</> },
  { q: "What is the desert architect update?", a: <>The December 12, 2026 official description adds: buy land out in the desert, hire an architect and a crew builds your biggest data center yet. An event named &quot;UPD + Out in the Desert&quot; was announced for December 11, 2026. The December 19 Rocket Program event builds on that desert expansion with a launch range, an engineer crew led by Rhea, a supplier system, a six-section rocket, a test fire and a return of contracts. See the <Link href="/rocket-program">Rocket Program page</Link> for details.</> },
  { q: "How do rack bays work?", a: <>The small warehouse has eight marked floor squares labelled A1–A4 and B1–B4. A Corbel R4 rack bolts down on a marked square and holds four rack-mount nodes. The rack is the cabinet, a node is the machine that slides into a bay.</> },
  { q: "How do I unlock preassembled server nodes?", a: <>Hand-build one Corbel N4 node. Completing it is what makes preassembled nodes purchasable in the shop — do it before you spend on ready-made ones.</> },
  { q: "What changed in the December 2026 update?", a: <>High-tier chips run hotter, cooling parts gained stronger stats, rebirth thresholds rose slightly, a storage-gated task tier was added, and the code system launched with three codes. See the <Link href="/updates">updates page</Link>.</> },
  { q: "Is there a Hall 9?", a: <>No public source identifies a Hall 9. The official description names four spaces, and the small warehouse&apos;s bays are A1–A4 and B1–B4, not numbered halls.</> },
];



export default function PropertiesPage() {
  return (
    <div>
      <PageHero
        title="Build an AI Properties"
        subtitle="The garage-to-data-hall ladder, with rack bays, cooling needs and the desert plot added in December 2026."
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Properties" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />

      <article className="prose-bai mt-8">
        <div className="mb-8 rounded-xl border border-arcane-100 bg-arcane-50 p-5">
          <h2 className="text-lg font-extrabold text-slate-900 border-b border-arcane-200 pb-2 mb-3">Rack nodes, quick answer</h2>
          <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
            <div>
              <strong>What is a rack node?</strong> A node is the machine that slides into a bay in a Corbel R4 rack; the rack itself is the cabinet bolted to one of the marked floor squares. Each small-warehouse node uses two CPUs, three cooling units, three ECC memory sticks and two hot-swap power supplies.
            </div>
            <div>
              <strong>Where do I place it?</strong> Place a Corbel R4 rack on one of the eight marked squares labelled A1–A4 or B1–B4 in the small warehouse, then slide the node into a bay. Hand-build one Corbel N4 first to unlock preassembled nodes in the shop.
            </div>
            <div>
              <strong>Do I need more cooling?</strong> Big-warehouse and data-hall racks use liquid-cooled R4L units and require a Coolant Hose hookup before they run properly. Check the <Link href="/guide#heat">cooling section</Link> before you move.
            </div>
          </div>
        </div>
        <p>
          The property ladder is the visible spine of Build an AI. Each building changes what you can fit, how
          you cool it and how much power you need. This page maps the whole climb, from the starter garage to
          the 60-rack liquid-cooled data hall and the desert plot added in December 2026.
        </p>

        <h2>The five buildings</h2>
        <ol>
          <li><strong>Garage.</strong> One tower, six starter parts, two circuits. Keep the door open and use Box Fans.</li>
          <li><strong>City loft.</strong> More space for a second machine. Circuits and heat still need manual management.</li>
          <li><strong>Small warehouse.</strong> Desks give way to racks. There are eight documented floor bays, labelled A1–A4 and B1–B4, each taking a Corbel R4 rack with four nodes. The Gale Glacier 30 room AC unlocks here.</li>
          <li><strong>Big warehouse.</strong> Liquid-cooled Corbel R4L racks replace air-cooled units; racks need a Coolant Hose connected before they run.</li>
          <li><strong>Data hall.</strong> The official description advertises a giant data hall with liquid-cooled servers and 60 racks to fill — the current endgame space.</li>
        </ol>
        <p>
          Building costs and exact unlock thresholds are not published in any source we track, so this page does
          not quote them. If a guide gives a precise number, check it against the in-game Browser before you
          save toward it.
        </p>

        <h2>Desert plot: the December 2026 addition</h2>
        <p>
          The official game description now reads: &quot;buy land out in the desert, hire an architect and a
          crew builds your biggest data center yet!&quot; An event named &quot;UPD + Out in the Desert&quot;
          was announced for December 11, 2026 at 17:00 UTC. A Desert Hall appears alongside the new listing
          imagery. Whether that plot is a permanent sixth building or an event-only area is not established;
          its cost, rack count and cooling requirements are likewise unpublished. We will update this section
          when two independent sources agree.
        </p>

        <h2>Racks, nodes and the hand-build unlock</h2>
        <p>
          A rack is the cabinet; a node is the Corbel N4 machine that slides into a bay; a bay is one of the
          marked floor squares. Hand-building one Corbel N4 is what unlocks preassembled nodes in the shop —
          do it once before you spend on ready-made units. Each node uses two Quill Ridge 32 server CPUs,
          three Gale Wall 80 cooling units, three Tally 128 GB ECC memory sticks and two Hearth 2400 hot-swap
          power supplies, according to the parts database. For the exact component list, see the{" "}
          <Link href="/parts">parts page</Link> and filter by Rack.
        </p>

        <h2>Planning the move</h2>
        <p>
          Bigger spaces are not just a bigger rent bill. Each move raises the number of machines you can run,
          and therefore the wattage on your panel and the heat in the room. Before you buy a building, run your
          planned rack layout through the <Link href="/power-planner">Power Planner</Link>, then read the{" "}
          <Link href="/guide#heat">cooling section</Link> of the systems guide. A room AC is a large upfront
          cost, but an overheated warehouse quietly slows every machine you just paid for.
        </p>
        <p>
          The <Link href="/build-calculator">Build Calculator</Link> complements this: compare the compute and
          watt draw of a desk-tower setup against a rack of nodes before you commit to a move. It is better to
          find out on a planning page that your panel cannot support the next building than to discover it
          halfway through a delivery queue.
        </p>

        <h2>A note on halls and naming</h2>
        <p>
          Some players talk about a &quot;Hall 9&quot;. The public sources we reviewed do not identify such a
          place: the official description names four spaces, and the small warehouse&apos;s floor squares are
          bays A1–A4 and B1–B4, not numbered halls. If you see a guide referencing Hall 9, treat it as community
          shorthand or a different game until it is confirmed in-game.
        </p>
        <p>
          As with everything on this wiki, this page describes only the garage-builder by dog go brrrrr.
          The [HACK] game&apos;s data-center progression follows a different path — see{" "}
          <Link href="/which-game">Which Build an AI?</Link>.
        </p>
      </article>
      <article className="prose-bai mt-10">
        <h2>Cooling requirements by building</h2>
        <p>
          Each step up the property ladder changes the cooling problem. The garage can be managed with an open
          door and box fans near the doorway because the room is small and the machine count is low. The city
          loft still responds to air circulation, but two or more towers make fan placement matter more. In the
          small warehouse, the Gale Glacier 30 room air conditioner at $45,000 becomes available and is the
          first genuinely scalable answer — spread fans are a stopgap at that size. The big warehouse and data
          hall use liquid-cooled R4L racks and require a coolant hookup before racks will run as intended.
        </p>
        <p>
          This is not cosmetic. After the December 2026 patch, high-tier chips produce more heat, and a room
          that once held temperature at 20 degrees can climb during an overnight farm. A slow room reduces
          income and stretches test timers at exactly the moment you have invested in the most expensive
          hardware. Budget the cooling alongside the building, not after it. The{" "}
          <Link href="/guide#heat">cooling section</Link> lists the practical options, and the{" "}
          <Link href="/power-planner">Power Planner</Link> checks the separate circuit constraint.
        </p>
        <h2>Planning a building purchase</h2>
        <p>
          Before you save for the next property, add up what you will be running inside it. A rack of nodes draws
          far more than a desk of towers, and a bigger room does not automatically mean a bigger electrical
          panel. Use the <Link href="/build-calculator">Build Calculator</Link> to total the compute and watts of
          the hardware you plan to move, then check those watts against your circuits. If the plan fails the
          check, hire the Electrician before the move rather than discovering the limit with a half-built rack
          and a delivery queue full of parts you cannot power.
        </p>
</article>

      <article className="prose-bai mt-10">
        <h2>Reading the property ladder as a progression curve</h2>
        <p>
          It helps to think of the buildings as a curve of constraints rather than a list of addresses. The
          garage teaches the physical loop with one machine and generous manual control. The loft introduces
          multiple machines on separate circuits. The warehouses replace desks with rack bays and make cooling
          a purchased system rather than an open door. The data hall asks you to manage dozens of racks at once,
          where planning tools replace intuition. Each step is designed to make the previous step's habits
          insufficient, which is why a guide that only covers the garage stops being useful surprisingly quickly.
        </p>
        <p>
          The desert plot appears to extend that curve one step further, trading manual assembly for hired
          construction. Until the costs and rack count are published, treat it as an announced feature rather
          than a budget line. When the details arrive, both this page and the update log will be revised from
          the official description and at least one independent source. Until then, plan against the five
          documented buildings and leave room in your power and cooling budget for whatever comes next.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
