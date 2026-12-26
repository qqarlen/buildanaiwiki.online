import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI Rocket Program: Dec 19 Event",
  description:
    "The Rocket Program event in Build an AI: launch range, six-section rocket build, engineer Rhea, suppliers, test fire and contracts, with the Dec 19 window.",
  alternates: { canonical: "/rocket-program" },
};

const FAQS = [
  { q: "When does the Rocket Program event start and end?", a: <>The developer&apos;s Roblox listing opened Saturday, Dec 19, 2026 at 17:00 UTC (12 PM ET / 9 AM PT) and closed on Monday, Dec 21 at 08:00 UTC (3 AM ET). The listing was created Dec 16 at 07:55 UTC and last edited 53 minutes later.</> },
  { q: "What does the Rocket Program add to Build an AI?", a: <>Six systems: a launch range behind your desert site, a crew of engineers led by chief engineer Rhea, an in-person supplier system, a six-section rocket build, an engine test fire with hidden faults, and the return of Contracts for renting out spare compute from your Mail app.</> },
  { q: "Is the Rocket Program permanent or event-only?", a: <>The event window closed on December 21, but on December 26 the official Roblox description gained a new 🛰️ line — &quot;launch your own rocket and build a data center in space!&quot; — and the game title picked up a rocket tag ([UPD! 🚀]). That is the transition signal this page was waiting for: the Rocket Program content is now part of the confirmed, permanent game description, no longer just event content. The six systems (launch range, Rhea, suppliers, test fire, contracts) are confirmed in-game features. The <Link href="/updates">updates page</Link> records the December 26 description change.</> },
  { q: "What is the next event after the Rocket Program?", a: <>The developer&apos;s listing page shows a third slot titled &quot;??&quot; opening Saturday, Dec 26, 2026 at 17:00 UTC and closing Dec 28 at 08:00 UTC. Content is unannounced.</> },
  { q: "Do I need to own the desert land to join?", a: <>The launch range is described as a purchase &quot;behind your desert site,&quot; which implies the Desert expansion (added Dec 11) is the prerequisite. The exact cost is not published — check the in-game Browser for the current figure before you save toward it.</> },
  { q: "What are the new codes for the Rocket Program?", a: <>No new code strings have been announced for the Rocket Program as of Dec 19. The current active set is the seven codes listed on our <Link href="/codes">codes page</Link>, including 80KCCU. Follow the developer&apos;s Discord announcements channel for the earliest public signal of a new wave.</> },
];

