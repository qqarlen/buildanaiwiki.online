import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Build an AI vs Build an AI HACK — Which Roblox Game?",
  description:
    "Two Roblox games share the name Build an AI. Compare place IDs, developers, release dates and mechanics so you know which one a code or guide applies to.",
  alternates: { canonical: "/which-game" },
};

const FAQS = [
  { q: "Which Build an AI has the garage and the 60-rack data hall?", a: <>The newer game by <strong>dog go brrrrr</strong>, released November 14, 2026, place ID <strong>125668991074299</strong>. You assemble a PC by hand, train an AI, chase an S grade and expand into a liquid-cooled data hall.</> },
  { q: "Which Build an AI lets you hack other players?", a: <>The older <strong>Build an AI [💻 HACK]</strong> by Lucky Loop, released July 16, 2026, place ID <strong>84637477108843</strong>. That game has skill points, USB cash-stealing, a firewall defence, a smuggler&apos;s cave and rebirth into AI v2, v3 and v4.</> },
  { q: "Do codes from one game work in the other?", a: <>No. The two experiences have separate code systems. The December 2026 codes on our <Link href="/codes">codes page</Link> belong to the garage-builder game. A code list for the [HACK] game will not work here.</> },
  { q: "How can I tell which game a video shows?", a: <>Look at the first minute. If someone is carrying boxes into a garage and fitting individual fans and cables by hand, it is dog go brrrrr&apos;s game. If the player starts with a laptop, buys servers and GPUs from a menu, and walks over to another player&apos;s base to insert a USB, it is the Lucky Loop [HACK] game.</> },
  { q: "Which one is this wiki about?", a: <>Only the garage-builder game by dog go brrrrr. Everything here — parts, circuits, temperature, properties, codes and tools — is written for place ID 125668991074299. We mention the other game solely to stop cross-game confusion.</> },
  { q: "Can I play both?", a: <>Yes. They are separate Roblox experiences and can be favourited independently. Use the developer name under the title to keep them straight.</> },
];

const ROWS: [string, string, string][] = [
  ["Developer", "dog go brrrrr (group)", "Lucky Loop"],
  ["Released", "November 14, 2026", "July 16, 2026"],
  ["Place ID", "125668991074299", "84637477108843"],
  ["Universe ID", "10776505075", "10515143755"],
  ["Server size", "6 players", "8 players"],
  ["Starting point", "A PC you assemble in a garage", "One old laptop"],
  ["Main loop", "Fit parts → plug in → train → earn → expand", "Buy servers and GPUs → train → rebirth"],
  ["Other players", "Share the server, cannot touch your build", "Can hack your cash; you defend with a wrench"],
  ["Signature systems", "Breaker circuits, room heat, tests and S grade, 60 liquid-cooled racks", "Skill points (Money/Hacking/Security), smuggler&apos;s cave, AI v2/v3/v4, offline earnings"],
  ["December 2026 codes", "80KCCU, 40KCCU, DESERT, SANDSTORM, 20KCCU, GARAGE, OVERCLOCK", "Free crates and a free respec for joining the group"],
];

