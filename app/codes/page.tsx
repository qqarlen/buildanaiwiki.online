import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection, { faqJsonLd } from "@/components/FaqSection";
import CodePill from "@/components/CodePill";
import { ACTIVE_CODES, CODES_LAST_CHECKED, EXPIRED_CODES } from "@/lib/codes";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";
import { AdsterraSmartlink } from "@/components/AdsterraSmartlink";

export const metadata: Metadata = {
  title: "Build an AI Codes (December 2026)",
  description:
    "Build an AI codes for December 2026: 80KCCU, 40KCCU, DESERT, SANDSTORM, 20KCCU, GARAGE, OVERCLOCK — GPU Crates, marble statue and 2x boosts, with source notes.",
  alternates: { canonical: "/codes" },
};

const FAQS = [
  { q: "How do I redeem Build an AI codes?", a: <>Launch the game and press <strong>M</strong> (or click the Settings gear in the top-right corner). Select the <strong>GAME</strong> tab, type the code into the field, and click <strong>REDEEM</strong>. Codes are case-sensitive, so copy and paste them rather than typing by hand. Repeat for each code you want to claim.</> },
  { q: "Are the Build an AI codes actually working?", a: <>The first wave — 20KCCU, GARAGE and OVERCLOCK — was listed by Beebom, Games.gg, Dexerto, Roblox Tools and two independent wikis on December 8–9. New Game Scout checked on December 10 and marked those same three <em>unconfirmed</em> because it had not personally seen them work. The second wave — DESERT, SANDSTORM and 40KCCU — was added on December 11 and is agreed on by two independent trackers, MrGuider and Pro Game Guides, with matching rewards. The third wave — 80KCCU — appeared on December 15 and is confirmed by four independent trackers (Beebom, Dexerto, ClaimCodes, StealthyGaming). We have not redeemed any of them in-game ourselves, so treat all seven as listed rather than guaranteed.</> },
  { q: "Why isn't my code working?", a: <>First, check the capital letters — Build an AI codes are case-sensitive. Second, make sure you are in the right game: the separately named <Link href="/which-game">Build an AI [HACK]</Link> has a different code system entirely. Third, join a new server and try again. Developers can retire a code without warning, and a code that was active last week may no longer be valid.</> },
  { q: "Do Build an AI codes give Robux?", a: <>No. These codes grant in-game rewards only: a GPU Crate (which drops a random graphics card), a 2x Cash boost for ten minutes, and a 2x Training boost for ten minutes. Anything promising Robux, limited items or free buildings is not a real Build an AI code.</> },
  { q: "When is the next Build an AI code?", a: <>The code system only appeared around December 8, 2026, so there is no long release history to extrapolate from. Three CCU milestones so far — 20KCCU, then 40KCCU on December 11, then 80KCCU on December 15 — make player-count records the most likely source of the next drop. The official Discord announcements channel is the first place new codes appear, followed by the game&apos;s Roblox group.</> },
  { q: "Are there any expired Build an AI codes?", a: <>Not yet. Because the system launched in December 2026, every tracker we follow still has an empty expired list. When a code stops working we will move it here with the date we last saw it active rather than quietly deleting it.</> },
  { q: "What is the best code to redeem first?", a: <><strong>40KCCU</strong>, because it awards two GPU Crates and the GPU is the component that most directly shortens model test time; follow it with <strong>20KCCU</strong> for a third crate. Save the timed boosts until you are ready to use them: pop <strong>GARAGE</strong> or <strong>DESERT</strong> when your rig is already earning cash (ideally while computing is paused for money), and <strong>OVERCLOCK</strong> or <strong>SANDSTORM</strong> right before a long training run or an S-grade attempt. Each boost lasts ten minutes whether or not you are prepared.</> },
  { q: "Can I use the same code twice?", a: <>No. Each code can be redeemed once per Roblox account. If you already claimed one, entering it again will return an already-redeemed message. Alternate accounts are a separate matter and are between you and the game&apos;s rules.</> },
];