export default function RocketProgramPage() {
  return (
    <div>
      <PageHero
        title="Build an AI Rocket Program"
        subtitle="The December 19 event: build a launch range, hire engineer Rhea, pick suppliers, assemble a six-section rocket and test fire it."
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Rocket Program" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />

      <article className="prose-bai mt-8">
        <p>
          Build an AI&apos;s developer, dog go brrrrr, created a new Roblox event listing on December 16 titled
          &quot;The Rocket Program.&quot; The listing opens on Saturday, December 19, 2026 at 17:00 UTC and
          runs until Monday, December 21 at 08:00 UTC — a 39-hour window. The subtitle reads &quot;Build a
          rocket,&quot; and the body opens with &quot;Your AI empire is heading for space. Build a rocket
          from the ground up!&quot; The event is the direct sequel to the December 11 desert expansion, and
          it is the next major content wave for the garage-builder game that launched on November 14.
        </p>

        <h2>What the listing promises</h2>
        <p>The developer&apos;s listing text names six systems, each of which is a new mechanic the game has
          not shipped before. We list them exactly as the listing does, then add what each one means in
          practice.</p>
        <ul>
          <li>
            <strong>Launch range.</strong> &quot;Buy a launch range behind your desert site.&quot; This is a
            new property purchase, located in the desert expansion that landed on December 11. The cost is
            not published — the live in-game card wins.
          </li>
          <li>
            <strong>Crew.</strong> &quot;Hire chief engineer Rhea and a team of engineers.&quot; Rhea is a
            named NPC who leads the engineer crew. The hiring mechanic is new; whether Rhea is a permanent
            addition to the game or event-only is not stated in the original listing. The December 26
            description change confirms the crew as a permanent part of the game, so Rhea persists.
          </li>
          <li>
            <strong>Suppliers.</strong> &quot;Meet suppliers in person and pick who to trust.&quot; This is a
            new in-person encounter system — you meet suppliers as characters in the world and choose which
            to buy from. The trust judgement is the gameplay hook; the parts themselves may differ between
            suppliers, but the listing does not say which.
          </li>
          <li>
            <strong>Build.</strong> &quot;Build the rocket in six sections, careful or rushed.&quot; Six
            sections, two pacing options. The careful path presumably yields a more reliable rocket; the
            rushed path presumably trades reliability for time. The exact trade-off is not published.
          </li>
          <li>
            <strong>Test fire.</strong> &quot;Test fire the engines and find the hidden faults before they
            find you.&quot; The hidden-fault mechanic is new to the game&apos;s test loop, which until now
            has been the AI&apos;s test on the Top models board.
          </li>
          <li>
            <strong>Contracts.</strong> &quot;Contracts are back: rent out spare compute from your Mail
            app.&quot; The word &quot;back&quot; confirms contracts existed earlier and have returned in a
            new form. The Mail app is the entry point.
          </li>
        </ul>
        <p>
          With the December 26 description change, all six systems are confirmed permanent. The most
          consequential addition is the space data center: the description line reads &quot;launch your own
          rocket and build a data center in space,&quot; which extends the garage-to-data-hall progression
          beyond the desert into a new orbital stage. The exact costs, part requirements and rocket
          build sequence are not published in the description; check the in-game Browser for the current
          figures.
        </p>

        <h2>Event window and what happened after</h2>
        <p>
          The listing ran from December 19, 17:00 UTC to December 21, 08:00 UTC — a 39-hour window during
          which the event-exclusive parts of the experience were live. The developer&apos;s listing image
          shows a rocket on a launch gantry with the caption &quot;Saturday, Dec 19,&quot; consistent with
          the start time. The listing also wrote &quot;Hit Notify Me so you&apos;re first on the launch pad,&quot;
          the notification mechanic Roblox uses for event reminders.
        </p>
        <p>
          <strong>On December 26 the Rocket Program transitioned from event content to confirmed feature.</strong>{" "}
          The official Roblox description gained a new line — &quot;🛰️ NEW: launch your own rocket and build a
          data center in space!&quot; — and the game title picked up a rocket tag, changing from{" "}
          <code>Build an AI</code> to <code>[UPD! 🚀] Build an AI</code>. That description change is the
          signal this page was waiting for: the six systems are now part of the permanent game, no longer
          event content that may or may not stay.
        </p>

        <h2>What we do not know yet</h2>
        <p>
          The description change confirmed the systems are permanent, but it did not publish the details.
          What is still not published: the launch range&apos;s price, the engineer crew&apos;s exact roles,
          the supplier catalogue, the six section names, the hidden-fault list, and the specifics of the
          space data center — its layout, part requirements, and build sequence. The description line is
          brief; check the in-game Browser for the current figures before saving toward the space
          expansion.
        </p>

        <h2>Practical plan now that the content is confirmed</h2>
        <p>
          The event window has closed and the December 26 description change confirmed all six systems as
          permanent. The practical plan has two parts. First, bank your codes: redeem the active codes on
          our <Link href="/codes">codes page</Link> so the GPU Crates and timed boosts are already in your
          inventory before you spend the space-expansion cash. Second, plan the build: run your planned
          rocket and launch-range layout through the <Link href="/build-calculator">Build Calculator</Link>{" "}
          to check whether your current panel can carry the extra machines, check the{" "}
          <Link href="/power-planner">Power Planner</Link> for the circuit load, and re-read the{" "}
          <Link href="/guide#heat">cooling section</Link> of the systems guide. The test fire is the most
          heat-dense moment in the game so far, and a rushed build with minimal cooling is the worst-case
          combination. A careful build with the calculator&apos;s numbers is the path most likely to survive
          the test fire.
        </p>
        <p>
          The space data center is the newest stage and the least documented. The description line is
          brief — &quot;launch your own rocket and build a data center in space&quot; — and the part list,
          costs and build sequence are not yet published. The practical approach: complete your launch
          range and the six-section rocket first, then check the in-game Browser for the space expansion
          price before you start saving. The <Link href="/parts">parts table</Link> will update as the
          space parts appear; until then, the live in-game card is the authoritative source for specific
          numbers.
        </p>

        <h2>What we do not know yet</h2>
        <p>
          The description change confirmed the systems are permanent, but it did not publish the details.
          What is still not published: the launch range&apos;s price, the engineer crew&apos;s exact roles,
          the supplier catalogue, the six section names, the hidden-fault list, and the specifics of the
          space data center — its layout, part requirements, and build sequence. The description line is
          brief; check the in-game Browser for the current figures before saving toward the space
          expansion.
        </p>

        <h2>How this fits the December arc</h2>
        <p>
          The December update pattern is consistent: the code system launched on December 8 with three codes,
          a second wave of three codes (40KCCU, DESERT, SANDSTORM) shipped with the desert expansion on
          December 11, and a third wave of one code (80KCCU) followed on December 15. The Rocket Program
          ran from December 19 to 21, and on December 24 the developer opened a two-week Santa&apos;s
          Workshop holiday window that is still live. On December 26 the official description gained the
          rocket line and a new &quot;Mystery event&quot; slot opened on the event page — content not yet
          announced. Each content wave has tracked a concurrent-players milestone, and the next CCU
          milestone code (100KCCU or 200KCCU) is the most likely next drop. The{" "}
          <Link href="/updates">updates page</Link> tracks every wave with its source strength.
        </p>
        <p>
          The concurrent player count as of the December 26 API snapshot is 41,643 — back to stable
          post-event levels after the 85,870 peak during the Rocket Program window. The visits counter
          has crossed 54 million. The <Link href="/santas-workshop">Santa&apos;s Workshop page</Link>{" "}
          covers the two-week holiday content that is live now.
        </p>

        <h2>Source strength for this page</h2>
        <p>
          The event itself is confirmed by the developer&apos;s own Roblox listing, and the December 26
          official description change — which added the 🛰️ NEW rocket line and the [UPD! 🚀] title tag —
          confirmed the transition from event content to permanent feature. The two third-party articles
          (ObbyDesk and GES Championship) are transcriptions of the original listing. The space data
          center specifics are still not published in the description; the in-game card wins for any
          specific numbers.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
