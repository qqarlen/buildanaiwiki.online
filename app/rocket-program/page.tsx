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
  { q: "When does the Rocket Program event start and end?", a: <>The developer&apos;s Roblox listing opens Saturday, Dec 19, 2026 at 17:00 UTC (12 PM ET / 9 AM PT) and runs until Monday, Dec 21 at 08:00 UTC (3 AM ET). The listing was created Dec 16 at 07:55 UTC and last edited 53 minutes later.</> },
  { q: "What does the Rocket Program add to Build an AI?", a: <>Six systems: a launch range behind your desert site, a crew of engineers led by chief engineer Rhea, an in-person supplier system, a six-section rocket build, an engine test fire with hidden faults, and the return of Contracts for renting out spare compute from your Mail app.</> },
  { q: "Is the Rocket Program permanent or event-only?", a: <>The listing is event-flavoured (a dated listing window, not an always-on update), but the systems it introduces — launch range, Rhea, suppliers, contracts — are likely to stay after the event closes. The official description still shows the desert line plus five older lines, with no rocket yet; that snapshot is current as of the December 20 API check. Watch the API snapshot on our <Link href="/updates">updates page</Link> for the transition to confirmed.</> },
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
            addition to the game or event-only is not stated.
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

        <h2>Event window and what to do with it</h2>
        <p>
          The listing runs from December 19, 17:00 UTC to December 21, 08:00 UTC. That is 39 hours, and it
          is the window in which the event-exclusive parts of the experience are live. The six systems
          above are the event&apos;s content; whether they persist after the listing closes is the open
          question. The developer&apos;s listing image shows a rocket on a launch gantry with the caption
          &quot;Saturday, Dec 19,&quot; which is consistent with the listing&apos;s start time. The
          developer also wrote &quot;Hit Notify Me so you&apos;re first on the launch pad,&quot; the same
          notification mechanic Roblox uses for event reminders.
        </p>
        <p>
          The practical plan for a 39-hour window: redeem the current active codes on our{" "}
          <Link href="/codes">codes page</Link> before the event starts, so the GPU Crates and timed boosts
          are already banked when the new systems open. Then run your planned rocket build through the{" "}
          <Link href="/build-calculator">Build Calculator</Link> to check whether your current panel can
          support the extra machines the launch range implies, and check the{" "}
          <Link href="/power-planner">Power Planner</Link> for the circuit load. The{" "}
          <Link href="/guide#heat">cooling section</Link> of the systems guide is the third checkpoint —
          the test fire is the most heat-dense moment in the game so far, and a rushed build with minimal
          cooling is the worst-case combination.
        </p>

        <h2>What we do not know yet</h2>
        <p>
          The listing is the only source we have for the Rocket Program, so everything above is a faithful
          transcription of the developer&apos;s own words, not a community report. What is not published:
          the launch range&apos;s price, the engineer crew&apos;s exact roles, the supplier catalogue, the
          six section names, the hidden-fault list, and whether the event-exclusive parts persist after
          December 21. The official game description on the Roblox page still reads as of the December 20
          API check — the desert line plus five older lines — with no rocket yet. A changed description
          plus a new name tag is the signal that the event has transitioned to a confirmed game feature;
          until then, treat the Rocket Program as event content that may or may not stay.
        </p>

        <h2>How this fits the December arc</h2>
        <p>
          The December update pattern is consistent: the code system launched on December 8 with three codes,
          a second wave of three codes (40KCCU, DESERT, SANDSTORM) shipped with the desert expansion on
          December 11, and a third wave of one code (80KCCU) followed on December 15. Each wave tracked a
          concurrent-players milestone — 20K, 40K, 80K — which is the pattern the developer has been
          running since the code system launched. The Rocket Program does not name a milestone in its
          listing; the next wave of codes may or may not arrive with it. The{" "}
          <Link href="/updates">updates page</Link> tracks every wave with its source strength.
        </p>
        <p>
          The concurrent player count as of the December 19 API snapshot is 81,716, up sharply from the
          December 18 reading of 53,236. The visits counter has crossed 30 million. The next listing slot
          is titled &quot;??&quot; and opens December 26, 17:00 UTC — another week of event cadence, which
          is the rhythm the developer has been maintaining since the code system launched.
        </p>

        <h2>Source strength for this page</h2>
        <p>
          The event itself is confirmed by the developer&apos;s own Roblox listing, which is the strongest
          single source available for a Roblox event. The two third-party articles that picked it up
          (ObbyDesk and GES Championship) are transcriptions of that listing, not independent observations.
          In-game confirmation of the six systems will appear in the official description once the event
          transitions from listing to live content; the{" "}
          <Link href="/updates">updates page</Link> is where that transition gets recorded. Until then,
          this page is a faithful transcription of the developer&apos;s own words, and the unknowns above
          are listed as such rather than guessed.
        </p>
      </article>

      <article className="prose-bai mt-10">
        <h2>What to do before the event opens</h2>
        <p>
          The 39-hour window is short, and the event&apos;s content is the new six-section rocket, not the
          older systems. The sensible pre-event checklist is: redeem the active codes on the{" "}
          <Link href="/codes">codes page</Link> so the GPU Crates and timed boosts are already banked; run
          the planned launch-range layout through the <Link href="/power-planner">Power Planner</Link> so
          you know whether your panel can carry the new machines; and re-read the{" "}
          <Link href="/guide#heat">cooling section</Link> of the systems guide, because the test fire is
          the most heat-dense moment in the game so far and a rushed build with minimal cooling is the
          worst-case combination. The <Link href="/build-calculator">Build Calculator</Link> is the tool
          for the &quot;careful vs rushed&quot; choice the listing names: a careful build with the
          calculator&apos;s numbers is the path most likely to survive the test fire.
        </p>
        <p>
          After the event closes, the open question is whether the six systems persist. The official
          description is the ground truth: when the description changes to include the rocket, the event
          has transitioned to a confirmed feature and this page will be updated to say so. Until then,
          the listing&apos;s own words are the limit of what we can confirm, and the unknowns above are
          listed as unknowns rather than filled in with guesses.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
