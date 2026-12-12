import type { Metadata } from "next";
import Link from "next/link";
import { SITE, TOOL_PAGES, POPULAR_PAGES } from "@/lib/site";
import { ACTIVE_CODES, CODES_LAST_CHECKED } from "@/lib/codes";
import { PARTS, COMPUTE_PARTS } from "@/lib/parts";
import LiveStats from "@/components/LiveStats";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";
import { AdsterraSmartlink } from "@/components/AdsterraSmartlink";

export const metadata: Metadata = {
  title: "Build an AI Wiki — Codes, Parts, Systems & Tools",
  description:
    "Independent Build an AI Roblox wiki: working codes, every GPU and part, garage-to-data-hall progression, power and heat systems, and free build calculators.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Build an AI Wiki — Codes, Parts, Systems & Tools",
    description: "Working codes, every part, and free build calculators for Build an AI on Roblox.",
    images: [{ url: "/images/official/shot-96869454910519.png" }],
  },
};

const FEATURES = [
  {
    href: "/codes",
    tag: "Updated daily",
    title: "Working Codes",
    desc: `${ACTIVE_CODES.length} strings checked ${CODES_LAST_CHECKED} — GPU Crates, 2x Cash and 2x Training boosts, with the disagreement between trackers shown honestly instead of hidden.`,
  },
  {
    href: "/parts",
    tag: `${PARTS.length} entries`,
    title: "Every Part, One Table",
    desc: `All ${COMPUTE_PARTS.length} parts with a published compute value, sorted by category. Prices, watts, RAM and source counts are transcribed from the parts database — blank means nobody published it.`,
  },
  {
    href: "/which-game",
    tag: "Read this first",
    title: "Two Games, One Name",
    desc: " dog go brrrrr's garage builder and Lucky Loop's [HACK] game share a name. We show the place IDs, release dates and mechanics side by side so you never redeem a code in the wrong game.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero: official screenshot under a dark workbench gradient, live numbers from Roblox API */}
      <div className="relative overflow-hidden rounded-2xl hero-glow border border-arcane-200 shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/official/shot-96869454910519.png"
          alt="A hand-built computer rig in Build an AI"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-arcane-950/55" />
        <div className="relative px-6 py-12 md:px-10 md:py-16 text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-relic-400/50 bg-relic-500/10 px-3 py-1 text-xs font-bold text-relic-300">
            Unofficial wiki · place 125668991074299
          </div>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight max-w-3xl">
            Build an AI: build a PC by hand, train a model, fill a data hall.
          </h1>
          <p className="mt-4 max-w-2xl text-base md:text-lg text-slate-200">
            Build an AI is a Roblox simulation where you carry the boxes in, fit every card, chip, fan and
            cable yourself, keep the breaker from tripping, and watch your model learn generation after
            generation. This wiki covers the codes, the parts, the systems and the tools that make the
            garage-to-data-hall climb a lot less guesswork.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={SITE.game.robloxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-relic-500 px-5 py-3 font-extrabold text-slate-950 shadow-relic hover:bg-relic-400 transition"
            >
              ▶ Play on Roblox
            </a>
            <Link
              href="/codes"
              className="rounded-xl bg-arcane-600 px-5 py-3 font-extrabold text-white hover:bg-arcane-500 transition"
            >
              See today&apos;s codes
            </Link>
            <Link
              href="/beginner-guide"
              className="rounded-xl border border-white/30 bg-white/10 backdrop-blur px-5 py-3 font-bold text-white hover:bg-white/20 transition"
            >
              Beginner guide →
            </Link>
          </div>
          <div className="mt-8">
            <LiveStats />
          </div>
        </div>
      </div>

      <AdsterraBannerContent />
      <AdsterraNativeInArticle />

      {/* Free tools — the bookmark / return-visit engine. */}
      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-arcane-600">Free tools</div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Plan the build before you buy it</h2>
          </div>
          <span className="hidden md:block text-sm text-slate-500">No sign-up · runs in your browser</span>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {TOOL_PAGES.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group rounded-2xl border-2 border-volt-200 bg-white p-5 shadow-sm hover:border-volt-500 hover:shadow-md transition"
            >
              <div className="text-[11px] font-extrabold uppercase tracking-wide text-volt-700">{t.tag}</div>
              <h3 className="mt-1 text-xl font-extrabold text-slate-900 group-hover:text-volt-800">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.desc}</p>
              <div className="mt-3 text-sm font-bold text-volt-700">Open tool →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* The three reasons people land here. */}
      <section className="mt-12 grid gap-4 md:grid-cols-3">
        {FEATURES.map((f) => (
          <Link key={f.href} href={f.href} className="rounded-2xl border border-arcane-200 bg-white p-5 shadow-sm hover:border-arcane-400 transition">
            <div className="text-[11px] font-extrabold uppercase tracking-wide text-arcane-600">{f.tag}</div>
            <h3 className="mt-1 text-lg font-extrabold text-slate-900">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
          </Link>
        ))}
      </section>

      <article className="prose-bai mt-12">
        <h2>What Build an AI actually is</h2>
        <p>
          The official description starts with a simple loop: build a computer by hand in your garage, plug it
          in, train your very own AI, then grow it into a whole data center. The current build adds a desert
          plot where you hire an architect and a crew to put up the biggest data center yet. What makes the
          game more than a clicker is that every step is physical. Parts arrive in boxes; you carry them in,
          open them, and fit each card, chip, cooler and power supply into the chassis yourself. Then you run
          two cables — power and network — and only then can you wake the model in the Terminal.
        </p>
        <p>
          Two resource bars punish careless building. Every part draws watts from either the Bench Wall or the
          Shelf Wall circuit, and exceeding the panel trips the breaker and interrupts computing. Room
          temperature climbs as machines run; a hot room slows every PC in it. The early fixes are free —
          open the garage door, spread box fans near the doorway — but larger buildings need a purchased
          room air conditioner. That interplay of compute, power and cooling is why a bigger graphics card
          is not always the right next purchase, and why our <Link href="/build-calculator">Build Calculator</Link>{" "}
          and <Link href="/power-planner">Power Planner</Link> exist.
        </p>
        <p>
          Training itself runs on a countdown shown in the Terminal. When it finishes, your model sits a
          five-question test, the result screen reports Smarts, Talk and Homework gains, and your position on
          the Top models board moves. The official goal is an S grade. Pausing computing in the Terminal
          redirects power to cash generation at roughly two to three times the normal rate, but it stops the
          test timer — the core money-versus-progress decision the whole game revolves around. Rebirthing
          releases a faster generation of your AI, and later buildings let you fill server racks with
          liquid-cooled nodes rather than desktop towers.
        </p>

        <h2>How this wiki is different</h2>
        <p>
          There are other Build an AI sites. Most are either a codes page maintained by a games media
          outlet or a compact wiki with a static parts table. We built something deliberately different.
          Our <Link href="/parts">parts database</Link> is filterable and states its sources per row: a
          blank cell means no public source has published that value, not that the value is zero. Our
          <Link href="/which-game"> which-game page</Link> exists because two Roblox experiences share this
          name, and a code from one does not work in the other. Our codes page shows where trackers disagree
          instead of quietly picking a side. And every live number on this page is fetched from the official
          Roblox API in your browser, so it cannot go stale the way a build-time snapshot does.
        </p>
        <p>
          Everything on this site is written for the garage-builder game by dog go brrrrr (place ID
          125668991074299, released November 14, 2026). If you came here from a clip showing someone
          stealing cash with a USB stick, you want the other game — start at the which-game page and save
          yourself a wasted redemption attempt.
        </p>

        <h2>Where to start</h2>
        <p>
          New players should read the <Link href="/beginner-guide">beginner guide</Link> first: it walks
          through the six starter parts, the four cable ends, the first wake-up and the first upgrade in
          order. Then use the <Link href="/guide">systems guide</Link> to understand circuits, temperature,
          tests and the leaderboard. The <Link href="/properties">properties guide</Link> maps the climb
          from garage to city loft, small warehouse, big warehouse and the 60-rack data hall. And if you
          just want free stuff, the <Link href="/codes">codes page</Link> is checked daily.
        </p>
        <p>
          This is an independent fan wiki. We are not affiliated with, endorsed by, or sponsored by Roblox
          Corporation or the developer of Build an AI. Game footage and artwork belong to their respective
          owners. Prices, rewards and mechanics can change without notice — the last verified data check is
          shown in the footer, and every page links back to the sources it relies on.
        </p>
      </article>

<article className="prose-bai mt-10">        <h2>Reading the game's numbers honestly</h2>
        <p>
          You will find an unusual amount of &quot;we don&apos;t know&quot; on this site. That is deliberate. Build an AI is
          still changing, and a great deal of the numbers circulating online come from a single video or a
          community table with no stated method. When a wiki says a rack costs a specific amount and the
          in-game Browser disagrees, players lose trust in everything else on that page. Our rule is simple:
          a value needs two independent sources, or an official in-game screenshot, before it becomes a
          flat statement. A single source becomes a labelled community report. No source becomes a blank cell.
        </p>
        <p>
          That rule shapes the tools as much as the articles. The Build Calculator can only add parts whose
          compute value has been published, and it counts everything else as unknown. The Power Planner uses
          the documented 1,800 W circuit ceiling but tells you plainly that the in-game panel is the final
          authority. Neither tool will quietly invent a value to make the interface look more complete. If you
          spot a number here that your game contradicts, use the <Link href="/contact">contact page</Link> —
          a correction backed by a screenshot will always beat an argument from authority.
        </p>
        <p>
          Finally, a word about updates. The game has a fast release cadence: the code system arrived in early
          December 2026, a heat rebalance followed, and the desert expansion appeared mid-month. New rooms
          change the value of old guides. A parts comparison written before a cooling patch can mislead a
          player reading it after the patch. Every article on this site is dated at the source level, and the
          footer shows the last verified data check so you can judge for yourself how fresh a claim is.
        </p>
</article>

            <article className="prose-bai mt-10">
        <h2>A note on codes and case sensitivity</h2>
        <p>
          One small habit saves a lot of frustration: copy codes instead of typing them. Build an AI codes are
          case-sensitive, and the first one, 20KCCU, contains a letter that looks like a number at a glance. The
          redemption field sits under the GAME tab of the Settings menu, reachable with the M key, and the same
          code can only be claimed once per account. If a string fails, check the letter case, confirm you are in
          the garage-builder game rather than the [HACK] version, and try a fresh server before deciding the
          code is finished. Our codes page records which trackers currently list each string and where they
          disagree, so you can make that judgement with the evidence in front of you. Planning a longer
          session? The{" "}
          <AdsterraSmartlink className="text-arcane-700 font-bold hover:underline">
            Roblox games hub
          </AdsterraSmartlink>{" "}
          is a quick way to line up what to play next.
        </p>
        <p>
          Finally, remember that this site is a fan project. Nothing here changes your account, purchases items
          or connects to Roblox — the tools run entirely in your browser and the links simply take you to the
          official game page. If you want to support the project, the easiest thing is to report a correction
          with a screenshot when something drifts out of date. A wiki this young gets better through those small,
          specific reports rather than through grand redesigns.
        </p>
      </article>

      <section className="mt-10 rounded-2xl border border-arcane-200 bg-white p-5">
        <h2 className="text-lg font-extrabold text-slate-900">Popular pages</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
          {POPULAR_PAGES.map((p) => (
            <Link key={p.href} href={p.href} className="rounded-lg bg-arcane-50 px-3 py-2 text-sm font-bold text-arcane-800 hover:bg-arcane-100">
              {p.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