export default function CodesPage() {
  const jsonLd = faqJsonLd(FAQS);
  return (
    <div>
      <PageHero
        title="Build an AI Codes"
        subtitle={
          <>
            {ACTIVE_CODES.length} listed codes · checked {CODES_LAST_CHECKED} · 4 GPU Crates · 4 timed boosts · source disagreements shown below
          </>
        }
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Codes" }]}
      />

      <AdsterraBannerContent />
      <AdsterraNativeInArticle />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="prose-bai mt-8">
        <p>
          These are the <strong>Build an AI codes</strong> we are tracking on {CODES_LAST_CHECKED}. The
          first three strings — <code>20KCCU</code>, <code>GARAGE</code> and <code>OVERCLOCK</code> —
          arrived with the code system in December 2026. A second wave on December 11 added{" "}
          <code>DESERT</code>, <code>SANDSTORM</code> and <code>40KCCU</code> alongside the Desert event,
          and a third wave on December 15 added <code>80KCCU</code>, a marble statue of your own avatar.
          Every code below can be
          tapped to copy. If you are brand new to the game, read the note on source disagreement before
          you redeem: the first wave was disputed by one tracker, while the newer waves have multi-source
          agreement but have not been tested in-game by us.
        </p>
      </article>

      <section className="mt-6 rounded-2xl border-2 border-relic-400/60 bg-relic-50 p-5">
        <div className="text-xs font-extrabold uppercase tracking-wide text-relic-800">Newest wave · added December 15</div>
        <h2 className="mt-1 text-xl font-extrabold text-slate-900">80KCCU</h2>
        <p className="mt-2 text-sm text-slate-700">
          <code>80KCCU</code> awards a marble statue of your own avatar — the third CCU milestone in the
          20K&nbsp;→&nbsp;40K&nbsp;→&nbsp;80K pattern, confirmed by four independent trackers (Beebom, Dexerto,
          ClaimCodes and StealthyGaming, all publishing on December 15). Below it the Desert-event wave from
          December 11: <code>40KCCU</code> awards two GPU Crates, <code>DESERT</code> doubles cash and{" "}
          <code>SANDSTORM</code> doubles training for ten minutes. MrGuider and Pro Game Guides published that
          set on December 11 with matching rewards. Redeem the crates before you plan a long training block,
          then check the <Link href="/parts">parts table</Link> to see what a stronger card costs outright.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold border-b-2 border-arcane-200 pb-2 mb-4">All Listed Codes</h2>
        <div className="overflow-x-auto rounded-2xl border border-arcane-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-arcane-50 text-xs uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left">Code</th>
                <th className="px-4 py-3 text-left">Reward</th>
                <th className="px-4 py-3 text-left">Added</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {ACTIVE_CODES.map((c) => (
                <tr key={c.code} className="border-t border-slate-100">
                  <td className="px-4 py-3"><CodePill code={c.code} /></td>
                  <td className="px-4 py-3 text-slate-700">{c.reward}</td>
                  <td className="px-4 py-3 text-slate-500">{c.added}</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-relic-100 px-2 py-1 text-xs font-bold text-relic-800">{c.sources.length} sources list</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          First wave: Beebom (Dec 9), Games.gg (Dec 9), Dexerto (Dec 8), buildanai.org and Roblox Tools.
          Second wave: MrGuider and Pro Game Guides (both Dec 11). Source counts are shown per row; the
          December 10 dispute applies only to the first three.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border-2 border-ember-300 bg-ember-50 p-5">
        <h2 className="text-lg font-extrabold text-ember-800">Where the sources disagree — read this</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          We would rather lose a little confidence than quietly publish a false promise. On <strong>December
          10, 2026</strong>, New Game Scout wrote that no Build an AI code was confirmed in their own testing
          and moved the first three strings into a &quot;may have expired / unconfirmed&quot; bucket. On December 8
          and 9, Beebom, Games.gg and Dexerto listed those three as active, and the independent wikis at
          buildanai.org and buildanai.wiki still listed them at the same time. That is five trackers saying
          yes and one careful tracker saying it could not verify. The December 11 wave is a separate case:
          MrGuider and Pro Game Guides agree on all three new strings and their rewards, but neither we nor
          those outlets document an in-game redemption, and the older trackers have not caught up yet. The
          December 15 wave (80KCCU) is confirmed by four independent trackers with matching rewards. We
          keep all seven on this page and label them <em>listed</em> rather than <em>guaranteed</em>. Try them,
          and if a whole wave fails, assume it has ended and check back after the next update.
        </p>
      </section>

      <article className="prose-bai mt-10">
        <h2>How to redeem, step by step</h2>
        <ol>
          <li>Launch Build an AI from its official Roblox page. Check you are in the garage-builder game by dog go brrrrr — the [HACK] game is a different experience.</li>
          <li>Press <strong>M</strong> on your keyboard, or click the Settings gear in the top-right corner of the screen.</li>
          <li>Choose the <strong>GAME</strong> tab. The code field appears there, labelled something like &quot;Enter a code…&quot;.</li>
          <li>Copy a code from the table above and paste it into the field. Letter case matters: the codes are uppercase, and the number in 20KCCU is a zero.</li>
          <li>Click <strong>REDEEM</strong>. A confirmation message appears if the code was valid. Repeat for the remaining six.</li>
        </ol>
        <p>
          If a code is rejected, the most common causes are a typo, an extra space, a previously redeemed
          code, or a code that has been retired. Joining a fresh server and retrying once is worth doing
          before you conclude it is dead.
        </p>

        <h2>What the rewards are actually good for</h2>
        <p>
          A GPU Crate can drop a graphics card that would otherwise cost thousands of in-game cash. Early on,
          the GPU is the single most impactful component because it shortens the time between waking a model
          and seeing its test result. That said, a better card does not remove the need for enough RAM, a
          power supply that can feed it, and cooling that can handle the extra heat. Read the{" "}
          <Link href="/parts">parts list</Link> before you plan around a specific drop — the crate is random.
        </p>
        <p>
          <strong>GARAGE</strong> doubles cash for ten minutes. It is most valuable when your machines are
          already earning, and especially when you pause computing in the Terminal to redirect all power to
          income. <strong>OVERCLOCK</strong> doubles training speed for the same duration; fire it immediately
          before a long training run or a serious attempt at an S grade. <strong>DESERT</strong> and{" "}
          <strong>SANDSTORM</strong> from the December 11 wave are the same two effects with different names,
          so they stack usefully with the older pair if you have a long session planned. Do not burn all four
          boosts the moment you log in — they tick down in real time whether your rig is ready or not.
        </p>

        <h2>Expired codes</h2>
        <p>
          {EXPIRED_CODES.length === 0
            ? "No expired Build an AI codes are recorded yet. The reward system launched in December 2026, so the game has not had time to retire any of its first wave. When a code does expire, we will move it here with the date it was last seen working."
            : "Codes below are no longer redeemable and are kept for reference."}

        </p>

        <h2>Where new codes come from</h2>
        <p>
          The first code in the game was a CCU milestone — 20KCCU — and the December 11 wave repeated the
          pattern with 40KCCU, then the December 15 wave added 80KCCU, making player-count records the most
          likely source of the next drop. The
          official Discord announcements channel is consistently named
          by trackers as the first place codes appear, followed by the developer&apos;s Roblox group. We check
          the major trackers daily and note when a new string appears across at least two of them; single-source
          codes with no stated reward do not go on this page. When you are done claiming codes, the{" "}
          <AdsterraSmartlink className="text-arcane-700 font-bold hover:underline">
            free Roblox game hub
          </AdsterraSmartlink>{" "}
          lists other builder titles worth a look.
        </p>
      </article>

      <FaqSection faqs={FAQS} />
    </div>
  );
}
