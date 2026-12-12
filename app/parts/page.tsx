import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import PartsTable from "@/components/PartsTable";
import { PARTS as ALL_PARTS, COMPUTE_PARTS as CP } from "@/lib/parts";
const TOTAL_COUNT = ALL_PARTS.length;
const COMPUTE_COUNT = CP.length;
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI Parts List — Every GPU, CPU, Fan & PSU",
  description:
    "A filterable Build an AI parts database: prices, compute, watts, RAM and how to obtain every GPU, CPU, cooler, power supply, RAM stick and server component.",
  alternates: { canonical: "/parts" },
};

const FAQS = [
  { q: "What is the best GPU in Build an AI?", a: <>By published compute, the Varro Tidal 1600 at 1,600 TF is the strongest card, followed by the Varro Rackline 400 at 400 TF. Both are expensive endgame parts. Most progression guides recommend the cheaper rungs first — the $120 Varro Pulse 4, then the $600 Varro Surge 12 — because a faster card is useless if your power and cooling cannot support it.</> },
  { q: "Which part reduces test time the most?", a: <>The graphics card. Multiple independent guides say the GPU has the largest effect on model test time and earning rate, while other components matter mainly as prerequisites. There is no published official formula, so we do not quote one; our <Link href="/build-calculator">Build Calculator</Link> shows the arithmetic from published compute values only.</> },
  { q: "How do I get a GPU Crate?", a: <>The December 2026 codes 40KCCU awards two GPU Crates and 20KCCU awards one, and the Varro Halo 160 is listed as a possible crate or OP Pack drop. Otherwise crates come from gameplay rewards and the game&apos;s group perks. The specific card you receive is random.</> },
  { q: "What does a Network Switch do?", a: <>Each Network Switch adds four PC connections. A Power Strip adds six sockets but does not increase your total electricity supply. Buying more strips without upgrading your power capacity at the Electrician will still trip the breaker.</> },
  { q: "Why is a price or value blank in the table?", a: <>Because no public source has published it. We only fill cells that a source states. A blank cell does not mean zero, and the calculator treats missing values as unknown rather than guessing a number.</> },
  { q: "How do I unlock the room air conditioner?", a: <>The Gale Glacier 30 room AC costs $45,000 and appears on page 3 of the Power section of the in-game Browser once you have unlocked the Small Warehouse. It is the most effective way to hold temperature steady in larger buildings.</> },
  { q: "Why does a blank cell sort last?", a: <>Because unknown data should not masquerade as a cheap or weak part. Sorting pushes unpublished values to the end so they never appear as a misleading &quot;best value&quot; at the top of a list.</> },
  { q: "Can I use these numbers in the tool pages?", a: <>Yes. The <Link href="/build-calculator">Build Calculator</Link> reads the same data as this table, so the numbers always agree. If a value is missing here, the calculator flags it as unknown instead of inventing a value.</> },
];

export default function PartsPage() {
  return (
    <div>
      <PageHero
        title="Build an AI Parts List"
        subtitle="Every GPU, CPU, cooler, power supply and server component — filterable, sortable, with source counts."
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Parts" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />

      <PartsTable />

      <article className="prose-bai mt-10">
        <h2>Buy in this order</h2>
        <p>
          The short version from the parts database: start with the <strong>Varro Pulse 4</strong> at $120,
          not the most expensive card you can see. Next, cover the power supply and RAM that the stronger
          card needs, then move to the <strong>Varro Surge 12</strong> at $600. The graphics card is the part
          that moves test time and earnings most, but a GPU that your power supply cannot feed or your room
          cannot cool will just trip the breaker or cook the rig. The detailed table above lists {COMPUTE_COUNT}{" "}
          parts with a published compute value out of {TOTAL_COUNT} entries.
        </p>

        <h2>Understanding the compute column</h2>
        <p>
          Compute is shown in teraflops (TF) exactly as it appears on the in-game component card. One observed
          playthrough reported +$220 per minute at 8 TF and +$440 at 16 TF, which suggests a roughly linear
          relationship in that range — but there is no published formula, and we do not present that sample as
          a rule. Treat compute as a way to rank cards against each other, then verify the cash rate in your
          own game. The <Link href="/build-calculator">Build Calculator</Link> sums the parts you pick and shows
          a clearly-labelled what-if range rather than a false-precision promise.
        </p>

        <h2>Watts, circuits and why a power strip is not a power upgrade</h2>
        <p>
          A Hearth 300 supply is rated for 300 W, a Hearth 850 for 850 W, and so on up to the 2,400 W
          hot-swap unit used in server nodes. The starting electrical panel has two circuits with a stated
          1,800 W ceiling each, for 3,600 W total. Exceeding the panel trips the breaker and stops your
          machines. A Power Strip adds six sockets but does not increase total available wattage; a Network
          Switch adds four PC connections but no power at all. When you need more capacity, hire the
          Electrician through the Browser — the{" "}
          <Link href="/power-planner">Power Planner</Link> models the circuit limits so you can see a
          trip before you cause one.
        </p>

        <h2>Heat is a tax on every machine</h2>
        <p>
          Room temperature rises while PCs run, and a hot room slows every machine in it. In the garage and
          the city loft, opening the doors and spreading Box Fans near the doorways is an effective early fix —
          better, according to multiple guides, than assigning one fan to each computer. Once the Small
          Warehouse unlocks, the Gale Glacier 30 room air conditioner at $45,000 becomes the stable long-term
          answer. High-tier chips run hotter after the December 2026 balance patch, so cooling is no longer
          optional on big builds.
        </p>

        <h2>Server parts are a separate tier</h2>
        <p>
          Desktop towers give way to rack-mounted nodes in the warehouse. A Quill Ridge 32 server CPU goes
          twice per node, three Gale Wall 80 cooling units fit per node, and three Tally 128 GB ECC sticks
          are used in each. The Corbel R4 rack holds four nodes; the R4L is the liquid-cooled variant used in
          the Data Hall and needs a Coolant Hose. Hand-building one Corbel N4 node is what unlocks the
          preassembled nodes in the shop. Costs and exact stats for rack components are not fully published,
          so those cells are blank here rather than guessed.
        </p>

        <h2>Sources and honesty</h2>
        <p>
          This table is transcribed from the Build an AI parts database maintained at buildanai.org, last
          checked December 10, 2026 against nine public sources. The source count in each row tells you how
          many independent sources published that value. Where the shop shows a card but nobody has published
          a static price — Varro Halo 160, for instance — the price cell says &quot;—&quot; with an
          explanation of how the part is obtained. If a future update changes a price or a watt rating, the
          table will be updated after at least two sources agree.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