export default function WhichGamePage() {
  return (
    <div>
      <PageHero
        title="Build an AI vs Build an AI HACK — Which Game?"
        subtitle="Two Roblox games share the name. Here is how to tell them apart in five seconds."
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Which Game?" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />

      <article className="prose-bai mt-8">
        <p>
          If you saw a clip of someone carrying a graphics card into a garage, fitting it into a tower by
          hand and then watching a model train on a monitor, you were watching <strong>Build an AI</strong>{" "}
          by dog go brrrrr. That is the game this wiki covers. If the clip showed a player walking up to
          somebody else&apos;s servers, inserting a USB stick and stealing their cash, you were watching a
          different game called <strong>Build an AI [💻 HACK]</strong> by Lucky Loop.
        </p>
        <p>
          The mix-up matters for more than bragging rights. Code lists, parts tables, guides and even player
          counts get cross-posted between the two titles. A December 2026 code for the garage game does
          nothing in the [HACK] game, and a guide about skill points or the smuggler&apos;s cave describes
          systems that do not exist here. This page is the permanent clarification, linked from every
          guide on this site.
        </p>

        <h2>Side by side</h2>
        <div className="overflow-x-auto rounded-2xl border border-arcane-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-arcane-50 text-xs uppercase tracking-wide text-slate-600">
              <tr><th className="px-4 py-3 text-left">Aspect</th><th className="px-4 py-3 text-left">This wiki&apos;s game</th><th className="px-4 py-3 text-left">[HACK] game</th></tr>
            </thead>
            <tbody>
              {ROWS.map(([a, b, c]) => (
                <tr key={a} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-bold text-slate-800">{a}</td>
                  <td className="px-4 py-3 text-slate-700">{b}</td>
                  <td className="px-4 py-3 text-slate-700">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>The five-second check</h2>
        <ol>
          <li><strong>Read the title.</strong> The older game literally has [💻 HACK] in its name on Roblox. The newer one is simply &quot;Build an AI&quot; (currently shown as [UPD] Build an AI during events).</li>
          <li><strong>Read the developer under the title.</strong> dog go brrrrr is the garage builder. Lucky Loop is the hacking game.</li>
          <li><strong>Look at the starting screen.</strong> A tower case and a pile of parts on a workbench means the garage game. A single laptop means [HACK].</li>
          <li><strong>Look for a Terminal with a test countdown.</strong> That is the garage game&apos;s core loop. Skill-point menus belong to [HACK].</li>
          <li><strong>Check the place ID.</strong> Roblox game URLs contain the place ID. 125668991074299 is the garage game; 84637477108843 is [HACK].</li>
        </ol>

        <h2>Why the confusion keeps happening</h2>
        <p>
          Both games are in the simulation genre, both launched in 2026, and both revolve around training an
          AI in a data-center setting. The older game arrived first in July and accumulated over ten million
          visits; the newer one arrived in November and climbed far faster in concurrent players. Search
          engines therefore mix their results, and screenshot-driven social clips rarely show the title
          long enough to disambiguate. Even established code sites occasionally publish a list under the
          wrong game, which is why we show place IDs rather than relying on the title alone.
        </p>

        <h2>What this wiki covers</h2>
        <p>
          Every page here is about the dog go brrrrr game. That includes the{" "}
          <Link href="/parts">parts database</Link> with GPU compute values, the{" "}
          <Link href="/beginner-guide">beginner guide</Link> that walks through the first tower, the{" "}
          <Link href="/guide">systems guide</Link> covering circuits, heat and testing, the{" "}
          <Link href="/properties">property progression</Link>, the December 2026{" "}
          <Link href="/updates">updates</Link>, and the free{" "}
          <Link href="/build-calculator">build</Link> and{" "}
          <Link href="/power-planner">power</Link> tools. If a page mentions hacking other players,
          rebirth into AI v4 or a smuggler&apos;s cave, you have followed a link to the wrong site.
        </p>
      </article>

      <article className="prose-bai mt-10">
        <h2>Why codes get cross-posted</h2>
        <p>
          Code lists are the most common source of confusion between the two games. A site that tracks dozens of
          Roblox titles will often file both Build an AI experiences under one heading, and a screenshot shared on
          social media rarely shows the developer name. The result is a player pasting a working code into the
          wrong game, getting an invalid-code message, and concluding that the tracker is broken. In fact both
          lists may be correct — they just belong to different experiences. The place ID check at the top of
          this page is the fastest way to avoid that entire class of error.
        </p>
        <p>
          The same problem affects guides. A tutorial that opens with &quot;buy servers and GPUs, then choose Skill
          Points in Money, Hacking or Security&quot; is describing the Lucky Loop game. Here you start with a
          physical task list in a garage, fit six named parts into a tower, run two cables and wake a model in
          the Terminal. If a guide never mentions a Terminal, a test countdown or circuit limits, it is almost
          certainly about the other game. Our <Link href="/beginner-guide">beginner guide</Link> follows the
          garage-game sequence exactly so you can compare the openings side by side.
        </p>
        <h2>One name, two audiences</h2>
        <p>
          The two games also attract different player communities. The older [HACK] title emphasizes PvP
          interactions — USB theft, firewall defence and a smuggler's cave — while the newer garage builder is
          a calmer construction and optimisation loop with an S-grade goal and a leaderboard. Media coverage and
          search results tend to blend them because the titles are identical, which is why an independent wiki
          that states place IDs prominently is useful even for players who already own both games.
        </p>
</article>

      <article className="prose-bai mt-10">
        <h2>Bookmark the identifiers, not the title</h2>
        <p>
          If you take one habit away from this page, make it this: when you save a guide or a code list, note
          the place ID alongside it. Titles change — the garage game currently displays an [UPD] tag during
          events — and developers occasionally rename experiences. Place IDs do not change, and they appear in
          every Roblox game URL. A note that says "125668991074299 — garage builder, codes Dec 2026" will still
          be correct after a title change, while a note that says only "Build an AI wiki" will be ambiguous the
          next time search results mix the two games together.
        </p>
        <p>
          The same discipline applies when you ask for help. Mentioning the developer name and the first thing
          you see on the starting screen will get you a useful answer far faster than saying the game's title.
          Community members are used to the confusion and will usually ask which one you mean — giving them
          the place ID up front saves a round trip. Our tools and guides all state the ID in the site header
          and footer for exactly this reason.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
