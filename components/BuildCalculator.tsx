"use client";

import { useMemo, useState } from "react";
import { COMPUTE_PARTS } from "@/lib/parts";
import { evaluateBuild, estimateCashPerMinute, formatNumber, type BuildLine } from "@/lib/calculator";

const NAMES = COMPUTE_PARTS.map((p) => p.name);

/** Parts that have a compute value — qty controls only those, because summing unknowns would invent data. */
export default function BuildCalculator() {
  const [lines, setLines] = useState<BuildLine[]>([
    { name: "Varro Pulse 4", qty: 2 },
    { name: "Hearth 550", qty: 2 },
    { name: "Tally 8 GB", qty: 2 },
  ]);
  const [slot, setSlot] = useState(NAMES[0] ?? "");
  const [qty, setQty] = useState(1);

  const result = useMemo(() => evaluateBuild(lines), [lines]);
  const cash = useMemo(() => estimateCashPerMinute(result.totalTF), [result.totalTF]);

  const add = () => {
    if (!slot) return;
    setLines((prev) => {
      const found = prev.find((l) => l.name === slot);
      return found ? prev.map((l) => (l.name === slot ? { ...l, qty: Math.min(60, l.qty + qty) } : l)) : [...prev, { name: slot, qty }];
    });
  };
  const update = (name: string, nextQty: number) =>
    setLines((prev) => prev.map((l) => (l.name === name ? { ...l, qty: Math.max(0, Math.min(60, nextQty)) } : l)).filter((l) => l.qty > 0));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-arcane-200 bg-white p-5">
          <h2 className="text-lg font-extrabold text-slate-900">Add parts to your build</h2>
          <p className="mt-1 text-xs text-slate-500">Only parts with a published compute value can be added — we do not guess values for the rest.</p>
          <div className="mt-4 flex flex-wrap items-end gap-2">
            <div className="min-w-[180px] flex-1">
              <label className="tool-label" htmlFor="bc-part">Part</label>
              <select id="bc-part" className="tool-input" value={slot} onChange={(e) => setSlot(e.target.value)}>
                {NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="w-24">
              <label className="tool-label" htmlFor="bc-qty">Qty</label>
              <input id="bc-qty" className="tool-input" type="number" min={1} max={60} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(60, Number(e.target.value) || 1)))} />
            </div>
            <button onClick={add} className="rounded-lg bg-arcane-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-arcane-500">Add</button>
          </div>
          <div className="mt-4 space-y-2">
            {result.lines.length === 0 && <p className="text-sm text-slate-500">No parts added yet.</p>}
            {result.lines.map((l) => (
              <div key={l.name} className="flex items-center gap-3 rounded-lg bg-arcane-50 px-3 py-2 text-sm">
                <span className="flex-1 font-bold text-slate-800">{l.name}</span>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={l.qty}
                  aria-label={`Quantity of ${l.name}`}
                  onChange={(e) => update(l.name, Number(e.target.value) || 0)}
                  className="w-16 rounded border border-slate-300 px-2 py-1 text-center font-bold"
                />
                <span className="w-20 text-right text-slate-600">{l.tf} TF</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border-2 border-relic-300 bg-relic-50 p-5">
          <h2 className="text-lg font-extrabold text-slate-900">Your build at a glance</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white p-3"><div className="text-[10px] font-bold uppercase text-slate-500">Total compute</div><div className="text-2xl font-extrabold text-arcane-700">{formatNumber(result.totalTF)} TF</div></div>
            <div className="rounded-xl bg-white p-3"><div className="text-[10px] font-bold uppercase text-slate-500">Published watts</div><div className="text-2xl font-extrabold text-relic-700">{formatNumber(result.totalWatts)} W</div></div>
            <div className="rounded-xl bg-white p-3"><div className="text-[10px] font-bold uppercase text-slate-500">Known cash cost</div><div className="text-2xl font-extrabold text-slate-900">${formatNumber(result.totalCost)}</div></div>
            <div className="rounded-xl bg-white p-3"><div className="text-[10px] font-bold uppercase text-slate-500">Unknown values</div><div className="text-2xl font-extrabold text-slate-500">{result.missing}</div></div>
          </div>
          <div className="verdict verdict-neutral mt-4">
            {result.totalTF === 0
              ? "Add a graphics card to see the compute and income estimate."
              : cash
                ? `At ${formatNumber(result.totalTF)} TF, one observed playthrough suggests roughly $${formatNumber(cash.low)}–$${formatNumber(cash.high)} per minute. This is a what-if range, not a published formula.`
                : "Compute added."}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            Watts and prices are summed only where a public source published them. If a part shows &quot;—&quot;
            in the table, it contributes zero here and increments Unknown values instead of being invented.
            Use the <a href="/power-planner" className="font-bold text-arcane-700 underline">Power Planner</a> to
            check whether these watts fit your electrical panel.
          </p>
        </div>
      </div>
    </div>
  );
}
