"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

type Stats = { playing: number; visits: number; favorites: string; likeRatio: string };

function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1000) return Math.round(n).toLocaleString("en-US");
  return String(n);
}

/**
 * Live numbers from the public Roblox Games API. No key, no CORS issue — fetched in the
 * browser so a CCU spike never leaves a stale build-time snapshot on the page (APL lesson).
 * Falls back to the SITE.stats floor values if the API is unreachable.
 */
export default function LiveStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`https://games.roblox.com/v1/games?universeIds=${SITE.game.universeId}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("api"))))
      .then((json) => {
        const d = json?.data?.[0];
        if (!d || !alive) return;
        setStats({
          playing: d.playing ?? 0,
          visits: d.visits ?? 0,
          favorites: SITE.stats.favorites,
          likeRatio: SITE.stats.likeRatio,
        });
      })
      .catch(() => {
        /* keep the floor values shown below */
      });
    return () => {
      alive = false;
    };
  }, []);

  const cells = [
    { label: "Playing now", value: stats ? `${fmt(stats.playing)}+` : SITE.stats.playing, sub: "live from Roblox" },
    { label: "Total visits", value: stats ? `${fmt(stats.visits)}+` : SITE.stats.visits, sub: "all time" },
    { label: "Favorites", value: SITE.stats.favorites, sub: "approx." },
    { label: "Like ratio", value: SITE.stats.likeRatio, sub: "community votes" },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
      {cells.map((c) => (
        <div key={c.label} className="rounded-xl bg-slate-950/70 px-3 py-3 backdrop-blur border border-white/10">
          <div className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{c.label}</div>
          <div className="mt-1 text-xl font-extrabold text-relic-300">{c.value}</div>
          <div className="text-[10px] text-slate-500">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}
