import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI Santa's Workshop: Dec 24 Event",
  description:
    "Santa's Workshop event in Build an AI: North Pole data center, four gift-machine halls, elves, four bells and Santa's numbered parts.",
  alternates: { canonical: "/santas-workshop" },
};

const FAQS = [
  { q: "When does the Santa's Workshop event start and end?", a: <>The developer&apos;s Roblox listing opens on Wednesday, December 24, 2026 at 21:33 UTC (5:33 p.m. ET / 2:33 p.m. PT) and is scheduled to run until January 7, 2027 at 19:00 UTC (7:00 p.m. ET / 4:00 p.m. PT) — a roughly two-week Christmas window. The event timer shown in Roblox takes priority if it differs.</> },
  { q: "What does Santa's Workshop add to Build an AI?", a: <>A North Pole data center themed around a gift-delivery AI. The published listing names four halls to fill with gift machines, elves you can hire, lost letters to read, four bells that tie to exclusive prizes on your main base, and Santa visiting the street with numbered exclusive parts.</> },
  { q: "How do I get into the event?", a: <>Finish your first AI model, then take the red door on the street — that is the published entry instruction in the developer&apos;s listing. Do not skip the basic garage setup and first model; the listing places the event entrance after that milestone.</> },
  { q: "Is the event permanent or timed?", a: <>It is a dated Roblox event listing (Dec 24, 2026 – Jan 7, 2027), which is how the developer has been shipping seasonal content since the December 11 desert expansion. Whether any of the four halls or the bells persist after the window closes is not published.</> },
  { q: "What are the rewards?", a: <>The listing confirms exclusive prizes tied to the four bells and numbered exclusive parts from Santa&apos;s street visit. It does not publish a complete prize-by-prize table, drop rates, or guaranteed items per bell — claims about specific parts should be treated as unverified until the developer or in-game screens say otherwise.</> },
  { q: "Are there new codes for Santa's Workshop?", a: <>No new code strings have been announced for the Santa's Workshop event as of the January 1 daily check. The active set is still the seven codes on our <Link href="/codes">codes page</Link> (20KCCU, GARAGE, OVERCLOCK, DESERT, SANDSTORM, 40KCCU, 80KCCU). A holiday wave — possibly a SCL or XMAS string — would follow the established pattern of event-timed codes, but none has cleared our two-source threshold yet. The event window runs through January 7, 19:00 UTC, so a late holiday code drop is still possible.</> },
];

export default function SantasWorkshopPage() {
  return (
    <div>
      <PageHero
        title="Build an AI Santa's Workshop"
        subtitle="The December 24 Christmas event: a North Pole data center, four gift-machine halls, elves, lost letters, four bells and Santa on the street."
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Santa's Workshop" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />

      <article className="prose-bai mt-8">
        <p>
          Build an AI&apos;s developer, dog go brrrrr, filled the December 26 &quot;??&quot; slot that was
          scheduled on the Roblox event page with a Christmas event: <strong>UPD + Santa&apos;s
          Workshop</strong>. The listing opens on Wednesday, December 24, 2026 at 21:33 UTC and is scheduled
          to run until January 7, 2027 at 19:00 UTC — a two-week window that covers the Christmas and New
          Year holiday season. The subtitle is a North Pole delivery project: build a gift-delivery AI,
          fill four halls with gift machines, hire elves, read lost letters, and ring four bells for
          exclusive prizes. The event is the third major content wave since the code system launched on
          December 8, following the December 11 desert expansion and the December 19 Rocket Program.
        </p>

        <h2>What the listing promises</h2>
        <p>
          The developer&apos;s own listing text names the content exactly, and this page transcribes it
          rather than guessing. Each item below is a new mechanic the game has not shipped before, listed
          in the order the listing presents them.
        </p>
        <ul>
          <li>
            <strong>North Pole data center.</strong> The seasonal area is described as &quot;your own
            Santa&apos;s Workshop data center.&quot; It is a themed version of the data-hall progression the
            game has been building toward since the garage.
          </li>
          <li>
            <strong>Four halls of gift machines.</strong> Players are asked to fill four separate halls
            with gift machines. The listing does not publish the machine count per hall or the total prize
            pool, so treat the hall layout as a progression goal rather than a fixed checklist.
          </li>
          <li>
            <strong>Elves to hire.</strong> Hiring elves is part of the workshop activity. The exact
            roles and whether the elves persist after the event closes are not stated in the listing.
          </li>
          <li>
            <strong>Lost letters.</strong> Players read letters as part of the gift-delivery setup. The
            listing confirms the mechanic but does not publish the number of letters or the rewards tied to
            specific letters.
          </li>
          <li>
            <strong>Four bells.</strong> Ringing four bells is tied to exclusive prizes on the player&apos;s
            main base. The listing confirms the four-bell structure and the prize link, but it does not
            publish a per-bell reward table or the drop odds.
          </li>
          <li>
            <strong>Santa on the street.</strong> Santa visits the street with numbered exclusive parts.
            The numbers are the key detail — players should check the displayed number and the on-screen
            requirements before leaving the area, rather than assuming the encounter is repeatable.
          </li>
        </ul>

        <h2>How to enter the event</h2>
        <p>
          The listing gives one clear published instruction: finish your first AI model, then take the red
          door on the street. That is the entry point. For a new account, the sequence is to carry the
          starter boxes into the garage, fit the six starter parts into the tower by hand, run the power and
          network cables, wake the model in the Terminal, and complete the first AI model before the event
          entrance becomes available. The <Link href="/beginner-guide">beginner guide</Link> walks through
          each of those steps in order.
        </p>
        <p>
          For a returning player who already has a working base, the checklist is shorter: load your normal
          base, explore the four workshop halls, read the elves and lost letters, locate all four bells, and
          watch for Santa on the street. The event&apos;s content is the new seasonal systems, not the older
          garage, city loft, warehouse and desert locations, so the practical plan is to bank the current
          active codes on the <Link href="/codes">codes page</Link> before the window opens, then spend the
          event time on the new halls.
        </p>

        <h2>What we do not know yet</h2>
        <p>
          The listing is the only source for the event&apos;s exact rewards. What is not published: the
          machine count per hall, the total number of lost letters, the per-bell reward table, the drop
          odds for the numbered parts, and whether any of the four halls or the bells persist after the
          January 7 close. The official Roblox description as of the December 25 API check still reads the
          desert line plus five older lines — the Santa&apos;s Workshop content is in the event listing, not
          yet in the permanent description. A changed description plus a new name tag is the signal that the
          event has transitioned to a confirmed game feature; until then, treat the Santa&apos;s Workshop as
          event content that may or may not stay.
        </p>

        <h2>How this fits the December arc</h2>
        <p>
          The December update pattern has been consistent: the code system launched on December 8 with three
          codes, a second wave of three codes shipped with the desert expansion on December 11, a third wave
          of one code (80KCCU) followed on December 15, and the Rocket Program ran from December 19 to 21.
          Santa&apos;s Workshop is the fourth major content wave, and it is the first one that runs for a
          full holiday season rather than a 39-hour window. The developer&apos;s event cadence suggests the
          next wave — possibly a New Year event or a CCU-milestone code — will follow within the same
          two-week window. The <Link href="/updates">updates page</Link> tracks every wave with its source
          strength, and the <Link href="/rocket-program">Rocket Program page</Link> is the immediate
          predecessor in this series.
        </p>

        <h2>Source strength for this page</h2>
        <p>
          The event itself is confirmed by the developer&apos;s own Roblox event listing, which is the
          strongest single source available for a Roblox event. The third-party article that picked it up
          (shivam-das.online, updated December 24, 2026) is a faithful transcription of that listing, not an
          independent observation. In-game confirmation of the four halls, the elves, the four bells and
          Santa&apos;s street visit will appear in the official description once the event transitions from
          listing to live content; the <Link href="/updates">updates page</Link> is where that transition
          gets recorded. Until then, this page is a faithful transcription of the developer&apos;s own
          words, and the unknowns above are listed as such rather than guessed.
        </p>
      </article>

      <article className="prose-bai mt-10">
        <h2>What to do before the event window</h2>
        <p>
          The two-week window is longer than the Rocket Program&apos;s 39 hours, which means the event
          content is more forgiving — but the numbered exclusive parts from Santa&apos;s street visit are
          the time-sensitive piece. The sensible pre-event checklist is: redeem the seven active codes on
          the <Link href="/codes">codes page</Link> so the GPU Crates and timed boosts are already banked;
          run the planned workshop layout through the <Link href="/power-planner">Power Planner</Link> so
          you know whether your panel can carry the extra machines the four halls imply; and re-read the{" "}
          <Link href="/guide#heat">cooling section</Link> of the systems guide, because four halls of
          gift machines running simultaneously is the most heat-dense moment in the game so far. The{" "}
          <Link href="/build-calculator">Build Calculator</Link> is the tool for the &quot;how many
          machines per hall&quot; choice: a careful layout with the calculator&apos;s numbers is the path
          most likely to survive the bell sequence without tripping the breaker.
        </p>
        <p>
          After the event closes on January 7, the open question is whether the four halls and the bells
          persist. The official description is the ground truth: when the description changes to include
          the Santa&apos;s Workshop, the event has transitioned to a confirmed feature and this page will
          be updated to say so. Until then, the listing&apos;s own words are the limit of what we can
          confirm, and the unknowns above are listed as unknowns rather than filled in with guesses.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
